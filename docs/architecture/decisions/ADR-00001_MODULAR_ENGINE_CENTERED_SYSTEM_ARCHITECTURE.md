# ADR-00001 — Modular Engine-Centered System Architecture

**Status:** Partially Superseded

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00099 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497457553); related approvals and consolidation in [Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497930433).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Asterweave must support an independently usable portable interactive fiction engine, optional first-party extensions, independent authoring and build capabilities, Creator, and independent host integration. The approved requirements specify canonical JSON game definitions and saved-game data, offline gameplay, zero third-party engine runtime dependencies, selective compilation and independent distributions.

A system-level architectural choice is required to coordinate these responsibilities without coupling gameplay to a specific development environment, runtime product, presentation technology or application. The architecture must maintain authoritative gameplay semantics and state, permit component reuse and avoid unnecessary infrastructure. [System Architecture](../SYSTEM_ARCHITECTURE.md) defines the resulting architecture; this record preserves the enduring choice and rationale.

## Decision

Adopt a modular, engine-centered system architecture with cohesive responsibilities and controlled, directed component dependencies. Components depend only on necessary capabilities through applicable documented contracts; mandatory component dependencies shall not form circular relationships.

The portable engine owns authoritative gameplay behavior and state and remains independent of consuming applications, authoring representations and tools, build and distribution preparation, physical resource access and platform-specific services. The independently usable core may collaborate with optional first-party extensions through approved contracts without mandating those optional implementations. Creator and supporting applications reuse authoritative capabilities without introducing reverse dependencies. First-party and independent hosts use the same applicable public engine contracts.

Canonical JSON game definition semantics provide the common boundary for authoring, conversion, compilation and loading. Authored definitions, active gameplay state and saved-game data remain distinct. Internal representations and validation placement are not prescribed by this decision.

Use capability-based execution boundaries rather than a mandatory runtime product. Distinguish development, authoring, preparation, playtesting and player gameplay logically, without mandating separate processes or physical environments. Preserve offline gameplay and independent distribution; compiled gameplay does not inherently require Creator, the original development environment or build tooling.

Adopt consumer-owned security with engine-owned integrity. Hosts and supporting tools own applicable application and execution-environment security; the engine owns data validation, gameplay correctness, encapsulation and state integrity. Asterweave protects the integrity of gameplay, not the security of the environment in which gameplay occurs. The engine is not a security sandbox. Preserve applicable defensive coding, validation, failure containment and interoperability obligations. Interoperability is governed by shared authoritative contracts.

This is a logical architecture, not a selection of repository layout, package/process boundaries, service topology, particular implementation patterns, frameworks, detailed interfaces or deployment technology. No new standalone system-level technical contract is required; subsequent subsystem architecture establishes applicable contracts within its approved responsibility.

## Alternatives Considered

| Subject | Alternatives and principal trade-offs |
| --- | --- |
| System model | Integrated application architecture simplifies centralized coordination but couples gameplay to authoring and presentation. Distributed service architecture permits independent service deployment but adds unjustified infrastructure, complexity and potential offline conflicts. The selected modular engine-centered approach preserves independent usability while requiring deliberate contracts. |
| Component relationships | A central coordinator simplifies orchestration but introduces an unnecessary shared dependency. Broad peer collaboration permits flexibility but risks cycles, ambiguous ownership and coupling. Directed dependencies provide controlled responsibility boundaries while requiring dependency management. |
| Information architecture | Representation-specific processing risks inconsistent gameplay and validation. A universal authoritative intermediate model adds transformation complexity. Canonical representation preserves shared semantics without prescribing internal optimized structures. |
| Execution boundaries | A standardized runtime simplifies initial selection but compromises portability. Platform-specific engine implementations introduce duplication and divergent semantics. Capability-based execution preserves the portable engine while requiring explicit prerequisites and verification. |
| Security and interoperability | Centralized enforcement adds unnecessary infrastructure. Original responsibility-based Option B retained integrity obligations but framed the engine too broadly as an application security concern. Original consumer-managed Option C would delegate engine acceptance and integrity incorrectly. Revised Option C preserves consumer security ownership and engine integrity without weakening defensive obligations. |
| Documentation disposition | Separate ADRs for every choice duplicate the cohesive rationale; an architecture document alone loses enduring decision traceability. One cohesive ADR and authoritative System Architecture preserve distinct documentation responsibilities. |

## Rationale

The approved requirements already establish independent core usability, portability, offline gameplay and independent authoring/build workflows. A modular engine-centered architecture satisfies these constraints without introducing unnecessary infrastructure or duplicating authoritative gameplay behavior. Controlled dependency direction protects optional capabilities from becoming mandatory and allows components to evolve and be verified independently.

Canonical information semantics support interoperable authoring, distribution and gameplay without making all consumers dependent on a single shared module. Capability-based execution makes development tooling distinct from gameplay requirements. The revised security allocation recognizes that declarative authored content does not execute arbitrary code, while valid JSON syntax alone does not establish acceptable content or safe operations. Host applications remain responsible for their own executable code and environment, and the engine retains its actual integrity and defensive programming obligations.

## Consequences

- Core usability, optional extension composition, selective compilation, independent conversion/build and independent host integration remain architectural commitments.
- Clear responsibility ownership and controlled contracts are necessary to avoid accidental coupling, duplicate semantics and unauthorized state access.
- Canonical definitions and saved-game representations must remain semantically distinct and portable across compatible hosts; transformation does not establish trust or validity.
- The compiled gameplay foundation and complete player-facing distributions have distinct responsibilities. Supporting components and development tooling must not introduce prohibited runtime dependencies.
- Host application security and engine integrity are distinct; no general-purpose security infrastructure or sandbox guarantee is established. Encrypted definitions remain subject to authoritative validation; encryption does not guarantee confidentiality against a player controlling the local execution environment.
- Compatibility and support claims require actual applicable evidence. Logical portability does not establish universal platform compatibility.
- Detailed internal engine architecture, gameplay, state, definition/loading, language/conversion, host integration, build/distribution and Creator decisions remain assigned to subsequent architecture work. Applicable contracts and further ADRs shall be established there as justified.
- This accepted decision does not establish implementation, integration, release, verification or subsequent story activation.

## Related Decisions and Documentation

| Approval | Relationship |
| --- | --- |
| [DOC-00099 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497457553) | Principal modular engine-centered model |
| [DOC-00099 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497552880) | Directed responsibility and dependency boundaries |
| [DOC-00099 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497639014) | Related canonical information architecture and logical data flows |
| [DOC-00099 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497712656) | Deployment and portability consequences |
| [DOC-00099 Decision 1.5 — Revised Option C](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497891688) | Security ownership and integrity consequences |
| [DOC-00099 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/99#issuecomment-7497930433) | Consolidation, ADR allocation and contract disposition |

- [System Architecture](../SYSTEM_ARCHITECTURE.md) — authoritative architectural responsibilities and constraints.
- [Product Overview](../../requirements/PRODUCT_OVERVIEW.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Programming Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Security Policy](../../../SECURITY.md)
- [Decision Records](README.md)

No previous accepted ADR or approved requirement is superseded. The original alternatives to Decision 1.5 were proposals, not accepted decisions.

## Subsequent Partial Supersession

**Disposition Date:** 2026-12-08

**Disposition Reference:** [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969); [Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908).

The original context and consequences concerning mandatory game-specific selective compilation and associated single-artifact expectations are superseded. The modular engine-centered system architecture, controlled directed dependencies, canonical representation model, capability-based execution, independent core and hosts, and consumer-owned security with engine-owned integrity remain effective. [ADR-00018 — Precompiled Modular Engine Distribution](ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md) records the replacement decision: complete minified core, separately minified selected extension artifacts and necessary dependencies, reusable release artifacts and no mandatory per-game source compilation, minification or bundling. The original substantive decision, alternatives, rationale and consequences above are preserved as historical decision information. See the [Build Tool Contract](../contracts/BUILD_TOOL_CONTRACT.md) and [Distribution Contract](../contracts/DISTRIBUTION_CONTRACT.md) for current obligations.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
