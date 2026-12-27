# Asterweave Gameplay Architecture

## Contents

- [Purpose and Authority](#purpose-and-authority)
- [Architectural Principles](#architectural-principles)
- [Unified Gameplay Interaction](#unified-gameplay-interaction)
- [Game World and Entity Semantics](#game-world-and-entity-semantics)
- [Gameplay Actions and Coordination](#gameplay-actions-and-coordination)
- [Authored Rules, Conditions and Consequences](#authored-rules-conditions-and-consequences)
- [Narrative, Dialogue and Progression](#narrative-dialogue-and-progression)
- [Gameplay Communication](#gameplay-communication)
- [Determinism and Ordering](#determinism-and-ordering)
- [Gameplay Lifecycle](#gameplay-lifecycle)
- [Architectural Boundaries](#architectural-boundaries)
- [Initial semantic interaction foundation](#initial-semantic-interaction-foundation)
- [Initial spatial exploration](#initial-spatial-exploration)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Purpose and Authority

This document establishes the approved foundational gameplay architecture for Asterweave. It elaborates the [Engine Architecture](ENGINE_ARCHITECTURE.md) and applies the [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md) and [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md). The [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md) governs foundational interaction behavior and obligations. These documents establish approved direction, not implementation or verification status.

The scope is presentation-independent gameplay responsibilities and coordination. Detailed mechanics, parsers, schemas, execution algorithms and presentation implementations are outside this foundational architecture. The authority for consolidation is [DOC-00101 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500287072).

## Architectural Principles

Asterweave shall adopt a declarative, definition-driven gameplay model supported by reusable authoritative engine capabilities.

The canonical JSON game definition shall establish game-specific content, rules, conditions, initial conditions, applicable action configuration and authored consequences.

The engine shall provide reusable semantic gameplay behavior without independently introducing game-specific rules, restrictions, narrative content or outcomes.

Authored configuration shall not bypass supported engine capabilities, validation requirements, state ownership boundaries or engine integrity constraints.

Gameplay shall not modify the authored game definition. Applicable mutable gameplay information shall remain within authoritative gameplay state.

The architecture shall not prescribe a particular command parser, action representation, expression syntax, execution pipeline, JSON schema or implementation pattern.

Approval: [DOC-00101 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499938976).

## Unified Gameplay Interaction

A text command, authored choice or visual interaction may request equivalent semantic gameplay behavior. The originating interaction method is not authoritative gameplay logic. The definition supplies authored content and conditions, current game state supplies applicable mutable information, and reusable engine behavior evaluates the request. See the [interaction semantics](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#interaction-semantics) for authoritative obligations.

For example, a room can have north, south and up exits. An authored condition may require the south door to be unlocked; the engine evaluates that condition using current state. The example is illustrative and establishes neither a particular schema nor a universal locking mechanic.

## Game World and Entity Semantics

Asterweave shall recognize the approved foundational world concepts and provide reusable semantics for their applicable gameplay responsibilities.

The authored game definition shall establish the world's elements, identities, applicable characteristics, capabilities, initial conditions and relationships.

World elements shall be capable of participating in multiple compatible gameplay roles and capabilities without requiring game-specific engine implementations.

Games shall not be required to utilize world concepts, entity roles, capabilities or relationships unnecessary to their authored experience.

First-party extensions shall be capable of augmenting supported world concepts, relationships and capabilities through approved contracts without establishing competing authoritative semantics or state ownership.

Authored definitions and mutable world information shall remain distinct, with applicable state ownership, representation and persistence responsibilities governed by [State Architecture](STATE_ARCHITECTURE.md).

The architecture shall not prescribe a fixed entity hierarchy, inheritance model, entity-component system, generalized graph framework or physical data structure. The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md#foundational-canonical-structure) establishes the approved foundational canonical structure.

The approved foundational concepts are world, location, connection, player, character, object, container, possession, properties and relationships. These are semantic concepts rather than necessarily distinct classes or data structures. A chest may participate in object and container capabilities; whether its contents are visible or accessible depends on applicable authored conditions and supported semantics. See [world semantics and entity references](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#world-semantics-and-entity-references).

Approval: [DOC-00101 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499985556).

## Gameplay Actions and Coordination

Asterweave shall provide the approved foundational semantic gameplay actions independently of any particular input method, presentation, game genre or authored setting.

Gameplay coordination shall organize applicable action processing and component participation while preserving cohesive domain-specific responsibilities.

Applicable gameplay components shall provide and reuse authoritative semantic behavior rather than duplicate common gameplay mechanics, validation or rule evaluation.

The authored game definition shall determine the applicable configuration, availability, conditions and game-specific consequences of supported gameplay actions.

First-party extensions shall introduce or augment supported gameplay actions through approved collaboration contracts, reusing authoritative behavior and preserving applicable validation and integrity requirements.

Gameplay action responsibilities shall remain distinct from instance creation, restart, persistence, restoration, host session management and presentation responsibilities.

The architecture shall not prescribe a universal gameplay controller, fixed action registry, command pattern, concrete execution pipeline, transaction mechanism, action representation or implementation algorithm.

The [approved foundational semantic actions](../requirements/FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics) are Look, Move, Inspect contents, Acquire, Release, Place, Retrieve, Inspect possessions, Give, Open, Close, Lock, Unlock, Activate, Deactivate, Use, Read, Communicate, Select and Wait. These are not mandatory command keywords or distinct implementation mechanisms. Look combines the previously specified surroundings observation and specific entity inspection responsibilities. The initial executable increment establishes independently declarable Look and Move capabilities; deeper examination and other actions remain subsequent approved work. See [DEV-00200 Decision 4.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755216909) and the applicable [action contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#action-evaluation-and-coordination). See [action evaluation and coordination](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#action-evaluation-and-coordination).

Approval: [DOC-00101 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500021637).

## Authored Rules, Conditions and Consequences

Asterweave shall support declarative authored rules, conditions and consequences through its canonical game definition and applicable supported authoring capabilities.

The engine shall interpret supported authored rules and conditions without requiring game-specific executable code or modifications to engine implementation.

Authored rules shall determine applicable game-specific behavior using supported engine capabilities, authoritative gameplay state and applicable interaction inputs.

First-party extensions shall augment supported rule, condition and effect capabilities through approved collaboration contracts while preserving authoritative semantics, validation and state integrity.

Authored rules and consequences shall remain independent of host presentation, input methods and platform-specific services.

The architecture shall not prescribe a particular rule representation, expression syntax, evaluation algorithm, precedence scheme, default-effect override mechanism, consequence-processing pipeline or transaction mechanism.

A rule governs applicable behavior; a condition is an evaluated criterion; an effect is a supported operation capable of producing a defined change or result; a consequence is an applicable result; an outcome is the authoritative interaction result. These distinctions are logical, not prescribed data structures. See [rules, conditions and consequences](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#rules-conditions-and-consequences).

Approval: [DOC-00101 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500051312).

## Narrative, Dialogue and Progression

Asterweave shall support narrative content, dialogue, choices, objectives, progression and endings as declarative authored gameplay capabilities.

The canonical game definition shall establish applicable narrative content, dialogue, choices, progression conditions, objectives, endings and associated consequences.

The engine shall interpret authored narrative behavior without independently generating game-specific narrative content, decisions, objectives or progression rules.

Narrative responsibilities shall reuse applicable authoritative gameplay semantics, rule evaluation, coordination and state-management capabilities rather than establish competing implementations.

Applicable mutable narrative, dialogue, objective and progression information shall participate in authoritative gameplay state and applicable persistence responsibilities.

The architecture shall support applicable linear, branching, nonlinear and hybrid authored experiences without requiring games to utilize unnecessary narrative structures, dialogue, objectives or endings.

First-party extensions shall augment supported narrative capabilities through approved contracts without establishing competing gameplay semantics or authoritative state.

The architecture shall not prescribe a particular narrative graph, dialogue tree, scene model, quest system, progression algorithm, scripting language, JSON schema or implementation pattern.

The approved foundational narrative capabilities comprise narrative content associated with outcomes, conditional narrative, narrative branching, authored dialogue, authored choices, progression, author-defined objectives and satisfaction conditions, and author-defined endings and completion conditions. Physical world interactions and narrative behavior may influence one another through authored rules. See [narrative interactions and progression](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#narrative-interactions-and-progression).

Approval: [DOC-00101 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500162237).

## Gameplay Communication

Applicable authored presentation configuration is exposed through the [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md#host-independence-and-presentation-data-exposure) according to authoritative information disclosure and outcome semantics. The [Presentation Contract](contracts/PRESENTATION_CONTRACT.md) governs external host converter interpretation; no competing gameplay authority or host-specific evaluation is introduced. See [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

The engine shall support applicable event-oriented gameplay collaboration in accordance with the approved Engine Architecture and Engine Extension Contract.

Host applications shall remain responsible for presenting applicable gameplay outcomes, events, authored feedback and diagnostics without independently redefining authoritative gameplay results.

The architecture shall not prescribe a particular event bus, event taxonomy, payload schema, dispatch mechanism, exception strategy, status-code representation, asynchronous execution model, logging framework or recovery algorithm.

A request expresses desired gameplay behavior; a query obtains applicable information; an outcome reports an authoritative result; an event communicates an occurrence; a diagnostic communicates information about a problem or failure. See [outcomes, events and diagnostics](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#outcomes-events-and-diagnostics) and [failure handling and state integrity](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#failure-handling-and-state-integrity).

Approval: [DOC-00101 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500202546).

## Determinism and Ordering

Asterweave shall preserve controlled semantic determinism in accordance with its approved functional and non-functional requirements.

First-party extensions shall preserve applicable deterministic behavior, ordering, lifecycle, state integrity and instance isolation expectations.

Gameplay behavior shall remain independently verifiable under controlled equivalent conditions without requiring particular presentation technologies or external services.

Intentional variation is compatible with controlled semantic determinism. The behavioral guarantees are defined in [determinism and ordering](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#determinism-and-ordering); no mandatory clock or random behavior is implied.

Approval: [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909).

## Gameplay Lifecycle

Authored endings and game completion shall remain distinct from game instance conclusion, resource release and host application termination.

Gameplay participates in the existing engine and instance lifecycle rather than establishing a separate lifecycle model. See [lifecycle participation](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#lifecycle-participation) and [Engine Architecture](ENGINE_ARCHITECTURE.md).

Approval: [DOC-00101 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500162237). Approval: [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909).

## Architectural Boundaries

Applicable randomness, time, authoritative state representation, mutation, isolation, persistence and restoration mechanisms are governed by [State Architecture](STATE_ARCHITECTURE.md) and its associated contracts without introducing competing gameplay semantics.

The architecture shall not prescribe a particular random-number algorithm, seed representation, clock model, turn system, scheduling mechanism, event queue, concurrency model, transaction mechanism, replay system or lifecycle state machine.

The engine interprets validated authored definitions, owns authoritative gameplay state and cooperates with hosts and applicable first-party extensions within approved boundaries. The host presents results and provides applicable platform services; the author defines game-specific behavior. The [State Architecture](STATE_ARCHITECTURE.md) governs state responsibilities; the [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md) and its contracts govern canonical definitions and applicable rule/expression representations; the [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md) governs language responsibilities; and the [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md) and its contracts govern public integration and host notification responsibilities. Concrete mechanics, language syntax, schemas, interfaces and algorithms remain subsequent detailed design work.

Approval: [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909).

## Initial semantic interaction foundation

Use delegated coordination of explicitly identified requests, purpose-specific validation, domain eligibility and authorized consequences under the [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing). A whole-interaction lifecycle guard permits authorized internal read-only evaluation and coherent state-owner commitment; established outcomes precede applicable notification delivery. Verification participants demonstrate reuse without new canonical gameplay capabilities, production Look/Move or mandatory spatial semantics. Approval: [DEV-00205 Decisions 1–7](https://github.com/ja-sanborn/asterweave/issues/205).

## Initial spatial exploration

DEV-00206 elaborates reusable Look and Move domain responsibilities over accepted canonical definitions, authoritative placement and the existing common interaction participation and commitment boundaries. Identify the acting player from validated authored identity, evaluate disclosure and eligibility using current state plus bounded immutable authored configuration, and provide context-specific protected observation or explicit directional traversal outcomes. Look is read-only; Move establishes actual authorized placement changes when needed and notifies only established traversal. Neither action requires the other, and unrelated nonspatial experiences remain valid. The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md#initial-exploration-configuration) governs authored configuration, and the [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation) governs domain semantics; no new authoritative model, mutable fact or host-specific processing. Broader exploration extends these responsibilities without duplicating initial actions; deeper examination remains subsequent approved design.

Approval: [DEV-00206 Decisions 1–7](https://github.com/ja-sanborn/asterweave/issues/206); [ADR-00031](decisions/ADR-00031_BOUNDED_AUTHORITATIVE_SPATIAL_EXPLORATION.md). Design approval does not establish implementation or verification.

## Related Documentation

- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md)
- [State Architecture](STATE_ARCHITECTURE.md)
- [State Contract](contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [Engine Extension Contract](contracts/ENGINE_EXTENSION_CONTRACT.md)
- [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Product Glossary](../requirements/GLOSSARY.md)
- [ADR-00005 — Declarative Gameplay Model](decisions/ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [Architecture](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [DOC-00101](https://github.com/ja-sanborn/asterweave/issues/101)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
