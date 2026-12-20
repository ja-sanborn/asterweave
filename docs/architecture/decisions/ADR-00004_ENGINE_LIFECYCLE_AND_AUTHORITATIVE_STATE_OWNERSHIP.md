# ADR-00004 — Engine Lifecycle and Authoritative State Ownership

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00100 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499010640); [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202); [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Independent game instances must remain isolated, support restart and restoration, and participate in the approved modular and event-oriented model. Gameplay may span multiple domain responsibilities without inconsistent authoritative state or excessive coupling to a central controller.

## Decision

Distinguish engine composition from individual game instance lifecycles. Permit controlled resource sharing only where ownership and isolation permit. Adopt coordinated domain behavior with controlled authoritative state ownership: cohesive components may own distinct authoritative portions, while applicable mutation and consistency boundaries preserve unified game-instance authority. Completion, conclusion and release remain distinct. See the Engine Architecture and Engine Extension Contract for governing obligations.

## Alternatives Considered

| Subject | Alternatives and principal trade-offs |
| --- | --- |
| Lifecycle | A universal single-current-game engine restricts independent instances; fully separate engine compositions can duplicate reusable resources. Distinct logical lifecycles support controlled reuse without mandating shared objects. |
| Coordination and state | A centralized controller simplifies tracing but risks excess responsibility and concrete coupling; primarily distributed event-driven coordination offers decoupling but may obscure consistency and ordering. Coordinated domain behavior with explicit state authority preserves cohesion and integrity without centralizing physical storage. |

## Rationale

Separation of engine composition and game lifetimes supports isolation and efficient resource ownership. Coordinated domain responsibilities preserve extension decoupling while maintaining consistent cross-component operations. Events do not independently authorize mutation. Host security and interface obligations remain governed by approved boundaries.

## Consequences

Establish readiness, controlled state changes, scoped event participation, cleanup and containment of failures. Restart and restoration preserve applicable integrity and isolation. No mandatory singleton, central state object, transaction/rollback, lifecycle state machine, concurrency model or concrete API is established. Gameplay and state subsystems specify detailed behavior, representations and persistence.

The accepted decision does not establish implementation, integration, verification, release or subsequent story activation.

## Related Decisions and Documentation

- [Initial entity-centric placement elaboration](ADR-00026_ENTITY_CENTRIC_AUTHORITATIVE_STATE_OWNERSHIP.md) — subsequent elaboration; no supersession.
- [DOC-00100 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499010640); [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202) — principal approvals.
- [DOC-00100 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499129017) — related architectural boundaries.
- [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847) — approved allocation and consolidation.
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md) — system-level decision elaborated, not superseded.
- [Engine Architecture](../ENGINE_ARCHITECTURE.md) — authoritative engine-wide architecture.
- [Engine Extension Contract](../contracts/ENGINE_EXTENSION_CONTRACT.md) — normative extension obligations.
- [System Architecture](../SYSTEM_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Engineering Concepts](../../development/ENGINEERING_CONCEPTS.md)
- [Decision Records](README.md)

No previous accepted ADR or requirement is superseded. Unapproved alternatives are not governing decisions.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
