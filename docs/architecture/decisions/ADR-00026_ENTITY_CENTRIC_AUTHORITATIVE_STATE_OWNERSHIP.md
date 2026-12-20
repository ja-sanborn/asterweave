# ADR-00026 — Entity-Centric Authoritative State Ownership

**Status:** Accepted

**Approval Date:** 2026-12-19

**Approval Reference:** [DEV-00203 Decision 1](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879371256); [DEV-00203 Decision 2](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879405496); [DEV-00203 Decision 5](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879470662); [DEV-00203 Decision 6](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879484025).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The first portable state increment needs unambiguous placement authority from validated definitions without imposing a universal state representation.

## Decision

Own placement by canonical entity identity per independent gameplay state. Derive presence and membership; preserve permitted absent placement. Provide narrow separate inspection and mutation capabilities through explicit dependencies; private mutable state and immutable detached inspection results. Limit the initial mutable facts to placement, with lifecycle and semantic action orchestration downstream.

## Alternatives Considered

Location-centric membership improves occupant enumeration but requires coordinated membership changes. Distributed placement ownership adds coordination and complexity. Generic state access or snapshot transformation expands exposure and validation obligations.

## Rationale

Entity-centric placement matches accepted authored initial conditions and avoids competing authority while maintaining modular extensibility.

## Consequences

Location enumeration may scan placement; justified derived indexes remain subordinate. Additional property and relationship capabilities require their own approved semantics. This decision does not mandate a storage structure or a public API.

This decision does not establish implementation, verification, release or downstream activation.

## Related Decisions and Documentation

- [ADR-00004](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md) — elaborated, not superseded.
- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Decision Records](README.md)

No accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
