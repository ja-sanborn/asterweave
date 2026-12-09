# ADR-00019 — Proportionate Game Definition Encryption

**Status:** Accepted

**Approval Date:** 2026-12-08

**Approval Reference:** [Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542558857); [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Distributed canonical JSON should not be immediately readable or casually modifiable. Open-source code and local recovery limit content protection.

## Decision

Use straightforward proportionate genuine encryption, separate encrypted definition with custom extension and compatible local recovery outside the portable engine. Preserve semantics, unchanged release artifacts and authoritative post-recovery validation. No anti-cheat, DRM, player authentication, complex key infrastructure or mandatory saved-game encryption.

## Alternatives Considered

Encoding alone does not satisfy encryption; managed key or licensing infrastructure exceeds scope and impairs simplicity/offline operation. Lightweight encryption is the selected deterrent.

## Rationale

Discourage casual viewing and modification without pretending to prevent deliberate reverse engineering or modification.

## Consequences

Recovery information remains accessible to the execution environment. Invalid or unrecoverable representations fail appropriately; otherwise valid modified definitions do not require anti-modification enforcement. No particular algorithm, library, key placement or extension selected.

Acceptance does not establish implementation, integration, release, verification or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00012](ADR-00012_UNIFIED_GAME_DEFINITION_LOADING_AND_NORMALIZATION.md) — preserved.
- [Build Tool Architecture](../BUILD_TOOL_ARCHITECTURE.md)
- [Distribution Architecture](../DISTRIBUTION_ARCHITECTURE.md)
- [Game Definition Loading Contract](../contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [Decision Records](README.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
