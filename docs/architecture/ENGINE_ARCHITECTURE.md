# Asterweave Engine Architecture

## Purpose and Authority

This document establishes the approved foundational engine architecture within the [System Architecture](SYSTEM_ARCHITECTURE.md). It governs engine-wide organization and responsibilities; the [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md) governs extension-specific participation obligations. The [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md), [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) and applicable engineering standards retain their authority. Decision records preserve rationale, not competing specifications. Approved design does not establish implementation, verification, compatibility or release.

## Contents

- [Architectural Principles](#architectural-principles)
- [Core and Extension Model](#core-and-extension-model)
- [Architectural Organization](#architectural-organization)
- [Dependency and Composition Model](#dependency-and-composition-model)
- [Extension Collaboration](#extension-collaboration)
- [Engine Lifecycle](#engine-lifecycle)
- [Gameplay Coordination and State Ownership](#gameplay-coordination-and-state-ownership)
- [Interface and Integrity Boundaries](#interface-and-integrity-boundaries)
- [Architectural Constraints and Invariants](#architectural-constraints-and-invariants)
- [Subsystem Architecture Responsibilities](#subsystem-architecture-responsibilities)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Architectural Principles

Apply the approved product-level architectural principles and [engineering standards](../development/coding/CODE_QUALITY.md), including object-oriented preference, SOLID, DRY, KISS and YAGNI. No historical implementation is adopted by implication.

## Core and Extension Model

Asterweave shall adopt an independently functional modular core engine augmented by optional first-party extensions.

The core engine shall provide all approved foundational gameplay capabilities without requiring optional extensions. Core functionality shall be organized into cohesive components with deliberate responsibilities, controlled dependencies and encapsulated implementations.

Allocation of functionality to the core shall be governed by approved foundational requirements and justified shared engine responsibilities. Additional capabilities shall be allocated according to their cohesion, dependencies, applicability and architectural benefit rather than being placed in the core solely for convenience.

Membership within the core shall not imply that every core component or capability must participate in every game. The architecture shall support controlled participation of required core and extension functionality, including necessary dependencies, while preserving applicable gameplay semantics and the independent usability of the complete core.

Game-specific content, narrative, rules and outcomes shall remain author-defined through supported declarative capabilities. Presentation and platform-specific services shall remain outside the portable engine.

This architectural model shall not establish a third-party extension ecosystem, mandatory plugin framework, exhaustive module inventory, prescribed class hierarchy or allocation of unapproved gameplay capabilities.

### Logical Responsibility Allocation

| Core responsibility | Capability |
| --- | --- |
| Instance lifecycle | Establish, initialize, restart and release instances |
| World model | Locations, connections, entities, properties and relationships |
| Gameplay and rules | All 21 approved minimum semantic actions; authored conditions and consequences |
| Narrative | All eight approved foundational narrative capabilities |
| State and persistence | Authoritative state, mutation, isolation, saved-game representation, validation and restoration |
| Validation and coordination | Applicable invariants and collaboration |
| Integration | Applicable public interfaces and outcomes |

The [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md) specify the foundational actions and narrative capabilities. Basic movement, possession, conditional dialogue and branching narrative belong to the core. Advanced inventory, combat, sophisticated character behavior and character relationship systems are illustrative possible extensions, not approved allocations or commitments. The [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md) governs extension-specific obligations. Presentation, physical storage and other external responsibilities remain with their System Architecture owners.

Approval: [DOC-00100 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498720412).

## Architectural Organization

Asterweave shall adopt a responsibility-oriented modular engine architecture that organizes functionality into cohesive collaborating components according to their approved responsibilities.

Engine organization shall distinguish applicable public integration, instance lifecycle, capability composition, gameplay coordination, world behavior, gameplay behavior, narrative behavior, rule evaluation, definition acceptance, state management, persistence and extension collaboration responsibilities.

Logical responsibilities shall guide component organization without requiring a one-to-one correspondence between responsibilities, components, modules, classes, directories or runtime objects.

Gameplay-related components shall maintain cohesive domain responsibilities while reusing applicable authoritative engine behavior. Shared responsibilities shall have identifiable ownership and shall be separated where necessary to preserve consistent semantics, integrity, maintainability or appropriate reuse.

Engine coordination responsibilities shall organize collaboration between participating components without unnecessarily absorbing their domain-specific behavior, validation logic or state-management responsibilities.

Components shall encapsulate implementation details and collaborate through appropriately scoped and documented interfaces. Collaboration shall not depend upon unauthorized access to internal representations, hidden mutable global state or incidental implementation behavior.

Engine organization shall support selective composition, independent component verification and evolution of internal implementations while preserving applicable architectural boundaries and documented contracts.

The architecture shall preserve approved object-oriented design preferences and engineering principles. Composition, delegation, abstraction and applicable design patterns shall be selected according to demonstrated responsibilities and benefits rather than imposed as universal implementation mechanisms.

This architecture shall not prescribe mandatory technical layers, exhaustive module inventories, concrete class hierarchies, dependency-management frameworks, event infrastructure, physical source structures or detailed subsystem implementation mechanisms.

### Logical Responsibility Groups

| Responsibility | Purpose |
| --- | --- |
| Engine integration | Expose supported public engine capabilities |
| Instance lifecycle | Establish, restart and release game instances |
| Engine composition | Establish participating capabilities and collaborators |
| Gameplay coordination | Coordinate applicable operations and outcomes |
| World behavior | Manage world concepts and applicable relationships |
| Gameplay behavior | Provide authoritative reusable gameplay mechanics |
| Narrative behavior | Support narrative, dialogue, choices and progression |
| Rule evaluation | Interpret supported authored conditions and consequences |
| Definition acceptance | Establish valid game definition inputs |
| State management | Control authoritative gameplay state and consistency |
| Persistence | Produce and restore portable gameplay state representations |
| Extension collaboration | Coordinate applicable optional capabilities |

These are logical responsibilities, not twelve required modules or classes. Related responsibilities may share an implementation where justified. The following conceptual organization illustrates responsibility relationships, not mandatory layers, dependency arrows or execution order:

```text
Host application
       |
Public integration boundary
       |
Engine composition, lifecycle and coordination
       |
World / gameplay / narrative  <-->  Optional extensions
       |
Authoritative rules, validation, state and persistence
```

Each collaboration follows its applicable contract; shared responsibilities need not be one module. Prefer cohesive ownership, explicit collaboration and proportionate abstractions.

Approval: [DOC-00100 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498783652).

## Dependency and Composition Model

The [Core Composition and Collaboration Contract](contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md) elaborates the internal DEV-00201 composition, readiness, collaboration and ownership mechanisms without replacing the foundational obligations below.

Asterweave shall adopt an explicit dependency-based composition model in which engine components depend only upon capabilities necessary to fulfill their approved responsibilities.

Component dependencies shall be deliberate, identifiable, reviewable and consistent with applicable architectural boundaries. Mandatory component dependencies shall not form circular relationships.

Core components may depend upon applicable core functionality but shall not require optional extension implementations. The core may coordinate selected extensions through approved collaboration contracts without establishing mandatory dependencies upon those extensions.

Engine components shall collaborate through appropriately scoped interfaces and shall not depend upon undocumented internal representations, hidden global dependencies or unintended initialization behavior.

Engine composition shall support controlled participation of required core and extension capabilities and their necessary direct and transitive dependencies without requiring unrelated optional functionality.

The complete core engine shall be included in every prepared gameplay foundation, irrespective of the subset of core gameplay capabilities utilized by the authored game.

Source-level engine modularity shall remain independent of the physical organization of prepared gameplay foundations.

First-party extensions shall remain independently selectable release components governed by the approved extension and dependency contracts.

Physical artifact inclusion shall remain distinguishable from applicable runtime component participation and authored gameplay capability availability.

[DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969) supersedes the requirement for physical selection of individual core source components. Release artifact selection, dependency resolution and validation are governed by the [Build Tool Contract](contracts/BUILD_TOOL_CONTRACT.md) and [Distribution Contract](contracts/DISTRIBUTION_CONTRACT.md).

Applicable composition and initialization responsibilities shall establish that required capabilities and dependencies are available and compatible before representing the affected engine composition or game instance as ready for gameplay.

Composition shall preserve applicable gameplay semantics, authoritative state ownership, instance isolation and documented interface obligations across supported compiled and uncompiled execution arrangements.

The engine's direct and indirect dependencies shall preserve platform independence, offline operation and zero third-party engine runtime dependencies. Build-time and supporting application dependencies shall not become prohibited engine runtime dependencies.

The architecture shall not require a general-purpose dependency injection container, service locator, dynamic module discovery mechanism, package-management framework or particular dependency-resolution algorithm. Specific composition, registration, initialization and release compilation mechanisms shall be established through applicable subsequent design.

### Permitted Dependency Relationships

| Consumer | Applicable dependency | Boundary |
| --- | --- | --- |
| Core component | Required core capability | Permitted |
| Core coordination | Selected extension through approved contract | Permitted without dependency on concrete optional implementation |
| First-party extension | Applicable core and explicitly identified compatible extensions | See [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md) |
| Engine component | Another component's private implementation | Prohibited |
| Engine component | Host, platform-specific services, Creator, build tool or third-party runtime library | Prohibited |
| Host | Documented public engine interface | Permitted |

Mandatory dependency cycles are prohibited; bidirectional communication through applicable contracts does not necessarily establish such cycles. For example, when an optional extension requires another, both must be included in the selected composition; unrelated capabilities may remain excluded.

### Composition Readiness

| Condition | Expected disposition |
| --- | --- |
| Required core capability or extension unavailable | Reject affected composition |
| Required dependency missing | Resolve where applicable or reject |
| Incompatible dependency, mandatory dependency cycle or unsupported required capability | Reject affected composition |
| Unrelated optional capability absent | Permit otherwise valid composition |

Composition may be established during preparation, initialization or another justified stage. No discovery mechanism, dependency algorithm or physical module inventory is prescribed.

Approval: [DOC-00100 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498841755).

## Extension Collaboration

Asterweave shall adopt an event-oriented, contract-governed extension collaboration model that promotes loose coupling, independent component evolution and controlled extension participation.

Engine components shall prefer Observer-based event collaboration where multiple independently configured participants need to receive notifications or react to relevant occurrences without requiring direct knowledge of concrete publishers or subscribers.

Engine components shall utilize appropriately scoped collaboration abstractions and applicable engineering patterns to support requests, validation, augmentation, coordination, substitution and notification according to their respective semantic responsibilities.

Event collaboration shall distinguish notification of relevant occurrences from requests for behavior, validation and authoritative decisions. The publication or receipt of an event shall not independently authorize gameplay state mutation or bypass applicable engine constraints.

Applicable collaboration contracts shall establish event semantics, participation expectations, ordering, reentrancy, failure handling and subscription lifecycle where these affect gameplay correctness or integrity. Gameplay behavior shall not depend unintentionally upon registration, import, discovery or notification order.

The collaboration model shall preserve approved portability, offline operation, selective composition, security, testability and zero third-party engine runtime dependency requirements.

The architecture shall prefer appropriate combinations of Gang of Four design patterns and native ECMAScript facilities without requiring a single universal collaboration mechanism, generalized plugin framework, asynchronous messaging infrastructure, dynamic discovery infrastructure, universal priority mechanism or third-party extension ecosystem.

Specific event representations, dispatch mechanisms, collaboration interfaces, execution semantics and implementation structures shall be established through applicable subsequent design.

### Collaboration Semantics

Extension-specific participation, augmentation, conflict handling, lifecycle and state obligations are specified in the [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md).

| Collaboration purpose | Meaning |
| --- | --- |
| Request | Seek supported behavior or a decision |
| Controlled participation | Contribute applicable constraints, behavior or substitutions under established contracts |
| Notification | Inform interested participants of relevant occurrences |

Observer is preferred for notifications with independent participants. Command, Mediator, Strategy, Chain of Responsibility and Facade are illustrative complementary patterns, not required implementations. A hypothetical opponent-defeated notification could inform independent objective and experience capabilities; a hypothetical carrying-capacity constraint must participate before an acquisition decision rather than undo an already authorized transfer by arbitrary mutation. Neither example approves a specific extension or processing sequence. Structural decoupling does not remove behavioral and temporal dependencies. A global event bus, asynchronous dispatch, event sourcing and a particular dispatcher are not established.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320).

## Engine Lifecycle

Asterweave shall distinguish engine composition responsibilities from individual game instance lifecycle responsibilities while preserving the independently usable modular core and applicable extension collaboration model.

Engine composition shall establish the applicable capabilities, components, dependencies and collaboration relationships required for supported gameplay. The engine shall support establishing independent game instances using applicable validated compositions.

Game instances shall maintain isolated authoritative gameplay state and applicable instance-specific collaborators, extension participation and event subscriptions. Independent game instances shall not unintentionally share mutable gameplay information or interfere with one another's lifecycle or gameplay behavior.

Reusable engine functionality and other resources may be shared where their responsibilities, ownership, compatibility and behavior permit sharing without compromising instance isolation, authoritative state ownership or applicable lifecycle obligations.

Applicable initialization responsibilities shall validate required inputs, establish participating capabilities and collaborators, establish valid initial or restored gameplay state, and satisfy applicable readiness conditions before representing a game instance as ready for gameplay.

Engine lifecycle and game instance initialization shall be explicit and controlled. Required participation shall not depend unintentionally upon module import order, hidden initialization side effects or mutable global state.

First-party extensions and applicable event subscriptions shall participate within their established lifecycle scopes. Initialization, restart, restoration, conclusion and release shall preserve applicable subscription ownership, instance isolation and collaboration integrity without unintentionally retaining or duplicating obsolete participation.

Restarting a game instance shall reestablish applicable gameplay state from authored initial conditions while preserving the required capability and collaboration boundaries. Restart shall not compromise unrelated instances or unintentionally retain gameplay information from the preceding execution.

Restoration shall accept only applicable compatible and valid saved-game information through approved state and persistence contracts. Unacceptable restoration shall not compromise existing authoritative gameplay state.

Authored game completion, game instance conclusion and resource release shall remain distinct lifecycle responsibilities. Completion of authored gameplay shall not inherently require immediate destruction of the game instance or termination of its consuming application.

Applicable lifecycle operations shall enforce valid participation and operation conditions, communicate interpretable outcomes through documented contracts, and preserve failure containment. Failed initialization shall not establish an invalid ready instance.

Concluded or released game instances shall cease applicable gameplay participation and relinquish unnecessary instance-owned resources, references, subscriptions and other lifecycle-managed information without compromising unrelated instances or legitimately shared resources.

The engine shall expose applicable lifecycle information and operations through documented public contracts while leaving player session management, application termination and platform-specific lifecycle responsibilities to the host application.

The lifecycle architecture shall preserve approved portability, offline operation, selective composition, state integrity, predictability, resource efficiency and zero third-party engine runtime dependency requirements.

This architecture shall not prescribe a singleton engine, mandatory shared engine object, universal factory, concrete lifecycle state machine, object-pooling mechanism, asynchronous initialization framework or specific construction and destruction methods. Detailed lifecycle interfaces, representations, ordering and failure semantics shall be established through applicable subsequent design.

### Lifecycle Responsibilities

| Concept | Meaning |
| --- | --- |
| Engine implementation | Reusable capability code |
| Engine composition | Selected capabilities and dependencies |
| Game definition | Authored content, rules and initial conditions |
| Game instance | Independently executing game with authoritative state |
| Player session | Host-managed participation |
| Application lifecycle | Host-managed execution and termination |

| Logical condition | Responsibility |
| --- | --- |
| Composition | Establish required capabilities and dependencies |
| Initialization | Validate and establish instance responsibilities |
| Ready | Satisfy prerequisites for gameplay |
| Active gameplay | Process interactions and outcomes |
| Concluding | Complete applicable obligations |
| Released | Relinquish applicable instance resources |

These logical conditions do not prescribe enum values, a state machine or exact transitions. Create establishes a valid instance; restart reestablishes authored initial conditions; save produces portable state; restore establishes state from validated saved data; completion satisfies authored conditions; conclusion ends applicable active participation; release relinquishes resources. Restart must not duplicate subscriptions or retain obsolete gameplay information.

### Resource Ownership

| Resource | Ownership boundary |
| --- | --- |
| Reusable code, stateless behavior, protected immutable configuration and definitions | May be shared where compatible with ownership and isolation |
| Mutable gameplay and extension gameplay information and progression | Instance-specific |
| Gameplay event subscriptions | Instance-scoped |
| Derived mutable caches | Explicit ownership and isolation |
| Temporary processing information | Operation-scoped |

Separate physical dispatchers or engine objects per instance are not required. Initialization establishes applicable definition validity, capability compatibility, collaborators, initial or restored state, extension configuration, subscriptions, identity, isolation and invariants.

| Failure condition | Applicable disposition |
| --- | --- |
| Invalid definition or unsatisfied dependency | Do not establish readiness |
| Extension initialization failure | Contain failure and release applicable acquired resources |
| Invalid saved data | Reject restoration without compromising existing state |
| Recoverable failure | Preserve usability under applicable contracts |
| Unrecoverable failure | Prevent unsafe continuation |
| Repeated lifecycle request | Apply documented lifecycle semantics |
| Resource-release failure | Contain and communicate as applicable |

The [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md) specifies extension participation obligations. The initial core creation, readiness, restart, conclusion, release and failure conditions are established in [ADR-00028](decisions/ADR-00028_CONTROLLED_GAME_INSTANCE_LIFECYCLE.md) and the [State Contract](contracts/STATE_CONTRACT.md#initial-core-instance-lifecycle). Restoration and extension lifecycle integration remain deferred. The [initial public integration design](contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) elaborates the existing lifecycle without exposing its internal controller or execution-scoped collaborators.

Approval: [DOC-00100 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499010640).

## Gameplay Coordination and State Ownership

Asterweave shall adopt coordinated domain behavior with controlled authoritative state ownership, preserving cohesive component responsibilities, loose coupling and the approved event-oriented extension collaboration model.

Gameplay coordination responsibilities shall establish applicable component participation, organize supported behavior and determine authoritative gameplay outcomes without unnecessarily absorbing domain-specific responsibilities or requiring knowledge of unrelated concrete implementations.

Engine components shall provide and reuse authoritative gameplay behavior according to their approved responsibilities. Applicable authored rules, conditions, consequences and extension capabilities shall participate through established collaboration contracts.

Authoritative gameplay state shall remain engine-owned and isolated within each independent game instance. Applicable state ownership may be distributed among cohesive responsible components without establishing competing authoritative gameplay information.

State ownership, access and mutation responsibilities shall be explicit and consistent with applicable state-management, lifecycle, encapsulation and integrity contracts.

Authored game definitions, authoritative gameplay state, derived information and saved-game representations shall maintain distinct responsibilities. Gameplay shall not modify authored game definitions, and derived information shall not independently establish competing authoritative gameplay state.

Components shall distinguish information access and evaluation from behavior that changes authoritative gameplay state wherever that distinction is material to correctness, integrity or maintainability.

Authoritative gameplay changes shall occur only through applicable validated and authorized engine behavior. Hosts, core components and first-party extensions shall not bypass established mutation, ownership or consistency boundaries.

Gameplay coordination shall preserve applicable consistency requirements across participating components, entities and relationships. Operations involving multiple authoritative state responsibilities shall not establish invalid or inconsistent gameplay state.

Event publication and receipt shall not independently authorize authoritative state mutation. Gameplay reactions to events shall participate through applicable controlled behavior and shall preserve defined ordering, reentrancy, instance isolation and integrity expectations.

Gameplay outcomes and applicable event notifications shall accurately represent the authoritative behavior and consequences they describe. Their semantics shall distinguish supported gameplay outcomes, invalid or unavailable interactions and applicable engine failures.

Equivalent gameplay interactions under equivalent applicable conditions shall preserve equivalent authoritative semantics. Gameplay coordination shall not introduce unintended variations attributable to host presentation, input methods, incidental component ordering or undocumented dependencies.

Applicable operation failures shall preserve state integrity and failure containment. Unsuccessful authored gameplay interactions may produce authorized consequences and shall not inherently constitute engine failures.

Gameplay coordination and state ownership shall preserve approved portability, offline operation, selective composition, encapsulation, extension collaboration, testability and zero third-party engine runtime dependency requirements.

This architecture shall not prescribe a universal gameplay controller, centralized physical state store, immutable state model, event sourcing, CQRS architecture, mandatory transaction or rollback mechanism, concrete action-processing pipeline or particular concurrency model. Detailed gameplay and state-management mechanisms shall be established through their applicable subsequent architecture and contracts.

### State and Collaboration Boundaries

| Information | Authoritative responsibility |
| --- | --- |
| Authored definition | Author |
| Runtime world information and mutable entity properties | Engine |
| Gameplay and narrative progression | Engine |
| Applicable extension gameplay information | Engine through applicable extension contracts |
| Derived values and caches | Responsible component, without competing authority |
| Saved-game representation | Engine |
| Physical storage and presentation state | Host |

Coordination delegates to the logical responsibilities described in [Architectural Organization](#architectural-organization). One authoritative state per instance does not imply one physical state object or universal state manager. A derived inventory listing, for example, does not independently establish possession. Queries and evaluation, authorized operations, and notifications have distinct semantic purposes; this does not prescribe separate data models or CQRS.

| Operation condition | Applicable disposition |
| --- | --- |
| Successful supported interaction | Establish authorized consequences and outcomes |
| Authored unsuccessful interaction | Permit applicable authorized consequences |
| Unavailable or invalid interaction | Communicate or reject without unauthorized mutation |
| Extension participation failure | Preserve integrity and containment |
| Inconsistent proposed change | Do not establish invalid authoritative state |
| Recoverable engine failure | Preserve usability according to contracts |
| Unrecoverable instance failure | Prevent unsafe continuation |

An exclusive possession transfer must not leave the object simultaneously in the original container and player possession. A failed unlock attempt may intentionally trigger an authored consequence. These are examples of integrity and outcome semantics, not transaction or rollback mechanisms.

Approval: [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202).

DEV-00203 establishes independently initialized instance-owned placement, controlled inspection and mutation, coherent commitment and local integrity-status enforcement under the [State Architecture](STATE_ARCHITECTURE.md) and [State Contract](contracts/STATE_CONTRACT.md). Composition supplies applicable dependencies; DEV-00204 owns readiness and lifecycle, DEV-00205 coordinates eligible semantic requests and consequences, and DEV-00206 establishes observation and navigation. Structural state validity does not determine authored gameplay eligibility. Approval: [DEV-00203 Decision 5](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879470662).

DEV-00205 elaborates this responsibility allocation through delegated semantic coordination and interaction-wide lifecycle participation, separate consequence preparation and coherent state commitment, and structured outcomes with post-establishment scoped notifications. See the [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing) and [ADR-00029](decisions/ADR-00029_DELEGATED_INTERACTION_PARTICIPATION.md), [ADR-00030](decisions/ADR-00030_COHERENT_INTERACTION_OUTCOMES.md).

## Interface and Integrity Boundaries

The [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md) elaborates the common integration boundary, including applicable authored presentation data exposure and lifecycle access. Host converters are external consumers, not engine extensions; the portable engine is independent of their identities, implementations and presentation semantics. See the [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md), [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md) and [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Asterweave shall establish purpose-specific interface boundaries that preserve cohesive responsibilities, interface segregation, encapsulation, controlled collaboration and authoritative gameplay integrity.

Engine interfaces shall distinguish applicable public integration, first-party extension collaboration, internal component collaboration and private implementation responsibilities. Interface visibility and accessibility shall be established according to approved responsibilities and documented contracts rather than inferred solely from source organization or language-level exports.

Public engine interfaces shall expose supported engine capabilities to consuming applications without requiring dependence upon undocumented internal implementation details. First-party and independent consuming applications shall use the same applicable public engine contracts without privileged bypass.

Internal component interfaces shall support cohesive collaboration while minimizing unnecessary dependencies on unrelated behavior and implementation details. Private implementation details shall remain within the narrowest appropriate visibility boundary.

Interface abstractions and applicable design patterns shall be selected according to actual consumer responsibilities and demonstrated benefits. Public integration may utilize appropriate facade mechanisms without requiring a universal facade or a single physical public entry point.

Supported interfaces shall preserve applicable behavioral expectations, ownership boundaries and compatibility obligations. Changes affecting established interface contracts shall be evaluated according to applicable architectural and compatibility requirements.

Interface access to authoritative gameplay information shall preserve applicable encapsulation, reference ownership, instance isolation and state integrity. Interfaces shall not unintentionally expose mutable representations or other access paths that permit unauthorized modification of protected information.

Authoritative gameplay changes shall occur through applicable validated and authorized engine behavior. Public consumers, extensions and internal components shall not bypass established ownership, validation, coordination or consistency boundaries.

Engine interfaces shall validate applicable externally supplied information before relying upon it. Validation responsibilities shall retain authoritative ownership and appropriate reuse without assuming that first-party origin, prior processing or successful parsing independently establishes validity.

Engine components shall interpret authored game definitions as supported declarative data and shall not execute arbitrary authored executable code. Applicable supported operations and resource safeguards shall preserve established integrity and defensive coding requirements.

Event collaboration interfaces shall preserve applicable participant visibility, information ownership, instance isolation and behavioral contracts. Event publication, subscription or receipt shall not independently confer authority to access protected information or modify authoritative gameplay state.

Asterweave shall preserve the approved consumer-owned security and engine-owned integrity model. Asterweave protects the integrity of gameplay, not the security of the environment in which gameplay occurs.

Logical interface boundaries and encapsulation shall not be represented as a security sandbox or a guarantee of protection against hostile executable code within a shared execution environment. Applicable engine integrity and defensive coding obligations shall remain enforceable through supported engine behavior.

Interface and integrity boundaries shall preserve approved portability, offline operation, selective composition, interoperability, testability and zero third-party engine runtime dependency requirements.

This architecture shall not prescribe a mandatory interface framework, universal facade, centralized authorization system, role-based access-control mechanism, security sandbox, universal immutable representation, particular reference-protection mechanism or concrete public API signatures. Detailed interfaces and applicable integrity mechanisms shall be established through their responsible subsequent architecture and contracts.

### Interface Categories

| Category | Intended consumer and responsibility |
| --- | --- |
| Public integration | Hosts and applicable supporting applications |
| Extension collaboration | Participating first-party extensions and applicable core components |
| Internal component collaboration | Applicable engine collaborators |
| Private implementation | Owning implementation |

An interface may serve multiple categories where approved responsibilities and compatibility obligations permit. Creator playtesting uses the same applicable public contracts as independent hosts. Applicable development-time semantic debugging participates through documented execution integration capabilities; normal gameplay does not require Creator, a debugger or a Creator-specific dependency. The engine controls safe suspension and continuation, preserves authoritative state and does not grant privileged implementation access. See [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging) and [State Contract](contracts/STATE_CONTRACT.md#debugger-suspension-integrity). [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761). ECMAScript exports alone do not establish supported public API status.

| Capability | Host | Extension | Internal collaborator |
| --- | --- | --- | --- |
| Create or restart | Public contract | Applicable lifecycle participation | Applicable responsibilities |
| Gameplay request and query | Public contract | Extension contract | Internal contract |
| Rule evaluation and augmentation | No direct participation | Where supported | Where applicable |
| Notification | Where exposed | Where supported | Where applicable |
| Authoritative mutation | Controlled operations only | Controlled operations only | Controlled operations only |
| Unrelated private implementation or validation bypass | Prohibited | Prohibited | Prohibited |

Extension-specific interfaces are governed by the [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md). Scoped references, controlled methods, derived representations, snapshots and immutable values are illustrative protection mechanisms; none is universally required.

### Validation and Security Responsibilities

| Boundary | Applicable obligation |
| --- | --- |
| Public request | Validate input and operation conditions |
| Canonical definition | Establish authoritative validity before acceptance |
| Saved data | Validate compatibility and integrity |
| Extension participation | Establish dependencies and compatibility |
| Internal collaboration | Enforce behavioral preconditions and invariants |
| Authoritative mutation | Preserve ownership and consistency |
| Notification | Preserve applicable semantics and information boundaries |

Reuse authoritative validation at the responsible boundary; previous validation does not authorize unrelated operations. Host application and environment security, authentication, network security and physical storage remain consumer responsibilities. Engine responsibilities include safe interpretation, encapsulation, consistency, isolation and controlled gameplay behavior. The approved [System Architecture security boundary](SYSTEM_ARCHITECTURE.md#security-and-trust-boundaries) is a responsibility boundary, not a sandbox.

Approval: [DOC-00100 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499129017).

## Architectural Constraints and Invariants

The [System Architecture invariants](SYSTEM_ARCHITECTURE.md#architectural-constraints-and-invariants) and approved non-functional requirements continue to govern every applicable engine composition. The preceding sections establish how the engine preserves those invariants. The architecture specifies logical boundaries, not implementation structures or unsupported compatibility claims.

## Subsystem Architecture Responsibilities

| Story | Deferred responsibility |
| --- | --- |
| [DOC-00101](https://github.com/ja-sanborn/asterweave/issues/101) | Gameplay actions, rules, consequences, event semantics and ordering, outcomes and failures |
| [DOC-00102](https://github.com/ja-sanborn/asterweave/issues/102) | State representation, mutation, consistency, isolation, references, time/randomness, persistence, restart, restoration and state notifications |
| [DOC-00103](https://github.com/ja-sanborn/asterweave/issues/103) | Canonical definition acceptance, capability declarations, validation, normalization and loading — see [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md) and applicable contracts |
| [DOC-00104](https://github.com/ja-sanborn/asterweave/issues/104) | Authoring language, independent conversion and integrated loading — see [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md) and applicable contracts |
| [DOC-00105](https://github.com/ja-sanborn/asterweave/issues/105) | Public integration, lifecycle interfaces, operations, outcomes and host-facing notifications |
| [DOC-00106](https://github.com/ja-sanborn/asterweave/issues/106) | Explicit extension artifact selection, dependency resolution, release preparation and distribution boundaries |
| [DOC-00107](https://github.com/ja-sanborn/asterweave/issues/107) | Creator integration and playtesting lifecycle |

Detailed gameplay, state and public notification contracts remain deferred; no separate detailed event contract is established here. These references do not activate subsequent work or change dependencies.

Consolidation: [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847).

[ADR-00032](decisions/ADR-00032_MINIMAL_PUBLIC_ENGINE_INTEGRATION.md) elaborates the initial public boundary: a minimal versioned JSON-compatible contract, trusted engine-owned establishment, instance association and narrow authoritative query projections. Internal refactoring must retain supported contractual semantics; no universal dispatcher or public event bus is required.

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
- [State Architecture](STATE_ARCHITECTURE.md)
- [State Contract](contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md)
- [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md)
- [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [Product Glossary](../requirements/GLOSSARY.md)
- [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Modules and Encapsulation](../development/coding/MODULES_AND_ENCAPSULATION.md)
- [Defensive Coding and Security](../development/coding/DEFENSIVE_CODING.md)
- [ADR-00001 — Modular Engine-Centered System Architecture](decisions/ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00002 — Modular Core and Extension Architecture](decisions/ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md)
- [ADR-00003 — Event-Oriented Engine Collaboration](decisions/ADR-00003_EVENT_ORIENTED_ENGINE_COLLABORATION.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](decisions/ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005 — Declarative Gameplay Model](decisions/ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [Architecture](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [DOC-00100](https://github.com/ja-sanborn/asterweave/issues/100)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
