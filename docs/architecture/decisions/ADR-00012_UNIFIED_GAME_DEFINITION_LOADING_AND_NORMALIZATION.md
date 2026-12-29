# ADR-00012 — Unified Game Definition Loading and Normalization

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00103 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504792190); [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172); [Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Plain JSON, declarative language and encrypted definitions must converge on canonical objects without burdening the portable engine or requiring unrelated loading capabilities.

## Decision

Use a unified loading contract outside the engine with representation-specific normalization, authoritative converter reuse, selective loading capabilities and consistent structured diagnostics. Preserve semantics, validate before acceptance and contain failures.

## Alternatives Considered

Independent interfaces put coordination on consumers; an engine-integrated universal loader violates portability and selective composition boundaries. Simple results lack actionable diagnostics; comprehensive recovery infrastructure adds unnecessary complexity.

## Rationale

Consistent integration and diagnostics preserve representation independence while allowing only needed capabilities to participate.

## Consequences

Already materialized canonical objects need no unnecessary serialization. Normalization and decryption do not establish trust. At the foundational decision, identification, loading interfaces, diagnostic schemas and cryptographic details were deferred; no universal implementation or sandbox is required. The subsequent approved [DEV-00208 Decisions 1–4](https://github.com/ja-sanborn/asterweave/issues/208) elaborate initial plain JSON recovery in the [Plain JSON Loading Contract](../contracts/PLAIN_JSON_LOADING_CONTRACT.md): standalone normalization, duplicate-member rejection, native numeric round-trip fidelity and fixed independent representation safeguards. This elaboration does not supersede the ADR or establish other representations.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [Game Definition Architecture](../GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](../contracts/GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](../contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00002 — Modular Core and Extension Architecture](ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00008 — Portable Saved-Game Representation and Restoration](ADR-00008_PORTABLE_SAVED_GAME_REPRESENTATION_AND_RESTORATION.md)
- [Decision Records](README.md)
- [DOC-00103 Decision 1.10](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504930934)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
