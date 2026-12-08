# Authoring Language Contract

This normative foundational contract governs the language-specific semantics, capability coverage, authoring boundaries and compatibility responsibilities of Asterweave's declarative authoring language. The [Conversion Contract](CONVERSION_CONTRACT.md) governs translation, applicable diagnostics and integration; the [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) remains authoritative for canonical data and validity. The [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) governs normalization and shared diagnostic obligations. No concrete grammar or implemented capability is established.

## Contents

- [Language Model and Objectives](#language-model-and-objectives)
- [Language Semantics and Capability Coverage](#language-semantics-and-capability-coverage)
- [Language Validation and Compatibility](#language-validation-and-compatibility)
- [Independent Authoring and Representation Boundaries](#independent-authoring-and-representation-boundaries)
- [Author-Defined Presentation Parameters](#author-defined-presentation-parameters)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Language Model and Objectives

**Language identity.** Asterweave shall provide a dedicated, structured, domain-specific declarative scripting language for interactive fiction authoring.

**Domain orientation.** The language shall organize authoring concepts around supported interactive fiction capabilities rather than require authors to reproduce the physical structure of canonical JSON.

**Accessibility.** The language shall be designed primarily for game authors without traditional programming knowledge and shall not require knowledge of internal engine implementation.

**Human readability.** The language shall emphasize familiar terminology, clarity, readability, consistency and understandable authoring intent while minimizing unnecessary syntactic complexity.

**Formal structure.** The language shall establish a formally defined grammar and predictable structural conventions sufficient for deterministic interpretation and translation without reliance on ambiguous natural-language inference.

**Object declaration.** The language shall provide approachable constructs for defining supported game objects, identities, properties, relationships, configuration, rules and narrative structures without requiring authors to understand their underlying technical representations.

**Declarative boundaries.** Script-like statements and constructs shall describe supported game definitions and gameplay behavior rather than provide an independently executed general-purpose programming environment.

**Canonical authority.** The language shall derive its gameplay semantics from the authoritative canonical game definition model and shall not establish competing gameplay semantics.

**Authoring abstractions.** The language may provide domain-oriented abstractions and concise representations of supported canonical definition semantics without introducing undocumented behavior or altering authored intent.

**Functional completeness.** The language shall support expressing approved game definition capabilities, including applicable first-party extensions, sufficiently to author complete games without manual JSON editing to fill functional gaps.

**Authoring independence.** Authors shall be able to create and maintain language-based game definitions independently of Creator or any particular editor.

**Complementary representations.** The language shall complement rather than replace direct canonical JSON authoring. Neither representation shall require use of the other as an authoring prerequisite.

**Detailed design deferral.** Concrete grammar, keywords, lexical rules, syntax conventions, declaration structures, authoring abstraction mechanisms, file organization and parser implementation shall remain subsequent detailed design responsibilities.

Approval: [DOC-00104 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505489543).

## Language Semantics and Capability Coverage

**Semantic completeness.** The authoring language shall provide constructs sufficient to express all approved authorable canonical game definition semantics, including applicable first-party extension capabilities.

**Canonical correspondence.** Each supported authoring construct shall have documented correspondence to applicable canonical game definition semantics.

**Abstraction flexibility.** Language constructs may correspond to individual or multiple canonical definition objects, properties, relationships, expressions or other supported structures.

**Abstraction transparency.** Language-specific abstractions shall have defined translation semantics that preserve authored gameplay intent without introducing undocumented behavior.

**Structural independence.** The language shall not require authors to reproduce canonical JSON property names, nesting, object organization or other physical representation details where suitable authoring abstractions exist.

**Object identity.** Language-based definitions shall support establishing and preserving applicable authored game object identities independently of mutable properties, presentation names and runtime object identities.

**Reference semantics.** The language shall support expressing relationships and references between authored definition objects while preserving applicable identity, reference integrity and relationship constraints.

**Multiple gameplay roles.** The language shall accommodate authored game objects participating in multiple compatible gameplay roles without requiring duplicate canonical identities.

**Declarative expressions.** The language shall support expressing applicable conditions, compound expressions, operands, rules and consequences through structured declarative constructs.

**Evaluation separation.** Language-based descriptions of gameplay conditions, rules and consequences shall translate into canonical declarative representations for applicable engine evaluation rather than execute gameplay behavior during conversion.

**Initial conditions and state separation.** The language shall support expressing applicable initial gameplay conditions and relationships while preserving separation between authored game definitions and mutable gameplay state.

**Documented defaults.** The language may provide documented defaults and shorthand constructs where their canonical semantics are unambiguous and consistent with approved game definition requirements.

**Optional capabilities and content.** Authors shall not be required to declare gameplay content, relationships or capabilities unnecessary to their authored experiences, subject to applicable canonical definition requirements.

**Capability declaration assistance.** The language and converter may assist in determining and producing explicit canonical capability declarations from supported authored constructs without requiring authors to understand physical module organization.

**Extension participation.** The language shall accommodate applicable approved first-party extension semantics and configuration without introducing competing gameplay models or unrestricted executable extension mechanisms.

**Unsupported semantics.** Unsupported, ambiguous or unrepresentable authored constructs shall be handled through applicable validation and diagnostic obligations rather than silently omitted, substituted or translated into unintended gameplay behavior.

**Capability evolution.** Language and conversion capabilities shall evolve consistently with approved authorable canonical game definition capabilities, preserving applicable semantic and compatibility obligations.

**Detailed design deferral.** Concrete construct inventories, grammar, identifiers, reference syntax, expression notation, operator catalogs, default values, abstraction rules, extension integration mechanisms and canonical mapping implementations shall remain subsequent detailed design responsibilities.

Approval: [DOC-00104 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505524904).

## Language Validation and Compatibility

**Language validation.** Language-specific validation shall address applicable grammar, syntax, declaration structure and language construct semantics.

**Language compatibility identification.** The authoring language shall establish sufficient compatibility information to identify applicable grammar, interpretation and translation requirements independently of authored game revisions, converter software versions and canonical definition format versions.

**Controlled compatibility evolution.** Changes to language grammar, construct interpretation or conversion semantics shall be evaluated and documented for applicable compatibility effects; supported conversion shall preserve applicable authored semantics, and unsupported or incompatible inputs shall not be silently reinterpreted or migrated.

Approval: [DOC-00104 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505676207).

## Independent Authoring and Representation Boundaries

**Independent authoring workflow.** Asterweave shall support complete language-based game authoring and conversion independently of Creator and any particular editor.

**Authoring environment flexibility.** Authors shall be able to create and maintain language-based game definitions using Creator or suitable external text editors without introducing environment-specific authoring semantics.

**No mandatory reverse conversion.** Independent authoring and integration capabilities shall not imply mandatory JSON-to-language conversion, synchronized editing between representations or lossless representation switching.

Approval: [DOC-00104 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505782212).

## Author-Defined Presentation Parameters

**Authoring coverage.** Authors shall be capable of defining applicable presentation parameters through direct JSON authoring and the declarative authoring language.

**Open-ended authoring.** Introduction of new host-specific presentation parameters within the supported generic data contract shall not inherently require modifications to the engine, authoring language grammar or authoritative language converter.

The [canonical presentation configuration boundary](GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration) governs generic validity and preservation. Open-ended data does not establish custom grammar or executable authoring behavior. The [Conversion Contract](CONVERSION_CONTRACT.md) retains authoritative language translation; host converters are governed by the [Presentation Contract](PRESENTATION_CONTRACT.md). See applicable [future verification objectives](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

Subsequent authorized implementation verification shall address the following objectives. These are not evidence of implementation, verification, release or support.

- Demonstrate complete game authoring using approved language capabilities without manual JSON editing.
- Demonstrate formally defined, predictable interpretation of supported source constructs.
- Demonstrate documented canonical correspondence for authoring abstractions and defaults.
- Preserve authored identities, references, relationships and compatible gameplay roles.
- Express applicable declarative conditions, rules, consequences and initial conditions.
- Express applicable first-party extension capabilities and configuration.
- Demonstrate independent authoring without Creator or editor-specific semantics.
- Identify unsupported or incompatible language constructs without silent reinterpretation.

Approval: [DOC-00104 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675).

## Related Documentation

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168)
- [Authoring Language Architecture](../AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [DOC-00104](https://github.com/ja-sanborn/asterweave/issues/104)
- [Technical Contracts](README.md)
- [Conversion Contract](CONVERSION_CONTRACT.md)
- [ADR-00013](../decisions/ADR-00013_STRUCTURED_DECLARATIVE_AUTHORING_LANGUAGE.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
