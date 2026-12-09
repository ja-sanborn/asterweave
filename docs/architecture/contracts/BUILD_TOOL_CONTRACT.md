# Build Tool Contract

This normative foundational contract governs the standalone Build Tool and external invocation, selected release artifacts, preparation, outcomes and diagnostics. The [Distribution Contract](DISTRIBUTION_CONTRACT.md) governs output contents and execution obligations. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md), [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) and [Conversion Contract](CONVERSION_CONTRACT.md) retain authoritative semantics and validation. Decision 1.2.1 explicitly supersedes mandatory game-specific engine compilation; remaining compilation references concern applicable release preparation. No concrete interface or physical pipeline is established.

## Contents

- [Independent Invocation and Configuration](#independent-invocation-and-configuration)
- [Engine Release Artifact Information](#engine-release-artifact-information)
- [Selection and Composition Validation](#selection-and-composition-validation)
- [Encrypted Definition Preparation](#encrypted-definition-preparation)
- [Build Lifecycle and Outcomes](#build-lifecycle-and-outcomes)
- [Outcome and Diagnostic Interpretation](#outcome-and-diagnostic-interpretation)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Independent Invocation and Configuration

**Application identity.** Asterweave shall provide a dedicated first-party Build Tool application responsible for game-specific gameplay foundation preparation and applicable complete player-facing distribution preparation.

**Independent execution.** The Build Tool shall be independently executable without requiring Creator installation, execution or application functionality.

**External Creator integration.** Creator shall invoke the authoritative Build Tool externally rather than embed or independently implement its game preparation functionality.

**Independent invocation.** The Build Tool shall support documented command-line invocation for independent users, scripts and applicable external development tools.

**Common build behavior.** Equivalent valid build inputs and compatible build environments shall be subject to the same authoritative game preparation behavior regardless of the invoking consumer.

**Documented invocation contract.** Applicable build configuration, inputs, invocation requirements, execution outcomes and diagnostics shall be accessible through documented external integration contracts.

**Structured communication.** Applicable build outcomes and diagnostic information shall be available in machine-readable representations suitable for automated consumers, without requiring interpretation of human-readable console messages.

**Canonical definition authority.** Game preparation shall operate upon validated canonical game definition semantics irrespective of the original authoring representation.

**Authoritative reuse.** The Build Tool shall reuse applicable authoritative conversion, game definition validation and engine capability validation functionality rather than establish competing interpretations or validity rules.

**Game preparation ownership.** The Build Tool shall validate explicitly selected engine compositions, resolve applicable artifact dependencies and prepare the required game-specific gameplay foundations and applicable complete distributions using compatible precompiled release artifacts.

**Execution isolation.** The Build Tool shall execute outside the invoking Creator application's process, maintaining a distinct execution and failure boundary.

**Application coordination.** Creator shall coordinate applicable Build Tool invocation and communicate build progress, outcomes and diagnostics through its own user interface without assuming authoritative game preparation responsibilities.

**Integration compatibility.** Consuming applications shall utilize compatible Build Tool versions and documented invocation contracts. Incompatible or unavailable build capabilities shall not be represented as successful builds.

**Responsibility separation.** The Build Tool shall remain independent of Creator-specific authoring interfaces, project management, playtesting interfaces and other application concerns. Gameplay foundation preparation shall remain distinguishable from complete player-facing distribution preparation.

**Dependency governance.** The Build Tool may utilize appropriately evaluated and approved specialist dependencies. Build-specific execution dependencies shall not compromise portable engine dependency restrictions or become unnecessary gameplay dependencies.

**Gameplay independence.** Compiled gameplay shall not inherently require the Build Tool, Creator, build-time dependencies or the original development environment.

**Detailed design deferral.** Concrete command syntax, configuration schemas, communication protocols, process lifecycle mechanisms, executable packaging, application discovery, execution environments, specialist tooling and internal build pipelines shall remain subject to subsequent applicable design and approval.

**Explicit extension selection.** Authors and integration developers shall identify applicable first-party extension selections through documented project or build configuration.

**Creator integration.** Creator shall support project-level extension selection and communicate applicable selection information to the externally invoked Build Tool.

**Independent configuration.** Independent Build Tool consumers shall supply equivalent applicable extension selection information through documented build contracts.

**Detailed design deferral.** Concrete filenames, release metadata, project configuration schemas, dependency representations, module loading mechanisms, validation mechanisms and packaging layouts shall remain subsequent design responsibilities.

**Preparation targets.** The Build Tool shall support distinguishable gameplay foundation and complete player-facing distribution preparation targets through common documented external integration contracts.

**Explicit preparation configuration.** Applicable host selection, presentation, resource and distribution information shall be supplied through documented preparation configuration rather than inferred as undocumented author intent.

**Common consumer behavior.** Creator and independent consumers shall utilize the same authoritative distribution preparation functionality and applicable configuration contracts.

## Engine Release Artifact Information

**Coordinated engine releases.** Asterweave shall support coordinated engine releases comprising the complete core and applicable first-party extension release artifacts.

**Independent artifact preparation.** The complete core and each applicable first-party extension shall be prepared as separate minified JavaScript release artifacts.

**Release compilation ownership.** Compilation and minification of engine source shall remain responsibilities of applicable engine release preparation rather than individual game preparation.

**Authoritative source.** Maintainable engine source shall remain the authoritative development representation. Generated release artifacts shall not establish competing implementations of engine functionality.

**Component identification.** Released components shall have identifiable component identities, applicable versions and associated release information.

**Capability information.** Applicable release information shall identify the gameplay capabilities provided by released core and extension components.

**Dependency information.** Applicable release information shall identify necessary component dependencies and compatibility requirements sufficient to support authoritative composition validation.

**Compatibility determination.** Component compatibility shall be established through applicable authoritative compatibility requirements and evidence rather than matching version identifiers alone.

**Artifact integrity information.** Engine release preparation shall establish sufficient artifact identification and integrity information to support detection of missing, corrupted or incorrectly substituted release artifacts.

**Artifact consumption validation.** The Build Tool shall validate the identity, availability, applicable integrity and compatibility of selected release artifacts before representing game preparation as successful.

**Release verification.** Applicable core and extension artifacts shall be verified against approved requirements and contracts before being represented as supported release components.

**Artifact preservation.** Individual game preparation shall utilize compatible precompiled release artifacts without requiring modification, recompilation, minification or bundling of engine source.

**Detailed design deferral.** Concrete compilation tools, minification mechanisms, release automation, versioning schemes, metadata formats, integrity algorithms, artifact retrieval mechanisms and release packaging layouts shall remain subject to subsequent applicable design and approval.

## Selection and Composition Validation

**Selective distribution.** The Build Tool shall include the complete core, selected first-party extensions and their necessary dependencies without requiring unrelated extensions.

**Dependency resolution.** Applicable extension artifact dependencies shall be identified and resolved using authoritative component and release information.

**Artifact validation.** Required engine artifacts shall be available, valid for their intended use and mutually compatible before successful game preparation.

**Definition compatibility.** The Build Tool shall utilize authoritative validation to establish that the canonical game definition is supported by the selected engine composition.

**Build failure.** Missing artifacts, unsatisfied dependencies, unsupported gameplay requirements, invalid definitions and incompatible compositions shall prevent successful build completion.

**Selection integrity.** The Build Tool shall not silently repair authored definitions, enable undeclared gameplay capabilities or substitute incompatible components.

**Definition preparation.** The Build Tool shall prepare the separate encrypted canonical JSON game definition using the approved custom file extension.

Individual game preparation shall select and validate compatible release artifacts without requiring recompilation or bundling of engine source.

Canonical capability declarations shall establish authored gameplay requirements and support validation of the selected engine composition rather than mandate physical source-module selection.

Explicitly selected compatible first-party extensions shall remain included in the prepared gameplay foundation even when the Build Tool determines that particular authored gameplay does not utilize every selected extension.

Necessary direct and transitive extension artifact dependencies shall be included when resolvable under authoritative dependency and compatibility requirements. Automatically included dependencies shall be identifiable in the applicable build outcome.

Dependency inclusion shall not independently authorize undeclared authored gameplay capabilities or bypass applicable game definition and engine composition validation.

Missing, incompatible or unsatisfied required artifacts shall prevent successful game preparation.

**Composition compatibility.** Prepared gameplay foundations shall satisfy applicable core, extension, dependency and canonical game definition compatibility requirements.

**Failure and uncertainty distinction.** Established incompatibilities and unsatisfied requirements shall be handled through applicable authoritative failure contracts. Unverified compatibility shall remain distinguishable from demonstrated incompatibility or official support.

**Authoritative host reuse.** Applicable distribution preparation shall reuse compatible first-party host and host converter capabilities and their authoritative validation requirements without establishing competing implementations of presentation or gameplay behavior.

**Resource validation.** Applicable resource availability, compatibility and validity shall be established before representing the requested distribution preparation as successful.

## Encrypted Definition Preparation

**Encryption objective.** Distributed game definitions shall utilize straightforward, proportionate encryption intended to discourage casual viewing and modification of authored game information.

**Limited protection.** Encryption shall not establish requirements to prevent cheating, intentional modification, reverse engineering or inspection by a person controlling the execution environment.

**Definition preparation.** The Build Tool shall encrypt applicable validated canonical JSON game definitions and produce separate encrypted artifacts using the approved custom file extension.

**Semantic preservation.** Encryption and subsequent decryption shall preserve the authoritative semantics of the canonical game definition.

**Mechanism simplicity.** Applicable encryption and decryption mechanisms shall favor established, straightforward implementations proportionate to the intended protection objective, subject to existing engineering and dependency approval requirements.

**Engine independence.** Encryption and decryption shall remain outside the portable engine, and game-specific encryption information shall not require modification of precompiled core or extension artifacts.

**Failure handling.** Invalid, unsupported or unrecoverable encrypted representations shall produce applicable failure outcomes without establishing invalid gameplay instances or compromising existing authoritative gameplay state.

**Scope limitation.** Game definition encryption shall not require anti-cheat mechanisms, DRM, player authentication, online licensing, complex key-management infrastructure or mandatory saved-game encryption.

**Detailed design deferral.** The specific encryption mechanism, recovery information representation, custom file extension and supporting implementation shall remain subject to subsequent applicable design and approval.

## Build Lifecycle and Outcomes

**Bounded build operation.** Each Build Tool invocation shall establish an identifiable game preparation operation with applicable configuration, inputs, requested preparation target and outcome.

**Common lifecycle semantics.** Creator and independent consumers shall be subject to the same authoritative build lifecycle and outcome semantics.

**Input validation.** Applicable build configuration, game definitions, selected artifacts and preparation information shall be validated before their use in dependent preparation activities.

**Authoritative reuse.** The Build Tool shall reuse applicable conversion, definition validation, composition validation and diagnostic functionality without establishing competing validity rules.

**Progress communication.** The Build Tool shall communicate applicable preparation progress and significant processing activities through documented interfaces suitable for consuming applications and independent users.

**Definitive outcomes.** Build operations shall communicate an unambiguous terminal outcome distinguishing successful, failed and canceled preparation.

**Success criteria.** Successful build outcomes shall establish that applicable requirements for the requested preparation target have been satisfied and required output artifacts have been prepared.

**Structured results.** Applicable build outcomes, artifact information and diagnostics shall be available in machine-readable representations through documented external integration contracts.

**Command-line outcomes.** Independent command-line invocation shall provide understandable diagnostic information and distinguishable process completion status suitable for automated consumers.

**Diagnostic classification.** Applicable diagnostics shall distinguish configuration, conversion, validation, capability, dependency, compatibility, artifact, encryption, resource, output and operational failures.

**Actionable diagnostics.** Applicable diagnostics shall identify the failure reason, affected information and corrective guidance where practicable without requiring authors to understand internal engine or Build Tool implementation.

**Diagnostic preservation.** Applicable diagnostics originating from authoritative conversion and validation capabilities shall preserve their established failure semantics and source correspondence.

**Diagnostic collection flexibility.** Build processing may terminate upon established failures or collect independently identifiable diagnostics, provided accuracy, integrity and applicable processing boundaries are preserved.

**Output integrity.** Failed or canceled builds shall not represent incomplete or invalid artifacts as successfully prepared output or inadvertently compromise previously successful build outputs.

**Cancellation.** Applicable build cancellation shall terminate the affected operation through supported mechanisms while preserving output integrity and appropriate resource cleanup.

**Recoverability.** Recoverable preparation failures shall permit subsequent applicable build attempts without unnecessary recovery of the consuming application or modification of valid authored inputs.

**Information protection.** Build progress, outcomes and diagnostics shall preserve applicable information protection requirements and shall not unnecessarily disclose authored content, cryptographic information or private implementation details.

**Detailed design deferral.** Concrete processing sequences, invocation syntax, communication channels, exit-code mappings, diagnostic schemas, progress representations, cancellation mechanisms, temporary output management and recovery implementations shall remain subject to subsequent applicable design and approval.

**Preparation failure.** Missing required resources, incompatible hosts, unavailable recovery capabilities and other unsatisfied requirements of the requested preparation target shall prevent successful completion under the approved Build Tool lifecycle.

**Detailed design deferral.** Concrete packaging formats, directory structures, resource representations, resource acquisition mechanisms, host preparation interfaces, configuration schemas, archive mechanisms and distribution execution procedures shall remain subject to subsequent applicable design and approval.

## Outcome and Diagnostic Interpretation

Succeeded, Failed and Canceled are distinct terminal outcomes. Warnings are diagnostic information; successful builds may contain warnings only if all success requirements are satisfied. Logical diagnostic information includes identity, severity, category, message, affected input and corrective guidance where practicable. Machine-readable results do not depend on parsing human-readable messages. Dependent processing must not proceed on unreliable results. Prior successful output remains identifiable as such. No particular result schema, staging or rollback mechanism is established.

## Verification Expectations

These are future implementation verification objectives, not executed tests or capability claims.

V01. Independent Build Tool execution without Creator.

V02. External Creator invocation using equivalent authoritative preparation functionality.

V03. Independent core and extension release artifact preparation and minification.

V04. Equivalent applicable gameplay semantics between source and released artifacts.

V05. Preservation of documented interfaces and module relationships across separately prepared artifacts.

V06. Complete core inclusion and preservation of explicitly selected extensions.

V07. Necessary direct and transitive dependency inclusion and exclusion of unrelated, unselected extensions.

V08. Rejection of missing, corrupted, incompatible or otherwise unsuitable release artifacts.

V09. Authoritative canonical definition and capability validation against the selected composition.

V10. Encrypted definitions are not directly readable as authored JSON and retain canonical semantics after recovery.

V11. Invalid encrypted representations and invalid recovered definitions are appropriately rejected.

V12. Reusable engine artifacts remain unchanged during individual game preparation.

V13. Definitive success, failure and cancellation outcomes with accurate structured diagnostics and applicable progress.

V14. Preservation of authoritative diagnostic semantics, source correspondence and information protection.

V15. Preservation of previous successful outputs during failed or canceled preparation, including applicable cleanup.

V16. Subsequent successful preparation following recoverable failures.

See [Distribution Contract](DISTRIBUTION_CONTRACT.md#verification-expectations) for V17–V22. Include success with warnings, machine-readable consumption and rejection of invalid configuration, resources and incompatible preparation inputs.

## Related Documentation

- [Build Tool Architecture](../BUILD_TOOL_ARCHITECTURE.md)
- [Distribution Architecture](../DISTRIBUTION_ARCHITECTURE.md)
- [Distribution Contract](DISTRIBUTION_CONTRACT.md)
- [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md)
- [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Programming Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Technical Contracts](README.md)
- [DOC-00106 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7541921011)
- [DOC-00106 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542252970)
- [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969)
- [DOC-00106 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542425246)
- [DOC-00106 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542558857)
- [DOC-00106 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542600428)
- [DOC-00106 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542648858)
- [DOC-00106 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542723245)
- [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
