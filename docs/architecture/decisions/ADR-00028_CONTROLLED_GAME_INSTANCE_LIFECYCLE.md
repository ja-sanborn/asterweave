# ADR-00028 — Controlled Game Instance Lifecycle

**Status:** Accepted

**Approval Date:** 2026-12-20

**Approval Reference:** [DEV-00204 Decision 1](https://github.com/ja-sanborn/asterweave/issues/204#issuecomment-7891309206); [Decision 2](https://github.com/ja-sanborn/asterweave/issues/204#issuecomment-7891332144); [Decision 3](https://github.com/ja-sanborn/asterweave/issues/204#issuecomment-7891353817); [Decision 4](https://github.com/ja-sanborn/asterweave/issues/204#issuecomment-7891380429).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Independent game instances need controlled readiness, replay, conclusion and release without duplicating definition acceptance, composition or authoritative state responsibilities.

## Decision

Create a logical instance from an authentic accepted definition and composition plan. Explicit initialization establishes fresh authoritative state first, then runtime composition and collaborators, and establishes readiness only when all applicable requirements are met. The applicable lifecycle conditions and failure outcomes are specified in the [State Contract](../contracts/STATE_CONTRACT.md#initial-core-instance-lifecycle).

Restart from ready or concluded retires the preceding execution before establishing another, preserving logical identity. Reject conflicting and reentrant requests. Reject nondestructive release preflight failures without invalidating a usable preceding condition; fail closed where integrity cannot be established. Failed instances may only be released. Release is independent of conclusion, terminal and idempotent; cleanup failure never represents successful cleanup.

Scope mutable state, initialized compositions, derived information and subscriptions to individual executions; preserve shareable protected definitions, immutable plans and compatible stateless functionality. Guard access by current execution identity, lifecycle conditions and integrity; revoke obsolete interfaces. Conclusion retires gameplay-only resources and retains the definition and plan for restart. Release relinquishes remaining owned resources and unnecessary references.

## Alternatives Considered

Irreversible conclusion and mandatory sequential conclusion/release restrict host flexibility. Raw definition acceptance within lifecycle or deferred configuration couples responsibilities. Preparing concurrent executions complicates exclusive ownership and cleanup; in-place reset risks residual state. Retained inactive runtime resources and shared initialized compositions impose unnecessary lifecycle complexity.

## Rationale

Controlled fresh execution reuses the existing acceptance, state and composition boundaries; isolates failure and gameplay participation; and avoids imposing general transactions, resource pooling or a formal state-machine framework.

## Consequences

There is no universal restart rollback or automatic recovery. Detached immutable observations do not confer ongoing gameplay access. The initial increment is limited to established placement state and representative internal collaborators; authored completion evaluation, restoration, extensions, host session management, application termination and concrete public API integration remain deferred.

This decision does not establish implementation, verification, release or downstream activation.

## Related Decisions and Documentation

- [ADR-00004](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [ADR-00024](ADR-00024_EXPLICIT_CORE_CAPABILITY_COMPOSITION.md)
- [ADR-00025](ADR-00025_SCOPED_SYNCHRONOUS_CORE_COLLABORATION.md)
- [ADR-00027](ADR-00027_PREPARED_STATE_COMMITMENT_AND_FAILURE_INTEGRITY.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md#engine-lifecycle)
- [State Contract](../contracts/STATE_CONTRACT.md#initial-core-instance-lifecycle)
- [Decision Records](README.md)

No accepted ADR is superseded.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
