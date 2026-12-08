# ADR-00013 — Structured Declarative Authoring Language

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00104 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505489543); [DOC-00104 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505524904); [Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Asterweave needs approachable complete authoring without requiring traditional programming knowledge, while preserving a single canonical gameplay model.

## Decision

Use a formally structured domain-specific declarative scripting language with documented canonical semantic correspondence and abstractions. Preserve identities, applicable capability coverage, explicit declarations, state separation and independent authoring. Ren'Py is usability inspiration only.

## Alternatives Considered

A JSON-oriented language simplifies translation but exposes technical structure; direct construct correspondence limits ergonomics. Narrative inference introduces ambiguity. An independent semantic model conflicts with canonical authority and gameplay execution boundaries.

## Rationale

Domain-oriented abstraction provides approachable expression of complex supported gameplay while retaining predictable translation and authoritative canonical semantics.

## Consequences

More sophisticated semantic mapping, documentation and verification are needed. Concrete grammar, constructs, parser and mapping implementations remain deferred. Direct JSON authoring remains complementary; no arbitrary scripting or independent execution model is established.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [Authoring Language Architecture](../AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](../contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](../contracts/CONVERSION_CONTRACT.md)
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00005 — Declarative Gameplay Model](ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [ADR-00009 — Direct Canonical Game Definition Model](ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md)
- [Decision Records](README.md)
- [ADR-00014 — Modular Semantic Conversion Architecture](ADR-00014_MODULAR_SEMANTIC_CONVERSION_ARCHITECTURE.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
