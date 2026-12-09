# Authoring Language Architecture

This document describes the approved foundational language and conversion architecture. The [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md#declarative-authoring-and-conversion) and [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md) govern product scope and constraints. It does not describe implemented, verified or released capabilities.

## Contents

- [Architectural Principles](#architectural-principles)
- [Declarative Language Model](#declarative-language-model)
- [Language Semantics](#language-semantics)
- [Converter Architecture](#converter-architecture)
- [Validation and Diagnostics](#validation-and-diagnostics)
- [Language Compatibility](#language-compatibility)
- [Authoring and Integration](#authoring-and-integration)
- [Integrated Game Loading](#integrated-game-loading)
- [Dependency and Execution Boundaries](#dependency-and-execution-boundaries)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Architectural Principles

The authoring language is a structured, domain-specific declarative scripting language designed primarily for nontechnical game authors. It complements direct JSON authoring; neither is a prerequisite for the other. Canonical JSON remains the semantic authority. A single reusable converter translates supported source without implementing gameplay. The [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md) and [Conversion Contract](contracts/CONVERSION_CONTRACT.md) establish the normative requirements.

## Declarative Language Model

Authors declare game objects, identities, relationships, configuration, rules and narrative using familiar domain concepts rather than reproducing JSON structure or engine internals. Formal grammar and predictable structure enable unambiguous interpretation; arbitrary executable code and ambiguous natural-language inference are outside the model. Ren'Py is authoring usability inspiration only; no syntax compatibility, indentation convention, embedded Python or execution model is adopted. See [language model and objectives](contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-model-and-objectives).

## Language Semantics

Semantic completeness includes approved world, entity, interaction, narrative, progression, initial condition and first-party extension capabilities. Documented abstractions and defaults may map to multiple canonical structures. Preserve identities, relationships, compatible roles, state separation and explicit canonical capability declarations. Gameplay expressions and effects are descriptions for engine evaluation, not operations executed during translation. See [language semantics and capability coverage](contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-semantics-and-capability-coverage).

## Converter Architecture

The authoritative converter has logical responsibilities for formal language interpretation, semantic resolution, abstraction translation, canonical construction, validation collaboration and conversion outcomes. Intermediate structures are permitted, not mandatory or authoritative gameplay representations. Deterministic semantic translation preserves authored intent; byte identity is not required where differences do not affect meaning. Output is canonical JSON-compatible data; physical serialization is not mandatory for every consumer. See [conversion architecture and semantic preservation](contracts/CONVERSION_CONTRACT.md#conversion-architecture-and-semantic-preservation).

```text
Authored source -> Language interpretation -> Semantic resolution
                -> Canonical construction -> Applicable validation
                -> Conforming canonical definition or failure
```

These are logical responsibilities, not a prescribed physical pipeline, execution order or validation placement. Diagnostics span applicable interpretation, translation and validation responsibilities.

## Validation and Diagnostics

Language-specific validation and authoritative canonical validation are complementary; canonical validity rules are reused, not duplicated. Source-aware diagnostics relate applicable failures to the original authored content where practicable. Structured information supports consuming applications independently of diagnostic presentation. Incomplete processing is not successful conversion; preserve source, valid gameplay instances and recoverability, and apply defensive coding, resource safeguards and information protection. See [validation, diagnostics and failure integrity](contracts/CONVERSION_CONTRACT.md#validation-diagnostics-and-failure-integrity) and [shared diagnostic obligations](contracts/GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics).

## Language Compatibility

Language compatibility identifies applicable grammar, interpretation and translation independently of authored game revision, converter software version and canonical definition format version. Controlled evolution preserves applicable supported semantics; incompatible inputs are not silently reinterpreted or migrated. Concrete identifiers, version ranges and migration mechanisms are deferred. See [language validation and compatibility](contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-validation-and-compatibility) and [definition versioning](contracts/GAME_DEFINITION_CONTRACT.md#versioning-and-compatibility).

## Authoring and Integration

Author-defined presentation parameters are supported through the [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md#author-defined-presentation-parameters). The authoritative language converter preserves conforming presentation data in canonical JSON without interpreting its host-specific semantics or requiring grammar changes for every new parameter. This is distinct from external host converters governed by the [Presentation Contract](contracts/PRESENTATION_CONTRACT.md). See [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

Authors may use Creator or suitable external editors. Independent author-facing conversion does not require Creator or supporting application code and can produce canonical JSON files; applicable programmatic consumers can obtain canonical data directly. Creator reuses authoritative conversion and validation rather than duplicate them. Applicable game preparation can consume converted definitions and reuse conversion. See [independent conversion and integration](contracts/CONVERSION_CONTRACT.md#independent-conversion-and-integration).

```text
Creator or external editor -> Authored game script
  -> Explicit conversion --+
  -> Integrated loading ---+--> Authoritative converter --+
Direct JSON authoring ------------------------------------+--> Canonical data
                                                               -> Engine acceptance
```

The diagram illustrates convergent workflows, not prescribed interfaces. Direct JSON bypasses language conversion. Independent conversion can serialize JSON, while integrated loading can pass canonical data without an intermediate file.

Initial Creator authoring uses the declarative language only. Its approved future graphical Game Designer creates and modifies the same authoritative editable script through controlled source transformations. Graphical object, property and relationship edits preserve unaffected authored information, including applicable comments and abstractions, and use the authoritative converter. This is sequential editing of one source, not general JSON-to-language conversion or simultaneous synchronized editing. Canonical JSON remains authoritative for gameplay. See [Creator Architecture](CREATOR_ARCHITECTURE.md#language-and-graphical-authoring) and [Creator Contract](contracts/CREATOR_CONTRACT.md#language-and-graphical-authoring). [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982).

## Integrated Game Loading

A compatible integration can supply a language-based game definition through unified loading. The loading capability invokes the same converter during normalization without requiring prior manual conversion. Only applicable representation recovery capabilities are required; the portable gameplay engine accepts canonical data and does not execute the authoring script. Successful conversion alone establishes neither trust nor gameplay readiness. The [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md#unified-game-definition-loading) and [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md#unified-loading-and-normalization) retain their authority.

## Dependency and Execution Boundaries

Conversion does not depend on Creator, consuming applications or build tooling. It may reuse applicable authoritative validation capabilities. The converter is a supporting capability outside portable gameplay execution, not a newly designated gameplay extension or mandatory core module. Canonical gameplay does not require the converter; language-based loading includes applicable conversion capability. Physical resource access and integration remain outside the portable engine. The [System Architecture](SYSTEM_ARCHITECTURE.md#component-relationships-and-dependencies) and [Engine Architecture](ENGINE_ARCHITECTURE.md) govern the corresponding boundaries.

## Architectural Boundaries and Deferrals

Concrete grammar, keywords, construct inventories, parser architecture, conversion algorithms, intermediate representations, validation ordering, diagnostic schemas, version identifiers, file formats and extensions, invocation and interface signatures, runtime and packaging decisions remain subsequent design responsibilities. No mandatory reverse conversion, synchronized editing, lossless switching, arbitrary scripting, custom author-defined syntax, templates or imports is established. Applicable Creator, integration, build and distribution boundaries are established in their respective architecture documents; detailed implementations remain deferred. Future verification expectations are documented in the two contracts; neither these expectations nor architecture approval establishes implemented capabilities.

## Related Documentation

- [Creator Architecture](CREATOR_ARCHITECTURE.md)
- [Creator Contract](contracts/CREATOR_CONTRACT.md)

- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Authoring Language Contract](contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](contracts/CONVERSION_CONTRACT.md)
- [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](contracts/GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [ADR-00013](decisions/ADR-00013_STRUCTURED_DECLARATIVE_AUTHORING_LANGUAGE.md)
- [ADR-00014](decisions/ADR-00014_MODULAR_SEMANTIC_CONVERSION_ARCHITECTURE.md)
- [DOC-00104 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505489543)
- [DOC-00104 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505524904)
- [DOC-00104 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505603532)
- [DOC-00104 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505676207)
- [DOC-00104 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505782212)
- [DOC-00104 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
