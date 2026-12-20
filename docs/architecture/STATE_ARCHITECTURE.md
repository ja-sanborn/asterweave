# Asterweave State Architecture

## Purpose and Authority

This document establishes the approved foundational state and persistence architecture, elaborating the [Engine Architecture](ENGINE_ARCHITECTURE.md) and [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md) under approved product requirements. The [State Contract](contracts/STATE_CONTRACT.md) and [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md) govern applicable normative behavior. Approved architecture does not establish implementation, verification, compatibility support or release availability.

## Contents

- [State Model and Authoritative Ownership](#state-model-and-authoritative-ownership)
- [State Inspection, Access and Mutation](#state-inspection-access-and-mutation)
- [Consistency and Failure Integrity](#consistency-and-failure-integrity)
- [Instance Lifecycle and Isolation](#instance-lifecycle-and-isolation)
- [Randomness, Time and Reproducibility](#randomness-time-and-reproducibility)
- [Saved-Game Architecture](#saved-game-architecture)
- [Restoration and Persistence Responsibilities](#restoration-and-persistence-responsibilities)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## State Model and Authoritative Ownership

Authored presentation configuration belongs to the canonical definition; host presentation state and metadata remain outside authoritative gameplay state. Host converter interpretation does not establish state mutation authority. Applicable integration and reconciliation obligations are governed by the [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md) and [Presentation Contract](contracts/PRESENTATION_CONTRACT.md). See [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Logical information categories describe responsibilities, not separate classes, modules, stores or JSON structures. One authoritative source of gameplay truth per instance does not require one physical state object. An inventory listing does not independently establish possession. Extension-specific gameplay information remains engine-owned.

| Information category | Responsibility | Illustrative examples |
| --- | --- | --- |
| Authored definition | Establishes game content and rules | Entity definitions, initial conditions, authored rules |
| Authoritative gameplay state | Establishes current gameplay truth | Location, possession, mutable properties, variables, progression |
| Derived information | Represents information calculated from authoritative sources | Available exits, inventory listings, calculated conditions |
| Transient processing information | Supports internal engine operations | Temporary evaluation results, intermediate calculations |
| Saved-game representation | Represents gameplay state for restoration | Portable JSON saved data |
| Host-managed information | Supports external application responsibilities | Presentation preferences, window layout, save-slot metadata |

The state architecture shall distinguish authored game definitions, authoritative gameplay state, derived information, transient processing information, saved-game representations and host-managed information according to their respective responsibilities.

Authoritative gameplay state shall constitute the unified logical representation of the current gameplay conditions of an individual game instance.

Authoritative gameplay state may be distributed among cohesive engine components with explicitly established ownership responsibilities.

The conceptual state model shall accommodate applicable core and first-party extension capabilities without establishing competing authoritative state models.

The engine shall establish initial gameplay state from applicable validated authored definitions and initial conditions without modifying those definitions through gameplay.

Derived information and transient processing information shall remain distinct in responsibility from the authoritative information they represent or process.

Saved-game representations shall remain distinct from live authoritative gameplay state and participate in its reestablishment through approved restoration behavior.

Host-managed information shall remain outside authoritative gameplay state unless supplied to the engine through applicable approved interaction or integration contracts and accepted as authoritative through controlled engine behavior.

Approval: [DOC-00102 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501077680).

### Initial authoritative placement

DEV-00203 establishes entity-centric authoritative placement keyed by canonical entity identity. Applicable player, character, object and container placement derives from accepted `initialConditions.locationId`; permitted absence stays absent. Player location and location membership are obtained from the same instance-owned facts, with presence derived. No general state store or mandatory spatial hierarchy follows. Authored properties (including material), possession, containment and other gameplay properties remain outside this increment.

Approval: [DEV-00203 Decision 1](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879371256); [DEV-00203 Decision 6](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879484025). See [ADR-00026](decisions/ADR-00026_ENTITY_CENTRIC_AUTHORITATIVE_STATE_OWNERSHIP.md).

## State Inspection, Access and Mutation

Inspection, evaluation, mutation and notifications have different semantic purposes. An authored examine action may reveal a clue and update progression, whereas pure inspection does not. Components expose supported behavior and information rather than uncontrolled mutable access. Authorization concerns permitted engine behavior and authored rules, not authentication or role-based access control. Encapsulation does not guarantee isolation from hostile executable code sharing the execution environment.

The state architecture shall distinguish inspection, evaluation and authorized mutation according to their semantic responsibilities.

Engine components shall provide controlled access to applicable authoritative gameplay information while preserving their established ownership and encapsulation responsibilities.

Authoritative gameplay mutation shall occur through supported engine behavior associated with applicable gameplay, domain, coordination or lifecycle responsibilities.

Cross-component state interactions shall respect established ownership boundaries and utilize applicable documented collaboration contracts.

State access and mutation boundaries shall apply consistently to core components, first-party extensions and host applications according to their respective responsibilities.

State protection shall prevent unintended or unauthorized changes through supported interfaces without requiring a universal access service, centralized mutation controller or particular state protection mechanism.

Approval: [DOC-00102 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501113245).

For the initial state capability, expose separate purpose-specific inspection and mutation interfaces via explicit dependencies. Keep mutable placement private; structured inspection results are immutable and detached, including nested information. The state owner checks structural validity rather than authored action eligibility. A notification does not grant either capability. Approval: [DEV-00203 Decision 2](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879405496).

## Consistency and Failure Integrity

Applicable invariants include ownership, valid identities and references, consistent relationships, value constraints, progression, isolation and extension integrity. Logical atomicity concerns interdependent changes, not a universal transaction for all actions and notifications. An exclusive possession transfer must not establish simultaneous possession by both original container and player. Explicitly supported multi-stage outcomes may remain valid. Recoverable failures preserve or reestablish validity; unrecoverable integrity failures prevent unsafe continuation. See [ADR-00006](decisions/ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md).

The state architecture shall preserve applicable state invariants across authoritative gameplay properties, entities, relationships, progression information and participating engine components.

Engine components shall maintain applicable local state invariants and participate in coordinated preservation of invariants that span multiple authoritative ownership responsibilities.

Coordinated gameplay behavior shall establish coherent authoritative outcomes without requiring centralized physical state ownership.

Interdependent authoritative state changes shall be treated as logically atomic units wherever their independent establishment would violate applicable gameplay semantics or state invariants.

The state architecture shall distinguish authorized gameplay outcomes, operation failures and subsequent notification or external integration failures according to their respective effects on authoritative state.

Failure containment shall preserve applicable authoritative state integrity, game instance isolation and continued usability where recovery is supported.

Consistency and failure-integrity guarantees shall remain independent of any particular transaction, rollback, state-copying or concurrency implementation.

Approval: [DOC-00102 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501151525).

The initial implementation privately validates and prepares interdependent placement changes before commitment. Reject interfering or reentrant mutation during preparation and commitment; invoke no external integration or notification subscribers within that boundary. Affected-state preparation is sufficient; no general transaction manager or complete state copying is required. Distinguish normal recoverable rejection from loss of established integrity. The affected owner rejects normal gameplay inspection and mutation when integrity cannot be established, retaining controlled diagnostic status; other states remain unaffected. Subsequent notification failure does not invalidate committed state. See [ADR-00027](decisions/ADR-00027_PREPARED_STATE_COMMITMENT_AND_FAILURE_INTEGRITY.md). Approval: [DEV-00203 Decision 3](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879432595); [DEV-00203 Decision 4](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879443165).

## Instance Lifecycle and Isolation

Creation establishes applicable state, readiness satisfies initialization prerequisites, gameplay operates on authoritative state, restart reestablishes initial conditions, conclusion ends applicable active participation and release relinquishes unnecessary resources. These are logical responsibilities, not mandatory sequential transitions. Saving is not inherently a lifecycle transition. The [Engine Architecture](ENGINE_ARCHITECTURE.md#engine-lifecycle) governs engine-wide lifecycle; restoration has its own acceptance boundary.

| Resource | Ownership boundary |
| --- | --- |
| Reusable engine code | Shareable |
| Protected authored definitions | Shareable |
| Stateless functionality | Shareable |
| Immutable compatible configuration | Shareable |
| Authoritative gameplay state | Instance-specific |
| Mutable extension gameplay state | Instance-specific |
| Gameplay-affecting random and time state | Instance-specific |
| Gameplay event subscriptions | Logically instance-scoped |
| Derived mutable information and caches | Explicitly scoped and isolated |
| Temporary processing information | Appropriately operation-scoped |
| Player sessions and presentation | Host-managed |

Shared resources may include a dispatcher if participation remains isolated. Separate physical engine objects or dispatchers are not mandated. Restart need not preserve or replace the same internal object and does not guarantee identical future random outcomes.

The state architecture shall distinguish the lifecycle of authoritative gameplay state from engine composition, host application lifecycle and player session management.

Each game instance shall maintain its own authoritative gameplay state and applicable instance-specific runtime responsibilities.

Engine resources may be shared among independent game instances where their ownership, protection and behavior preserve applicable instance isolation and lifecycle integrity.

State initialization and readiness shall establish valid gameplay conditions and satisfy applicable state-management and participating capability requirements before gameplay execution is permitted.

Restart shall reestablish applicable authored initial gameplay conditions through controlled lifecycle behavior without unintentionally retaining state from the preceding gameplay execution.

Authored game completion, game instance conclusion and resource release shall remain distinct responsibilities.

State lifecycle operations shall preserve applicable ownership, encapsulation, consistency, failure containment and resource-management requirements.

Instance lifecycle and isolation guarantees shall remain independent of particular engine object structures, resource-sharing mechanisms or lifecycle state-machine implementations.

Approval: [DOC-00102 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501183832).

The initial authoritative state capability initializes from accepted definitions independently of readiness, restart, conclusion and release. DEV-00204 coordinates lifecycle; DEV-00205 evaluates semantic requests and consequences; DEV-00206 provides concrete observation, traversal and disclosure. State operations enforce structural invariants, not gameplay eligibility. Approval: [DEV-00203 Decision 5](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879470662).

## Randomness, Time and Reproducibility

Equivalent authoritative outcomes do not imply identical memory addresses, diagnostics, presentation or execution duration. Intentional randomness remains supported; presentation-only randomness is external. A seed alone may not preserve random continuation. Interaction-based, simulated, explicit elapsed-time and environmental-time models are illustrative, not mandatory capabilities. See [ADR-00007](decisions/ADR-00007_CONTROLLED_RANDOMNESS_TIME_AND_SEMANTIC_DETERMINISM.md).

| Time concept | Responsibility |
| --- | --- |
| Gameplay time | Time represented or interpreted through supported gameplay semantics |
| Interaction progression | Gameplay advancement associated with applicable interactions |
| Environmental time | Real-world time supplied by the execution environment |
| Execution duration | Time consumed by internal processing |
| Presentation timing | Host-controlled interface and presentation behavior |

The state architecture shall preserve controlled semantic determinism under equivalent applicable gameplay conditions while permitting intentional gameplay variation.

Gameplay-affecting randomness shall participate through controlled engine responsibilities and documented gameplay semantics.

Applicable gameplay-affecting random progression information shall belong to the authoritative state of the individual game instance.

The state architecture shall distinguish gameplay time from environmental time, execution duration and presentation timing.

Applicable time-dependent gameplay behavior shall operate through documented authoritative semantics and controlled inputs.

Gameplay-affecting random and time state shall participate in applicable initialization, restart, consistency, isolation, persistence and restoration responsibilities.

First-party extensions shall preserve applicable randomness, time and reproducibility guarantees through established engine collaboration boundaries.

Reproducibility guarantees shall remain independent of particular random-number algorithms, clock representations, scheduling mechanisms or execution models.

Approval: [DOC-00102 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501218733).

## Saved-Game Architecture

The engine produces and interprets canonical JSON saved information; physical storage belongs outside it. The representation is not direct serialization of runtime implementation objects. Logical categories and exclusions are governed by the [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md). Compatibility concerns representation, definition, capabilities, extension participation and preservation of gameplay semantics, not merely version labels or JSON syntax. See [ADR-00008](decisions/ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md).

Asterweave shall maintain an explicit portable saved-game representation distinct from its internal authoritative gameplay state representation.

JSON shall constitute the canonical saved-game data format independently of physical storage technologies, host applications and compatible execution environments.

Saved-game representations shall preserve sufficient applicable gameplay information to support restoration of the represented gameplay conditions and continuation behavior.

Saved-game architecture shall distinguish persistent gameplay information from reconstructible derived information, transient processing information and host-managed information.

Saved-game representations shall contain or identify applicable game definition, representation, engine capability and extension compatibility requirements.

First-party extension gameplay information shall participate in the authoritative saved-game architecture without establishing competing persistence authority.

Saved-game compatibility shall be determined according to applicable representation, definition, capability and gameplay semantics rather than physical storage technology or host identity.

Saved-game representation and compatibility responsibilities shall remain independent of particular internal data structures, serialization implementations or storage mechanisms.

Approval: [DOC-00102 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501291764).

## Restoration and Persistence Responsibilities

Differential persistence compares current authoritative conditions with reconstructible authored defaults, not historical mutations or previous saves. An initially locked door is omitted when locked, saved as unlocked when changed, and omitted again after relocking to its default. Necessary compatibility and continuation information is additional. Restoration reconstructs the selected saved condition from its compatible baseline, not by merging changes into current live state. Validation and reconstruction are logical responsibilities, not a mandated processing pipeline or temporary store. Engine production and host storage success are distinct outcomes.

Saved gameplay state shall adopt differential persistence relative to applicable authored initial or default gameplay conditions, omitting unchanged default information.

Differential saved-game representations shall preserve sufficient applicable differences and continuation information to reconstruct the gameplay conditions they represent.

Restoration shall establish gameplay state using an applicable compatible baseline and validated saved-game information rather than treating the current mutable state of an existing instance as the restoration baseline.

The restoration architecture shall distinguish externally supplied saved-game information, reconstructed gameplay information and accepted authoritative gameplay state.

Restoration shall establish authoritative gameplay state only through controlled behavior that satisfies applicable validation, compatibility, ownership, isolation and consistency requirements.

Saved-game production and restoration shall distinguish gameplay persistence responsibilities from host-managed physical storage and retrieval responsibilities.

First-party extensions shall participate in applicable differential persistence, validation, reconstruction and restoration responsibilities through established engine contracts.

Persistence and restoration failures shall preserve applicable authoritative state integrity and instance isolation while communicating interpretable outcomes.

Differential persistence and restoration guarantees shall remain independent of particular serialization algorithms, reconstruction mechanisms, temporary state representations or physical storage technologies.

Approval: [DOC-00102 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501340840).

## Architectural Boundaries and Deferrals

No centralized state store, immutable state architecture, event sourcing, CQRS, entity-component system, object hierarchy, class structure, generic state access API, state-management pattern, universal transaction or rollback framework, compensating operations, locking, concurrency or event-queue mechanism is established. JavaScript private fields, accessors, proxies, defensive copies, protected views and immutable data structures remain implementation choices. Instance identifiers, lifecycle state machines, factories, dependency injection, object pooling, reference counting, garbage-collection timing and asynchronous lifecycle mechanisms remain subsequent design. No mandatory concurrent execution, multiplayer, pause/resume or automatic crash recovery is established.

Random-number algorithms, seed and stream formats, clock units, epochs, turn counters, scheduling and injection interfaces remain deferred. Complete replay, operation histories and time-travel debugging are deferred. Differential persistence is approved, while concrete delta encoding, change tracking versus comparison, reconstruction algorithms, deletion markers and runtime entity representations remain deferred. Exact saved-game schemas, compatibility fingerprints and version identifiers, migration frameworks, file extensions, compression, encryption, digital signatures, physical storage technologies, save-slot management and automatic checkpoint systems are not prescribed. No quantified performance improvement, indefinite backward compatibility, anti-cheat or cryptographic security guarantee is established.

The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md) governs game definition structures and applicable rule/expression representations under [DOC-00103](https://github.com/ja-sanborn/asterweave/issues/103); [DOC-00105](https://github.com/ja-sanborn/asterweave/issues/105) governs public integration interfaces and host notifications. No subsequent work is activated by these references.

## Related Documentation

- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md)
- [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [State Contract](contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md)
- [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md)
- [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [Defensive Coding and Security](../development/coding/DEFENSIVE_CODING.md)
- [ADR-00004](decisions/ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005](decisions/ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00006](decisions/ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md)
- [ADR-00007](decisions/ADR-00007_CONTROLLED_RANDOMNESS_TIME_AND_SEMANTIC_DETERMINISM.md)
- [ADR-00008](decisions/ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md)
- [DOC-00102](https://github.com/ja-sanborn/asterweave/issues/102)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
