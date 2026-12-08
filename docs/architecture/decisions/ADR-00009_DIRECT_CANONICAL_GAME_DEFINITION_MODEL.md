# ADR-00009 — Direct Canonical Game Definition Model

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00103 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504488299); [DOC-00103 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504580862); [DOC-00103 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504614813); [DOC-00103 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504712939); [Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The engine needs a common authoritative authored representation while preserving definition/state separation, reusable gameplay semantics and independent object identities.

## Decision

Use validated canonical JSON-compatible objects directly. Independently identifiable elements are distinct objects linked by identities; support composable declarative expression data and explicit capability declarations. Authoring tools may assist, but the engine validates declarations instead of inferring intent. Dependencies of declared capabilities are resolved through approved composition.

## Alternatives Considered

A separate transformed definition model adds translation and duplication; hierarchical containment couples identity to organization; a generalized graph framework adds abstraction. Fixed configuration limits compound logic and embedded language strings add parsing. Automatic capability discovery alone or combined at canonical acceptance risks concealing incomplete declarations.

## Rationale

The direct object model supports authoring abstraction, predictable interpretation and modular composition without tying definitions to physical engine implementations.

## Consequences

Protect definitions from mutation, validate explicit declarations and semantic references, and retain derived lookup structures only as supplementary. Concrete schemas, identifiers, class models, expressions and module mappings remain deferred.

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
