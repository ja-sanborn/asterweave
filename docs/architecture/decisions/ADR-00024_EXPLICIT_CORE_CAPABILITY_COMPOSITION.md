# ADR-00024 — Explicit Core Capability Composition

**Status:** Accepted

**Approval Date:** 2026-12-17

**Approval Reference:** [DEV-00201 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823112095); [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823197099).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The first executable core increment requires controlled selection, dependency closure, compatibility, deterministic initialization and resource ownership without implementing instance lifecycle or optional extension composition.

## Decision

Use explicit internal capability descriptors, a validated dependency-first composition plan, exact internal interface compatibility, and scoped factory or constructor injection. Distinguish available, required and participating capabilities. Composition owns acquired resources and cleans up partial initialization and releases in controlled reverse order, containing cleanup failures. Preserve the distinction between composition readiness and individual game-instance readiness, as specified in the [Core Composition and Collaboration Contract](../contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md).

## Alternatives Considered

| Alternative | Trade-offs |
| --- | --- |
| Fixed predefined composition | Simple initial assembly, but inflexible and may construct unnecessary functionality. |
| Decentralized component assembly | Local construction, but complicates shared dependency ownership, cycle detection and readiness. |
| Explicit dependency-based composition | Predictable resolution and narrow interfaces with a bounded composition responsibility. |
| Caller-owned or shared engine resources | Reduces local management or duplication, but distributes cleanup responsibility or introduces premature shared lifecycle complexity. |
| Composition-owned resources | Explicit ownership, failure containment and isolation with a proportionate cleanup responsibility. |

## Rationale and Consequences

The selected approach preserves independently usable core functionality and supports subsequent definition acceptance and instance lifecycle without a service locator, general-purpose container, dynamic discovery or optional implementation dependencies. Internal interface revision tokens do not establish authored or release versioning. Implementation and verification require separate authorization and evidence.

## Related Decisions and Documentation

- [ADR-00002](ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md) — elaborated; not superseded.
- [ADR-00018](ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md) — complete-core artifact distinction preserved.
- [ADR-00025](ADR-00025_SCOPED_SYNCHRONOUS_CORE_COLLABORATION.md)
- [Core Composition and Collaboration Contract](../contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
