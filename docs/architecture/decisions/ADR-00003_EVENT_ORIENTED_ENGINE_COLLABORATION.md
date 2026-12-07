# ADR-00003 — Event-Oriented Engine Collaboration

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320); [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Optional extensions must augment reusable behavior without knowledge of unrelated concrete implementations. The maintainer identified structural coupling risks in the original contract-based recommendation and asked whether Observer and SOLID favored events. Predictable gameplay, explicit dependencies and state integrity remain necessary.

## Decision

Adopt revised Option D: event-oriented, contract-governed collaboration. Prefer Observer-based notifications for multiple independently configured participants; use purpose-specific abstractions for requests, constraints, augmentation, substitution and authoritative decisions. Notification is not independent authorization for state mutation or protected access. Define applicable ordering, reentrancy, failure and subscription semantics through contracts. See the Engine Architecture and Engine Extension Contract for governing obligations.

## Alternatives Considered

| Subject | Alternatives and principal trade-offs |
| --- | --- |
| Direct component integration | Simple but direct relationships can proliferate and participation can become fragmented. |
| Event-driven architecture | Strong structural decoupling and open/closed alignment but hidden temporal dependencies, ordering and failure risks if every interaction is modeled as an event. |
| Original contract-based participation | Controls augmentation and ownership but without explicit event preference may lead to coordination components knowing concrete extensions. |
| Revised event-oriented contract-governed model | Combines independent notification with controlled authoritative collaboration; requires deliberate event semantics and ownership. |

## Rationale

Observer reduces concrete publisher/subscriber dependencies and supports open/closed and dependency inversion. Structural decoupling is not absence of behavioral or temporal coupling. Requests, pre-decision contributions and notifications have different semantic purposes. Appropriate complementary GoF patterns may be used where justified.

## Consequences

Extensions and subscriptions are explicitly scoped and registered or composed; conflicts, hidden dependencies and incidental notification ordering must not determine gameplay. State changes remain subject to authoritative behavior. No universal event bus, asynchronous messaging, event sourcing, dispatcher class or priority mechanism is approved. Extension event obligations belong to the foundational contract; detailed gameplay, state and host notification contracts remain subsequent work.

The accepted decision does not establish implementation, integration, verification, release or subsequent story activation.

## Related Decisions and Documentation

- [DOC-00100 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498938320) — principal approval.
- [DOC-00100 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499073202); [DOC-00100 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499129017) — related architectural boundaries.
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
