# ADR-00015 — Common Public Engine Integration Boundary

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00105 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506459251); [DOC-00105 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506544014); [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454); [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168); [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

First-party and independent hosts require shared, presentation-independent gameplay and stable public contracts, including extensible authored data.

## Decision

Adopt structured semantic communication, host-owned input interpretation and authoritative engine evaluation through common documented public interfaces. Establish capability-based compatibility and public contract evolution. Expose applicable authored presentation data without host-specific engine interpretation.

## Alternatives Considered

Text-only responses restrict richer interfaces; engine-generated presentation instructions couple gameplay and presentation. Engine-owned input interpretation and separate per-method interfaces risk duplicated semantics. Platform-specific and universal ECMAScript support policies do not establish capability-based evidence.

## Rationale

Shared semantic requests, structured outcomes and explicit compatibility boundaries preserve independent integration and consistent authoritative gameplay.

## Consequences

Public contracts govern access, validation, disclosure, stability and verification. Concrete interfaces, schemas, versioning, transport and support matrices remain deferred.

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
- [ADR-00002](ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md)
- [ADR-00016](ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
