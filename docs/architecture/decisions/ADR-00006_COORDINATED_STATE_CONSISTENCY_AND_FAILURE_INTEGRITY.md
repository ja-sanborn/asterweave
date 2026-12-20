# ADR-00006 — Coordinated State Consistency and Failure Integrity

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00102 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501151525).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Distributed authoritative ownership requires preservation of invariants across components without centralizing all state.

## Decision

Adopt coordinated state consistency and logical atomicity for interdependent changes. Distinguish valid authored outcomes, recoverable processing failure, unsafe continuation and subsequent notification failure. The State Architecture and State Contract govern obligations.

## Alternatives Considered

Component-local consistency cannot establish shared invariants; a universal transactional manager imposes premature coupling. Coordinated guarantees preserve modularity and coherent outcomes.

## Rationale

Coherent cross-component outcomes preserve integrity without centralizing physical ownership.

## Consequences

Cross-component integrity, accurate outcomes, contained failures and no unintended partial authoritative changes. Concrete transactions, rollback, locks and concurrency mechanisms remain deferred.

This decision does not establish implementation, integration, verification, release or subsequent activation.

## Related Decisions and Documentation

- [Initial prepared commitment and local failure-integrity elaboration](ADR-00027_PREPARED_STATE_COMMITMENT_AND_FAILURE_INTEGRITY.md) — subsequent elaboration; no supersession.
- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](../contracts/SAVED_GAME_CONTRACT.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00007](ADR-00007_CONTROLLED_RANDOMNESS_TIME_AND_SEMANTIC_DETERMINISM.md)
- [ADR-00008](ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md)
- [Decision Records](README.md)
- [DOC-00102 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501390033)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
