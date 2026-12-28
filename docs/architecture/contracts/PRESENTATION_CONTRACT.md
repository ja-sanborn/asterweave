# Presentation Contract

This normative foundational contract governs host presentation, authored data consumption and host converter responsibilities. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) governs extensible presentation configuration and generic validation; the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md) governs exposure and disclosure; the [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md) governs host dependencies and security. No particular rendering mechanism, converter inventory or schema is established. Consolidation: [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

## Contents

- [Presentation and Authoritative Gameplay Information](#presentation-and-authoritative-gameplay-information)
- [Host Converter Responsibilities](#host-converter-responsibilities)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Presentation and Authoritative Gameplay Information

**Presentation ownership.** Host applications shall retain responsibility for interpreting, composing and presenting applicable gameplay information, authored content and authoritative outcomes.

**Authored content authority.** Applicable game-specific narrative, descriptions, dialogue and authored feedback shall originate from the canonical game definition and its supported evaluation semantics.

**Authored experience preservation.** Host presentation shall preserve the applicable meaning of authored content and authoritative gameplay outcomes without independently redefining gameplay rules, conditions or consequences.

**Authoritative outcomes.** Hosts shall utilize engine-reported gameplay outcomes as the authority for the applicable results of gameplay interactions.

**Presentation state independence.** Hosts may maintain presentation-specific state independently of authoritative gameplay state without establishing competing gameplay authorities.

**Derived representations.** Host-maintained representations of gameplay information shall remain subordinate to their applicable authoritative engine information.

**Presentation resource ownership.** Acquisition, association, rendering and management of applicable presentation resources shall remain outside the portable engine.

**Presentation flexibility.** Hosts may employ textual, graphical, auditory, choice-based or combined presentation approaches consistent with applicable authored and authoritative gameplay semantics.

**Notification consumption.** Hosts may consume applicable exposed gameplay notifications through documented public interfaces without independently granting state mutation authority or redefining authoritative outcomes.

**Presentation failure separation.** Presentation and resource failures shall remain distinguishable from authoritative gameplay outcomes and engine processing failures.

**Presentation retry integrity.** Repeating or recovering presentation activity shall not independently repeat, reverse or modify authoritative gameplay operations.

**Presentation timing independence.** Presentation timing, animation progress and interface execution speed shall not unintentionally affect authoritative gameplay behavior or gameplay time.

**Accessible presentation.** Engine information and outcomes shall not unnecessarily restrict accessible presentation alternatives. First-party interfaces shall conform to applicable approved accessibility requirements, while independent integrators retain responsibility for their own implementations.

**Detailed design deferral.** Concrete presentation information schemas, notification mechanisms, resource associations, synchronization mechanisms, rendering strategies, localization mechanisms, interface layouts and accessibility implementations shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506591735).


## Host Converter Responsibilities

**Host converter responsibility.** Host converters shall interpret applicable structured engine responses and authored presentation data and translate them into information appropriate for their respective hosts.

**Selective interpretation.** Host converters may interpret supported presentation parameters and disregard irrelevant or unsupported optional presentation parameters without modifying the canonical definition or authoritative gameplay semantics.

**Host-specific validation.** Host converters and their consuming applications shall retain responsibility for validating the presentation semantics and resource requirements they utilize and handling applicable missing, incompatible or invalid presentation information.

**Presentation authority boundaries.** Host converters shall not independently evaluate authoritative gameplay rules, modify protected engine state or establish competing authoritative gameplay outcomes.

**Detailed design deferral.** Concrete presentation data structures, parameter names, namespaces, language syntax, host converter interfaces, resource mappings, fallback behavior, first-party converter inventory and physical integration mechanisms shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

See the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations) for applicable future implementation verification objectives. These are not evidence of implementation or verification.

The [initial presentation-information query](PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) establishes explicit game-level or disclosure-scoped object configuration access, not an arbitrary object lookup or alternate Look. Object-level recognized descriptions remain governed by Look. Opaque conforming authored values retain their scope and author responsibility; hosts interpret them safely and acquire resources externally.

## Related Documentation

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Technical Contracts](README.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md)
- [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](CONVERSION_CONTRACT.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
