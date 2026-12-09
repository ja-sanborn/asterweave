# ADR-00021 — Progressive Integrated Creator Architecture

**Status:** Accepted

**Approval Date:** 2026-12-09

**Approval Reference:** [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561578135); [DOC-00107 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561776544); [DOC-00107 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562003546); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982); [ADR allocation](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562138117).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Creator must support approachable game development while preserving independently usable engine, conversion and preparation functionality. Language-focused initial delivery must not wait for the future graphical designer or later hosts.

## Decision

Adopt a progressive integrated IDE with an independent logical development project, responsive coordinated validation and integrated external preparation orchestration. Initial authoring uses only the declarative language. Applicable components remain authoritative and independently usable.

## Alternatives Considered

An editor with external tools fragments development; a comprehensive IDE from inception delays usefulness. Definition-centric projects simplify initial storage but constrain resource/configuration organization; a proprietary package risks coupling. Explicit-only validation delays feedback; continuous exhaustive validation risks excess processing. Basic external build integration offers less guidance; extended release management expands scope.

## Rationale

Progressive delivery provides an integrated author experience while preserving authoritative boundaries and independent use.

## Consequences

Requires project lifecycle, source and configuration correlation, diagnostic coordination and documented external Build Tool outcomes. No specific delivery schedule, project format, framework, dependency, build automation or host selection. Graphical authoring and semantic debugging rationale are in the related ADRs.

Acceptance establishes architectural direction, not implementation, verification, integration, release or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00022](ADR-00022_LANGUAGE_CENTERED_GRAPHICAL_AUTHORING.md)
- [ADR-00023](ADR-00023_SEMANTIC_BREAKPOINT_DEBUGGING_AND_ISOLATED_PLAYTESTING.md)
- [ADR-00017](ADR-00017_STANDALONE_BUILD_TOOL_ARCHITECTURE.md)
- [ADR-00020](ADR-00020_GAMEPLAY_FOUNDATION_AND_COMPLETE_DISTRIBUTION.md)
- [Creator Architecture](../CREATOR_ARCHITECTURE.md)
- [Creator Contract](../contracts/CREATOR_CONTRACT.md)
- [Decision Records](README.md)

No existing accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
