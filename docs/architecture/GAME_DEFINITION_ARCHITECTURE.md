# Game Definition Architecture

This document describes approved foundational game definition architecture, not implemented or verified capabilities. The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md) and [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md) establish the normative obligations. The [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md) and [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) govern product scope and constraints. Existing system, engine, gameplay and state architecture retain their authority.

## Contents

- [Architectural Principles](#architectural-principles)
- [Canonical Game Definition Model](#canonical-game-definition-model)
- [Declarative Rules and Expressions](#declarative-rules-and-expressions)
- [Capability Declarations](#capability-declarations)
- [Validation Architecture](#validation-architecture)
- [Definition Evolution and Compatibility](#definition-evolution-and-compatibility)
- [Unified Game Definition Loading](#unified-game-definition-loading)
- [Diagnostics and Trust Boundaries](#diagnostics-and-trust-boundaries)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Architectural Principles

Canonical JSON is the shared semantic authority. Authoring abstraction belongs outside the engine; supported gameplay behavior is interpreted as data, not arbitrary authored code. Authored definition and authoritative mutable gameplay state are distinct. The engine consumes the validated canonical JSON-compatible object directly; supplementary indexes and caches do not replace it. See [canonical model and invariants](contracts/GAME_DEFINITION_CONTRACT.md#canonical-model-and-invariants).

Approval: [DOC-00103 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504488299).

## Canonical Game Definition Model

Canonical JSON includes the sole authoritative authored configuration, including extensible presentation data. The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration) establishes the generic presentation-data boundary, preservation and strict gameplay validation. The portable engine does not interpret host-specific presentation semantics; [host converters](contracts/PRESENTATION_CONTRACT.md#host-converter-responsibilities) do. See [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Content, entities, relationships, rules, conditions, consequences, configuration and initial conditions express game-specific behavior through supported capabilities. Independently identifiable authored elements are distinct definition objects. A location, character and key may each be an object with its own identity; the key's initial location is authored, and its current location belongs to state. This is a graph-like relational model without a required generic node/edge framework, class hierarchy or physical storage arrangement. Embedded values do not all require identities. See [definition objects, identities and relationships](contracts/GAME_DEFINITION_CONTRACT.md#definition-objects-identities-and-relationships).

The initial canonical model organizes independently identifiable objects in one collection, with explicit compatible roles and role-scoped configuration. Authored definition-only properties, initial mutable conditions and presentation information have distinct responsibilities. The [foundational canonical structure](contracts/GAME_DEFINITION_CONTRACT.md#foundational-canonical-structure) and [identity and reference conventions](contracts/GAME_DEFINITION_CONTRACT.md#identity-and-reference-conventions) establish the normative fields and semantics. Directly constructed in-memory definitions are the canonical data, not a separate translated model.

Foundational operations provide reusable object access, identity lookup, role membership, role selection and explicit reference resolution under the [canonical model and invariants](contracts/GAME_DEFINITION_CONTRACT.md#canonical-model-and-invariants). The canonical data remains authoritative; derived information is supplementary. No class hierarchy or specific implementation mechanism is required.

Approval: [DEV-00200 approved design baseline](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755253411).

Approval: [DOC-00103 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504580862).

## Declarative Rules and Expressions

Rules govern behavior, conditions evaluate criteria, expressions represent values or supported evaluations, operators describe supported operations and operands supply information. Effects describe supported operations; consequences and outcomes retain the semantics established in the [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md). Compound expressions may refer to authored definitions, state and applicable interaction context without independently mutating state during condition evaluation. Authoring-language syntax converges on canonical semantics rather than becoming executable engine input. See [declarative rules and expressions](contracts/GAME_DEFINITION_CONTRACT.md#declarative-rules-and-expressions).

Approval: [DOC-00103 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504614813).

## Capability Declarations

Explicit canonical declarations identify required core and first-party extension capabilities. Authoring tools may assist in producing them; validation detects missing requirements rather than silently enabling undeclared authored functionality. Dependency resolution for declared capabilities is distinct from author-intent inference. Composition maps supported semantic requirements to applicable runtime components, preserving controlled participation and independent core usability. Game preparation validates declared requirements against explicitly selected compatible release artifacts rather than selecting individual core source modules. See [capability declarations](contracts/GAME_DEFINITION_CONTRACT.md#capability-declarations) and [Engine Architecture](ENGINE_ARCHITECTURE.md#dependency-and-composition-model).

Approval: [DOC-00103 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504712939).

## Validation Architecture

Coordinated domain-specific validation establishes authoritative validity, with shared rules and responsible core and extension participation. Structure, identity, references, semantics, declared capabilities, compatibility and integrity are complementary responsibilities. Supporting tools reuse applicable authoritative validation; prior processing does not waive acceptance obligations. No fixed validation sequence or library is established. See [authoritative validation](contracts/GAME_DEFINITION_CONTRACT.md#authoritative-validation).

Approval: [DOC-00103 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504737591).

## Definition Evolution and Compatibility

Game identity, game revision, canonical format, engine and extension versions, and saved-game format have distinct responsibilities. Compatible interpretation preserves gameplay semantics; matching versions alone is insufficient. The definition supplies association information, while the [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md#compatibility-and-definition-association) governs restoration and baseline compatibility. No indefinite historical support or automated migration is required. See [versioning and compatibility](contracts/GAME_DEFINITION_CONTRACT.md#versioning-and-compatibility).

Approval: [DOC-00103 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504760945).

## Unified Game Definition Loading

| Supplied representation | Applicable normalization responsibility |
| --- | --- |
| Plain JSON | Bounded standalone recovery with native JSON parsing, duplicate-name and recoverable numeric fidelity checks; see the [Plain JSON Loading Contract](contracts/PLAIN_JSON_LOADING_CONTRACT.md). |
| Custom declarative authoring language | Use the authoritative converter. |
| Encrypted game definition | Decrypt and recover canonical data. |

```text
Plain JSON ---------> Applicable recovery ------+
Authoring language -> Authoritative converter ---+--> Canonical object
Encrypted JSON -----> Applicable decryption -----+         |
                                                           v
                                            Applicable validation
                                                           |
                                                           v
                                            Engine definition acceptance
```

These are logical obligations, not a required physical pipeline or validation placement. Already materialized canonical objects can be submitted directly for applicable acceptance; they are not a fourth format. Only relevant normalization capabilities are required. Physical retrieval, conversion and decryption stay outside the portable engine. Language-based loading invokes the authoritative converter without requiring prior manual conversion, as elaborated in [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md#integrated-game-loading) and the [Conversion Contract](contracts/CONVERSION_CONTRACT.md#independent-conversion-and-integration). The standalone Build Tool and Creator remain separately governed; saved-game restoration is distinct. See [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md) for preparation and [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md) for recovery availability. See [unified loading and normalization](contracts/GAME_DEFINITION_LOADING_CONTRACT.md#unified-loading-and-normalization).

Approval: [DOC-00103 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504792190).

## Diagnostics and Trust Boundaries

Structured diagnostic semantics distinguish failed identification, parsing, conversion, decryption, validation, compatibility, resource and operational responsibilities. Authors, supporting tools and hosts consume appropriate information without prescribing its presentation or error schema. Failed processing cannot establish invalid gameplay state. Asterweave protects the integrity of gameplay, not the security of the environment in which gameplay occurs. Encryption is not a trust or confidentiality guarantee. See [failures and diagnostics](contracts/GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics), [definition acceptance and integrity](contracts/GAME_DEFINITION_CONTRACT.md#definition-acceptance-and-integrity) and [System Architecture](SYSTEM_ARCHITECTURE.md#security-and-trust-boundaries).

Approval: [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172).

## Architectural Boundaries and Deferrals

The foundational model's fields, identities, relationships, capability declarations, format compatibility and integrity requirements are established by the Game Definition Contract. Additional gameplay schemas, class models, expression operators, grammar, conversion algorithms, composition and validation mechanisms, additional diagnostic schemas and resource limits beyond the approved initial acceptance and plain JSON safeguards, further versioning and migration mechanisms, cryptographic mechanisms and physical component organization remain subsequent design or implementation responsibilities.

[DEV-00200](https://github.com/ja-sanborn/asterweave/issues/200) establishes canonical representation, nonmutating model operations, representative in-memory definitions, automated verification and ownership expectations. [DEV-00201](https://github.com/ja-sanborn/asterweave/issues/201) establishes composition. [DEV-00202](https://github.com/ja-sanborn/asterweave/issues/202) establishes authoritative validation, including role compatibility, property and initial-condition validity, identifier uniqueness, reference integrity, capability and format compatibility, and accepted-definition protection. [DEV-00203](https://github.com/ja-sanborn/asterweave/issues/203) establishes authoritative mutable state initialization and isolation. [DEV-00206](https://github.com/ja-sanborn/asterweave/issues/206) establishes Look and Move gameplay behavior and extends authoritative canonical acceptance with the bounded initial exploration configuration and conditional placed-player requirement specified by the [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md#initial-exploration-configuration). Description selection, disclosure and navigation remain domain responsibilities, not a second definition model or normalization process. [DEV-00208](https://github.com/ja-sanborn/asterweave/issues/208) establishes the initial standalone serialized JSON recovery design, including the distinct normalization outcomes and representation-specific safeguards in the [Plain JSON Loading Contract](contracts/PLAIN_JSON_LOADING_CONTRACT.md). Each responsible story verifies its applicable integrity guarantees. These allocations describe approved development responsibilities, not completed behavior or implementation authorization.

Approval: [DEV-00200 Decisions 1.6](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7750646101) and [5.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755235421); [consolidated baseline](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755253411). No separate loading architecture, arbitrary scripting environment or saved-game restoration mechanism is established here. The verification expectations in the two contracts are for subsequent authorized implementation. [DOC-00104](https://github.com/ja-sanborn/asterweave/issues/104) establishes the [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md); [DOC-00105](https://github.com/ja-sanborn/asterweave/issues/105) addresses downstream integration design; [DOC-00106](https://github.com/ja-sanborn/asterweave/issues/106) addresses build and distribution. These references confer no activation or implementation authority.

Approval: [DOC-00103 Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567).

Approval: [DOC-00103 Decision 1.10](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504930934).

## Related Documentation

- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](contracts/CONVERSION_CONTRACT.md)
- [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md)
- [State Architecture](STATE_ARCHITECTURE.md)
- [ADR-00009](decisions/ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md)
- [ADR-00010](decisions/ADR-00010_COORDINATED_GAME_DEFINITION_VALIDATION.md)
- [ADR-00011](decisions/ADR-00011_INDEPENDENT_GAME_DEFINITION_VERSIONING_AND_COMPATIBILITY.md)
- [ADR-00012](decisions/ADR-00012_UNIFIED_GAME_DEFINITION_LOADING_AND_NORMALIZATION.md)
- [Product Glossary](../requirements/GLOSSARY.md)
- [Architecture](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [DOC-00103](https://github.com/ja-sanborn/asterweave/issues/103)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
