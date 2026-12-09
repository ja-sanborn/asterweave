# ADR-00020 — Gameplay Foundation and Complete Distribution

**Status:** Accepted

**Approval Date:** 2026-12-08

**Approval Reference:** [Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542648858); [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Independent integrators need engine and definition artifacts; authors also need playable distributions without building a host.

## Decision

Provide two distinguishable preparation targets through common Build Tool contracts: host-independent gameplay foundation and complete player-facing distribution with compatible host, applicable converter, recovery and necessary resources. Explicit preparation configuration and resource requirements determine contents. Preserve canonical semantics, artifact identity and capability-based execution boundaries.

## Alternatives Considered

Foundation-only preparation shifts complete assembly to Creator or independent callers and risks duplication. A universal packaging/deployment framework introduces unnecessary infrastructure. Two targets preserve independent integration and author convenience.

## Rationale

The engine and authored definition are reusable across compatible hosts. Complete preparation assembles applicable player-facing capabilities without competing with host or engine behavior.

## Consequences

Requires explicit configuration, resource completeness and failure obligations. No mandatory native packaging, installers, deployment, hosting, updates or archive format. Capability-based support and offline requirements elaborate existing policy under Decision 1.7.

Acceptance does not establish implementation, integration, release, verification or subsequent story activation.

## Related Decisions and Documentation

- [ADR-00017](ADR-00017_STANDALONE_BUILD_TOOL_ARCHITECTURE.md)
- [ADR-00018](ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md)
- [ADR-00019](ADR-00019_PROPORTIONATE_GAME_DEFINITION_ENCRYPTION.md)
- [ADR-00016](ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md)
- [Distribution Architecture](../DISTRIBUTION_ARCHITECTURE.md)
- [Distribution Contract](../contracts/DISTRIBUTION_CONTRACT.md)
- [Decision Records](README.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
