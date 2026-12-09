# ADR-00023 — Semantic Breakpoint Debugging and Isolated Playtesting

**Status:** Accepted

**Approval Date:** 2026-12-09

**Approval Reference:** [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982); [ADR allocation](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562138117).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Authors need integrated script testing and later embedded host experiences with normal run and meaningful breakpoints. Existing advanced debugging deferrals and authoritative state boundaries must be preserved.

## Decision

Adopt semantic breakpoint debugging on supported authored execution boundaries with engine-controlled safe suspension and continuation, source correspondence, read-only state inspection and isolated development-time instances. Embedded testing uses applicable actual host capabilities and distinguishes simulation. Ordinary gameplay is independent of Creator and an active debugger.

## Alternatives Considered

Interaction-boundary-only debugging limits insight into authored constructs. Advanced internal engine instrumentation expands previously deferred controls and risks coupling and unsafe access. Semantic debugging balances author usefulness and integrity.

## Rationale

Source-aware inspection helps authors understand behavior without requiring internal JavaScript knowledge or a competing engine.

## Consequences

Requires documented applicable execution and conversion correspondence, state consistency, ordering, time/randomness and host coordination contracts. Unsupported breakpoints are disclosed. No advanced step-through, conditional breakpoints, replay, arbitrary mutation, hot reload or specific instrumentation/embedding mechanism. The approved functional amendment establishes basic breakpoint support, not an implementation or release commitment.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00021](ADR-00021_PROGRESSIVE_INTEGRATED_CREATOR_ARCHITECTURE.md)
- [ADR-00004](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00006](ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md)
- [ADR-00007](ADR-00007_CONTROLLED_RANDOMNESS_TIME_AND_SEMANTIC_DETERMINISM.md)
- [ADR-00015](ADR-00015_COMMON_PUBLIC_ENGINE_INTEGRATION_BOUNDARY.md)
- [ADR-00016](ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md)
- [Creator Architecture](../CREATOR_ARCHITECTURE.md)
- [Creator Contract](../contracts/CREATOR_CONTRACT.md)
- [Decision Records](README.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
