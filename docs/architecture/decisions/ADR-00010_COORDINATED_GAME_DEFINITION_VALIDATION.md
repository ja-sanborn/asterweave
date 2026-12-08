# ADR-00010 — Coordinated Game Definition Validation

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00103 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504737591); [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172); [Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Definitions originate in different representations and tools. Unified validity and cross-domain integrity are needed without excessive coupling.

## Decision

Adopt coordinated validation with domain-specific responsibilities and authoritative reuse. Establish applicable validity at the engine acceptance boundary; reject invalid input without silent repair or invalid state. Share structured diagnostic semantics with loading.

## Alternatives Considered

A centralized validator risks excessive coupling; independently distributed validators risk inconsistent semantics and incomplete cross-domain checks. Minimal diagnostics lack actionable information, while a comprehensive recovery framework adds speculative complexity.

## Rationale

Responsible components can supply domain knowledge while unified requirements preserve consistency, integrity and reuse.

## Consequences

Validation covers structural, semantic, reference, capability, compatibility and integrity concerns. Prior processing is not proof of trust; no mandatory pipeline, schema library, diagnostic schema or validation algorithm is approved.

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
