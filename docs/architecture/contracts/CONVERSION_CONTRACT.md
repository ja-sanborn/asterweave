# Conversion Contract

This normative foundational contract governs the authoritative first-party converter, canonical translation, validation collaboration, diagnostics, integrity and integration obligations. The [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md) governs language-specific semantics and compatibility. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) governs canonical validity and engine acceptance, and the [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) governs normalization and shared diagnostic obligations. No physical pipeline, concrete interface or implemented capability is established.

## Contents

- [Conversion Architecture and Semantic Preservation](#conversion-architecture-and-semantic-preservation)
- [Validation, Diagnostics and Failure Integrity](#validation-diagnostics-and-failure-integrity)
- [Independent Conversion and Integration](#independent-conversion-and-integration)
- [Semantic Debugging Correspondence](#semantic-debugging-correspondence)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Conversion Architecture and Semantic Preservation

**Authoritative converter.** Asterweave shall provide an authoritative first-party converter responsible for translating supported declarative authoring language definitions into canonical JSON-compatible game definitions.

**Modular responsibilities.** The converter architecture shall establish cohesive logical responsibilities for language interpretation, semantic resolution, canonical construction, applicable validation collaboration and conversion outcomes.

**Formal interpretation.** The converter shall interpret authored source according to the applicable formally defined language grammar and documented language semantics.

**Canonical construction.** The converter shall construct applicable canonical definition objects, properties, relationships, expressions and other supported structures in accordance with authoritative game definition requirements.

**Abstraction translation.** The converter shall translate supported authoring abstractions, shorthand and defaults according to their documented semantic correspondence.

**Semantic preservation.** Successful conversion shall preserve applicable authored content, identities, relationships, rules, conditions, consequences, initial conditions, capability declarations and compatibility information.

Applicable preservation of unfamiliar conforming authored presentation data is governed by the [Game Definition Contract — Extensible Presentation Configuration](GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration) and [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168). The authoritative language converter preserves data without interpreting host-specific presentation semantics; it is distinct from a [host converter](PRESENTATION_CONTRACT.md#host-converter-responsibilities). See [future integration verification objectives](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

**Deterministic translation.** Equivalent authoring inputs under equivalent applicable language, conversion and compatibility conditions shall produce semantically equivalent canonical game definitions.

**Representation flexibility.** Semantic equivalence shall not require byte-for-byte identical serialized JSON where representation differences have no effect on authoritative definition semantics.

**Reference resolution.** Conversion shall support applicable authored identity and reference resolution while preserving canonical identity, relationship and reference integrity requirements.

**Capability correspondence.** Applicable capability declaration assistance shall produce explicit canonical capability declarations consistent with authored semantics and authoritative capability requirements.

**Intermediate representation flexibility.** The converter may utilize supplementary internal representations and transformation structures without establishing a competing authoritative gameplay definition model or requiring a particular intermediate representation.

**Gameplay independence.** The converter shall not execute authored gameplay actions, evaluate conditions against live authoritative gameplay state or apply gameplay consequences as part of conversion.

**Authoritative validation reuse.** The converter shall reuse applicable authoritative canonical definition validation functionality rather than establish competing canonical validity rules.

**Conforming success.** A successful conversion outcome shall establish a conforming canonical game definition under the applicable language, canonical definition and conversion requirements.

**Acceptance separation.** Successful conversion shall not independently establish trust, execution-environment compatibility or gameplay-instance readiness, nor exempt the resulting definition from applicable engine acceptance requirements.

**Output independence.** Conversion shall support producing canonical JSON-compatible definition data independently of mandatory physical file creation, particular storage technologies or authoring interfaces.

**Conversion integrity.** The converter shall not silently discard authored semantics, invent missing authored intent, repair invalid canonical definitions or represent incomplete or invalid conversion output as a successful definition.

**Detailed design deferral.** Concrete parser architecture, tokenization, syntax trees, intermediate representations, transformation algorithms, reference-resolution mechanisms, validation coordination, serialization mechanisms and physical component organization shall remain subsequent detailed design responsibilities.

Approval: [DOC-00104 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505603532).

## Validation, Diagnostics and Failure Integrity

**Coordinated validation.** Authoring language and conversion capabilities shall coordinate applicable language-specific validation and authoritative canonical definition validation without establishing competing validity rules.

**Canonical validation reuse.** Applicable canonical structural, identity, reference, semantic, capability, compatibility and integrity validation shall reuse authoritative validation functionality.

**Validation separation.** Language validity, successful conversion, canonical definition validity and gameplay-instance acceptance shall retain their distinct responsibilities.

**Source traceability.** Language interpretation and conversion shall preserve sufficient correspondence between authored source and resulting canonical structures to identify affected authored content in applicable diagnostics where practicable.

**Source-aware diagnostics.** Applicable conversion and validation diagnostics shall identify the original authored content responsible for a failure where practicable, rather than require authors to interpret generated canonical structures.

**Accessible diagnostic information.** Diagnostics intended for game authors shall provide understandable failure reasons and applicable corrective guidance where practicable, without requiring knowledge of internal converter or engine implementation.

**Structured diagnostic outcomes.** Applicable language and conversion diagnostics shall be available as structured information through documented contracts.

**Consistent diagnostic semantics.** Language and conversion diagnostics shall conform to applicable authoritative failure classification and diagnostic obligations established by the Game Definition Loading Contract.

**Presentation independence.** Validation and diagnostic functionality shall remain independent of Creator, particular editors, user interfaces and diagnostic presentation technologies.

**Diagnostic collection flexibility.** Applicable language and conversion validation may terminate upon established failures or collect multiple independently identifiable failures, provided accuracy and integrity requirements are preserved.

**Accurate conversion outcomes.** Conversion outcomes shall accurately distinguish successful conversion from invalid, unsupported, incomplete, incompatible or otherwise unsuccessful processing.

**Incomplete output boundaries.** Supplementary diagnostic or intermediate information may be retained or exposed through applicable documented contracts but shall not be represented as a conforming converted game definition when conversion has failed.

**Source and gameplay integrity.** Conversion and validation shall not independently modify the authored source or authoritative gameplay state, and unsuccessful processing shall not compromise existing valid gameplay instances.

**Recoverable failures.** Recoverable language interpretation, conversion and validation failures shall permit subsequent applicable processing attempts without requiring unnecessary converter, engine or application recovery.

**Safe interpretation and resource protection.** Language interpretation and conversion shall enforce applicable supported-construct boundaries, defensive coding requirements and proportionate resource safeguards without executing arbitrary authored code.

**Information protection.** Language and conversion diagnostics shall preserve applicable confidentiality, encapsulation and information protection requirements without unnecessarily exposing authored content or sensitive implementation information.

**Detailed design deferral.** Concrete validation algorithms, processing order, diagnostic schemas, severity classifications, error codes, source-location representations, source-mapping mechanisms, language version identifiers, compatibility ranges, migration mechanisms, recovery strategies and resource limits shall remain subsequent detailed design responsibilities.

Approval: [DOC-00104 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505676207).

## Independent Conversion and Integration

**Reusable conversion capability.** The authoritative converter shall provide reusable conversion functionality suitable for applicable independent authoring, application integration, game loading and game preparation workflows.

**Independent author access.** Asterweave shall provide an independently usable author-facing conversion mechanism that does not require Creator or require game authors to implement supporting application code.

**Integrated language-based loading.** Asterweave shall support supplying language-based game definitions through applicable unified game-loading capabilities, with authoritative conversion performed as part of normalization without requiring prior manual conversion by the author or integration developer.

**Documented integration.** Applicable conversion inputs, configuration, outputs, diagnostics and success or failure outcomes shall be accessible through documented integration contracts.

**Canonical data access.** Applicable conversion consumers shall be able to obtain canonical JSON-compatible definition data without requiring unnecessary physical file creation or serialization.

**Independent JSON production.** Independent authoring workflows shall support producing canonical JSON game definition files through applicable first-party capabilities without requiring manual reconstruction of converted definition data.

**Creator reuse.** Creator shall utilize the authoritative converter and applicable validation capabilities without establishing competing translation or canonical validity implementations.

**Loading integration.** Integrated language-based game definition loading shall utilize the same authoritative converter available to independent authoring workflows while preserving the approved unified loading and engine acceptance architecture.

**Game preparation integration.** Applicable build and distribution preparation workflows shall be able to consume conforming converted definitions and reuse authoritative conversion functionality where required.

**Controlled dependency direction.** Authoritative conversion functionality shall remain independent of Creator, particular consuming applications and build or distribution preparation capabilities.

**Selective gameplay dependencies.** Conversion capabilities shall be available to applicable language-based loading environments without becoming mandatory dependencies for gameplay using canonical definitions or other representations that do not require language conversion.

**Portable engine boundary.** Integrated conversion shall remain a normalization responsibility outside authoritative gameplay execution, preserving portable engine independence from original authoring representations, conversion mechanisms and physical resource access.

**Environment independence of contracts.** Language semantics and authoritative conversion obligations shall remain independent of particular editors, application frameworks, invocation technologies and physical storage mechanisms.

**Contract ownership.** Language-specific semantics and authoritative conversion obligations shall be maintained in their applicable technical contracts, preserving existing canonical definition, loading, validation and gameplay authority.

**Detailed design deferral.** Concrete invocation mechanisms, command syntax, programmatic interface signatures, loading entry points, file extensions, execution environments, package organization, distribution mechanisms, serialization interfaces and application integration implementations shall remain subsequent detailed design responsibilities.

Approval: [DOC-00104 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505782212).

## Semantic Debugging Correspondence

Applicable conversion and execution integration capabilities shall preserve sufficient source correspondence to associate supported breakpoint locations and suspension outcomes with the relevant authored information.

Applicable conversion shall retain or make available sufficient correspondence between authored source and canonical constructs to support the documented execution integration boundary. This correspondence is development-time information, not a competing gameplay definition or mandatory runtime source dependency. Identify unavailable or unsupported correspondence accurately; do not claim every source location is executable. Concrete source maps, representation and mapping algorithms remain deferred. See [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging) and [Creator Contract](CREATOR_CONTRACT.md#playtesting-and-semantic-debugging).

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Verification Expectations

Subsequent authorized implementation verification shall address the following objectives. These are not evidence of implementation, verification, release or support.

- Demonstrate semantically equivalent canonical definitions and gameplay from equivalent JSON and language-authored definitions.
- Demonstrate deterministic semantic translation, including documented abstractions and explicit capability declarations.
- Demonstrate authoritative canonical validation reuse without competing validity rules.
- Provide accurate, actionable, source-aware structured diagnostics and protect sensitive information.
- Reject invalid, unsupported, incomplete or incompatible conversion outcomes without compromising source or gameplay integrity.
- Demonstrate independent conversion and JSON file production without Creator or custom application code.
- Demonstrate reusable converter integration through Creator, applicable game loading and game preparation workflows.
- Demonstrate automatic language-based loading without prior manual conversion or unnecessary intermediate file creation.
- Demonstrate portable engine operation with canonical definitions without requiring the language or converter.

Approval: [DOC-00104 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675).

## Related Documentation

- [Creator Contract](CREATOR_CONTRACT.md)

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
- [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md)
- [ADR-00014](../decisions/ADR-00014_MODULAR_SEMANTIC_CONVERSION_ARCHITECTURE.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
