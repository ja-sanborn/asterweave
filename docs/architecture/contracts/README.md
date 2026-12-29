# Technical Contracts

## Purpose

This directory contains normative technical specifications and contracts defining required Asterweave interfaces, data and behavior.

## Responsibilities

Maintain approved technical contracts applicable to Asterweave, including specifications for:

- Public interfaces and integration boundaries.
- Data formats and schemas.
- Runtime behavior and invariants.
- Persistence and interoperability.
- Error and diagnostic behavior.
- Other approved technical obligations.

## Boundaries

Technical contracts define required behavior and obligations rather than merely explain design rationale.

Maintain architectural overviews and implementation designs in their appropriate architecture documentation locations. Maintain significant decision rationale in the architectural decision records.

The authority of a technical contract is determined by its approved scope and subject, not its directory location.

## Contents

| Contract | Responsibility |
| --- | --- |
| [Core Composition and Collaboration Contract](CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md) | Normative internal capability composition, notification and resource ownership. |
| [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md) | Foundational first-party extension participation, collaboration, lifecycle and integrity obligations. |
| [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md) | Foundational authoritative gameplay interaction, rule evaluation, outcomes, event, determinism and lifecycle obligations. |
| [State Contract](STATE_CONTRACT.md) | Foundational state ownership, access, mutation, consistency, isolation and reproducibility obligations. |
| [Saved-Game Contract](SAVED_GAME_CONTRACT.md) | Foundational canonical JSON differential persistence, compatibility, validation and restoration obligations. |
| [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) | Foundational canonical definition data, semantics, validity and compatibility obligations. |
| [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) | Foundational representation normalization, loading outcomes and diagnostic obligations. |
| [Plain JSON Loading Contract](PLAIN_JSON_LOADING_CONTRACT.md) | Initial standalone JSON normalization, representation integrity, resource safeguards and outcome contract. |
| [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md) | Foundational language semantics, capability coverage and authoring obligations. |
| [Conversion Contract](CONVERSION_CONTRACT.md) | Foundational translation, validation, diagnostics, integrity and integration obligations. |
| [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md) | Foundational and initial public integration, structured requests/outcomes, lifecycle, scoped information, independent API versioning and verification obligations. |
| [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md) | Foundational host coordination, services, security, session and persistence obligations. |
| [Presentation Contract](PRESENTATION_CONTRACT.md) | Foundational presentation and host converter obligations. |
| [Build Tool Contract](BUILD_TOOL_CONTRACT.md) | Foundational invocation, selection, preparation, validation, diagnostic and outcome obligations. |
| [Distribution Contract](DISTRIBUTION_CONTRACT.md) | Foundational artifact, distribution completeness, recovery and execution obligations. |
| [Creator Contract](CREATOR_CONTRACT.md) | Foundational Creator project, authoring, diagnostics, testing and preparation integration obligations. |


Additional contracts will be introduced through subsequent approved architectural and documentation work.

## Related Documentation

- [Central Documentation Index](../../../DOC_INDEX.md)
- [Architecture](../README.md)
- [Decision Records](../decisions/README.md)
- [Requirements](../../requirements/README.md)
- [Programming Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
