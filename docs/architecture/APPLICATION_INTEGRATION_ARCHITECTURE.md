# Asterweave Application Integration Architecture

This document establishes approved foundational application integration direction under the [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md#application-integration), [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) and [System Architecture](SYSTEM_ARCHITECTURE.md). Consolidation: [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659). It explains logical relationships; the governing contracts preserve normative obligations. Approval is not implementation, verification or platform support.

## Contents

- [Architectural Principles](#architectural-principles)
- [Public Engine Integration and Structured Communication](#public-engine-integration-and-structured-communication)
- [Host Responsibilities and Platform Services](#host-responsibilities-and-platform-services)
- [Player Input and Semantic Interaction](#player-input-and-semantic-interaction)
- [Extensible Presentation Configuration and Host Converters](#extensible-presentation-configuration-and-host-converters)
- [Presentation, Information and Outcomes](#presentation-information-and-outcomes)
- [Player Sessions, Lifecycle and Persistence](#player-sessions-lifecycle-and-persistence)
- [Security and Failure Boundaries](#security-and-failure-boundaries)
- [First-Party and Independent Integration](#first-party-and-independent-integration)
- [Compatibility and Verification](#compatibility-and-verification)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)

## Architectural Principles

> The author defines the experience. The engine determines the gameplay outcome. The host determines its presentation.

Approval: [DOC-00105 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506459251).

> The host interprets player intent. The engine interprets gameplay intent.

Approval: [DOC-00105 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506544014).

> Presentation reflects gameplay; it does not determine gameplay.

Approval: [DOC-00105 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506591735).

> The host manages the player's session. The engine manages the game's existence and authoritative state.

Approval: [DOC-00105 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506635032).

> Compatibility is established through capabilities, contract conformance and evidence—not platform identity.

Approval: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454).

> The author defines both the game and its presentation data. The engine understands gameplay. The host converter understands presentation. The host delivers the experience.

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

The canonical JSON game definition is the sole authored configuration authority; mutable gameplay state remains engine-owned. Presentation configuration is author-defined data, not executable gameplay or a competing definition. The engine understands supported gameplay semantics, not host-specific presentation semantics.

## Public Engine Integration and Structured Communication

All UI/UX and network-originated engine interactions use documented public interfaces. Structured JSON-compatible requests and responses convey semantic information, authored content, authoritative outcomes and applicable diagnostics; physical JSON serialization is not mandatory. Supported public status is deliberate, not implied by exports. No universal facade or particular transport is prescribed. See the [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md).

```text
Authoring language -> Language converter -+
                                          +--> Canonical JSON
Direct JSON ------------------------------+         |
                                                    v
                                             Portable engine
                                           (gameplay and state)
                                                    |
                                             Public engine API
                                                    |
                           +------------------------+------------------------+
                           v                                                 v
                  First-party host converter                       Independent host converter
                           |                                                 |
                           v                                                 v
                  First-party host                                 Independent host
```

Arrows depict applicable definition and response flow, not physical modules or mandatory serialization. Host requests flow back through the common public API; the engine does not depend on either converter or host.

## Host Responsibilities and Platform Services

| Responsibility | Owner |
| --- | --- |
| Authored configuration and content | Game author |
| Authoritative evaluation, state, validation and instance lifecycle | Engine |
| Authoring-language translation | Authoritative language converter |
| Host-specific response interpretation | Host converter |
| Input, rendering, physical resources, storage, application lifecycle and security | Host |

The host coordinates external platform services rather than injecting mandatory service dependencies into the engine. Reuse supporting loading, conversion and input interpretation capabilities where applicable. See the [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md).

## Player Input and Semantic Interaction

Hosts interpret input, resolve ambiguity using applicable engine information and submit semantic requests. A text command, click or authored choice can converge on equivalent gameplay under equivalent conditions. Availability information is not a guarantee of success or authority to bypass evaluation. Host interpretation failure, invalid request and unsuccessful authored interaction are distinct. The [Gameplay Interaction Contract](contracts/GAMEPLAY_INTERACTION_CONTRACT.md) retains authoritative semantics; input and public interaction obligations are in the host and API contracts.

## Extensible Presentation Configuration and Host Converters

The [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md) governs the explicit generic boundary for authored presentation configuration. Preserve unfamiliar conforming data through supported representations; validate generic structure and resource safety without a catalog of host-specific parameters. Unsupported gameplay semantics remain invalid. Direct JSON and the declarative language can express presentation data; the [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md), [Conversion Contract](contracts/CONVERSION_CONTRACT.md) and [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md) govern applicable authoring and normalization.

| Logical component | Input | Output |
| --- | --- | --- |
| Language converter | Authored declarative language | Canonical JSON-compatible definition |
| Engine | Canonical definition and validated gameplay requests | Authoritative outcomes and applicable authored data |
| Host converter | Applicable structured engine responses and authored presentation data | Host-consumable presentation information |
| Host | Presentation information and player input | Player experience and semantic requests |

A key may have a description, image reference or custom presentation parameter. A text host may use only the description; a graphical or hybrid host may use applicable media; a new independently developed host can interpret unfamiliar conforming data without changing the engine or language grammar. These examples establish no concrete fields or supported media inventory. The host converter validates the semantics it consumes, ignores irrelevant optional data and does not determine gameplay. It may be integrated within a host application. It is not an engine extension. See the [Presentation Contract](contracts/PRESENTATION_CONTRACT.md).

## Presentation, Information and Outcomes

Applicable narrative, observable entities, available interactions, outcomes, notifications and diagnostics are exposed according to public contracts and authoritative disclosure semantics. Hosts do not determine visibility by inspecting private state. Host-maintained presentation state and derived information are subordinate to authoritative gameplay facts. A door animation represents a successful action; repeating it does not repeat the action. Presentation timing and failure do not independently alter gameplay. Hosts reconcile presentation using applicable current information. Presentation resources and rendering remain external.

## Player Sessions, Lifecycle and Persistence

Hosts coordinate player sessions and application-owned resources; the engine establishes readiness, instance isolation, restart, restoration, conclusion and release under the [Engine Architecture](ENGINE_ARCHITECTURE.md) and [State Contract](contracts/STATE_CONTRACT.md). Authored completion is distinct from conclusion and application termination.

```text
Engine-owned state -> Canonical differential save -> Host storage
Host retrieval -> Engine validation/restoration -> Host reconciliation
```

The [Saved-Game Contract](contracts/SAVED_GAME_CONTRACT.md) governs authoritative persistence. Host metadata, save slots and optional storage mechanisms do not establish gameplay state or become required restoration dependencies. Successful production differs from physical storage; rejected restoration preserves existing state. Uncertain communication does not establish an unperformed operation.

## Security and Failure Boundaries

The [System Architecture](SYSTEM_ARCHITECTURE.md) establishes: Asterweave protects the integrity of gameplay, not the security of the environment in which gameplay occurs. Host security, rendering and resource validation do not replace engine validation. Authored presentation data is untrusted declarative data; arbitrary authored executable behavior is prohibited within the engine. Independent executable converter code is external application responsibility. No DRM, anti-cheat or sandbox guarantee is established. Distinguish loading, validation, gameplay, physical storage and presentation failures; recovery uses supported boundaries and must not blindly repeat established gameplay.

## First-Party and Independent Integration

First-party host converters are future product deliverables supporting applicable provided player-facing interfaces and Creator workflows. Independent hosts and converters use the same public API without requiring first-party converters or Creator during gameplay. Creator is development-time tooling, not a gameplay prerequisite. [DOC-00106](https://github.com/ja-sanborn/asterweave/issues/106) establishes [game preparation](BUILD_TOOL_ARCHITECTURE.md) and [complete distribution](DISTRIBUTION_ARCHITECTURE.md), including applicable converters, recovery and resources; [DOC-00107](https://github.com/ja-sanborn/asterweave/issues/107) addresses Creator reuse and authoring. These references do not activate subsequent work.

## Compatibility and Verification

Compatibility spans execution capabilities, public contracts, composition, canonical definitions, saves and host services. The [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md#7-compatibility-and-verification) govern officially supported, potentially compatible and incompatible classifications. No platform support is established solely by design or ECMAScript conformance. Independent integrators verify their environments. Public contract stability, controlled evolution and V01–V25 are governed by the [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations). These are future verification obligations, not execution evidence.

## Architectural Boundaries and Deferrals

Concrete schemas, grammar, converter inventory, signatures, transport, rendering, session and storage mechanisms, security implementation, platform support matrices, versioning and migration remain subsequent design responsibilities. No mandatory host SDK, new dependencies, engine implementation, historical compatibility or universal platform support is established. Preserve existing state, gameplay, definition, language and conversion contracts.

The [approved initial public boundary](contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) specifies independently versioned JSON-compatible operation data, engine-owned establishment and stable logical instance access, explicit interaction and presentation queries, and protected classified outcomes. Hosts reconcile current information and interpret presentation; no public event subscription or transport is established by this increment.

## Related Documentation

- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md)
- [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md)
- [State Architecture](STATE_ARCHITECTURE.md)
- [ADR-00015](decisions/ADR-00015_COMMON_PUBLIC_ENGINE_INTEGRATION_BOUNDARY.md)
- [ADR-00016](decisions/ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md)
- [Product Glossary](../requirements/GLOSSARY.md)
- [Architecture](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
