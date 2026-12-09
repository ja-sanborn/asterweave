# Asterweave Engine Extension Contract

## Purpose and Applicability

This normative foundational contract establishes obligations for optional first-party engine extensions and their applicable core collaborators. The [Engine Architecture](../ENGINE_ARCHITECTURE.md) governs engine-wide organization and semantics; this contract governs extension-specific participation. It does not establish a third-party ecosystem, concrete APIs, event payloads, schemas, dispatcher, registration implementation or supported extension inventory. The approved functional and non-functional requirements and applicable engineering standards remain authoritative for their subjects.

## Contents

- [Extension Identity and Capabilities](#extension-identity-and-capabilities)
- [Dependencies and Compatibility](#dependencies-and-compatibility)
- [Registration and Composition](#registration-and-composition)
- [Collaboration and Augmentation](#collaboration-and-augmentation)
- [Event Participation](#event-participation)
- [Lifecycle Participation](#lifecycle-participation)
- [State and Persistence](#state-and-persistence)
- [Interface and Integrity](#interface-and-integrity)
- [Conflicts and Failures](#conflicts-and-failures)
- [Conformance Expectations](#conformance-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Extension Identity and Capabilities

First-party extensions shall augment supported engine capabilities through documented contracts. Extensions shall remain components of the Asterweave engine and conform to applicable engine architectural, portability, security, integrity and dependency requirements.

First-party extensions shall have identifiable identities, provided capabilities, required dependencies and applicable compatibility expectations. Applicable lifecycle, validation, state-management and persistence obligations shall be established through their responsible contracts.

Extension identity distinguishes a participant; provided capabilities identify contributed functionality; required capabilities identify necessary core and extension functionality. Compatibility and collaboration expectations, lifecycle, state/persistence and validation obligations must be identifiable where applicable. An extension may provide multiple capabilities; identity and capability need not correspond one-to-one. No manifest representation or versioning scheme is established.

Logical extension responsibilities include additional supported mechanics, world concepts and relationships, narrative and progression capabilities, applicable gameplay information and persistence, collaboration through approved contracts and applicable extension-specific validation. These are responsibility boundaries, not approval of a particular capability.

Approval: [DOC-00100 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498720412) and [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320).

## Dependencies and Compatibility

First-party extensions may depend upon applicable core functionality and explicitly identified compatible first-party extensions. Extension dependencies shall not compromise independent core usability, selective composition, authoritative behavior or applicable portability and integrity requirements. Applicable release identity, provided capabilities, dependencies, compatibility and integrity information for separately minified extension artifacts are governed by the [Build Tool Contract](BUILD_TOOL_CONTRACT.md). Physical inclusion of selected extensions and necessary dependencies does not independently authorize runtime participation or undeclared gameplay.

First-party extensions may collaborate with applicable core components and other explicitly identified first-party extensions according to approved dependency and interface boundaries. Event-mediated collaboration shall not conceal mandatory dependencies.

The engine-wide dependency and readiness rules are established in [Dependency and Composition Model](../ENGINE_ARCHITECTURE.md#dependency-and-composition-model). An undeclared extension dependency is prohibited. An optional extension must not become a mandatory dependency of the independently usable core.

Approval: [DOC-00100 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498841755) and [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320).

## Registration and Composition

Extension participation and applicable event subscriptions shall be established through explicit registration, composition or equivalent controlled mechanisms. Required capabilities and participation constraints shall be satisfied before the affected game instance is represented as ready for gameplay.

Explicit registration or equivalent composition establishes selected participants, their capabilities, dependencies, compatibility and collaboration boundaries before readiness. It need not involve a dedicated registry or runtime registration function. No discovery or exact initialization sequence is prescribed.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320).

## Collaboration and Augmentation

Extensions shall reuse authoritative core and applicable extension functionality rather than establish competing implementations of shared gameplay behavior. Extensions shall respect authoritative gameplay state ownership and shall not bypass established validation, lifecycle or coordination boundaries.

Extensions shall introduce and augment supported engine behavior through applicable approved contracts without requiring unnecessary modification of existing engine components. Apply the reuse and validation, lifecycle and coordination boundaries established above; extensions shall not bypass established integrity boundaries.

Augmentation, substitution and event participation shall preserve applicable behavioral contracts and authoritative engine invariants. Substitution shall occur only through explicitly supported contracts. Arbitrary replacement, monkey-patching and unauthorized modification of private implementations shall not constitute supported extension mechanisms.

Extensions may introduce additional supported actions, world or narrative capabilities, authored rule capabilities and applicable validation only through approved contracts. Supported augmentation and explicitly permitted substitution must preserve authoritative shared semantics. Arbitrary core replacement, private-state mutation, monkey-patching and bypassing invariants are not supported. See [Gameplay Coordination and State Ownership](../ENGINE_ARCHITECTURE.md#gameplay-coordination-and-state-ownership) for the engine-wide mutation boundaries.

Approval: [DOC-00100 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498720412) and [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320).

## Event Participation

The engine-wide event collaboration preference and semantic obligations are specified in [Extension Collaboration](../ENGINE_ARCHITECTURE.md#extension-collaboration); event visibility and authority are specified in [Interface and Integrity Boundaries](../ENGINE_ARCHITECTURE.md#interface-and-integrity-boundaries). Extensions establish applicable subscriptions through the controlled participation mechanism in [Registration and Composition](#registration-and-composition). Applicable contracts determine event semantics, participation, ordering, reentrancy, failure handling and subscription lifecycle. A notification is not independent authority for protected information access or mutation. Reactions that change gameplay participate through authorized behavior. Event participation must not conceal dependencies or compromise isolation. Specific event types, payloads and dispatch mechanisms are deferred.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320), [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202) and [DOC-00100 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499129017).

## Lifecycle Participation

Extensions and their event subscriptions shall participate in applicable engine and game instance lifecycle responsibilities, preserve failure containment and release resources according to established lifecycle obligations.

Follow [Engine Lifecycle](../ENGINE_ARCHITECTURE.md#engine-lifecycle) for readiness, lifecycle scopes, restart, restoration, conclusion and release, including cleanup of obsolete subscriptions and applicable resources. Extension initialization failures must not establish invalid ready instances.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320) and [DOC-00100 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499010640).

## State and Persistence

Extension-specific authoritative gameplay information shall participate in applicable engine-owned state-management, instance-isolation and persistence contracts. Extensions shall not establish competing authoritative gameplay state or independently bypass controlled mutation boundaries.

Extension identity and capabilities are composition information; immutable configuration is applicable definition or composition information; mutable gameplay information belongs to authoritative engine state; derived caches and temporary processing information are controlled implementation details. Applicable persistent gameplay information must participate in the saved-game contract. See [Gameplay Coordination and State Ownership](../ENGINE_ARCHITECTURE.md#gameplay-coordination-and-state-ownership) and [Engine Lifecycle](../ENGINE_ARCHITECTURE.md#engine-lifecycle). No independent authoritative state or concrete saved-data representation is established.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320) and [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202).

## Interface and Integrity

First-party extensions shall participate through applicable approved extension and collaboration interfaces that expose only the responsibilities necessary for supported augmentation, coordination, validation, state participation, lifecycle and event collaboration.

Apply [Interface and Integrity Boundaries](../ENGINE_ARCHITECTURE.md#interface-and-integrity-boundaries), including applicable reference ownership, validation, safe declarative interpretation and consumer-owned security with engine-owned integrity. Extension interfaces grant only applicable participation under approved contracts, not unrestricted access or privilege over protected data. The core and extensions remain subject to approved portability, offline operation and zero third-party runtime dependency requirements.

Approval: [DOC-00100 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499129017).

## Conflicts and Failures

Multiple participating extensions shall preserve compatible and predictable gameplay behavior. Ambiguous identities, incompatible capabilities and unresolved collaboration conflicts shall prevent establishment of an invalid composition or game instance.

| Situation | Applicable disposition |
| --- | --- |
| Duplicate or ambiguous identity | Reject ambiguous participation |
| Conflicting implementations | Resolve only through an approved composition contract; otherwise reject |
| Missing dependency | Apply the engine readiness rules |
| Multiple compatible augmentations | Permit according to documented semantics |
| Incompatible augmentations | Reject affected composition |
| Order-dependent behavior | Require defined ordering semantics |
| Initialization failure | Do not establish invalid readiness |
| Operation failure | Preserve applicable integrity and containment |

No universal priority mechanism is established. Follow [Extension Collaboration](../ENGINE_ARCHITECTURE.md#extension-collaboration) and [Gameplay Coordination and State Ownership](../ENGINE_ARCHITECTURE.md#gameplay-coordination-and-state-ownership) for engine-wide ordering, notification and failure obligations.

Approval: [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320) and [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202).

## Conformance Expectations

Subsequent authorized implementation verification is to demonstrate applicable independent core usability, inclusion and exclusion of extensions, dependency satisfaction, compatible participation, augmentation and reuse, predictable event collaboration, instance isolation, controlled mutation, persistence, failure containment and lifecycle resource release under the governing requirements. Conformance evidence belongs to applicable development records; approved contract text is not evidence of implementation or verification. Detailed mechanisms and contracts remain allocated to the subsequent stories identified in [Subsystem Architecture Responsibilities](../ENGINE_ARCHITECTURE.md#subsystem-architecture-responsibilities).

Consolidation: [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847).

## Related Documentation

- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [System Architecture](../SYSTEM_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Defensive Coding and Security](../../development/coding/DEFENSIVE_CODING.md)
- [ADR-00002](../decisions/ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md)
- [ADR-00003](../decisions/ADR-00003_EVENT_ORIENTED_ENGINE_COLLABORATION.md)
- [ADR-00004](../decisions/ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [Technical Contracts](README.md)
- [DOC-00100](https://github.com/ja-sanborn/asterweave/issues/100)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
