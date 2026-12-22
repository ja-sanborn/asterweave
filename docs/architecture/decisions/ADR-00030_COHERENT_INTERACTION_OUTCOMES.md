# ADR-00030 — Coherent Interaction Outcomes

**Status:** Accepted

**Approval Date:** 2026-12-22

**Approval Reference:** [Decision 5](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969896496); [Decision 6](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969937898); [Decision 7](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969979060).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Semantic authorization differs from structural mutation validity. Gameplay failure, operational failure and notification failure require different authoritative meanings.

## Decision

Authorize and prepare circumstance-specific consequences before coherent state-owner commitment. Initial changes are limited to placement; reject conflicting changes. Preserve valid state or fail closed. Establish structured successful, unsuccessful, unavailable, invalid, unsupported, rejected and engine-failure outcomes with actual consequences, disclosed semantic information, authored feedback and protected diagnostics distinct. Deliver applicable established occurrences after commitment through scoped synchronous Observer participation, preserving coherent outcomes despite delivery failure and preventing independent gameplay authority through notification.

## Alternatives and Rationale

Independent mutation risks partial outcomes; a generalized transaction framework exceeds the initial scope. Binary results conflate authored and operational failure; independent domain schemas undermine reuse. Broadcasting intermediate stages or coordinating mutation via events risks information exposure and consistency failure. The selected model reuses approved state and collaboration mechanisms and permits valid unsuccessful gameplay with authorized consequences.

## Consequences

The [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing) governs the detailed classifications and publication eligibility. No additional mutable state, general rule language, transaction/rollback framework, global event bus or public API is introduced. Elaborates [ADR-00006](ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md), [ADR-00025](ADR-00025_SCOPED_SYNCHRONOUS_CORE_COLLABORATION.md) and [ADR-00027](ADR-00027_PREPARED_STATE_COMMITMENT_AND_FAILURE_INTEGRITY.md). No prior ADR is superseded. Approval does not establish implementation or verification.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
