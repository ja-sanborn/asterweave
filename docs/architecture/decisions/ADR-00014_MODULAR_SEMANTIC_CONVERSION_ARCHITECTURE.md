# ADR-00014 — Modular Semantic Conversion Architecture

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00104 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505603532); [DOC-00104 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505676207); [DOC-00104 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505782212); [Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Independent and integrated authoring and loading require one authoritative translator, actionable diagnostics and separation from portable gameplay execution.

## Decision

Use modular semantic translation with logical interpretation, resolution, construction, validation collaboration and outcome responsibilities. Coordinate language-specific and authoritative canonical validation with source-aware diagnostics. Provide independent author access and integrated language-based loading with selective converter reuse; canonical output need not be serialized.

## Alternatives Considered

Direct parsing and construction as a foundational prescription risks tight coupling; a mandatory compiler-style intermediate representation introduces unnecessary commitment. Minimal language diagnostics burden authors; independent canonical validation duplicates rules. A standalone-only application can add integration barriers, while Creator-centered conversion conflicts with independent access. Moving conversion into the portable engine conflicts with established boundaries.

## Rationale

Reusable conversion and coordinated validation support independent authors, consuming tools and direct script-based loading while preserving canonical authority and portable gameplay independence.

## Consequences

Maintain traceability, compatibility, documented integration and failure integrity; logical responsibilities need not be separate physical modules. Concrete parser, intermediate representations, interfaces, invocation and packaging remain deferred. Conversion success does not establish trust or game-instance readiness.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [Authoring Language Architecture](../AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](../contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](../contracts/CONVERSION_CONTRACT.md)
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00009 — Direct Canonical Game Definition Model](ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md)
- [Decision Records](README.md)
- [ADR-00010 — Coordinated Game Definition Validation](ADR-00010_COORDINATED_GAME_DEFINITION_VALIDATION.md)
- [ADR-00011 — Independent Game Definition Versioning and Compatibility](ADR-00011_INDEPENDENT_GAME_DEFINITION_VERSIONING_AND_COMPATIBILITY.md)
- [ADR-00012 — Unified Game Definition Loading and Normalization](ADR-00012_UNIFIED_GAME_DEFINITION_LOADING_AND_NORMALIZATION.md)
- [ADR-00013 — Structured Declarative Authoring Language](ADR-00013_STRUCTURED_DECLARATIVE_AUTHORING_LANGUAGE.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
