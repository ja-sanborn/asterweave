# ADR-00007 — Controlled Randomness, Time and Semantic Determinism

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00102 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501218733).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Intentional randomness and time-dependent behavior must coexist with reproducible gameplay under equivalent conditions.

## Decision

Adopt controlled instance-scoped gameplay-affecting randomness and time, documented semantics and compatible continuation through persistence. Distinguish gameplay time from environmental and presentation timing.

## Alternatives Considered

Direct environmental influences undermine isolation and reproducibility. Mandatory deterministic simulation and replay exceeds scope. Controlled influences permit intentional variation while retaining semantic predictability.

## Rationale

Controlled influences preserve intentional variation and reproducibility under equivalent conditions.

## Consequences

Preserve applicable ordering, nonmutating inspection, continuation and isolation; algorithms, seeds, clocks, scheduling and replay mechanisms remain deferred.

This decision does not establish implementation, integration, verification, release or subsequent activation.

## Related Decisions and Documentation

- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](../contracts/SAVED_GAME_CONTRACT.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00006](ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md)
- [ADR-00008](ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md)
- [Decision Records](README.md)
- [DOC-00102 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501390033)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
