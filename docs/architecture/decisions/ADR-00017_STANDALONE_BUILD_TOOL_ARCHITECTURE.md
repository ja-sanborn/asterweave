# ADR-00017 — Standalone Build Tool Architecture

**Status:** Accepted

**Approval Date:** 2026-12-08

**Approval Reference:** [Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7541921011) as amended by [Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969); [Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542600428); [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Authors need independent game preparation and Creator integration with consistent semantics, diagnostics and failures.

## Decision

Provide a dedicated first-party standalone application with documented command-line invocation, external process boundary and common structured outcomes. Creator coordinates rather than implements preparation. Use bounded invocations, progress, success/failure/cancellation, diagnostic reuse and output integrity. Game preparation uses precompiled artifacts under ADR-00018.

## Alternatives Considered

Embedded Creator compilation couples independent invocation to the IDE. Basic console-only execution is simpler but requires parsing messages; an extensible orchestration framework adds unnecessary complexity. External invocation with structured bounded lifecycle preserves independence while permitting IDE integration.

## Rationale

One authoritative application avoids competing interpretations and separates application failures. Structured outcomes support automated and interactive consumers.

## Consequences

Requires documented invocation and communication, compatibility, cancellation, cleanup and protection of previous valid outputs. No fixed runtime, protocol, pipeline or infrastructure selected.

Acceptance does not establish implementation, integration, release, verification or subsequent story activation.

## Related Decisions and Documentation

- [Build Tool Architecture](../BUILD_TOOL_ARCHITECTURE.md)
- [Build Tool Contract](../contracts/BUILD_TOOL_CONTRACT.md)
- [ADR-00018](ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md)
- [Decision Records](README.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
