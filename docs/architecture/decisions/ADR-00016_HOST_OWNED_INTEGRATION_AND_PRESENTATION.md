# ADR-00016 — Host-Owned Integration and Presentation

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00105 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506507627); [DOC-00105 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506591735); [DOC-00105 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506635032); [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168); [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454); [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The engine must support diverse interfaces without platform services, competing gameplay authority or knowledge of future host-specific presentation data.

## Decision

Adopt host-coordinated external services, host-controlled presentation and sessions, and engine-managed game instances and authoritative persistence. Preserve extensible authored presentation configuration in canonical JSON; external first-party and independent host converters interpret applicable engine responses and authored data for hosts.

## Alternatives Considered

Engine-directed platform adapters and mandatory host frameworks introduce coupling; narrative-only output and standardized engine presentation restrict integration. Engine-managed sessions introduce application responsibilities; host-owned gameplay lifecycle risks integrity. Arbitrary unknown gameplay fields compromise validation, while an engine catalog of presentation parameters requires changes for new hosts.

## Rationale

Separation of generic data validity from host-specific interpretation allows previously unknown converters while preserving gameplay validation, canonical authority, portability and common public contracts.

## Consequences

Host converters are external application components, not engine extensions. First-party converters support applicable Creator and distribution workflows; independently developed converters need no first-party dependency. Presentation failures do not independently invalidate coherent outcomes. Physical modules, schema, converter inventory and mechanisms remain deferred.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

Subsequent approved elaboration: [ADR-00032 — Minimal Public Engine Integration](ADR-00032_MINIMAL_PUBLIC_ENGINE_INTEGRATION.md) establishes the initial bounded data contract, versioning and disclosure-scoped queries without superseding this decision. Remaining mechanisms and support commitments retain their applicable deferrals.

## Related Decisions and Documentation

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](../contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](../contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../contracts/PRESENTATION_CONTRACT.md)
- [Decision Records](README.md)
- [ADR-00001](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00005](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00004](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00008](ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md)
- [ADR-00009](ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md)
- [ADR-00010](ADR-00010_COORDINATED_GAME_DEFINITION_VALIDATION.md)
- [ADR-00012](ADR-00012_UNIFIED_GAME_DEFINITION_LOADING_AND_NORMALIZATION.md)
- [ADR-00014](ADR-00014_MODULAR_SEMANTIC_CONVERSION_ARCHITECTURE.md)
- [ADR-00015](ADR-00015_COMMON_PUBLIC_ENGINE_INTEGRATION_BOUNDARY.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
