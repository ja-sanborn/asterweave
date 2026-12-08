# ADR-00011 — Independent Game Definition Versioning and Compatibility

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00103 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504760945); [Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Games, canonical formats, engine releases, extensions and saved data can evolve independently; matching versions alone does not ensure compatible interpretation or restoration.

## Decision

Distinguish game identity and revision, definition format and engine/extension requirements from saved-game format. Identify explicit compatibility requirements and validate supported semantics; document controlled evolution.

## Alternatives Considered

Engine-coupled versioning unnecessarily ties authored data to engine releases. Automatic migration and indefinite backward compatibility introduce unapproved maintenance and verification commitments.

## Rationale

Independent responsibilities permit internal refactoring and game evolution while preserving compatible authored meaning.

## Consequences

Unsupported formats and capabilities are rejected; saved-game compatibility remains separately governed. Concrete identifiers, version numbering, ranges, fingerprints, migration and deprecation mechanisms are deferred.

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
