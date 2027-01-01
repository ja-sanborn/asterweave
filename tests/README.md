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

Production implementation belongs in `src/`. Public instructional examples belong in `samples/`, and complete executable demonstration games belong in `demos/`.

Maintain the canonical test suite and its supporting verification resources in `tests/`. Maintain separately approved game-local verification resources within their associated demonstration directory in accordance with the [test organization and resource placement requirements](../docs/development/testing/ORGANIZATION_AND_NAMING.md#test-organization-and-resource-placement). Preserve the approved [test discovery boundary](../docs/development/infrastructure/TESTING_FACILITIES.md#discovery-boundary-preservation).

Keep test-only implementations and supporting resources separate from production implementation and distributions.

Maintain authoritative testing standards and general development documentation in their designated documentation locations.

Apply the applicable [Coding Standards](../docs/development/CODE_STYLE.md) and [shared formatting configuration](../.editorconfig) to test implementations and supporting resources. Apply testing-specific naming, organization, design and specialized representation requirements in accordance with the Testing Standards.

Preserve intentionally constructed verification data, including deliberately invalid and specialized representations.

Use approved development runtimes, dependencies and execution mechanisms. Testing requirements do not independently authorize new dependencies, execution technologies, production interfaces or architecture.

Do not commit generated test reports or local verification artifacts. Protect confidential verification information and follow applicable security and contribution requirements.

## Contents

| Area | Responsibility |
| --- | --- |
| [Foundational Game Definition](gameDefinition.test.js) | canonical representation, identity, explicit roles, relationships, nonmutation, passive property and array inspection, and reference definitions. |
| [Canonical Definition Acceptance](gameDefinitionValidation.test.js) | authoritative semantic, capability, compatibility, data integrity (including acceptance-time preservation of caller data), diagnostics and resource-boundary verification. |
| [Authoritative Gameplay State](gameplayState.test.js) | authentic acceptance, placement and absence, agreement between accepted placement eligibility and initialized state across supported roles, detached inspection, mutation constraints, atomicity, controlled integrity failure, isolation and notification separation. Trusted synthetic proxy probes exercise preparation failure and reentrancy without production test hooks; they do not establish hostile-JS isolation. |
| [Game Instance Lifecycle](gameInstance.test.js) | authentic creation, explicit readiness, normal operation eligibility, restart and absence reset, stale guards, scoped ownership including independently owned borrowed resources, failure containment, reentrancy and release. Synthetic providers are not semantic gameplay implementations. |
| [Gameplay Interaction](gameplayInteraction.test.js) | actual accepted spatial/nonspatial fixtures, semantic validation and declared participation, read-only evaluation, coherent authorized consequences, classifications, protected outcomes, reentrancy, notification delivery/failure, stale access, integrity containment and isolation. Representative common processing, not production actions. |
| [Public Engine Integration](publicEngine.test.js) | public-only contract verification: API version, acceptance, explicit lifecycle, strict requests, Look/Move, scoped queries, detached data, disclosure, reentrant rejection, reconciliation, independent consumer, isolation and external failure containment. |
| [Plain JSON Loading](plainJsonLoading.test.js) | Standalone supplied-text recovery, representation integrity, safeguards, diagnostics and public acceptance separation, including normalized candidates with missing required gameplay capabilities. |
| [Spatial Exploration](spatialExploration.test.js) | Actual independent production Look and Move providers, bounded canonical acceptance, disclosure, deterministic projections, traversal, feedback, state commitment, occurrence, isolation and lifecycle. |
| [Core Composition](coreComposition.test.js) | plans, dependency resolution, initialization, ownership, release, synchronous collaboration enforcement and reference execution. |
| [Notification Import Order](notificationImportOrder.test.js) | reversed native module evaluation in a separately isolated test process. |
| [Notification Scope](notificationScope.test.js) | scoped delivery, ordering, payload protection, duplication, reentrancy and failure containment. |
| [Configuration Tests](configuration.test.js) | Maintained verification of approved development configuration. |

Use the canonical full-suite and applicable focused execution procedures in [Development and Testing Infrastructure](../docs/development/DEVELOPMENT_INFRASTRUCTURE.md). The infrastructure tests do not establish implemented engine behavior.

### Initial exploration verification

Derive independent expected outcomes from the [initial exploration contract](../docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation). Verify conditional single placed-player acceptance, optional field defaults/types/role applicability, independent capability participation with actual providers, nonspatial valid definitions, surroundings and targeted Look, deterministic authored-order permitted data, limited inaccessible acknowledgment and equivalent protected hidden/nonlocal/nonexistent rejection, directional/parallel/self/cross-world traversal, denied movement, actual player placement only, authored feedback applicability, occurrence delivery and failure containment, restart/stale execution, isolation, and definition preservation. Use valid nonspatial fixtures without exploration declarations and explicitly placed-player fixtures for Look or Move. Preserve their distinct verification intents. Use the approved native testing infrastructure. The spatial exploration suite exercises these expectations; the common processor suite retains representative unsuccessful behavior, since production exploration has no distinct unsuccessful mechanic.

### Initial plain JSON normalization verification

[plainJsonLoading.test.js](plainJsonLoading.test.js) derives PJ01–PJ13 from the [Plain JSON Loading Contract](../docs/architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md#usage-and-verification): noncoercing supplied text, native recovery, equivalent canonical candidates, decoded duplicate names, numeric round-trip fidelity including signed zero, supported unfamiliar presentation, all five representation resource boundaries, distinct syntax/representation/resource/operational and authoritative rejection, recoverability and integrity. Uses the documented public engine interface for authoritative outcomes and direct acceptance. Deliberately invalid and resource-limit fixture text is constructed within the test; large inputs are generated at execution rather than committed as large files. PJ13 spawns the approved Node runtime with its native permission model, repository read permission only and network permission denied, and actually executes supported normalization and public establishment. This is bounded runtime offline evidence, not general host certification. The focused native command is `node --test --test-isolation=process --test-reporter=spec tests/plainJsonLoading.test.js`; the canonical full suite and supplementary production coverage include it. Record actual revision-specific results separately.

### Initial public integration verification

The [initial public API contract](../docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) governs PE01–PE10 and the shared eligibility consistency regression. Public-only tests establish representative compatible and incompatible declarations, strict request/lifecycle semantics, protected outcomes and equivalent host input mappings, scoped information across both/independent/no spatial participation, deterministic ordering and stale references, nested data protection and conforming depth, busy rejection, restart/release and independent instances. Existing lifecycle and common processor tests cover synthetic failure/unsafe integrity and unsuccessful semantics that have no authorized production injection mechanism or distinct exploration mechanic. The external failure scenario exercises a synthetic host response consumer that receives a successful committed Move and then throws; public reconciliation and stale-connection rejection verify preservation of the established outcome. The eligibility regression checks omitted, true and false authored settings across Look, presentation information, movement information and Move. Test-only hooks or public event access are not introduced. Runtime and coverage results are recorded separately against the actual revision.

### Development configuration verification

[configuration.test.js](configuration.test.js) independently verifies project configuration, not product behavior. C01 verifies the approved stable Node.js LTS runtime; C02 the runtime selector; C03 the private project manifest; C04 the consistent dependency-free lockfile. Verify tooling compatibility when material runtime or tooling changes warrant it. These are test-only resources and must not enter product distributions.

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
