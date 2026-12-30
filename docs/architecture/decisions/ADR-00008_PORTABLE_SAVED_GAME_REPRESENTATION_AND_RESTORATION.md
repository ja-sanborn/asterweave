# ADR-00008 — Portable Saved-Game Representation and Restoration

**Status:** Accepted

**Approval Date:** 2026-12-07

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Portable saved games need to preserve gameplay conditions without binding persistence to internal objects or platform storage. Authored defaults provide a reconstructible baseline.

## Decision

Adopt canonical JSON differential saved-game representation relative to reconstructible authored defaults, with compatible baseline reconstruction and controlled validation and acceptance. Persist current differences, not history; saves are independent of earlier saves. Preserve necessary compatibility and continuation information. Separate engine persistence from host physical storage.

## Alternatives Considered

Direct serialization couples storage to implementation; event history adds replay dependencies; incremental live-state restoration risks partial mutation. Differential representation avoids unnecessary duplication of reconstructible defaults without requiring historical replay. No quantified optimization is claimed.

## Rationale

Default omission and compatible baseline reconstruction support portable saves with less redundant information while protecting existing state.

## Consequences

Omit unchanged or restored default values, preserve explicit removals and necessary non-reconstructible conditions, reject incompatible or invalid saved data without altering existing authoritative state. Concrete schema, delta encoding, reconstruction, versioning and storage mechanisms remain deferred.

Subsequent approved elaboration: the [Versioning Standards](../../development/VERSIONING_STANDARDS.md) establish a common Semantic Versioning convention with an independent saved-game format version domain. The [Saved-Game Contract](../contracts/SAVED_GAME_CONTRACT.md#compatibility-and-definition-association) retains the deferral of concrete saved-game identifiers, compatibility declarations and their schema representations. This elaborates the versioning context without superseding the original decision.

This decision does not establish implementation, integration, verification, release or subsequent activation.

## Related Decisions and Documentation

- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](../contracts/SAVED_GAME_CONTRACT.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00006](ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md)
- [ADR-00007](ADR-00007_CONTROLLED_RANDOMNESS_TIME_AND_SEMANTIC_DETERMINISM.md)
- [Decision Records](README.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
