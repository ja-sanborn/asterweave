# Creator Contract

This normative foundational contract governs Creator-specific authoring, project, validation, testing and preparation obligations. The [Creator Architecture](../CREATOR_ARCHITECTURE.md) explains the approved organization and rationale. Applicable component contracts remain authoritative for their respective subjects. Approved design: [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561578135); [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639); [DOC-00107 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561776544); [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761); [DOC-00107 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562003546); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982). Initial authoring is language-only; graphical authoring is an approved future enhancement that creates or modifies declarative scripts. Objectives apply at their corresponding future delivery scope. This contract does not establish implementation, availability or specific interface mechanisms.

## Contents

- [IDE Responsibilities and Integration Boundaries](#ide-responsibilities-and-integration-boundaries)
- [Project Management and Information Ownership](#project-management-and-information-ownership)
- [Language and Graphical Authoring](#language-and-graphical-authoring)
- [Validation Diagnostics and Source Integrity](#validation-diagnostics-and-source-integrity)
- [Playtesting and Semantic Debugging](#playtesting-and-semantic-debugging)
- [Host and Presentation Integration](#host-and-presentation-integration)
- [Build Tool Integration and Preparation Outcomes](#build-tool-integration-and-preparation-outcomes)
- [Compatibility and Architectural Independence](#compatibility-and-architectural-independence)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## IDE Responsibilities and Integration Boundaries

Creator shall be a specialized integrated development environment for interactive fiction.

Creator shall support progressive capability delivery, beginning with declarative language authoring and interactive testing.

Creator shall support graphical authoring as an established product capability without requiring its availability in the initial language-focused release.

Creator shall integrate authoritative engine, conversion, validation, loading and preparation functionality without establishing competing implementations.

Applicable embedded testing obligations are consolidated in [Host and Presentation Integration](#host-and-presentation-integration).

Creator shall support normal execution and breakpoint-based debugging through applicable approved integration capabilities.

Development-time debugging shall preserve authoritative gameplay semantics, state integrity and instance isolation.

Creator shall not require uncontrolled access to private engine implementation or mutable state.

Creator shall externally invoke the standalone Build Tool through common documented contracts.

Approval: [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734).

## Project Management and Information Ownership

Creator shall support creating, opening, modifying, saving and closing game development projects.

Creator shall preserve the distinction between development project information, authored game definitions, mutable gameplay state and prepared distributions.

Authored game content, rules and game-specific presentation configuration shall retain their authoritative canonical semantics independently of Creator project information.

Creator project configuration shall not establish competing gameplay semantics or authoritative game definition formats.

Creator shall preserve independently usable authoring and game preparation workflows.

Creator shall support explicit project-level first-party extension selection and compatible engine release configuration.

Creator shall utilize authoritative capability, dependency and compatibility information rather than establish competing validation rules.

Creator shall preserve explicit author selections and shall not silently substitute incompatible components or modify authored gameplay requirements.

Creator shall maintain applicable development, testing, host and preparation configuration independently of authoritative gameplay state.

Creator shall communicate applicable project configuration and preparation inputs through documented component integration contracts.

Creator shall permit persistence of incomplete or invalid authored work without representing that work as a valid or playable game.

Project management and persistence shall protect authored information against unintended loss or modification.

Gameplay execution and game preparation shall not unintentionally modify the authoritative authored source or development project configuration.

Distributed gameplay shall not require Creator project metadata or development configuration.

Concrete project schemas, filenames, directory organization, storage mechanisms and detailed lifecycle implementations shall remain subsequent design responsibilities.

Creator shall maintain a distinct logical development project that contains or references authored source, applicable resources and development and preparation configuration.

Approval: [DOC-00107 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561578135).

## Language and Graphical Authoring

Creator shall support authoring using the approved declarative authoring language.

Creator shall progressively introduce graphical game authoring and configuration capabilities.

Supported language-based and graphical authoring workflows shall enable complete game creation using approved game definition capabilities, including applicable first-party extensions.

All supported authoring workflows shall preserve authoritative canonical JSON game definition semantics.

Creator shall reuse the authoritative language converter for language-based definition production.

Graphical authoring shall not establish competing gameplay semantics or independently implement authoritative gameplay behavior.

Creator shall maintain an identifiable authoritative editable source of authored information and distinguish it from derived representations.

Creator shall preserve authored content, identities, relationships, rules, conditions, consequences, capability declarations and applicable configuration during supported editing and transformation operations.

Applicable authored presentation parameters shall remain subject to authoritative canonical configuration and preservation requirements.

Creator shall not silently discard authored information that its current editing interface cannot represent or safely modify.

Unsupported or unsuccessful authoring transformations shall preserve existing authored information and provide applicable diagnostic feedback.

Creator shall preserve incomplete or invalid authored work without representing it as a valid canonical definition.

Creator shall preserve independent language-based and direct JSON authoring outside the IDE.

Authoring representations and editing interfaces shall remain independent of authoritative gameplay execution and mutable gameplay state.

Concrete editing mechanisms, internal representations, source transformation algorithms, graphical interface designs and implementation technologies shall remain subsequent design responsibilities.

Creator shall utilize the declarative language as the authoritative editable source representation for both language-based and graphical authoring.

Applicable graphical authoring operations shall create or modify the authored language source through controlled transformations, preserving unaffected authored information, including applicable comments and authoring abstractions.

Creator shall support sequential use of language-based and graphical editing interfaces against the same authored source without requiring simultaneous synchronized editing or general JSON-to-language reverse conversion.

Approval: [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639).

Creator shall provide an integrated graphical Game Designer supporting visual construction and configuration of authored games.

The Game Designer shall support creation and modification of applicable game definition objects, including supported object types, identities and properties.

The Game Designer shall support visual creation, inspection and modification of applicable authored connections, references and relationships.

The Game Designer shall support graphical visualization of applicable game-world structures, locations, relationships and associated objects.

Applicable graphical authoring operations shall produce controlled changes to the authoritative declarative source in accordance with [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639) and the source preservation requirements in this section.

The Game Designer shall utilize authoritative game definition, language, capability and validation requirements without establishing competing gameplay semantics.

Creator shall distinguish development-time diagram layout and viewing information from authoritative authored gameplay and presentation information.

Graphical authoring shall support applicable first-party extension capabilities as part of the approved complete game authoring requirements.

Concrete designer interfaces, graphical interaction techniques, object palettes, property editors, layout mechanisms and supporting implementation technologies shall remain subsequent design responsibilities.

The graphical Game Designer is not required for the initial language-focused IDE. Diagram arrangement and viewing metadata do not establish gameplay geometry or relationships. Applicable complete graphical authoring is a subsequent capability. See the [Game Definition Contract](GAME_DEFINITION_CONTRACT.md), [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md) and [Conversion Contract](CONVERSION_CONTRACT.md).

Approval: [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982).

## Validation Diagnostics and Source Integrity

Creator shall coordinate applicable authoring, conversion, definition, capability, compatibility, project, host and preparation validation through their responsible authoritative capabilities.

Creator shall not establish competing language, canonical definition, gameplay, extension, compatibility or game preparation validity rules.

Creator shall retain responsibility for validation of its own development project information and application-specific configuration.

Creator shall consume applicable structured diagnostic information through documented component contracts without requiring interpretation of human-readable messages to determine authoritative outcomes.

Creator shall preserve applicable diagnostic meaning, failure classification and source correspondence when presenting diagnostics to authors.

Creator shall provide understandable diagnostic feedback identifying affected authored information, failure reasons and applicable corrective guidance where practicable.

Creator shall distinguish successful, unsuccessful, incomplete, unevaluated and outdated validation outcomes for their applicable inputs and validation scope.

Creator shall associate validation results with the applicable authored information and configuration evaluated and shall not represent outdated results as current validation evidence.

Creator shall invalidate or appropriately qualify affected validation results following relevant changes to their applicable inputs.

Creator shall permit editing and persistence of incomplete or invalid authored work without representing it as a valid game definition.

Graphical authoring operations shall preserve existing authored information when a requested transformation cannot be applied safely.

Validation shall not silently repair authored definitions, invent missing authored information, modify author selections or otherwise alter authored gameplay semantics.

Creator shall distinguish diagnostic assistance from explicit author-directed corrections and applicable controlled editing operations.

Successful conversion or authoring-time validation shall not substitute for subsequent authoritative gameplay acceptance, compatibility or preparation validation requirements.

Creator shall preserve applicable validation, failure containment, recoverability, encapsulation, information protection and resource-safeguard requirements.

Creator shall remain usable following recoverable validation and conversion failures and permit subsequent applicable processing attempts.

Creator shall present applicable validation and diagnostic information accessibly and appropriately for its intended audiences.

Concrete diagnostic schemas, presentation designs, validation scheduling mechanisms, source correlation mechanisms, processing algorithms and correction interfaces shall remain subsequent design responsibilities.

Creator shall support responsive authoring-time validation and explicit author-requested validation using applicable authoritative capabilities.

Creator shall coordinate validation activities according to applicable operation requirements, input availability, validation scope and proportionate resource consumption.

Creator shall preserve authoritative validation requirements at dependent operation boundaries without requiring exhaustive validation following every individual authoring change.

Approval: [DOC-00107 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561776544).

Applicable diagnostic authority: [Conversion Contract](CONVERSION_CONTRACT.md#validation-diagnostics-and-failure-integrity), [Game Definition Contract](GAME_DEFINITION_CONTRACT.md#authoritative-validation), [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics), [Presentation Contract](PRESENTATION_CONTRACT.md) and [Build Tool Contract](BUILD_TOOL_CONTRACT.md#build-lifecycle-and-outcomes). Explicit author-directed corrections are distinct from validation; automatic quick fixes are not mandatory.

## Playtesting and Semantic Debugging

Creator shall support interactive development-time playtesting using authoritative engine functionality and applicable first-party extension capabilities.

Creator shall provide an initial script-focused testing experience independently of subsequently introduced first-party player-facing hosts.

Creator shall support normal run and breakpoint-based debug execution modes without establishing competing gameplay semantics.

Playtesting shall utilize applicable authoritative conversion, validation, loading, composition and gameplay acceptance capabilities.

Creator shall associate development-time testing sessions with identifiable authored information and applicable execution configuration.

Changes to authored information shall not silently replace the authoritative definition of an active test instance.

Playtesting shall preserve authored definitions, development project information and independent gameplay instances against unintended modification.

Development-time gameplay state shall remain authoritative engine-owned state subject to applicable instance isolation and lifecycle contracts.

Creator shall inspect applicable gameplay state and interaction outcomes through documented integration capabilities without uncontrolled access to private implementation or mutable state.

Creator shall maintain breakpoint configuration and applicable debugger control information independently of authored gameplay semantics.

Creator shall distinguish active execution, breakpoint suspension, authored interaction outcomes, execution failures, session termination and resource release.

Creator shall communicate applicable debugging and testing diagnostics, including unsupported breakpoint locations and unsafe continuation conditions.

Creator shall coordinate applicable test session initialization, continuation, restart, termination and resource release through authoritative lifecycle capabilities.

Concrete debugger interfaces, source correspondence mechanisms, suspension implementations, host embedding arrangements, process models and debugging presentation designs shall remain subsequent design responsibilities.

Creator shall distinguish requested breakpoint locations from supported active breakpoint locations and communicate applicable limitations without silently misrepresenting breakpoint behavior.

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

Authoritative execution and breakpoint participation: [Public Engine API Contract — Development-Time Debugging](PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging); source correspondence: [Conversion Contract](CONVERSION_CONTRACT.md#semantic-debugging-correspondence); inspection, consistency, randomness and time: [State Contract](STATE_CONTRACT.md#debugger-suspension-integrity). Creator distinguishes edited source from the executing definition; applicable changed source is applied through supported restart or reinitialization, not silent replacement. Breakpoint location candidates are not guaranteed execution points. Suspension does not grant access to private state or permit unsafe continuation.

## Host and Presentation Integration

Creator shall support embedded testing of applicable first-party host experiences as those capabilities become available.

Creator testing shall protect independent gameplay sessions, production environments, external services and persisted gameplay information against unintended interference.

Creator shall distinguish simulated host behavior from testing through actual applicable host and platform capabilities.

See [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md#development-time-host-testing) and [Presentation Contract](PRESENTATION_CONTRACT.md) for authoritative host responsibilities. Embedded testing is integrated development experience, not mandatory same-process execution. No specific host inventory or technology is established.

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Build Tool Integration and Preparation Outcomes

Creator shall integrate game preparation through external invocation of the standalone authoritative Build Tool.

Creator shall utilize the common documented Build Tool integration contracts available to independent consumers.

Creator shall not independently implement authoritative game preparation, artifact dependency resolution, encryption or distribution assembly functionality.

Creator shall support applicable gameplay foundation and complete player-facing distribution preparation targets.

Creator shall communicate applicable authored inputs, explicit extension selections, engine release configuration and preparation settings through documented external contracts.

Creator shall preserve the distinction between authored capability requirements, explicit extension selections and automatically resolved dependencies.

Creator shall preserve complete core inclusion, separate extension artifact organization and the approved precompiled release artifact consumption model.

Creator shall support selection and applicable configuration of available compatible first-party player-facing host capabilities.

Creator shall preserve the distinction between canonical authored presentation information, development-time presentation configuration and distribution host configuration.

Creator shall reuse applicable authoritative host and host converter capabilities without independently redefining presentation or gameplay semantics.

Creator shall support applicable identification and configuration of resources required by the requested preparation target.

Creator shall preserve conforming authored gameplay and presentation information independently of the selected host and preparation target.

Creator shall associate each preparation operation with identifiable applicable authored inputs, configuration, requested target and outcome.

Creator shall communicate applicable authoritative build progress, outcomes, artifact information and diagnostics through its development interface.

Creator shall distinguish successful, failed, canceled, incomplete and undetermined preparation outcomes without misrepresenting process launch or partial output as successful preparation.

Creator shall support applicable build cancellation and recovery through documented Build Tool integration capabilities while preserving authoritative output integrity requirements.

Creator shall distinguish prior successful preparation output from the outcome of the current preparation operation.

Creator shall protect authored source, project configuration, existing valid outputs and unrelated development or gameplay environments against unintended modification during preparation.

Creator shall preserve applicable information protection, compatibility, portability, licensing, resource integrity and dependency requirements.

Creator shall distinguish development-time testing, successful game preparation and independently verified distribution execution.

Games prepared through Creator shall remain playable in applicable compatible environments independently of Creator and the original development environment.

Concrete invocation mechanisms, executable discovery, preparation configuration schemas, host configuration interfaces, output organization and preparation workflow designs shall remain subsequent design responsibilities.

Creator shall provide cohesive game preparation workflows integrating applicable project configuration, preparation target selection, host configuration, resource configuration and external Build Tool invocation.

Creator shall assist authors in identifying and resolving applicable preparation configuration and compatibility problems using authoritative diagnostic and validation capabilities.

Creator shall present applicable preparation outcomes and resulting artifact information sufficiently to support authors in identifying the prepared result and its applicable execution requirements.

Approval: [DOC-00107 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562003546).

The [Build Tool Contract](BUILD_TOOL_CONTRACT.md) and [Distribution Contract](DISTRIBUTION_CONTRACT.md) remain authoritative. Incomplete and undetermined consumer-side outcomes are not additional authoritative Build Tool terminal states. Cancellation is not confirmed until established. Successful preparation is not independent runtime support evidence.

## Compatibility and Architectural Independence

First-party hosts, the engine, converter and Build Tool shall remain independently usable without Creator.

Distributed gameplay shall not inherently depend on Creator or its development-time debugging facilities.

Specific frameworks, host technologies, debugging mechanisms, embedding strategies and release sequencing shall remain subject to subsequent approved design and planning.

The engine and applicable first-party hosts shall remain independently usable without Creator or an active debugger.

Distributed gameplay shall not inherently require Creator, development-time breakpoint configuration or debugger control facilities.

Preserve existing approved engine and host portability, offline gameplay, licensing, security, accessibility and dependency boundaries. Specific delivery stages and detailed implementation mechanisms are not selected here.

Approval: [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Verification Expectations

The following are approved future implementation verification objectives, not executed tests, additional DOC-00107 acceptance criteria or claims of capability. Apply each to its applicable future delivery scope, including graphical authoring only when the enhancement is implemented.

- V01 — Create, open, modify and save a development project.
- V02 — Author a complete game using the declarative language.
- V03 — Graphically create applicable game objects, edit their properties and establish valid relationships.
- V04 — Demonstrate complete graphical authoring and sequential use of graphical and language interfaces against the same authored source.
- V05 — Preserve unaffected authored information during graphical transformations, including applicable comments and abstractions.
- V06 — Preserve incomplete or invalid authored work and provide meaningful diagnostics.
- V07 — Distinguish current validation outcomes from outdated or incomplete results.
- V08 — Execute an isolated game instance using authoritative engine functionality.
- V09 — Reach a supported semantic breakpoint, inspect applicable gameplay state and safely resume execution.
- V10 — Demonstrate equivalent authoritative gameplay behavior under equivalent run and debug conditions.
- V11 — Demonstrate applicable embedded testing using actual first-party host capabilities.
- V12 — Preserve authored definitions, unrelated instances and persisted gameplay information throughout testing.
- V13 — Configure a compatible engine release and explicitly select extensions.
- V14 — Externally invoke the authoritative Build Tool and accurately communicate preparation outcomes.
- V15 — Demonstrate both preparation targets and independently playable output where applicable.
- V16 — Preserve applicable accessibility, security, portability, compatibility and dependency requirements.

Approval: [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982).

## Related Documentation

- [Creator Architecture](../CREATOR_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md#asterweave-creator)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Technical Contracts](README.md)
- [Decision Records](../decisions/README.md)
- [DOC-00107](https://github.com/ja-sanborn/asterweave/issues/107)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
