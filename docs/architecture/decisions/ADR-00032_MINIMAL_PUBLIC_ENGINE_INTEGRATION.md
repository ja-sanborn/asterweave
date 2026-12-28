# ADR-00032 — Minimal Public Engine Integration

**Status:** Accepted

**Approval Date:** 2026-12-28

**Approval Reference:** [DEV-00207](https://github.com/ja-sanborn/asterweave/issues/207): [Decision 1](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8163679949); [Decision 2](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8163935622); [Decision 3](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164365971); [Decision 4](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164533872); [Decision 5](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164602629); [Decision 6](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164720050).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The implemented foundational core exposes internal collaborations, lifecycle and bounded spatial behavior. Independent consumers need a stable, portable integration boundary without depending on or duplicating these implementations.

## Decision

Establish a deliberately minimal JSON-compatible data boundary with narrow callable establishment and stable logical instance association. The engine accepts canonical candidates and chooses trusted production descriptors; explicit initialization and lifecycle guards retain existing authority. Use consistent structured requests and independently classified outcomes with detached, sanitized projections. Provide separate pure foundational interaction-information and disclosure-scoped presentation-information queries; preserve Look and Move independence and domain semantics. Adopt independent public API Semantic Versioning at 1.0.0 with optional major/minimum-minor compatibility requirement at establishment, independent of canonical format and engine product release. Internal notifications, composition, state and processors remain internal. The [initial contract](../contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) specifies the approved details.

## Alternatives Considered

Exposing existing runtime objects couples consumers to implementation and risks state leakage. Mandatory universal facades, generalized messaging and global registries add unsupported architecture. Combined or implicit observation/presentation queries can bypass authored capabilities and disclosure. Arbitrary canonical lookup leaks information. Coupling API identity to the engine release or canonical format conflates independent compatibility responsibilities.

## Rationale

Narrow delegation preserves SOLID responsibilities, encapsulation and proportionate facade-like and command-like design without a required class pattern. Explicit scoped queries enable reconciliation without mutation or privileged access. Independent Semantic Versioning makes contractual evolution and detectable incompatibility explicit.

## Consequences

Consumers check compatibility, establish and explicitly initialize instances, request current information, submit semantic interactions and reconcile presentation without interpreting narrative as authority. Engine owners retain authoritative validation, composition, execution, state and disclosure. Internal refactoring must preserve the supported contract. Exact callable signatures and remaining implementation-specific representations require documentation and verification during authorized implementation. No physical parsing, public events, historical API adapters, formal release support or new capabilities are established. Acceptance is not implementation, verification, release or activation.

## Related Decisions and Documentation

- [Public Engine API Contract](../contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [State Contract](../contracts/STATE_CONTRACT.md)
- [Host Integration Contract](../contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../contracts/PRESENTATION_CONTRACT.md)
- [ADR-00015](ADR-00015_COMMON_PUBLIC_ENGINE_INTEGRATION_BOUNDARY.md)
- [ADR-00016](ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md)
- [ADR-00028](ADR-00028_CONTROLLED_GAME_INSTANCE_LIFECYCLE.md)
- [ADR-00030](ADR-00030_COHERENT_INTERACTION_OUTCOMES.md)
- [ADR-00031](ADR-00031_BOUNDED_AUTHORITATIVE_SPATIAL_EXPLORATION.md)
- [Decision Records](README.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
