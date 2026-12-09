# ADR-00022 — Language-Centered Graphical Authoring

**Status:** Accepted

**Approval Date:** 2026-12-09

**Approval Reference:** [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982); [ADR allocation](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562138117).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Creator starts with a language editor; the maintainer requires later visual game-world authoring of objects, properties and connections without a second authoritative source.

## Decision

Adopt language-centered integrated authoring. The future Game Designer creates or modifies the same declarative scripts behind the scenes, preserving unaffected content, comments and abstractions and using authoritative conversion. Sequential interfaces share the source; canonical JSON remains authoritative for gameplay. Layout metadata is development information, not gameplay geometry.

## Alternatives Considered

Independent authoring modes risk fragmented projects and duplicated editing logic; canonical-model-centered bidirectional editing requires reverse language generation and raises preservation complexity. Language-centered editing requires controlled source transformations but avoids general reverse conversion.

## Rationale

Authors can progress from script editing to complete visual authoring without adopting a separate representation or competing semantic model.

## Consequences

Graphical editing must protect source and communicate unsafe transformations; eventual complete graphical capability is not an initial IDE prerequisite. No mandatory synchronized editing, reverse conversion, direct JSON editing, coordinate-based mechanics, detailed visual design or framework.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00021](ADR-00021_PROGRESSIVE_INTEGRATED_CREATOR_ARCHITECTURE.md)
- [ADR-00009](ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md)
- [ADR-00013](ADR-00013_STRUCTURED_DECLARATIVE_AUTHORING_LANGUAGE.md)
- [ADR-00014](ADR-00014_MODULAR_SEMANTIC_CONVERSION_ARCHITECTURE.md)
- [Creator Architecture](../CREATOR_ARCHITECTURE.md)
- [Creator Contract](../contracts/CREATOR_CONTRACT.md)
- [Decision Records](README.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
