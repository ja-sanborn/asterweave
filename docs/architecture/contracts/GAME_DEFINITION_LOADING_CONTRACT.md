# Game Definition Loading Contract

This normative foundational contract governs the unified loading boundary outside the portable engine, supported representation recovery and applicable outcomes. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) governs canonical data, authoritative validity, compatibility and definition acceptance. The shared diagnostic obligations here apply to definition validation as well as normalization; no physical pipeline or diagnostic schema is prescribed.

## Contents

- [Unified Loading and Normalization](#unified-loading-and-normalization)
- [Failures and Diagnostics](#failures-and-diagnostics)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Unified Loading and Normalization

**Unified loading boundary.** Asterweave shall establish a unified game definition loading contract supporting applicable representation-specific normalization capabilities.

**Supported representations.** The loading architecture shall support plain JSON, the custom declarative authoring language and encrypted game definition representations.

**Representation identification.** Applicable loading capabilities shall establish the supplied game definition representation before performing representation-specific normalization.

**Canonical convergence.** Successful normalization shall produce the canonical JSON-compatible game definition object model established in Decision 1.1.

**Plain JSON loading.** Plain JSON normalization shall recover the canonical definition object without requiring authoring language conversion or decryption. The [Plain JSON Loading Contract](PLAIN_JSON_LOADING_CONTRACT.md) establishes the initial DEV-00208 standalone operation, duplicate-name and recoverable numeric integrity, structured outcomes and fixed representation-specific budgets; it does not establish complete multi-representation orchestration.

**Language conversion.** Language-based game definition normalization shall utilize the authoritative first-party converter without establishing competing conversion or gameplay semantics.

See the [Conversion Contract](CONVERSION_CONTRACT.md#independent-conversion-and-integration) for integrated loading without prior manual conversion.

**Encrypted definition loading.** Encrypted game definition normalization shall recover the applicable canonical definition through supported decryption and representation recovery capabilities.

**Direct canonical acceptance.** Already materialized canonical game definition objects shall be eligible for applicable authoritative validation and acceptance without requiring unnecessary serialization or representation transformations.

**Semantic preservation.** Normalization shall preserve applicable authored content, identities, relationships, rules, initial conditions, capability declarations and compatibility information.

Applicable preservation of unfamiliar conforming authored presentation data is governed by the [Game Definition Contract — Extensible Presentation Configuration](GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration) and [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168). Normalization preserves that data across supported representations without introducing host-specific interpretation or relaxing canonical validation. See [future integration verification objectives](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

**Explicit declarations.** Normalization shall preserve the explicit capability declaration requirements established in Decision 1.4 and shall not silently repair incomplete canonical definitions.

**Engine independence.** The portable engine shall remain independent of original authoring or distribution representations and applicable conversion, decryption and physical resource access mechanisms.

**Selective normalization.** Games and applicable distributions shall require only normalization capabilities necessary for their supported input representations. Encrypted definition preparation and applicable distribution recovery availability are governed by the [Build Tool Contract](BUILD_TOOL_CONTRACT.md) and [Distribution Contract](DISTRIBUTION_CONTRACT.md); the loading and canonical acceptance responsibilities here remain authoritative.

**Authoritative reuse.** First-party loading capabilities shall reuse applicable authoritative conversion, decryption and validation functionality without establishing competing implementations of their semantics.

**Validation boundaries.** Successful normalization shall not independently establish authoritative definition validity, compatibility, safety or trust.

**Failure containment.** Failed representation identification, conversion, decryption, parsing or normalization shall not establish an invalid gameplay instance or compromise existing authoritative gameplay state.

**Loading outcomes.** Applicable normalization success and failure information shall be available through documented loading contracts.

**Storage independence.** Game definition loading and normalization responsibilities shall remain independent of particular physical storage technologies and resource retrieval mechanisms.

**Persistence separation.** Game definition loading shall remain distinct from saved-game restoration, which is governed by the approved State Architecture and Saved-Game Contract.

**Implementation deferral.** Concrete loading interfaces, representation identifiers, format detection algorithms, file extensions, parsing mechanisms, conversion algorithms, cryptographic mechanisms and physical component organization remain subsequent detailed design responsibilities except for the approved initial [plain JSON elaboration](PLAIN_JSON_LOADING_CONTRACT.md).

Approval: [DOC-00103 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504792190).

## Failures and Diagnostics

**Failure semantics.** Game definition loading, normalization and validation shall establish consistent, documented success and failure semantics.

**Failure distinction.** Applicable representation, parsing, conversion, decryption, validation, capability, compatibility, resource and operational failures shall be distinguishable.

**Accurate outcomes.** Loading and validation outcomes shall accurately represent their completed responsibilities and shall not represent incomplete or unsuccessful processing as successful acceptance.

**Structured diagnostics.** Applicable failures shall provide structured diagnostic information suitable for consumption through documented contracts.

**Actionable information.** Diagnostics shall identify the affected authored information, failure reason and applicable corrective guidance where practicable.

**Source traceability.** Applicable representation-specific diagnostics shall preserve sufficient source information to identify affected authored content where practicable.

**Presentation independence.** Diagnostic information shall remain independent of particular host applications, authoring interfaces and presentation technologies.

**Diagnostic reuse.** First-party components shall preserve consistent authoritative diagnostic semantics without unnecessarily duplicating failure classification and validation behavior.

**Processing flexibility.** Applicable validation capabilities may terminate processing upon established failures or collect multiple independently identifiable failures, provided authoritative validity and integrity requirements are preserved.

**Recoverable failures.** Recoverable loading and validation failures shall permit subsequent applicable loading attempts without requiring unnecessary engine or application recovery.

**Information protection.** Diagnostics shall preserve applicable encapsulation, confidentiality and information protection requirements and shall not unnecessarily disclose sensitive information.

**Security responsibility.** Engine integrity responsibilities, supporting-tool security responsibilities and host application and execution-environment security responsibilities shall remain distinct according to the approved System Architecture.

**Encryption limitations.** Successful decryption shall not establish authoritative definition validity or trust, and encrypted game definitions shall not imply guaranteed confidentiality, tamper prevention or protection against reverse engineering.

**Implementation deferral.** Concrete diagnostic schemas, error codes, severity classifications, exception mechanisms, diagnostic collection strategies, source-location representations, representation-recovery resource limits and recovery algorithms remain subsequent detailed design responsibilities except as established for initial [plain JSON recovery](PLAIN_JSON_LOADING_CONTRACT.md).

**Canonical resource limits.** Apply the fixed initial acceptance safeguards defined by the [Game Definition Contract](GAME_DEFINITION_CONTRACT.md#definition-acceptance-and-integrity) regardless of source representation. Distinguish canonical acceptance resource failures from representation-specific resource failures. These limits do not replace parsing, conversion, decryption, physical acquisition or host security safeguards. The [initial plain JSON safeguards](PLAIN_JSON_LOADING_CONTRACT.md#resource-safeguards) are independent fixed pre-acceptance budgets. Direct object validation is not a hostile-code sandbox.

Approval: [DEV-00202 Decision 3.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877733).

Apply the [definition acceptance and integrity obligations](GAME_DEFINITION_CONTRACT.md#definition-acceptance-and-integrity) also to loading and normalization. The engine remains responsible for authoritative acceptance; a successful normalization outcome is not game-instance readiness. Physical resource acquisition and applicable host or tool security remain outside portable engine responsibility.

Approval: [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172).

## Verification Expectations

Subsequent authorized implementation verification shall address the following objectives. These are not evidence of implementation, verification, release or support.

- Demonstrate equivalent gameplay semantics across all three supported representations.
- Demonstrate representation-specific normalization and selective loading capabilities.
- Demonstrate engine independence from conversion, decryption and physical resource access.
- Provide appropriate structured diagnostics and protect sensitive information.

Approval: [DOC-00103 Decision 1.10](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504930934).

## Related Documentation

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168)
- [Authoring Language Contract](AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](CONVERSION_CONTRACT.md)
- [Authoring Language Architecture](../AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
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
