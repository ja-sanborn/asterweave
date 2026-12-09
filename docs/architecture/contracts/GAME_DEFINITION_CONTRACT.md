# Game Definition Contract

This normative foundational contract governs canonical game definition data, interpretation, validity and compatibility. It elaborates approved requirements and architecture; it does not establish a complete schema, concrete API, implementation or verified capability. [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) governs representation recovery and shared loading and diagnostic obligations. Existing gameplay, extension and state contracts govern their respective behavior.

## Contents

- [Canonical Model and Invariants](#canonical-model-and-invariants)
- [Definition Objects, Identities and Relationships](#definition-objects-identities-and-relationships)
- [Declarative Rules and Expressions](#declarative-rules-and-expressions)
- [Capability Declarations](#capability-declarations)
- [Authoritative Validation](#authoritative-validation)
- [Versioning and Compatibility](#versioning-and-compatibility)
- [Definition Acceptance and Integrity](#definition-acceptance-and-integrity)
- [Extensible Presentation Configuration](#extensible-presentation-configuration)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Canonical Model and Invariants

**Canonical authority.** JSON shall be the authoritative game definition data format and semantic reference for all supported game definition representations.

**Declarative model.** Game definitions shall describe game-specific content, entities, relationships, rules, conditions, consequences, configuration and initial conditions through supported declarative data.

**Engine interpretation.** The engine shall interpret authored definitions through supported reusable gameplay capabilities rather than execute arbitrary authored code.

**Definition integrity.** Gameplay shall not modify the authored game definition.

**State separation.** Mutable gameplay information shall remain within authoritative gameplay state, independently of the authored definition.

**Direct object representation.** The engine shall use the validated canonical JSON-compatible object model directly as its authoritative game definition representation, without requiring transformation into a separate definition model.

**Semantic equivalence.** Equivalent supported source representations shall normalize to semantically equivalent canonical game definition objects.

**Acceptance boundary.** Canonical representation alone shall not establish validity, compatibility, safety or trust.

**Extensibility.** The canonical definition model shall accommodate supported core and first-party extension capabilities without introducing competing authoritative gameplay models.

**Supplementary representations.** The engine may establish derived indexes, caches and other supplementary structures without replacing or modifying the authoritative authored definition. Concrete schemas, internal optimization structures and normalization algorithms remain subsequent design responsibilities.

Approval: [DOC-00103 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504488299).

## Definition Objects, Identities and Relationships

**Game identity.** Canonical game definitions shall provide sufficient identity, metadata and applicable compatibility information to establish their association with gameplay instances and saved-game representations.

**Object-based model.** Independently identifiable authored gameplay elements shall be represented as distinct canonical JSON-compatible definition objects.

**Logical organization.** Canonical game definitions shall support cohesive organization of definition objects and other authored content according to applicable gameplay responsibilities.

**Element identity.** Referenced authored gameplay elements shall have unambiguous identities within their applicable identity scope.

**Identity independence.** Gameplay element identities shall remain independent of mutable properties, relationships, presentation names, physical memory addresses and runtime object identities.

**Explicit references.** Authored relationships and cross-element associations shall support explicit references between independently identifiable definition objects.

**Reference integrity.** Applicable references shall resolve unambiguously to valid and semantically compatible targets.

**Relationship semantics.** Authored relationships shall conform to supported gameplay semantics and applicable relationship constraints.

**Identity preservation.** Conversion, normalization, compilation and loading shall preserve applicable authored identities and relationships.

**Multiple gameplay roles.** Authored gameplay elements may participate in multiple compatible gameplay roles without requiring duplicate identities or definition objects.

**Optional content.** Games shall not be required to define information categories, relationships or gameplay capabilities unnecessary to their authored experiences.

**Initial relationships.** Authored definitions shall establish applicable initial relationships independently of subsequent authoritative gameplay state changes.

**Extensible organization.** First-party extensions shall participate in the canonical definition's applicable object, identity, reference, organization and relationship requirements without introducing conflicting authoritative semantics.

**Derived lookup structures.** The engine may construct supplementary indexes and lookup structures consistent with the approved direct canonical object model.

**Implementation deferral.** Concrete identifier syntax, identity scopes, namespace conventions, JSON property names, object structures, class models, physical organization, reference representations and lookup algorithms shall remain subsequent detailed design responsibilities.

Approval: [DOC-00103 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504580862).

## Declarative Rules and Expressions

**Declarative representation.** Authored rules, conditions, expressions and effects shall be representable through structured canonical JSON-compatible data.

**Composable expressions.** The canonical game definition shall support composition of applicable expressions and conditions to describe compound gameplay logic.

**Supported operations.** Declarative expressions and effects shall utilize operations with established engine or first-party extension semantics.

**Operand representation.** Applicable expressions shall support literal values, gameplay element references, property references, gameplay state references and other supported operands.

**Evaluation context.** Expressions and conditions shall be evaluated against applicable authored definitions, authoritative gameplay state, interaction inputs and supported contextual information.

**Condition integrity.** Condition evaluation shall not independently modify authoritative gameplay state.

**Effect representation.** Authored effects shall describe supported operations and applicable parameters without directly implementing engine behavior.

**Controlled consequences.** Authored consequences shall operate through authorized engine behavior and preserve applicable gameplay semantics, state ownership and integrity constraints.

**Object model integration.** Rules, expressions, conditions and effects shall support association with applicable definition objects without requiring independent identities for every embedded expression or configuration value.

**Representation equivalence.** Supported authoring representations shall preserve the semantics of applicable expressions, conditions, rules and effects when normalized to canonical JSON.

**Validation.** Declarative structures shall be subject to applicable structural, operand, type, reference, operation and semantic validation.

**Predictable evaluation.** Behaviorally significant evaluation, ordering and combination semantics shall be explicitly established rather than depend on incidental implementation behavior.

**Extension participation.** First-party extensions shall be capable of augmenting supported declarative operations through approved contracts without introducing competing authoritative evaluation semantics.

**Execution boundaries.** Authored game definitions shall not contain arbitrary executable JavaScript or require execution of independently authored program code.

**Implementation deferral.** Concrete expression schemas, operator catalogs, operand syntax, type systems, precedence rules, evaluation algorithms, effect-processing mechanisms and authoring language grammar shall remain subsequent detailed design responsibilities.

Approval: [DOC-00103 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504614813).

## Capability Declarations

**Explicit capability identification.** Canonical game definitions shall explicitly identify applicable required core gameplay capabilities and first-party extensions.

**Canonical mapping.** Declared capabilities and authored constructs shall correspond directly to established engine and first-party extension semantics.

**Implementation independence.** Authored capability declarations shall remain independent of physical module paths, implementation class names and source organization.

**Declaration completeness.** Canonical game definitions shall contain sufficient explicit capability declarations to establish their applicable gameplay requirements.

**Declaration consistency.** Applicable authored content, rules, expressions, effects and configuration shall be validated against declared capability requirements.

**No implicit capability activation.** The engine shall not compensate for incomplete capability declarations by silently inferring or enabling undeclared authored gameplay capabilities.

**Authoring abstraction.** Applicable authoring and conversion capabilities may assist in determining and producing explicit capability declarations while preserving canonical JSON as the authoritative game definition representation.

**Dependency resolution.** Declared capabilities and extensions shall participate in the approved dependency-based composition model, including necessary direct and transitive dependencies.

**Selective composition.** Explicit capability declarations shall support controlled participation of necessary engine functionality without requiring unrelated optional capabilities. Game preparation validates declared requirements against explicitly selected compatible release artifacts; it does not require physical selection of individual core source modules. See the [Build Tool Contract](BUILD_TOOL_CONTRACT.md) and [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969).

**Independent core usability.** Games utilizing only supported core capabilities shall not require optional first-party extensions.

**Extension configuration.** Canonical game definitions shall support applicable declarative configuration of participating first-party extensions.

**Compatibility.** Applicable capability and extension compatibility requirements shall be identifiable and subject to validation.

**Composition readiness.** Required capabilities and applicable dependencies shall be available and compatible before the affected game instance is accepted as ready for gameplay.

**Unsupported requirements.** Missing, undeclared, unsupported or incompatible required capabilities shall be handled through applicable validation and failure contracts rather than silently ignored or substituted.

**Representation preservation.** Conversion, normalization, compilation and loading shall preserve applicable explicit capability declarations and extension configuration.

**Controlled participation.** Capability declarations shall not authorize arbitrary executable code, third-party extensions, unrestricted module loading or operations outside approved engine contracts.

**Responsibility separation.** Game definitions shall explicitly identify gameplay requirements; runtime composition shall determine applicable participation under engine contracts, and the Build Tool shall validate explicitly selected precompiled artifacts and necessary dependencies against those requirements.

**Implementation deferral.** Concrete capability identifiers, declaration schemas, authoring assistance mechanisms, dependency-resolution algorithms, module mappings, compatibility expressions and compilation mechanisms shall remain subsequent detailed design responsibilities.

Approval: [DOC-00103 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504712939).

## Authoritative Validation

**Authoritative validity.** Asterweave shall establish unified authoritative validity requirements for canonical game definitions.

**Coordinated validation.** Canonical game definition validation shall coordinate applicable structural, identity, reference, semantic, capability, compatibility and integrity validation responsibilities.

**Structural validation.** Canonical definitions shall conform to applicable required information, permitted structures, data types and value constraints.

**Identity validation.** Authored gameplay element identities shall conform to applicable uniqueness, identification and scope requirements.

**Reference validation.** Applicable references shall resolve to valid, unambiguous and semantically compatible targets.

**Semantic validation.** Authored content, relationships, rules, conditions, expressions, effects and initial conditions shall conform to supported gameplay semantics and applicable invariants.

**Capability validation.** Authored constructs shall be consistent with explicitly declared capability requirements and applicable first-party extension configuration.

**Compatibility validation.** Canonical definitions shall satisfy applicable representation, capability and extension compatibility requirements before acceptance.

**Cross-domain consistency.** Validation shall address applicable relationships and constraints spanning multiple gameplay domains and independently identifiable definition objects.

**Domain responsibility.** Engine components and first-party extensions may provide validation behavior for their respective authoritative gameplay responsibilities through controlled collaboration.

**Authoritative reuse.** Applicable canonical definition validation functionality shall be reusable by first-party authoring, conversion, loading and build capabilities without establishing competing validity rules.

**Engine acceptance.** The engine shall establish applicable authoritative validity before accepting externally supplied canonical definitions for gameplay.

**No implicit repair.** Validation shall not silently repair invalid definitions, invent missing authored information, enable undeclared capabilities or otherwise alter authored gameplay semantics.

**Definition preservation.** Validation shall preserve the authored game definition and shall not independently modify authoritative gameplay state.

**Safe interpretation.** Validation shall enforce applicable supported-operation, data integrity, defensive coding and resource-safeguard requirements.

**Failure containment.** Invalid or incompatible definitions shall not establish invalid gameplay instances or compromise existing valid instances.

**Diagnostic obligations.** Validation failures shall be communicated through applicable documented diagnostic contracts with sufficient information to identify the affected authored content where practicable.

**Trust boundaries.** Parsing, conversion, compilation, encryption, decryption, prior validation or first-party origin shall not independently establish trust.

**Implementation deferral.** Concrete schemas, validation algorithms, component interfaces, validation ordering, diagnostic representations, resource limits and validation optimization mechanisms shall remain subsequent detailed design responsibilities.

Approval: [DOC-00103 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504737591).

## Versioning and Compatibility

**Game identification.** Canonical game definitions shall identify the applicable authored game independently of its representation, physical storage location and execution environment.

**Game revision identification.** Canonical game definitions shall support identifying the applicable authored game revision or release.

**Format identification.** Canonical game definitions shall provide sufficient format information to establish their applicable data contract and interpretation requirements.

**Version independence.** Authored game versions, canonical definition format versions, engine versions, extension versions and saved-game format versions shall maintain distinct responsibilities.

**Explicit compatibility requirements.** Canonical game definitions shall identify applicable engine capability, extension and representation compatibility requirements.

**Compatibility determination.** Compatibility shall be determined through applicable supported semantics, capabilities and validation requirements rather than version identifiers alone.

**Semantic preservation.** Compatible interpretation of canonical game definitions shall preserve their applicable authored gameplay semantics.

**Controlled evolution.** Changes affecting canonical definition structures, interpretation or compatibility shall be evaluated and documented according to applicable development and compatibility requirements.

**Implementation independence.** Internal engine refactoring shall not inherently require changes to canonical game definitions when their supported contracts and gameplay semantics remain unchanged.

**Representation independence.** Equivalent supported authoring and distribution representations shall preserve applicable game identity, revision, format and compatibility information.

**Unsupported versions.** Unsupported canonical definition formats and incompatible required capabilities shall be identified and handled through applicable validation and failure contracts.

**No implicit migration.** Loading or validation shall not silently transform incompatible definitions into different gameplay semantics or assume compatibility without sufficient evidence.

**Saved-game association.** Canonical game definitions shall provide sufficient applicable identity and compatibility information to support the approved saved-game association and restoration requirements.

**Compatibility boundaries.** Definition compatibility shall not independently establish saved-game compatibility, execution-environment compatibility or official platform support.

**Evidence-based support.** Published compatibility commitments shall be supported by applicable verification evidence and conform to existing compatibility requirements.

**Historical compatibility exclusions.** Indefinite backward compatibility, multiple-version maintenance, automated migration and compatibility with historical engine implementations shall not be required by this foundational architecture.

**Implementation deferral.** Concrete version numbering conventions, identifier representations, revision fingerprints, compatibility expressions, supported version ranges, deprecation policies and migration mechanisms shall remain subsequent detailed design responsibilities.

Approval: [DOC-00103 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504760945).

## Definition Acceptance and Integrity

**Failure rejection.** Invalid, unsupported, incomplete or incompatible game definitions shall not be accepted for gameplay.

**No silent recovery.** Loading and validation shall not silently repair invalid authored information, substitute incompatible functionality or alter authored gameplay semantics.

**State integrity.** Loading, normalization and validation failures shall not establish unintended partial authoritative gameplay state or compromise existing valid game instances.

**Input trust.** Externally supplied game definition information shall remain subject to applicable trust-boundary validation regardless of its representation, origin or previous processing.

**Safe interpretation.** Loading and interpretation shall preserve the approved prohibition against arbitrary authored executable code and conform to applicable defensive coding requirements.

**Resource protection.** Applicable loading and validation capabilities shall address excessive or otherwise unsupported processing and resource demands through proportionate safeguards.

Shared failure classification, diagnostics, recovery and information protection are governed by the [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics). Applicable acceptance checks do not depend on the original representation. The approved [System Architecture](../SYSTEM_ARCHITECTURE.md#security-and-trust-boundaries) governs the security responsibility boundary.

Approval: [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172).

## Extensible Presentation Configuration

**Canonical configuration authority.** The canonical JSON game definition shall constitute the sole authoritative representation of authored game configuration, including applicable game-specific presentation configuration.

**Extensible presentation data.** Canonical game definitions shall support author-defined, extensible JSON-compatible presentation data without requiring the portable engine to recognize every supported host or presentation parameter.

**Semantic separation.** Authored presentation data shall remain distinguishable from engine-interpreted gameplay configuration and shall not independently establish authoritative gameplay behavior.

**Representation preservation.** Applicable authoring, conversion, normalization, compilation and loading capabilities shall preserve authored presentation data without silently discarding unfamiliar conforming presentation parameters.

**Validation separation.** Canonical definition validation shall enforce applicable presentation data structure, type, integrity and resource-safety requirements independently of host-specific presentation semantics.

**Gameplay validation integrity.** Extensible presentation data shall not permit unsupported gameplay constructs, undeclared gameplay capabilities or invalid gameplay configuration to bypass authoritative engine validation.

This approved elaboration preserves strict gameplay validation and definition acceptance. Conforming presentation data has an explicit generic data boundary, not permission to accept unknown gameplay properties everywhere. Host-specific meaning and resource validation belong to the [Presentation Contract](PRESENTATION_CONTRACT.md); applicable public exposure and disclosure belong to the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md). Mutable gameplay state remains separate; presentation data is not an engine extension. See the [future integration verification objectives](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

Subsequent authorized implementation verification shall address the following objectives. These are not evidence of implementation, verification, release or support.

- Demonstrate direct canonical JSON-compatible object representation.
- Preserve authored definitions independently of mutable gameplay state.
- Demonstrate independent definition object identities and valid relationships.
- Demonstrate composable declarative expressions and supported effects.
- Reject unsupported authored executable behavior.
- Validate explicit capability declarations without silent inference or activation.
- Establish compatible core and extension composition with required dependencies.
- Demonstrate authoritative structural and semantic validation.
- Demonstrate consistent validation across applicable first-party tools and engine acceptance.
- Identify unsupported definition formats and incompatible capabilities.
- Preserve applicable identity, revision and compatibility information.
- Reject invalid definitions without unintended partial state establishment or compromise of existing instances.
- Demonstrate applicable trust-boundary validation and proportionate resource safeguards.

Approval: [DOC-00103 Decision 1.10](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504930934).

## Related Documentation

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168)
- [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](CONVERSION_CONTRACT.md)
- [Authoring Language Architecture](../AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Game Definition Architecture](../GAME_DEFINITION_ARCHITECTURE.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Technical Contracts](README.md)
- [DOC-00103](https://github.com/ja-sanborn/asterweave/issues/103)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
