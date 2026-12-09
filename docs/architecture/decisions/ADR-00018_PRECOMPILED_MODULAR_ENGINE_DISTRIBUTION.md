# ADR-00018 — Precompiled Modular Engine Distribution

**Status:** Accepted

**Approval Date:** 2026-12-08

**Approval Reference:** [Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542252970) effective through [Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969); [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542425246); [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The original selective compilation requirement specified one game-specific minified file. The maintainer clarified the complete core is always included and proposed precompiled extensions explicitly selected by authors.

## Decision

Release preparation produces a complete minified core and individually minified extension artifacts, initially coordinated with identifiable component versions and compatibility requirements. Game preparation validates explicitly selected artifacts, includes necessary dependencies, retains selected unused extensions, excludes unrelated unselected extensions and validates canonical gameplay requirements. No mandatory per-game source compilation, minification or bundling. Physical inclusion differs from runtime participation. This decision partially supersedes the physical selective compilation and artifact expectations of ADR-00001 and ADR-00002 only; preserve all unaffected modularity, portability, dependency and composition obligations.

## Alternatives Considered

Fine-grained selective source compilation adds mapping and build verification complexity. Universal complete engine includes unrelated extensions. Combined precompiled artifact still requires per-game bundling. Separate precompiled artifacts retain selective extension distribution; independently versioned releases add unnecessary initial complexity, while unified release without explicit component compatibility restricts evolution.

## Rationale

Coordinated releases with explicit compatibility and separate artifacts permit simpler reuse and targeted validation without mandatory game-specific source selection.

## Consequences

Requires authoritative release information, integrity validation and semantic/interface preservation across minified artifacts. Release verification and preparation validation remain distinct. No concrete compiler, version scheme, metadata, loader or release automation selected.

Acceptance does not establish implementation, integration, release, verification or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00001](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md) — partially superseded.
- [ADR-00002](ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md) — partially superseded.
- [ADR-00009](ADR-00009_DIRECT_CANONICAL_GAME_DEFINITION_MODEL.md) — preserved.
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [Build Tool Contract](../contracts/BUILD_TOOL_CONTRACT.md)
- [Distribution Contract](../contracts/DISTRIBUTION_CONTRACT.md)
- [Decision Records](README.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
