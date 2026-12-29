# Tests

## Purpose

This directory contains test implementations and supporting verification resources for Asterweave.

## Responsibilities

Maintain resources used to verify approved requirements and implemented product capabilities, including:

- Test implementations.
- Test fixtures and test-specific data.
- Test doubles, utilities and supporting resources.
- Verification resources for approved product components and development infrastructure.

Follow the authoritative [Testing Standards](../docs/development/TESTING_STANDARDS.md) and [Testing Standards — Test Resources, Execution and Accountability](../docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) when designing, organizing, implementing, executing, reviewing and maintaining applicable verification resources.

Organize tests according to cohesive verification responsibilities, broadly corresponding to source organization where appropriate. Do not require a one-to-one correspondence between production and test files.

Use specialized test groups and shared supporting resources where justified by their verification responsibilities. Do not introduce speculative test hierarchies.

Maintain applicable requirements traceability, independently justified expected results, meaningful behavioral coverage, isolation, repeatability and verification evidence.

Maintain affected verification resources alongside applicable implementation and requirement changes. Apply approved review, maintenance and exception requirements.

## Boundaries

Production implementation belongs in `src/`. Public examples and demonstration resources belong in `samples/`.

Keep test-only implementations and supporting resources separate from production implementation and distributions.

Maintain authoritative testing standards and general development documentation in their designated documentation locations.

Apply the applicable [Coding Standards](../docs/development/CODE_STYLE.md) and [shared formatting configuration](../.editorconfig) to test implementations and supporting resources. Apply testing-specific naming, organization, design and specialized representation requirements in accordance with the Testing Standards.

Preserve intentionally constructed verification data, including deliberately invalid and specialized representations.

Use approved development runtimes, dependencies and execution mechanisms. Testing requirements do not independently authorize new dependencies, execution technologies, production interfaces or architecture.

Do not commit generated test reports or local verification artifacts. Protect confidential verification information and follow applicable security and contribution requirements.

## Contents

| Area | Responsibility |
| --- | --- |
| [Foundational Game Definition](gameDefinition.test.js) | DEV-00200 canonical representation, identity, explicit roles, relationships, nonmutation and reference definitions. |
| [Canonical Definition Acceptance](gameDefinitionValidation.test.js) | DEV-00202 authoritative semantic, capability, compatibility, data integrity, diagnostics and resource-boundary verification. |
| [Authoritative Gameplay State](gameplayState.test.js) | DEV-00203 authentic acceptance, placement and absence, detached inspection, mutation constraints, atomicity, controlled integrity failure, isolation and notification separation. Trusted synthetic proxy probes exercise preparation failure and reentrancy without production test hooks; they do not establish hostile-JS isolation. |
| [Game Instance Lifecycle](gameInstance.test.js) | DEV-00204 authentic creation, explicit readiness, normal operation eligibility, restart and absence reset, stale guards, scoped ownership, failure containment, reentrancy and release. Synthetic providers are not semantic gameplay implementations. |
| [Gameplay Interaction](gameplayInteraction.test.js) | DEV-00205 actual accepted spatial/nonspatial fixtures, semantic validation and declared participation, read-only evaluation, coherent authorized consequences, classifications, protected outcomes, reentrancy, notification delivery/failure, stale access, integrity containment and isolation. Representative common processing, not production actions. |
| [Public Engine Integration](publicEngine.test.js) | DEV-00207 public-only contract verification: API version, acceptance, explicit lifecycle, strict requests, Look/Move, scoped queries, detached data, disclosure, reentrant rejection, reconciliation, independent consumer, isolation and external failure containment. |
| [Spatial Exploration](spatialExploration.test.js) | Actual independent production Look and Move providers, bounded canonical acceptance, disclosure, deterministic projections, traversal, feedback, state commitment, occurrence, isolation and lifecycle. |
| [Core Composition](coreComposition.test.js) | DEV-00201 plans, dependency resolution, initialization, ownership, release and reference execution. |
| [Notification Import Order](notificationImportOrder.test.js) | DEV-00201 reversed native module evaluation in a separately isolated test process. |
| [Notification Scope](notificationScope.test.js) | DEV-00201 scoped delivery, ordering, payload protection, duplication, reentrancy and failure containment. |
| [Infrastructure Tests](infrastructure/README.md) | Maintained verification of approved development configuration. |

Use the canonical full-suite and applicable focused execution procedures in [Development and Testing Infrastructure](../docs/development/DEVELOPMENT_INFRASTRUCTURE.md). The infrastructure tests do not establish implemented engine behavior.

### Initial exploration verification design (pending implementation)

Derive independent expected outcomes from the [approved DEV-00206 decisions](https://github.com/ja-sanborn/asterweave/issues/206) and [initial exploration contract](../docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation). Verify conditional single placed-player acceptance, optional field defaults/types/role applicability, independent capability participation with actual providers, nonspatial valid definitions, surroundings and targeted Look, deterministic authored-order permitted data, limited inaccessible acknowledgment and equivalent protected hidden/nonlocal/nonexistent rejection, directional/parallel/self/cross-world traversal, denied movement, actual player placement only, authored feedback applicability, occurrence delivery and failure containment, restart/stale execution, isolation, and definition preservation. Reconcile predecessor fixtures (including nonspatial Look declarations) with the evolved validation contract without weakening their original verification intent. Use actual approved native testing infrastructure. The spatial exploration suite exercises these expectations; the common processor suite retains representative unsuccessful behavior, since production exploration has no distinct unsuccessful mechanic.

### Initial plain JSON normalization verification

[plainJsonLoading.test.js](plainJsonLoading.test.js) derives PJ01–PJ13 from [DEV-00208](https://github.com/ja-sanborn/asterweave/issues/208) and the [Plain JSON Loading Contract](../docs/architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md#usage-and-verification): noncoercing supplied text, native recovery, equivalent canonical candidates, decoded duplicate names, numeric round-trip fidelity including signed zero, supported unfamiliar presentation, all five representation resource boundaries, distinct syntax/representation/resource/operational and authoritative rejection, recoverability and integrity. Uses the documented public engine interface for authoritative outcomes and direct acceptance. Deliberately invalid and resource-limit fixture text is constructed within the test; large inputs are generated at execution rather than committed as large files. PJ13 spawns the approved Node runtime with its native permission model, repository read permission only and network permission denied, and actually executes supported normalization and public establishment. This is bounded runtime offline evidence, not general host certification. The focused native command is `node --test --test-isolation=process --test-reporter=spec tests/plainJsonLoading.test.js`; the canonical full suite and supplementary production coverage include it. Record actual revision-specific results separately.

### Initial public integration verification

The [DEV-00207 approved public API contract](../docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) and the story's 22 criteria govern PE01–PE10. Public-only tests establish representative compatible and incompatible declarations, strict request/lifecycle semantics, protected outcomes and equivalent host input mappings, scoped information across both/independent/no spatial participation, deterministic ordering and stale references, nested data protection and conforming depth, busy rejection, restart/release and independent instances. Existing lifecycle and common processor tests cover synthetic failure/unsafe integrity and unsuccessful semantics that have no authorized production injection mechanism or distinct exploration mechanic. The external failure test demonstrates a host exception after a committed Move, without replay. Test-only hooks or public event access are not introduced. Runtime and coverage results are recorded separately against the actual revision.

## Related Documentation

- [Central Documentation Index](../DOC_INDEX.md)
- [Source Code](../src/README.md)
- [Development Documentation](../docs/development/README.md)
- [Programming Language and Runtime Standards](../docs/development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](../docs/development/CODE_STYLE.md)
- [Testing Standards](../docs/development/TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](../docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Definition of Done](../docs/development/ISSUE_MANAGEMENT.md#definition-of-done)
- [Security Policy](../SECURITY.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
