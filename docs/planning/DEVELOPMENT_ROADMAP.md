# Asterweave Development Roadmap

## Purpose and Authority

This roadmap establishes approved high-level development direction for Asterweave, from its reconciled foundational documentation to incremental implementation of meaningful product capabilities. It guides maintainers and human and AI contributors in subsequent development planning.

The [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md), [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md), applicable architecture, technical contracts, architectural decisions and engineering standards retain authority for their respective subjects. [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) remain the authoritative actionable development backlog, including approved issue scope, dependencies, acceptance criteria, decisions, authorization and evidence.

This roadmap identifies approved planning direction, not final epic boundaries, individual development stories, implementation authorization, release commitments or claims of available functionality. Development areas and capability milestones are planning constructs, not native GitHub issues or milestones. Detailed design and development require applicable separate approval.

## Contents

- [Planning Baseline and Principles](#planning-baseline-and-principles)
- [Development Areas](#development-areas)
- [Cross-Cutting Engineering Considerations](#cross-cutting-engineering-considerations)
- [Planning Dependencies and Recommended Sequencing](#planning-dependencies-and-recommended-sequencing)
- [Capability Milestones](#capability-milestones)
- [Milestone Achievement and Evidence](#milestone-achievement-and-evidence)
- [Deferred Considerations and Unresolved Design](#deferred-considerations-and-unresolved-design)
- [Development Backlog and Handoff](#development-backlog-and-handoff)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Planning Baseline and Principles

The initial roadmap is grounded in the reconciled foundational documentation baseline at [1dac01f749ecf9e7968a659e4406134138dd6669](https://github.com/ja-sanborn/asterweave/commit/1dac01f749ecf9e7968a659e4406134138dd6669), established by [DOC-00118](https://github.com/ja-sanborn/asterweave/issues/118). The [approved planning handoff](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7564635220) identifies the applicable baseline, evidence and limitations. Historical decisions do not independently establish current requirements; apply explicit supersession, including [ADR-00018](../architecture/decisions/ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md).

Follow the capability-driven development organization established by [DOC-00108](https://github.com/ja-sanborn/asterweave/issues/108). Use architectural responsibilities to establish coverage and representative product experiences to demonstrate outcomes. Prefer incremental capability integration over isolated subsystem completion or broad simultaneous development. Develop the portable engine, applicable canonical definitions, authoritative state, gameplay behavior and public integration together from the earliest executable increment. Expand the working product without silently weakening approved contracts or earlier verified behavior.

The core must ultimately support a complete basic text-based interactive fiction game with a compatible host and authored definition, without optional extensions or additional game-specific engine code. The approved minimum includes all 21 semantic gameplay actions and eight foundational narrative capabilities. An early executable subset does not redefine that minimum. Equivalent interactions use the same authoritative gameplay behavior, independently of presentation.

Preserve direct JSON authoring, independently usable conversion and game preparation, and independent host integration. Creator progressively reuses these capabilities; it does not become a gameplay prerequisite. Sample games demonstrate generic engine behavior rather than dictate it.

Planning approval: [Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565207433) and [Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565277958).

## Development Areas

The following areas collectively account for the approved product scope. Their identifiers support planning references only; they do not establish epic identifiers, priorities, implementation authorization or sequencing. A development epic may incorporate capabilities from several areas, and an area may contribute to several epics.

| Area | High-Level Objective and Scope |
| --- | --- |
| DA-01 — Core Engine Foundations | Establish the portable, independently usable core, component collaboration, composition, lifecycle, integrity boundaries and foundational execution. |
| DA-02 — Game Definitions, Validation and Loading | Establish canonical JSON definitions, authoritative validity requirements, compatibility and unified normalization of supported representations. Preserve direct JSON authoring. |
| DA-03 — World and Gameplay Mechanics | Establish worlds, locations, entities, relationships, declarative rules, conditions and consequences, and all 21 approved minimum core semantic gameplay actions. |
| DA-04 — Narrative, Dialogue and Progression | Establish all eight approved foundational narrative capabilities, including conditional storytelling, branching, dialogue, choices, objectives and completion conditions, within the core. |
| DA-05 — State Management and Persistence | Establish authoritative state, instance isolation, controlled mutation, consistency, deterministic semantics, portable differential saved games and restoration. Integrate state from the beginning. |
| DA-06 — First-Party Engine Extensions | Establish optional extension participation, dependency handling, collaboration and augmentation of authoritative behavior. Demonstrate composition without compromising core independence or filling gaps in mandatory core functionality. |
| DA-07 — Public API and Application Integration | Establish documented public integration, structured requests and outcomes, host coordination, presentation boundaries and applicable input interpretation. Evolve the public API alongside gameplay. |
| DA-08 — Authoring Language and Conversion | Establish the human-readable declarative language, independently usable first-party converter, semantic equivalence, validation and diagnostics. Support complete independent language authoring. |
| DA-09 — First-Party Hosts and Presentation | Establish approved player-facing interfaces, first-party host converters, presentation behavior and applicable host services, without competing gameplay authority. |
| DA-10 — Release Artifacts, Build Tool and Distribution | Establish reusable precompiled release artifacts, independent game preparation, selected extension composition, encrypted game definitions, applicable recovery and complete distribution preparation. |
| DA-11 — Asterweave Creator | Establish progressive language-first IDE capabilities: project management, validation, conversion and interactive script testing; applicable preparation integration, embedded host testing, semantic debugging and approved future graphical Game Designer using the same authoritative editable source. |
| DA-12 — Sample Games and Reference Experiences | Establish representative authored games and integration examples demonstrating supported capabilities and enabling learning, without committing to particular games or game-specific engine requirements. |

The [System Architecture](../architecture/SYSTEM_ARCHITECTURE.md) governs all areas. The architecture index and technical contracts establish applicable responsibilities and boundaries. The principal architecture coverage is engine (DA-01, DA-06), gameplay (DA-03, DA-04), state (DA-05), game definitions (DA-02), authoring (DA-08), application integration (DA-07, DA-09), Build Tool (DA-10), distribution (DA-09, DA-10) and Creator (DA-11). DA-12 demonstrates the applicable capabilities across areas.

Approved coverage: [Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565277958).

## Cross-Cutting Engineering Considerations

Apply the nine non-functional requirement domains throughout applicable development, rather than postponing quality until a final development phase.

| Domain | Planning Consideration |
| --- | --- |
| Portability and runtime independence | Preserve platform-independent engine behavior and evidence-based environment support. |
| Offline operation and dependencies | Preserve offline gameplay and zero third-party engine runtime dependencies, including extensions and released artifacts. |
| Determinism, reliability and state integrity | Verify applicable reproducibility, controlled randomness and time, consistency, isolation and recoverable failure behavior as capabilities evolve. |
| Security and trust boundaries | Integrate validation, safe interpretation, encapsulation and integrity from the earliest increment. Preserve external service and presentation boundaries. |
| Compatibility and interoperability | Preserve applicable definition, saved-game, component, host and released-artifact semantics; substantiate support claims through appropriate execution evidence. |
| Maintainability, modularity and composability | Preserve cohesive responsibilities, documented contracts, directed dependencies, reusable authoritative behavior and controlled optional participation. |
| Performance and resource efficiency | Evaluate representative workloads and resource behavior when applicable targets are established; avoid speculative abstractions or arbitrary limits. |
| Usability and accessibility | Preserve meaningful diagnostics, approachable authoring, integration guidance and applicable first-party interface accessibility. |
| Testability and verifiability | Develop behavioral, integration and regression evidence with each increment, without exposing unintended writable state. |

Use finalized ECMAScript, native ES modules and the approved Node.js 26.x LTS development direction in accordance with the [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md). Evaluate and obtain approval for applicable supporting application and development dependencies. The engine must not inherently depend on the development runtime.

Apply existing development, coding, testing, documentation, security, licensing and contribution standards. Dedicated enabling work may be justified, but does not reopen completed infrastructure decisions. Preserve the [EPIC-00053 handoff](https://github.com/ja-sanborn/asterweave/issues/53#issuecomment-7383961727), including canceled permanent CI infrastructure and deferred CodeQL integration.

## Planning Dependencies and Recommended Sequencing

### Relationship Types

| Relationship | Meaning |
| --- | --- |
| Required prerequisite | The consuming capability requires applicable prerequisite availability for completion and meaningful verification. This does not imply completion of the entire prerequisite development area before work begins. |
| Recommended sequence | Earlier development reduces risk, provides useful feedback or improves efficiency without constituting a mandatory prerequisite. |
| Coordinated development | Related capabilities evolve together through bounded integrated increments without introducing circular mandatory implementation dependencies. |

Translate genuine direct prerequisites into native issue blocking relationships only after applicable issue scope and relationships are explicitly approved. Do not convert the planning relationships or preferred order into automatic activation or transitive or whole-area dependencies.

### Capability-Level Prerequisites

The following relationships describe the applicable capabilities needed to complete and verify each consuming capability, not entire-area completion gates.

| Consuming Capability | Required Prerequisite Capabilities |
| --- | --- |
| Game instance initialization | Applicable core execution, valid canonical definition and initial state. |
| World and gameplay interactions | Applicable world semantics, rule evaluation, authoritative state and coordinated execution. |
| Narrative and dialogue | Applicable conditions, consequences, state and interaction capabilities. |
| Saved-game restoration | Definition identity and compatibility, authoritative state, validation and lifecycle. |
| First-party extension execution | Applicable core functionality, extension participation contracts and required extension dependencies. |
| Independent host integration | Applicable public API, engine execution and structured gameplay outcomes. |
| Language conversion | Applicable canonical definition semantics and authoritative validity requirements. |
| Language-based loading | Authoritative conversion and canonical definition validation. |
| First-party player-facing hosts | Applicable public API, input interpretation and presentation contracts. |
| Engine release preparation | Applicable implemented engine components and approved release tooling. |
| Prepared gameplay foundation | Compatible precompiled artifacts, validated definitions, composition resolution and encryption. |
| Encrypted definition loading | Compatible recovery and authoritative validation capabilities. |
| Complete player-facing distribution | Prepared gameplay foundation, compatible host, applicable loading and resources. |
| Initial Creator | Applicable language, conversion, validation and engine-based script testing capabilities. |
| Creator game preparation | Applicable standalone Build Tool capabilities. |
| Creator embedded host testing | Applicable first-party host and converter capabilities. |
| Creator semantic debugging | Applicable engine suspension, inspection, continuation and source-aware integration capabilities. |
| Graphical Game Designer | Established language authoring, conversion and controlled source transformation capabilities. |
| Sample and reference experiences | The actual capabilities each example claims to demonstrate. |

See [System Architecture — Component Relationships and Dependencies](../architecture/SYSTEM_ARCHITECTURE.md#component-relationships-and-dependencies), the [architecture index](../architecture/README.md) and [technical contracts](../architecture/contracts/README.md) for authoritative dependency direction and domain responsibilities.

### Recommended Development Progression

The following six overlapping groupings describe recommended emphasis, not fixed phases, epics or mandatory completion gates.

1. **Establish the first executable gameplay increment (DA-01, DA-02, DA-03, DA-05, DA-07).** Integrate bounded core execution, canonical definition validation, authoritative state, basic gameplay and public integration to execute a small directly authored game through a compatible host or verification harness.
2. **Expand foundational gameplay (DA-01, DA-02, DA-03, DA-04, DA-05, DA-07).** Progressively deliver the approved world, gameplay and narrative capabilities, lifecycle, persistence, restoration and integration coverage toward the complete independently usable core.
3. **Extend and broaden product integration (DA-06, DA-07, DA-08, DA-09).** Exercise optional engine composition, independent language authoring and conversion, and first-party host capabilities against sufficiently established engine contracts.
4. **Enable independent game preparation and distribution (DA-02, DA-06, DA-09, DA-10).** Establish release artifact preparation, standalone game preparation, encrypted definition recovery and independent distributions. Host-independent gameplay foundations need not await first-party player-facing hosts.
5. **Deliver Creator progressively (DA-11 with applicable DA-07, DA-08, DA-09, DA-10).** Begin with language authoring and interactive script testing; deliver applicable preparation integration, embedded host testing and semantic debugging, and subsequently the approved graphical Game Designer. Initial Creator need not await complete distribution or first-party player-facing interfaces.
6. **Demonstrate, consolidate and mature the product (DA-12 and all applicable areas).** Expand representative games, integration examples, authoring guidance and end-to-end verification. Examples and verification begin earlier and evolve throughout development.

### Coordinated and Overlapping Development

Core execution, canonical definitions, state and public integration co-evolve from the earliest increment. Account for extension boundaries early; demonstrate optional extension capabilities when sufficient applicable core behavior is available. Language and conversion can begin against sufficiently established canonical semantics, with coverage expanding as gameplay evolves. Host work can begin against available public integration and presentation contracts. Bounded release tooling and artifact equivalence verification can begin before all product functionality is complete. Initial Creator language editing and script testing can precede complete distribution and graphical authoring. Introduce reference experiences as capabilities become available.

Overlapping development is an opportunity, not authorization to activate concurrent issues. Follow [Activation and Backlog Management](../development/ISSUE_MANAGEMENT.md#activation-and-backlog-management) and the existing focused-work policy, considering prerequisite availability, sufficiently established contracts, resources and separate authorization.

### Dependency Boundaries

The portable core does not depend on optional extensions, host applications, Creator, the language converter or the Build Tool. Direct JSON gameplay does not require language conversion. Conversion and game preparation remain independent of Creator. Independent hosts do not require first-party hosts or converters. Initial Creator script testing does not require later player-facing hosts. Preserve authoritative ownership and directed, noncircular mandatory component dependencies.

Engine release preparation compiles and minifies maintainable source into reusable artifacts, distinct from individual game preparation. Each prepared gameplay foundation includes the complete minified core, explicitly selected separate extension artifacts and necessary dependencies, and a separate encrypted canonical JSON game definition using the approved custom-file-extension approach. Preserve selected unused extensions, exclude unrelated unselected extensions, and distinguish physical inclusion from runtime participation. Do not recompile or minify engine source per game. A host-independent gameplay foundation requires no particular host or presentation technology.

Creator externally invokes the standalone Build Tool and reuses applicable authoritative engine, converter, validation and host functionality. Presentation, physical storage and platform-specific services remain outside the portable engine.

### Incremental Development and Verification

For each increment, establish bounded scope, resolve applicable detailed design, implement and integrate the capability, verify behavior and applicable contracts, and demonstrate and document outcomes. Preserve earlier verified behavior and expand applicable contract coverage without weakening obligations. Resolve material requirements or contract amendments through the applicable Design approval process. Do not undertake speculative detailed design or proceed without sufficient approved requirements.

Approved relationships and progression: [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565383407).

## Capability Milestones

All twelve capability milestones are planned outcomes at this baseline. Their identifiers do not establish native milestones, version numbers, fixed delivery phases or release commitments. Principal area mappings are nonexclusive. Milestones may span multiple epics, and a single epic may contribute to multiple milestones.

### Engine and Gameplay

**CM-01 — First Executable Game**

Primary areas: DA-01, DA-02, DA-03, DA-05, DA-07.

A small directly authored JSON game executes through the portable core using a compatible host or verification harness. Demonstrate bounded canonical definition validation, independent instance creation, supported interactions, authorized state changes and structured outcomes through the public integration boundary.

**CM-02 — Foundational Core Gameplay**

Primary areas: DA-01, DA-02, DA-03, DA-04, DA-05, DA-07.

Demonstrate all 21 minimum semantic gameplay actions and eight foundational narrative capabilities, authored worlds, conditions, consequences and progression, complete basic text-based games without optional extensions or additional game-specific engine code, and representative choice-based and hybrid gameplay. This is the complete approved minimum core capability commitment, distinct from CM-01.

**CM-03 — Reliable and Persistent Gameplay**

Primary areas: DA-01, DA-02, DA-05, DA-07.

Demonstrate independent instance isolation, preservation of authored definitions, applicable state consistency and failure integrity, reproducible behavior under equivalent conditions, canonical differential saved-game production and restoration, safe rejection of invalid or incompatible saved data and exchange between compatible hosts.

**CM-04 — Composable Engine Capabilities**

Primary areas: DA-01, DA-05, DA-06.

Demonstrate independent core operation, explicit optional first-party extension participation and dependency handling, authoritative behavior reuse, applicable extension lifecycle and state integrity, and inclusion or exclusion of optional capabilities without unrelated failures.

### Authoring and Application Integration

**CM-05 — Independent Application Integration**

Primary areas: DA-05, DA-07.

Demonstrate independent compatible application integration without engine source modification, structured requests, responses and authoritative outcomes, equivalent gameplay across applicable input methods, external presentation and platform services, and appropriate validation, failure handling and state encapsulation.

**CM-06 — Independent Language Authoring**

Primary areas: DA-02, DA-08.

Demonstrate complete game authoring using supported declarative constructs, independent conversion to conforming canonical JSON, equivalent directly authored JSON and language-authored gameplay, meaningful authoring and conversion diagnostics, and execution of converted games without requiring Creator or the converter.

**CM-07 — First-Party Player Experiences**

Primary areas: DA-07, DA-09.

Demonstrate playable authored experiences through provided player-facing interfaces and applicable first-party host converters using the same public engine contracts as independent integrators. Verify interpretation of applicable presentation configuration, host-owned interaction and platform services, absence of competing gameplay logic, and applicable usability and accessibility.

### Game Preparation and Distribution

**CM-08 — Prepared Gameplay Foundation**

Primary areas: DA-02, DA-06, DA-10.

Demonstrate independent standalone Build Tool preparation of a host-independent gameplay foundation using compatible precompiled release artifacts. Verify complete minified core inclusion, separate selected extension artifacts and necessary dependencies, exclusion of unrelated unselected extensions, a separate encrypted canonical JSON definition, applicable recovery and validation, and equivalent source and released gameplay semantics.

**CM-09 — Independent Game Distribution**

Primary areas: DA-02, DA-07, DA-09, DA-10.

Demonstrate a complete prepared game using appropriate engine artifacts, host, applicable loader and required resources. Verify encrypted definition recovery, validated execution and actual offline gameplay in applicable compatible environments, without inherent dependence on Creator, the Build Tool, the development runtime or source repository. Substantiate applicable compatibility and distribution claims.

### Asterweave Creator

**CM-10 — Creator Language Authoring and Playtesting**

Primary areas: DA-08, DA-11.

Demonstrate project creation, opening, modification and saving; complete language-based authoring; reuse of authoritative conversion and validation; meaningful diagnostics; interactive script testing using isolated engine instances; and applicable gameplay state inspection.

**CM-11 — Integrated Authoring, Debugging and Preparation**

Primary areas: DA-07, DA-08, DA-09, DA-10, DA-11.

Demonstrate embedded testing using actual applicable first-party hosts, normal execution and source-aware semantic breakpoint debugging with safe suspension, inspection and continuation, explicit extension and compatible release selection, external Build Tool invocation, and preparation of independently playable distributions. Preserve applicable authored information, isolated test state and authoritative execution semantics.

**CM-12 — Creator Graphical Game Designer**

Primary areas: DA-08, DA-11.

This is an approved future enhancement, not an initial Creator prerequisite. Demonstrate complete graphical authoring, graphical creation and modification of applicable game elements, valid property and relationship editing, controlled transformation of the same authoritative declarative script, preservation of unaffected authored information, sequential graphical and language editing, and reuse of conversion, validation and playtesting capabilities.

### Milestone Progression and Reference Experiences

Use the approved capability-level prerequisites to guide milestone progression. Persistence and extension capabilities can mature alongside foundational gameplay; language authoring, first-party hosts and game preparation can overlap where applicable capabilities are available. Initial Creator authoring and playtesting may be demonstrated before complete player-facing distribution. No milestone number or recommended progression establishes a mandatory whole-area or whole-milestone completion gate.

DA-12 contributes throughout applicable milestones: a small directly authored game, foundational text adventure, branching and hybrid experiences, save and restoration examples, optional capability demonstrations, equivalent JSON and language experiences, compatible host integration, independently playable prepared games, and Creator authoring, testing and preparation. These are illustrative demonstration categories, not specific games or required genres or mechanics. Reuse cohesive reference resources when beneficial.

Approved milestones: [Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565487456).

## Milestone Achievement and Evidence

Assess milestone achievement against actual applicable functional demonstrations, technical contract verification, non-functional requirements evaluation, integration and regression evidence, disclosed limitations and unsupported capabilities, and referenced authoritative issue evidence. This is a planning assessment framework, not additional acceptance criteria or a separate Definition of Done.

| Planning Classification | Meaning |
| --- | --- |
| Planned | Identified as an intended capability outcome. |
| Partially demonstrated | Some applicable capabilities have been demonstrated, with remaining coverage disclosed. |
| Achieved | The defined capability outcome has sufficient applicable verification evidence and maintainer acceptance. |

These classifications do not establish native workflow statuses or replace authoritative requirement, implementation, verification, compatibility or support classifications. Maintain evidence in the applicable issues and reference it when updating planning status.

Capability achievement is not release readiness. Release versioning, availability, readiness and support commitments require separate decisions. A successful build is not evidence of independent gameplay, and source inspection is not evidence of actual offline execution. Actual demonstrations and verification must support the specific scope of claimed achievement. Follow the [Documentation Standards — Decisions and Capability Status](../development/documentation/DECISIONS_AND_STATUS.md#requirement-capability-and-compatibility-status) and applicable verification standards.

### Consolidated Coverage

| Area | Principal Milestone Coverage |
| --- | --- |
| DA-01 | CM-01–04 |
| DA-02 | CM-01–03, CM-06, CM-08–09 |
| DA-03 | CM-01–02 |
| DA-04 | CM-02 |
| DA-05 | CM-01–05 |
| DA-06 | CM-04, CM-08 |
| DA-07 | CM-01–03, CM-05, CM-07, CM-09, CM-11 |
| DA-08 | CM-06, CM-10–12 |
| DA-09 | CM-07, CM-09, CM-11 |
| DA-10 | CM-08–09, CM-11 |
| DA-11 | CM-10–12 |
| DA-12 | Throughout applicable milestones |

The approved high-level coverage accounts for the major product domains and all nine cross-cutting non-functional requirement domains. No major approved product domain or planning-blocking deficiency was identified as unresolved in the scoped foundational and roadmap reviews. This is not exhaustive epic allocation, detailed design or implementation verification. Final epic-level coverage reconciliation belongs to DOC-00110.

## Deferred Considerations and Unresolved Design

### Classification of Future Considerations

| Classification | Planning Treatment |
| --- | --- |
| Approved future capability | Include in development coverage and appropriate milestone progression, including the future graphical Game Designer. |
| Unresolved detailed design | Resolve within the applicable authorized future development work. |
| Deferred or uncommitted capability | Requires separate justification and approval before entering development scope; no commitment to implementation or extension allocation. |
| Established exclusion | Preserve the approved boundary unless explicitly amended. |

### Deferred or Uncommitted Capabilities

The [Functional Requirements — Scope Boundaries and Deferred Capabilities](../requirements/FUNCTIONAL_REQUIREMENTS.md#scope-boundaries-and-deferred-capabilities) and [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) remain authoritative. Principal planning considerations include advanced gameplay mechanics; specialized interactions and narrative systems; advanced persistence and debugging; additional language and authoring capabilities; additional Creator functionality; and additional platforms, hosts and distribution capabilities.

Examples include combat, advanced inventory, crafting and autonomous characters; dedicated quest or reputation systems and AI-generated narrative; undo, replay and time-travel debugging; reverse conversion, multi-file authoring and custom syntax; simultaneous synchronized graphical and language editing, conditional breakpoints, step-through debugging, hot reload, arbitrary state modification and collaborative or AI-assisted authoring; and native applications, multiplayer, network execution, native packaging, publishing, installers and updates. These are not approved foundational capabilities or commitments to later implementation. Some experiences may be expressible through approved generic behavior without dedicated mechanics. No provisional epic is established for deferred capabilities.

### Unresolved Detailed Design

Resolve applicable material design dependencies before implementing the affected capability, not before beginning every activity in an entire development area.

| Subject | Subsequent Design Responsibilities |
| --- | --- |
| Engine organization | Concrete modules, classes, composition, extension discovery and collaboration mechanisms. |
| Gameplay | Action representation, rule evaluation, command vocabulary, parser placement and execution semantics. |
| State and persistence | Internal representations, mutation, randomness and time mechanisms, differential encoding and saved-game schemas. |
| Game definitions | Concrete schemas, identifiers, expressions, versioning, compatibility and migration mechanisms. |
| Authoring language | Grammar, keywords, parsing, conversion algorithms, invocation and diagnostics. |
| Public integration | API signatures, request and response structures, host converter interfaces and storage adapters. |
| Release preparation | Compiler and minifier evaluation, artifact metadata and compatibility verification. |
| Build Tool and distribution | Invocation syntax, capability and dependency resolution, encryption, key management, specific custom file extension and output layouts. |
| Creator | Execution environment, framework, editing and project schema, source transformations and debugger interfaces. |
| Platform compatibility | Supported environments, versions, browsers and devices. |
| Quality requirements | Applicable performance targets, resource budgets, accessibility criteria and verification workloads. |

Preserve approved constraints while resolving these subjects. Game definition encryption remains proportionate to its approved objectives; digital signing is reserved for subsequent security consideration. Do not infer universal compatibility from ECMAScript conformance or development-runtime tests. Establish measurable targets when justified, without unsupported performance claims, arbitrary limits or premature accessibility certification. Supporting dependencies and technologies require applicable evaluation and approval.

### Established Boundaries

Preserve the portable engine's zero third-party runtime dependency requirement, declarative model without arbitrary authored executable code, external presentation and platform-service responsibilities, and offline engine operation without mandatory online services. A third-party extension ecosystem is not established. Historical engine compatibility is not required. Preserve canceled permanent CI infrastructure and deferred CodeQL integration. Do not establish speculative release dates, platform commitments or delivery promises.

Approved consolidation: [Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/108#issuecomment-7565543815).

## Development Backlog and Handoff

This roadmap provides the planning baseline for [DOC-00110 — Establish development epics](https://github.com/ja-sanborn/asterweave/issues/110) under [EPIC-00056](https://github.com/ja-sanborn/asterweave/issues/56). DOC-00110 is responsible for establishing cohesive development epic boundaries and reconciling the proposed epics against approved product scope, requirements, architecture and roadmap direction. Evaluate benefit, scope, exclusions, cohesion, completeness and genuine direct dependencies, distinguishing mandatory prerequisites from preferred sequencing and opportunities for overlapping work.

Obtain explicit maintainer approval of the proposed epics and relationships, separate creation authorization, independent verification of actual issue metadata and native dependencies, and final roadmap reconciliation against the resulting authoritative backlog. Reference approved and created epics rather than duplicate their issue bodies. DOC-00110 establishes the subsequent development handoff; it does not automatically activate development.

Final epic definition, creation, native epic dependencies and final backlog reconciliation are not prerequisites for completion of DOC-00108. Detailed development stories, detailed design, implementation, release commitments and subsequent activation require their own applicable approvals. Maintain the roadmap as high-level planning direction and reconcile material changes through approved decisions and issue scope.

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Planning](README.md)
- [Product Overview](../requirements/PRODUCT_OVERVIEW.md)
- [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Architecture](../architecture/README.md)
- [Technical Contracts](../architecture/contracts/README.md)
- [Architectural Decision Records](../architecture/decisions/README.md)
- [Issue Management](../development/ISSUE_MANAGEMENT.md)
- [Documentation Standards](../development/DOCUMENTATION_STANDARDS.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Development Documentation](../development/README.md)
- [Original planning direction — Decision 5.3.10](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7402412095)
- [DOC-00108 — Establish development roadmap](https://github.com/ja-sanborn/asterweave/issues/108)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
