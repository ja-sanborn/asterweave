# ADR-00025 — Scoped Synchronous Core Collaboration

**Status:** Accepted

**Approval Date:** 2026-12-17

**Approval Reference:** [DEV-00201 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823156959); [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823197099).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Independent core collaborators need controlled notification without conflating requests, authoritative decisions, and established occurrences.

## Decision

Use direct scoped interfaces for behavioral requests and decisions, and a scope-owned synchronous Observer for notification of established occurrences. Explicit local ordering, duplicate prevention, immutable detached payloads, same-scope reentrancy and delivery-time mutation rejection, independent failure containment and controlled release govern notification. See [Core Composition and Collaboration Contract](../contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md).

## Alternatives Considered

| Alternative | Trade-offs |
| --- | --- |
| Direct interfaces only | Predictable behavior but increased coupling to multiple notification recipients. |
| Scoped synchronous Observer with direct behavioral interfaces | Separates authority and notification, supports explicit deterministic participation without a framework. |
| Asynchronous messaging | Temporal decoupling but introduces scheduling, lifecycle and ordering complexity beyond this increment. |

## Rationale and Consequences

The selected approach preserves cohesion, decision authority and independently configurable recipients. A notification failure cannot invalidate a valid established outcome; report delivery diagnostics separately. No universal event bus, queued messaging, optional extension participation, universal gameplay reentrancy policy or host-facing API is established. Approval does not establish implementation, integration or verification.

## Related Decisions and Documentation

- [ADR-00003](ADR-00003_EVENT_ORIENTED_ENGINE_COLLABORATION.md) — elaborated; not superseded.
- [ADR-00024](ADR-00024_EXPLICIT_CORE_CAPABILITY_COMPOSITION.md)
- [Core Composition and Collaboration Contract](../contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md)
- [State Contract](../contracts/STATE_CONTRACT.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
