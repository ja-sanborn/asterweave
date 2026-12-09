# Asterweave Non-Functional Requirements

## Purpose and Authority

This document defines foundational product quality expectations and constraints for Asterweave, elaborating the approved [Product Overview](PRODUCT_OVERVIEW.md) and complementing the [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md). It guides maintainers and human and AI contributors in subsequent architecture, technical contracts, development and verification. These are intended requirements, not claims of implemented, verified or officially supported capabilities.

The [approved requirements decisions in DOC-00098](https://github.com/ja-sanborn/asterweave/issues/98) establish approval traceability. Existing governance and engineering standards remain authoritative for their respective subjects; this document establishes product-level expectations rather than duplicating detailed engineering practices. Material changes require applicable maintainer approval. Requirements approval does not authorize implementation. The [Product Glossary](GLOSSARY.md) provides informative terminology.

## Contents

- [Portability and Runtime Independence](#portability-and-runtime-independence)
- [Offline Operation and Dependencies](#offline-operation-and-dependencies)
- [Determinism, Reliability and State Integrity](#determinism-reliability-and-state-integrity)
- [Security and Trust Boundaries](#security-and-trust-boundaries)
- [Compatibility and Interoperability](#compatibility-and-interoperability)
- [Maintainability, Modularity and Composability](#maintainability-modularity-and-composability)
- [Performance and Resource Efficiency](#performance-and-resource-efficiency)
- [Usability and Accessibility](#usability-and-accessibility)
- [Testability and Verifiability](#testability-and-verifiability)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Portability and Runtime Independence

The engine shall remain independent of any particular operating system, browser, JavaScript runtime product or user interface and shall conform to the approved [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md). Engine functionality shall be executable within compatible ECMAScript environments without requiring platform-specific engine implementations. First-party extensions shall preserve the same applicable portability requirements as the core. Compatibility adaptations shall not compromise engine platform independence or authoritative gameplay semantics.

The portable engine shall not directly depend on platform-specific facilities prohibited by the governing runtime standards. Applicable platform-specific services shall be provided outside the portable engine. Game definitions and saved-game data shall remain portable across compatible hosts and execution environments; equivalent gameplay shall not require platform-specific modifications to authored definitions. Host-specific input and presentation technologies shall not dictate internal gameplay behavior.

Source and compiled engine distributions shall preserve applicable portability requirements. Engine execution shall not inherently require the approved development runtime or tooling, and game execution shall not inherently require Creator or the original authoring environment. Applicable execution environment capabilities and integration prerequisites shall be documented. Creator, conversion tools, build tools and hosts may utilize applicable approved platform facilities without introducing prohibited dependencies into the portable engine.

The governing standards permit standard ECMAScript and JSON operations and require native ECMAScript modules for engine source. Browser DOM and storage, filesystem and Node.js-specific APIs, network, graphics and multimedia, operating-system and platform-specific cryptography APIs remain outside the portable engine. The approved Node.js development and verification runtime is not an inherent gameplay dependency. A host may select Node.js without imposing that dependency on the engine or other hosts. Precompiled core and extension artifacts remain subject to the functional release preparation and distribution requirements.

Universal compatibility with every JavaScript environment is not guaranteed. Specific supported environments and versions, Creator execution environment and platform-service integration mechanisms require subsequent applicable decisions. Automatic runtime polyfills are not established as required.

**Verification expectations:** Inspect source and compiled artifacts for prohibited platform dependencies; demonstrate operation in applicable compatible environments without platform-specific engine implementations, extension portability, consumption of equivalent definitions and saves by compatible hosts, and gameplay without an inherent dependency on the development runtime or tooling. Support claims require appropriate execution evidence.

Approval: [DOC-00098 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491188601).

## Offline Operation and Dependencies

### Offline Operation

The engine shall support its approved gameplay capabilities without internet connectivity. Engine initialization, gameplay execution and state management shall not depend on external services, including external AI services. First-party extensions shall preserve applicable offline operation requirements. Optional network-dependent host capabilities shall remain outside the portable engine. Loss or absence of connectivity shall not prevent execution of otherwise supported offline gameplay when required local resources are available.

Asterweave shall support complete game distributions capable of offline gameplay in compatible environments, providing or making locally available necessary gameplay resources and applicable loading capabilities. Offline gameplay shall not inherently require online activation, authentication, licensing verification or access to the original authoring environment. Applicable connectivity requirements of network-dependent experiences shall be distinguishable from the portable engine's requirements. Locally available encrypted game definitions and saved-game data can support offline play; an optional connected host or cloud synchronization service may require connectivity for that particular experience without introducing a mandatory engine dependency. These examples do not establish a platform or cloud service commitment.

### Dependency Restrictions

The engine shall have zero third-party runtime dependencies, including both core and first-party extensions. Compiled engine artifacts shall preserve this restriction, including dependencies introduced through generated or bundled output. First-party engine capabilities shall not introduce indirect mandatory dependencies on external services or application-specific libraries.

First-party supporting applications and tools shall conform to applicable dependency evaluation and approval requirements in the [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md), preferring native language and platform capabilities in accordance with those standards. Supporting application and development dependencies shall not compromise engine portability, offline operation or dependency restrictions. Dependencies shall be classified by actual execution responsibilities, not manifest labels; for example, a dependency executing within the standalone Build Tool during game preparation is a supporting application runtime dependency even if absent from the resulting game. Independent hosts remain responsible for their own dependencies and external service integrations. No individual dependency is approved by this document.

Entirely offline operation of Creator and the development environment is not established as mandatory. Automatic resource caching is reserved for application design. Cloud storage and synchronization are not required engine capabilities. Specific libraries and services require applicable evaluation and approval.

**Verification expectations:** Demonstrate gameplay without network access, zero third-party runtime dependencies in core, extensions and compiled artifacts, offline loading of locally available encrypted definitions, execution of complete offline distributions using local resources, preservation of offline engine behavior by connected hosts and conformance of supporting dependencies to approval requirements. Actual offline execution evidence is required; static inspection alone is insufficient to establish offline capability.

Approval: [DOC-00098 Decision 2.2](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491224165).

## Determinism, Reliability and State Integrity

### Predictability

Given equivalent game definitions, initial gameplay state, inputs and applicable random or time-dependent conditions, the engine should produce equivalent gameplay outcomes. Equivalent gameplay interactions shall not produce unintended variations attributable to host applications or input methods. Applicable randomness shall be governed by documented gameplay semantics, and applicable time-dependent behavior shall have defined semantics rather than depend unintentionally on execution circumstances. Where gameplay operation ordering affects outcomes, applicable ordering behavior shall be defined. First-party extensions shall preserve applicable deterministic gameplay expectations.

Intentional randomness is permitted; equivalent applicable random state and inputs should yield reproducible outcomes. Authored time-dependent conditions follow defined time semantics. Host execution speed and presentation methods must not cause unintended gameplay variation.

### Reliability and Integrity

Supported gameplay operations shall behave consistently with approved requirements, authored rules and applicable contracts. Expected invalid or unavailable interactions shall be handled without uncontrolled engine failure; applicable operation failures shall produce documented, interpretable outcomes. Failures affecting one independent instance shall not compromise authoritative state of other instances. The engine shall remain usable after recoverable failures in accordance with applicable contracts. Compilation, minification and normalization shall not introduce unintended changes to gameplay behavior.

The engine shall preserve applicable gameplay state invariants throughout supported operations, protect authored definitions against unintended modification and authoritative state against unauthorized or unintended changes, and maintain isolation between independent instances. Failed gameplay operations shall not leave authoritative state invalid or inconsistent. Changes involving multiple entities or relationships shall preserve applicable consistency requirements. First-party extensions and hosts shall respect authoritative state ownership and consistency requirements. Persistence and restoration shall preserve integrity and applicable gameplay semantics.

For example, an exclusive possession transfer must not leave the same object in both the original container and player possession. An unsuccessful gameplay interaction may intentionally produce authorized authored consequences; that is not an engine reliability failure. These expectations prescribe no transaction, rollback or state mutation mechanism.

Random-number algorithms, seed representation and configuration, time-management mechanisms, ordering and transaction or rollback mechanisms remain subject to subsequent design. An immutable state architecture and event sourcing are not established, complete replay is deferred, automatic crash recovery is not established and fault-free execution is not guaranteed.

**Verification expectations:** Evaluate equivalent conditions and intentional randomness against documented semantics, instance isolation, invalid interactions and recoverable failures, multi-entity consistency, integrity of persistence and restoration, extension reliability, and equivalence of compiled and uncompiled gameplay.

Approval: [DOC-00098 Decision 2.3](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491260875).

## Security and Trust Boundaries

The engine shall establish clear trust boundaries, validate externally supplied data, protect gameplay state and prevent unauthorized operations. Security shall be a foundational design consideration rather than something added retrospectively. The approved approach focuses on data validation, encapsulation and state integrity without unnecessary security infrastructure. Game definitions and saved data are JSON, and extensions are exclusively first-party. This is an architectural boundary against arbitrary authored executable code, not proof of isolation from hostile executable code in a shared execution environment or a guarantee that external JSON is safe.

- The engine shall validate externally supplied game definitions, saved-game data and public API inputs before relying upon them.
- The engine shall interpret authored game definitions as data and shall not execute them as arbitrary executable code.
- The engine shall protect internal implementation details and authoritative gameplay state against unintended or unauthorized modification through supported interfaces.
- Invalid or unsupported information shall be handled without compromising gameplay state integrity.
- First-party extensions shall conform to the same applicable security and defensive coding requirements as the core engine.
- Distributed game definition encryption and decryption shall be proportionate to their intended purpose.
- Platform-specific security responsibilities shall remain outside the portable engine.
- Asterweave shall conform to its established security and defensive coding standards.

The [Security Policy](../../SECURITY.md), [Defensive Coding and Security](../development/coding/DEFENSIVE_CODING.md) and [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md) remain authoritative, including applicable validation, safe interpretation, resource safeguards, authorization and information protection obligations. First-party origin, parsing, conversion or decryption does not establish trust. Encrypted game definitions remain subject to validation after decryption; no guarantee of confidentiality against a player controlling the local environment or protection against reverse engineering is established. Encryption and decryption should be straightforward and proportionate to their intended objectives. Applicable security and compatibility responsibilities belong in existing architecture documents and technical contracts; separate Security Architecture and Compatibility Architecture documents are not required.

User authentication and account management, role-based access control, third-party plugin security and sandboxing, digital rights management (DRM) and anti-cheat mechanisms, complex cryptographic infrastructure, mandatory saved-game encryption and network security infrastructure within the engine are not required product capabilities. No particular cryptographic or security implementation is established.

**Verification expectations:** Evaluate invalid JSON and API inputs, prevention of arbitrary authored code execution, preservation of protected state consistency and conformance of first-party components to applicable security standards. No security or sandbox guarantee is implied.

Approval: [DOC-00098 Decision 2.4 — Revised Option B](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491360262).

## Compatibility and Interoperability

Applicable host converters remain external to the portable engine. Their integration, presentation data preservation, validation responsibilities and compatibility evidence are governed by the [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md), [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md) and [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md). The existing platform-independence, offline, dependency and verification requirements remain applicable. See [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Engine compatibility shall be determined by applicable execution environment capabilities rather than specific device brands or platforms. Applicable execution requirements and compatibility limitations shall be documented. Core components, first-party extensions and supporting tools shall conform to their applicable shared technical contracts. Public integration contracts shall allow compatible applications to utilize engine functionality without depending on internal implementation details.

Canonical game definitions and saved-game data shall be interoperable across compatible hosts. Equivalent valid definitions supplied through supported representations shall retain equivalent gameplay semantics. Incompatible data, components and required capabilities shall be identified and handled according to applicable contracts. Changes affecting public interfaces, data formats or component compatibility shall be evaluated and documented. Compatibility and official support claims shall be supported by applicable verification evidence.

Asterweave shall conform to the compatibility requirements of the [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md#7-compatibility-and-verification), including its authoritative officially supported, potentially compatible and incompatible classifications. Language conformance or successful development-runtime verification alone does not establish application compatibility. Independent integrators verify compatibility with their chosen environments. No competing classification or support policy is established here.

Versioning conventions and deprecation policy remain for subsequent design; automated migration is deferred. Indefinite backward compatibility, multiple-version maintenance and compatibility with historical engine implementations are not required. Avoid historical definition, save-format and interface support commitments during initial development before an official supported baseline is established. Specific browser and device support matrices require subsequent applicable verification.

**Verification expectations:** Demonstrate applicable component and host interoperability through documented contracts, portable equivalent definitions and saves, appropriate incompatible-data handling, source and compiled distribution compatibility, and appropriate evidence for published support claims.

Approval: [DOC-00098 Decision 2.5](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491393986).

## Maintainability, Modularity and Composability

Object-oriented design, encapsulation and component isolation shall be preferred wherever reasonably possible. Exceptions to the preferred object-oriented approach shall require documented technical justification and applicable maintainer approval. The engine shall follow SOLID and DRY principles and apply appropriate Gang of Four design patterns within standard ECMAScript. Complexity and abstraction shall be proportionate to approved requirements and demonstrated needs.

Engine components shall maintain cohesive responsibilities and controlled dependencies and collaborate through deliberate, documented interfaces appropriate to their responsibilities. Internal implementations should be capable of evolving without unnecessary changes to unrelated components or supported public contracts. Shared authoritative gameplay functionality shall be reused rather than independently duplicated.

Engine components shall support modular composition and controlled participation of applicable functionality, including selective inclusion of optional first-party extensions in prepared gameplay foundations. Optional first-party extensions shall augment capabilities without imposing unnecessary dependencies on the core or unrelated extensions. Supporting applications and tools shall reuse applicable authoritative Asterweave functionality rather than establish competing implementations. These expectations support high cohesion, low coupling, encapsulation, composability, reusability and maintainability.

Asterweave shall conform to its applicable engineering and maintainability standards, including [Code Quality and Maintainability](../development/coding/CODE_QUALITY.md) and existing simplicity and avoidance of speculative capabilities guidance (KISS and YAGNI). The object-oriented preference does not mandate that every function belong to a class. Mandatory inheritance hierarchies, dependency injection frameworks, use of every design pattern and arbitrary numerical code complexity limits are not required; an entity-component-system architecture is not established. Specific class structures, composition mechanisms and pattern selections require applicable subsequent design decisions.

**Verification expectations:** Review appropriate responsibilities, dependency boundaries, encapsulation and adherence to engineering principles; demonstrate inclusion or exclusion of optional extensions without compromising unrelated functionality and consistent reuse of authoritative behavior. Applicable exceptions to the preferred object-oriented approach require justification and approval.

Approval: [DOC-00098 Decision 2.6](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491424979).

## Performance and Resource Efficiency

The engine shall provide responsive gameplay appropriate to supported workloads and execution environments. Implementations shall avoid unnecessary computation, memory allocation and resource retention. Resource consumption shall remain proportionate to applicable game complexity and active instances. Components shall release resources when applicable lifecycle responsibilities conclude. Engine release artifacts shall utilize minification. Prepared gameplay foundations shall exclude unrelated, unselected optional extensions while preserving the complete core and necessary dependencies.

Optimizations shall preserve gameplay semantics, state integrity, security, portability and maintainability. Material performance optimizations shall be justified by appropriate analysis or measurement. Specific performance targets and resource budgets shall be established through applicable approved requirements when representative workloads and environments are sufficiently defined. Asterweave shall conform to its established performance and resource-management engineering standards, including [Code Quality and Maintainability](../development/coding/CODE_QUALITY.md) and applicable defensive coding standards.

Future evaluation should consider efficient definition loading and initialization, responsive action and condition processing, access to entities and relationships, avoidance of unnecessary state duplication and retention, resource consumption appropriate to active instances, efficient serialization and restoration, exclusion of unrelated distribution functionality and Creator responsiveness during authoring, validation and playtesting. These are considerations, not additional subsystem requirements.

No numerical file-size, processing-time or world-size limit is established. Memory budgets require subsequent requirements; caching and indexing strategies require design. Object pooling is not required, parallel gameplay processing is not established, and benchmarking frameworks require subsequent evaluation. Avoid arbitrary limits on authored elements solely to simplify resource management.

**Verification expectations:** Evaluate representative workloads against applicable approved responsiveness targets, resource release during lifecycle operations, exclusion of unrelated unselected optional extension artifacts, intended optimization benefits without regressions, and appropriate evidence for performance and resource claims.

Approval: [DOC-00098 Decision 2.7](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491495738).

## Usability and Accessibility

Asterweave shall support approachable game authoring for individuals without traditional programming experience. The declarative authoring language shall emphasize clarity, readability and consistency; Creator shall provide understandable and consistent workflows for supported authoring capabilities. Authoring, validation and game preparation diagnostics shall provide actionable information appropriate to their intended audiences.

Public engine interfaces and technical contracts shall be documented sufficiently to support independent integration. Applicable integration documentation shall communicate usage requirements, expected behavior and failure conditions.

Engine capabilities shall not inherently require a particular sensory modality or physical input method. The engine shall expose applicable gameplay information and interaction capabilities without unnecessarily restricting accessible presentation alternatives. Creator and first-party player-facing interfaces shall incorporate accessibility considerations appropriate to their environments and audiences. Specific usability and accessibility criteria shall be established through applicable approved application and interface requirements.

| Responsibility | Usability and accessibility focus |
| --- | --- |
| Core engine | Presentation-independent gameplay capabilities and information. |
| Authoring language | Readable and approachable authoring. |
| Converter | Understandable conversion diagnostics. |
| Build tool | Understandable game preparation workflows and diagnostics. |
| Creator | Usable and accessible authoring experience. |
| First-party player interfaces | Usable and accessible player experience. |
| Independent hosts | Their own interface and accessibility implementations. |
| Game authors | Accessibility of authored content and game-specific experiences. |

Specific accessibility compliance levels are reserved for subsequent interface requirements; screen-reader support, keyboard navigation and visual customization for subsequent interface design. Localization and multilingual interfaces are deferred. Mandatory accessibility certification is not established. The engine does not implement platform-specific presentation or accessibility services such as text-to-speech or screen-reader integration.

**Verification expectations:** Demonstrate supported authoring without engine implementation code, meaningful authoring and game preparation diagnostics, sufficient integration documentation for independent development, equivalent gameplay through different supported interaction methods, and conformance of Creator and first-party interfaces to applicable approved usability and accessibility criteria.

Approval: [DOC-00098 Decision 2.8](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491517401).

## Testability and Verifiability

Engine components shall be designed to support verification of individual responsibilities and applicable collaborative behavior. Gameplay functionality shall be verifiable independently of player-facing interfaces, Creator and external services. Applicable gameplay behavior shall support reproducible verification under controlled equivalent conditions. Documented contracts shall provide sufficient behavioral expectations for verification of component and application integration.

Applicable gameplay outcomes, state changes and failure conditions shall be observable through appropriate verification mechanisms without compromising encapsulation or security. First-party extensions shall support individual and integrated verification of applicable capabilities. Source and compiled engine distributions shall support verification of applicable behavioral equivalence. Product capability and quality claims shall be supported by appropriate verification evidence. Asterweave shall conform to its approved [Testing Standards](../development/TESTING_STANDARDS.md), [Test Resources, Execution and Accountability](../development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md), [Development and Testing Infrastructure](../development/DEVELOPMENT_INFRASTRUCTURE.md) and applicable verification requirements.

| Product area | Verification responsibility |
| --- | --- |
| Core engine | Independent gameplay behavior. |
| First-party extensions | Individual and integrated functionality. |
| Game definitions | Validity and interpretation. |
| Gameplay state | Consistency, isolation and authorized changes. |
| Persistence | Serialization and restoration. |
| Authoring language | Supported semantics and conversion. |
| Creator | Applicable authoring and development workflows. |
| Build tool | Artifact selection, dependency satisfaction, definition compatibility and artifact correctness. |
| Distribution | Gameplay equivalence, portability and offline operation. |
| Host integration | Public contract conformance. |

These are verification responsibilities, not a prescribed test-suite structure. A dedicated test-only public engine API and exposure of private implementation details are not required. Testability shall not compromise encapsulation by exposing unintended writable state. Additional testing frameworks are not established. Previous cancellation of permanent continuous integration infrastructure and deferral of CodeQL integration remain applicable; no new tooling, infrastructure or coverage policy is established here.

**Verification expectations:** Demonstrate presentation-independent testability, verification of individual components and collaborations, reproducible outcomes under applicable controlled conditions, observable failure behavior and state integrity, preservation of applicable compiled gameplay semantics, and appropriate evidence supporting product claims.

Approval: [DOC-00098 Decision 2.9](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491540629).

## Related Documentation

- [DOC-00106 Decision 1.2.1 — Approved amendments](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969)
- [Build Tool Contract](../architecture/contracts/BUILD_TOOL_CONTRACT.md)
- [Distribution Contract](../architecture/contracts/DISTRIBUTION_CONTRACT.md)
- [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Authoring Language Architecture](../architecture/AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md)
- [Requirements](README.md)
- [Product Overview](PRODUCT_OVERVIEW.md)
- [Product Glossary](GLOSSARY.md)
- [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](../development/CODE_STYLE.md)
- [Testing Standards](../development/TESTING_STANDARDS.md)
- [Documentation Standards](../development/DOCUMENTATION_STANDARDS.md)
- [Security Policy](../../SECURITY.md)
- [DOC-00093 Decision 5.3.3](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7401677740) — approved requirements document responsibilities.
- [DOC-00093 Decision 5.3.9](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7402372774) — security and compatibility coverage.
- [DOC-00098](https://github.com/ja-sanborn/asterweave/issues/98) — approved requirements and development scope.
- [Central Documentation Index](../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
