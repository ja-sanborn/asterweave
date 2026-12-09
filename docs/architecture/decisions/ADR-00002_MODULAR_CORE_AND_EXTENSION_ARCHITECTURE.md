# ADR-00002 — Modular Core and Extension Architecture

**Status:** Partially Superseded

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00100 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498720412); [DOC-00100 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498783652); [DOC-00100 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498841755); [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

The portable engine must support all approved foundational gameplay independently of extensions, and selective compilation must exclude unrelated capabilities. Responsibility-oriented organization must preserve cohesion, controlled dependencies and encapsulation without prescribing an exhaustive implementation hierarchy.

## Decision

Adopt an independently functional modular core with optional first-party extensions, responsibility-oriented modular organization and explicit dependency-based composition. Components use only required capabilities; mandatory dependency relationships are directed and acyclic. The core does not depend on optional implementations. Selective composition includes necessary direct and transitive dependencies and establishes compatible readiness. See the Engine Architecture and Engine Extension Contract for governing obligations.

## Alternatives Considered

| Subject | Alternatives and principal trade-offs |
| --- | --- |
| Core model | Feature-rich core simplifies integration but risks unnecessary growth; a microkernel increases modularity but risks making foundational capabilities depend on optional extensions. The selected modular core balances completeness and optional augmentation. |
| Organization | Layered organization gives predictable direction but may fragment cohesive behavior; domain-only organization localizes change but risks duplicated shared rules and integrity responsibilities. Responsibility-oriented organization combines cohesive domains with identifiable shared authority. |
| Composition | Fixed universal composition simplifies initialization but restricts selective compilation; dynamic discovery adds hidden dependencies and complexity. Explicit dependency-based composition supports predictable selection and readiness. A fixed default may be appropriate. |

## Rationale

The selected model meets the complete-core benchmark without requiring every capability in every game. Explicit dependencies and cohesive responsibility ownership support selective composition, independent verification, portability and SOLID without an unnecessary framework.

## Consequences

Capability ownership, dependencies and compatibility must be identifiable; optional implementations cannot become required by the complete core. Core and extensions remain portable, offline and zero-third-party-runtime. No prescribed module inventory, class hierarchy, discovery mechanism or resolution algorithm; subsequent gameplay, state and build design establishes specific mechanisms.

The accepted decision does not establish implementation, integration, verification, release or subsequent story activation.

## Related Decisions and Documentation

- [DOC-00100 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498720412); [DOC-00100 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498783652); [DOC-00100 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7498841755) — principal approvals.
- [DOC-00100 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499237847) — approved allocation and consolidation.
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md) — system-level decision elaborated, not superseded.
- [Engine Architecture](../ENGINE_ARCHITECTURE.md) — authoritative engine-wide architecture.
- [Engine Extension Contract](../contracts/ENGINE_EXTENSION_CONTRACT.md) — normative extension obligations.
- [System Architecture](../SYSTEM_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Engineering Concepts](../../development/ENGINEERING_CONCEPTS.md)
- [Decision Records](README.md)

No previous accepted ADR or requirement is superseded. Unapproved alternatives are not governing decisions.

## Subsequent Partial Supersession

**Disposition Date:** 2026-12-08

**Disposition Reference:** [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969); [Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

The original physical selective core compilation and associated artifact expectations are superseded. The complete independently usable modular core, optional first-party extensions, explicit acyclic dependencies, controlled runtime participation, collaboration, compatibility and readiness remain effective. [ADR-00018 — Precompiled Modular Engine Distribution](ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md) records the replacement decision: complete minified core, separately minified selected extension artifacts and necessary dependencies, reusable release artifacts and no mandatory per-game source compilation, minification or bundling. The original substantive decision, alternatives, rationale and consequences above are preserved as historical decision information. See the [Build Tool Contract](../contracts/BUILD_TOOL_CONTRACT.md) and [Distribution Contract](../contracts/DISTRIBUTION_CONTRACT.md) for current obligations.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
