# ADR-00027 — Prepared State Commitment and Failure Integrity

**Status:** Accepted

**Approval Date:** 2026-12-19

**Approval Reference:** [DEV-00203 Decision 3](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879432595); [DEV-00203 Decision 4](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879443165).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Interdependent state changes must establish coherent outcomes, and callers must not continue using untrustworthy state.

## Decision

Validate and prepare applicable interdependent changes privately before commitment; reject interfering mutation and keep external integration and notifications outside the boundary. Recoverable rejection preserves validity. If integrity cannot be established, fail closed at the affected state owner: block normal gameplay inspection and mutation, retain controlled diagnostic status and isolate independent states. Post-commit notification or integration failures do not independently invalidate committed state.

## Alternatives Considered

Apply-and-rollback adds reversal and partial-state risks; generalized transactions impose premature infrastructure. Automatic repair lacks a reliable current-state reconstruction source; lifecycle-only enforcement leaves the state boundary dependent on callers.

## Rationale

Preparation reduces rollback risk, while local enforcement makes integrity independently verifiable.

## Consequences

Only affected state need be prepared. No mandatory transaction manager, full-state copy, automatic repair or lifecycle orchestration. Future multi-owner changes require appropriate coordination under governing contracts.

This decision does not establish implementation, verification, release or downstream activation.

## Related Decisions and Documentation

- [ADR-00006](ADR-00006_COORDINATED_STATE_CONSISTENCY_AND_FAILURE_INTEGRITY.md) — elaborated, not superseded.
- [ADR-00026](ADR-00026_ENTITY_CENTRIC_AUTHORITATIVE_STATE_OWNERSHIP.md) — placement ownership.
- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Decision Records](README.md)

No accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
