# Asterweave Product Glossary

## Purpose and Scope

This document provides a shared terminology reference for Asterweave contributors, game authors, integration developers and other interested audiences.

## Terminology and Authority

Definitions explain established product concepts and their relationships. This document is informative and does not independently establish functional requirements, architectural decisions, technical contracts or implementation obligations.

The [Product Overview](PRODUCT_OVERVIEW.md), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md), [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md) and applicable approved architecture documentation, technical contracts and engineering standards remain authoritative for their respective subjects.

Terminology describing intended capabilities does not establish that those capabilities are implemented, verified, supported or released.

General software engineering concepts are addressed separately in the [Engineering Concepts](../development/ENGINEERING_CONCEPTS.md) reference.

## Contents

- [Alphabetical Glossary](#alphabetical-glossary)
  - [A](#a)
  - [C](#c)
  - [D](#d)
  - [E](#e)
  - [F](#f)
  - [G](#g)
  - [H](#h)
  - [I](#i)
  - [L](#l)
  - [N](#n)
  - [O](#o)
  - [P](#p)
  - [R](#r)
  - [S](#s)
  - [T](#t)
  - [U](#u)
  - [W](#w)
- [Terminology Cross-References](#terminology-cross-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Alphabetical Glossary

### A

#### Application Integration

Incorporation of Asterweave engine capabilities into a host application through documented public contracts.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture), [Application integration obligations](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md).

#### Asterweave

The interactive fiction engine product, including its engine and associated first-party tools and applications.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#product-scope-and-boundaries).

#### Asterweave Build Tool

The standalone first-party application for preparing gameplay foundations and complete player-facing distributions, independently or through external invocation by Creator.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Asterweave Creator

The specialized integrated development environment for interactive fiction development, supporting language-based and graphical authoring, conversion, project management, validation, playtesting, debugging, game preparation and distribution preparation. Also referred to as Creator.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#asterweave-creator).

#### Authored Choice

An author-defined alternative through which a player can initiate an interaction or influence gameplay.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Authored Condition

A game-defined requirement governing the availability of an interaction or outcome.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics).

#### Authored Consequence

A game-defined result applied through supported engine behavior.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics).

#### Authored Feedback

Game-specific response information defined by the author and made available through applicable gameplay evaluation.

Reference: [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md).

#### Authoring Abstraction

A supported language construct expressing canonical semantics without requiring their underlying structural detail.

Reference: [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-semantics-and-capability-coverage).

#### Authoritative Gameplay State

The engine-maintained representation of the current gameplay conditions of a game instance.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

### C

#### Canonical Game Definition

The authoritative JSON representation of an authored game, consumed directly by the core engine as a validated canonical JSON-compatible object model regardless of its original authoring or distribution format.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Canonical Representation

The established common data representation into which supported alternative representations are normalized.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Capability Declaration

Explicit identification of required core gameplay capabilities or applicable first-party extensions.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#capability-declarations).

#### Character

An authored participant within the game world.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Command

A textual instruction through which a player initiates a game-defined interaction. A command is distinct from the semantic gameplay action it initiates.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics).

#### Compatibility

The ability of data, capabilities, components, execution environments, applications or distributions to satisfy applicable technical requirements and supported semantics. Compatibility does not independently establish official support.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Compatible Execution Environment

An ECMAScript execution environment providing the capabilities required by the applicable engine or game distribution.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Compiled Engine Artifact

The game-specific minified JavaScript file containing the required core engine modules, first-party extensions and their necessary dependencies.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Compiled Game

A game prepared through compilation, producing its compiled engine artifact and encrypted game definition. A compiled game does not necessarily include a host application or player-facing interface.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Compiled Gameplay Foundation

Historical terminology for the earlier game-specific compiled artifact model, superseded by [Prepared Gameplay Foundation](#prepared-gameplay-foundation).

Reference: [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969).

#### Completion Condition

An authored condition determining when a game is complete.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#narrative-dialogue-and-progression).

#### Connection

A potential means of moving between locations.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Container

An entity capable of containing other entities.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Conversion Outcome

The result of translation, including a conforming definition on success or applicable failure information.

Reference: [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md#validation-diagnostics-and-failure-integrity).

#### Core Engine

The independently usable foundation of the Asterweave engine responsible for interpreting canonical game definitions, providing the approved minimum gameplay capabilities and maintaining authoritative gameplay state.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#engine-capabilities-and-responsibilities).

### D

#### Data-Driven Gameplay

Gameplay in which canonical JSON game definitions determine game-specific outcomes through authored content, rules, conditions and consequences interpreted by reusable engine behavior.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics).

#### Declarative Authoring

Creation of game definitions by describing content, relationships, rules and intended behavior rather than implementing reusable engine mechanics.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Declarative Authoring Language

Asterweave's intended structured, domain-specific declarative scripting language for authoring complete game definitions without requiring traditional programming knowledge. Its formally defined constructs express canonical gameplay semantics rather than execute arbitrary code.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Declarative Expression

Structured canonical data representing a value or supported evaluation.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#declarative-rules-and-expressions).

#### Definition Diagnostic

Interpretable information concerning game definition loading, normalization or validity.

Reference: [Game Definition Loading Contract](../architecture/contracts/GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics).

#### Definition Format Version

Identification of the applicable canonical definition data contract and interpretation requirements.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#versioning-and-compatibility).

#### Definition Object

A distinct canonical JSON-compatible object representing an independently identifiable authored gameplay element.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#definition-objects-identities-and-relationships).

#### Derived Information

Information calculated from authoritative sources without independently establishing authoritative gameplay facts.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#state-model-and-authoritative-ownership).

#### Deterministic Gameplay

Gameplay behavior that produces equivalent outcomes under equivalent initial conditions, inputs and applicable random or time-dependent conditions.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md#determinism-reliability-and-state-integrity), [State Architecture](../architecture/STATE_ARCHITECTURE.md#randomness-time-and-reproducibility).

#### Development Runtime

The execution environment designated for official product development and verification. Node.js is the approved development runtime but is not an inherent engine dependency.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Differential Persistence

Representation of saved gameplay state through applicable differences from reconstructible authored initial or default conditions.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#restoration-and-persistence-responsibilities).

#### Direct JSON Authoring

Creation or modification of game definitions directly in their canonical JSON format without requiring the declarative authoring language or Creator.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

### E

#### Element Identity

Unambiguous identification of an authored gameplay element within its applicable identity scope, independent of mutable properties and relationships.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#definition-objects-identities-and-relationships).

#### Encrypted Game Definition

A distribution artifact containing an encrypted representation derived from a canonical JSON game definition. Encryption does not independently establish trust or guarantee confidentiality in every execution environment.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Engine

The core engine and applicable first-party extensions providing reusable gameplay capabilities independently of authoring tools, presentation and platform-specific services.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture).

#### Engine Capability

A supported unit of engine functionality that can participate in an applicable composition.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#dependency-and-composition-model).

#### Engine Composition

The selected engine capabilities, components and dependencies assembled for supported gameplay.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#dependency-and-composition-model).

#### Engine Distribution

A distributed form of the engine intended for use within a compatible execution environment or application.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Engine Release Preparation

The process of compiling, minifying and verifying reusable engine and extension artifacts for an applicable engine release.

Reference: [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

#### Entity

An identifiable element represented within the game world.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Entity Reference

An authored association identifying a gameplay entity by its applicable identity.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#definition-objects-identities-and-relationships).

#### Environmental Time

Real-world time supplied by the execution environment, distinct from gameplay time.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#randomness-time-and-reproducibility).

#### Event Notification

Communication of a relevant occurrence to interested participants through an established collaboration contract.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#extension-collaboration).

#### Extension Participation

The controlled contribution of first-party extension functionality to an engine composition.

Reference: [Engine Extension Contract](../architecture/contracts/ENGINE_EXTENSION_CONTRACT.md#registration-and-composition).

### F

#### Failure Containment

Limitation of a failure's effects to preserve applicable integrity and prevent unintended interference with independent responsibilities or instances.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#consistency-and-failure-integrity).

#### First-Party Component

A component developed and maintained as part of the Asterweave product.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture).

#### First-Party Extension

An optional first-party engine component providing additional functionality through documented contracts while reusing authoritative engine behavior.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture).

#### First-Party Host Converter

A host converter provided as part of the Asterweave product to support applicable first-party player interfaces and Creator workflows.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#application-integration).

### G

#### Game

An authored interactive experience using Asterweave engine capabilities. A game remains distinct from the engine itself.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#product-scope-and-boundaries).

#### Game Author

A person who creates or maintains a game's authored content, narrative, rules and intended interactions.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#intended-audiences-and-use-cases).

#### Game Compilation

Historical terminology for game-specific engine compilation, superseded as a preparation requirement by [Engine Release Preparation](#engine-release-preparation) and [Game Preparation](#game-preparation).

Reference: [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969).

#### Game Content

The authored material defining a game's fictional world, narrative and experiences.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Game Definition

Authored data describing a game's content, rules, narrative, initial conditions and intended interactions, independently of mutable gameplay state.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Game Definition Loading

Preparation of a supported game definition representation for consumption by the core engine, including applicable conversion, decryption, normalization and validation.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Game Distribution

The artifacts and applicable supporting resources through which a game is delivered for integration or play.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Game Identity

Identification of an authored game independent of its physical storage or supplied representation.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#versioning-and-compatibility).

#### Game Instance

An independently running occurrence of a game with its own authoritative gameplay state.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Game Instance Lifecycle

The establishment, operation, restart, conclusion and release of an independent game instance.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#engine-lifecycle).

#### Game Preparation

The process of validating a game definition and selected engine composition, preparing the encrypted definition and assembling the requested output using compatible precompiled artifacts.

Reference: [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

#### Game Rules

Authored rules governing gameplay behavior and outcomes.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Game Session

A period of host-managed player participation in gameplay associated with a game instance, distinct from the engine-owned game instance lifecycle. The term does not independently establish session lifecycle or persistence requirements.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#engine-lifecycle), [Application integration obligations](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md).

#### Game Version

Identification of an authored game revision or release, distinct from the canonical format version.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#versioning-and-compatibility).

#### Gameplay

The interactions, mechanics and world behavior through which a player experiences a game.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Gameplay Action

A semantic gameplay operation supported by the engine, independently of its initiating interaction method.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics).

#### Gameplay Coordination

Organization of participating engine behavior to establish authoritative gameplay outcomes.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#gameplay-coordination-and-state-ownership).

#### Gameplay Diagnostic

Information concerning an applicable gameplay problem or failure, communicated to an appropriate consumer.

Reference: [Gameplay Interaction Contract](../architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#outcomes-events-and-diagnostics).

#### Gameplay Effect

A supported operation capable of producing a defined gameplay change or result.

Reference: [Gameplay Interaction Contract](../architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#rules-conditions-and-consequences).

#### Gameplay Mechanics

Reusable engine behavior supporting game-defined rules and interactions.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Gameplay Outcome

The result of processing a gameplay interaction under applicable authored rules and conditions.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-actions-and-mechanics), [Application integration obligations](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md).

#### Gameplay Query

A request to obtain applicable gameplay information without independently authorizing state mutation.

Reference: [Gameplay Interaction Contract](../architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#outcomes-events-and-diagnostics).

#### Gameplay Request

A request for the engine to evaluate or perform applicable gameplay behavior.

Reference: [Gameplay Interaction Contract](../architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#outcomes-events-and-diagnostics).

#### Gameplay Semantics

The meaning and resulting gameplay behavior associated with authored game definitions, rules and interactions.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Gameplay State

The mutable conditions of a particular playthrough, including applicable properties, relationships, gameplay variables and progression, maintained separately from its authored game definition.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-state-and-persistence).

#### Gameplay Time

Time represented or interpreted through supported gameplay semantics.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#randomness-time-and-reproducibility).

#### Gameplay Variable

An author-defined value maintained within gameplay state.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#gameplay-state-and-persistence).

#### Genre Independence

The product principle that reusable engine capabilities are independent of particular fictional genres, settings, narratives or games.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#product-scope-and-boundaries).

#### Graphical Authoring

Creation and configuration of game definitions through a graphical authoring interface.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

### H

#### Host Application

An application providing or coordinating game execution, player interaction, presentation, physical storage and applicable platform-specific services.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture), [Application integration obligations](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md).

#### Host Converter

An external integration component that interprets applicable engine responses and authored presentation data for a consuming host.

Reference: [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md#host-converter-responsibilities).

#### Host Metadata

Application-specific information maintained separately from authoritative gameplay state.

Reference: [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md).

#### Hybrid Interactive Experience

A game experience combining interaction approaches, such as textual commands, authored choices and object interactions, through shared gameplay capabilities.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#intended-audiences-and-use-cases).

### I

#### Incompatible

A compatibility classification identifying an environment known to lack required capabilities or fail applicable compatibility requirements.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Independent Game Distribution

Distribution of a game for integration or play without requiring the original authoring environment, development tools or Asterweave source repository.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Independent Integration

An integration developed outside Asterweave's first-party product implementation using its documented public contracts.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md), [Application integration obligations](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md).

#### Initial Conditions

The authored starting conditions from which gameplay begins.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [State Architecture](../architecture/STATE_ARCHITECTURE.md#instance-lifecycle-and-isolation).

#### Input Interpretation

Translation of player-facing input into supported semantic gameplay requests.

Reference: [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md#input-interpretation).

#### Integration Compatibility

Satisfaction of applicable execution, public contract and host integration requirements.

Reference: [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md#host-compatibility).

#### Integration Contract

A documented specification governing interaction and collaboration across an engine, component or application boundary.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture).

#### Integration Developer

A developer who incorporates Asterweave engine capabilities into an application.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#intended-audiences-and-use-cases).

#### Interaction

A game-defined engagement with gameplay behavior, initiated through an applicable interaction method.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Interaction Method

A means through which a player initiates gameplay interactions, such as entering commands, selecting choices or interacting with objects.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Interactive Fiction

Interactive storytelling experiences in which player participation influences the experienced narrative, world or gameplay.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#intended-audiences-and-use-cases).

### L

#### Language Compatibility

Compatibility with applicable authoring grammar, interpretation and translation requirements.

Reference: [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-validation-and-compatibility).

#### Language Converter

The authoritative first-party capability translating valid declarative authoring language source into a conforming canonical JSON-compatible game definition. It supports independent conversion and integrated loading without requiring Creator or executing gameplay. It is distinct from a [Host Converter](#host-converter), which interprets presentation data for a host.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-authoring).

#### Language Grammar

Formally defined rules governing valid authoring language structure.

Reference: [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-model-and-objectives).

#### Language Validation

Assessment of authored source against applicable language-specific requirements.

Reference: [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md#language-validation-and-compatibility).

#### Location

A place within the game world.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Logical Atomicity

Treatment of interdependent authoritative state changes as a coherent unit wherever independent establishment would violate applicable semantics or invariants.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#consistency-and-failure-integrity).

### N

#### Narrative Progression

Advancement through authored narrative content according to applicable gameplay conditions.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#narrative-dialogue-and-progression).

#### Normalization

Preparation of supported game definition representations into the common canonical form consumed by the core engine.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

### O

#### Object

An identifiable element that may participate in gameplay interactions.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Object Interaction

Player interaction with an object within an authored game world. The term does not prescribe an object model or interaction mechanism.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Objective

An author-defined gameplay or narrative goal with applicable satisfaction conditions.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#narrative-dialogue-and-progression).

#### Official Host

A host application developed and maintained as part of the first-party Asterweave product.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engine-architecture).

#### Officially Supported

A compatibility classification identifying an environment explicitly supported by Asterweave and verified against applicable requirements.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Offline-First

The product direction supporting gameplay without mandatory internet connectivity, external services or AI services. Optional connected host capabilities remain distinct from engine requirements.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Operand

Information supplied to a supported declarative evaluation operation.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#declarative-rules-and-expressions).

#### Operator

A supported evaluation operation with established engine or first-party extension semantics.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#declarative-rules-and-expressions).

### P

#### Platform Independence

The separation of portable engine functionality from dependencies on particular operating systems, browsers, runtime products, user interfaces and platform-specific services.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Platform Services

Capabilities provided outside the portable engine, such as physical storage, rendering, audio playback and applicable network services.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md), [Application integration obligations](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md).

#### Player

A person experiencing and interacting with an authored game. The player's applicable representation within the game world is distinct from the person playing.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#intended-audiences-and-use-cases), [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Player Interface

The interface through which a player experiences a game and initiates gameplay interactions. Also referred to as a player-facing interface.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Player-Facing Distribution

A game distribution supplying or making available the prepared gameplay foundation, compatible host, player interface, applicable loading and presentation capabilities and resources necessary for its intended playable experience.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Playtesting

Experiencing an authored game using authoritative engine functionality to evaluate its behavior.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#asterweave-creator).

#### Portable Game Data

Game definitions and saved gameplay state represented independently of the platforms, applications and physical storage mechanisms consuming them.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### Possession

A relationship identifying entities held or carried by another entity.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Potentially Compatible

A compatibility classification identifying an environment capable of meeting published requirements but not officially verified by Asterweave.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md).

#### Precompiled Engine Artifact

A minified JavaScript artifact prepared during engine release preparation for reuse in compatible game preparations.

Reference: [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

#### Prepared Gameplay Foundation

The complete minified core engine, selected first-party extension artifacts and necessary dependencies, together with the separate encrypted game definition, prepared for compatible integration or complete distribution.

Reference: [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

#### Presentation

The application-managed representation of gameplay through text, graphics, audio or other media, independently of underlying engine behavior.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading), [Application integration obligations](../architecture/contracts/PRESENTATION_CONTRACT.md).

#### Presentation Assets

Resources used by an application to present a game, such as images, audio and other media.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading), [Application integration obligations](../architecture/contracts/PRESENTATION_CONTRACT.md).

#### Presentation Configuration

Authored, extensible data within the canonical game definition describing applicable presentation information for host interpretation.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#extensible-presentation-configuration).

#### Presentation Reconciliation

Reestablishment of host presentation using applicable authoritative gameplay information.

Reference: [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#presentation-information-and-disclosure).

#### Presentation State

Host-managed interface and presentation information distinct from authoritative gameplay state.

Reference: [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md).

#### Property

An authored or mutable characteristic of a world element.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Public API

The deliberate, documented public application programming interface through which consumers interact with engine functionality. JavaScript export or public accessibility alone does not establish supported public API status.

Reference: [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md), [Modules and Encapsulation](../development/coding/MODULES_AND_ENCAPSULATION.md), [Application integration obligations](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md).

#### Public Data Contract

A documented specification governing supported data exchanged with or consumed by Asterweave components and applications.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#engineering-security-and-compatibility).

### R

#### Random Progression State

Gameplay-affecting information determining applicable continuation of random behavior within a game instance.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#randomness-time-and-reproducibility).

#### Reference Game

An example game intended to provide a practical reference for using established engine capabilities.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#product-scope-and-boundaries).

#### Reference Integrity

Resolution of applicable references to valid, unambiguous and semantically compatible targets.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#definition-objects-identities-and-relationships).

#### Relationship

An association between world elements.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### Restoration Baseline

Applicable compatible initial or default gameplay conditions from which saved differences are reconstructed.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#restoration-and-persistence-responsibilities).

### S

#### Sample Game

A demonstration game illustrating established Asterweave capabilities and supporting learning.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#product-scope-and-boundaries).

#### Saved Game

Saved gameplay state represented in canonical JSON through differences from applicable reconstructible authored defaults, with necessary compatibility and continuation information, independently of physical storage.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Saved-Game Contract](../architecture/contracts/SAVED_GAME_CONTRACT.md#differential-persistence).

#### Selective Compilation

Historical terminology for game-specific selection and compilation of engine source modules. The current requirement is [Selective Extension Distribution](#selective-extension-distribution), using the complete precompiled core and selected separate extension artifacts.

Reference: [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969).

#### Selective Composition

Controlled participation of applicable engine capabilities and their necessary dependencies without requiring unrelated optional functionality.

Reference: [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md#dependency-and-composition-model).

#### Selective Extension Distribution

Inclusion of explicitly selected first-party extension artifacts and their necessary dependencies without requiring unrelated, unselected extensions.

Reference: [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md).

#### Semantic Equivalence

Preservation of applicable authoritative meaning across representations.

Reference: [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md#conversion-architecture-and-semantic-preservation).

#### Semantic Validation

Evaluation of authored meaning, relationships, supported behavior and applicable gameplay constraints.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#authoritative-validation).

#### Source Traceability

Correspondence between authored source and resulting structures sufficient to identify affected authored content where practicable.

Reference: [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md#validation-diagnostics-and-failure-integrity).

#### State Integrity

Protection of authoritative gameplay state against unintended changes, inconsistent data and unauthorized operations.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [State Architecture](../architecture/STATE_ARCHITECTURE.md#consistency-and-failure-integrity).

#### State Invariant

A condition that must remain true for authoritative gameplay state to be valid under applicable engine semantics and authored constraints.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#consistency-and-failure-integrity).

#### State Isolation

Separation of gameplay state between independently running game instances, preventing unintended interference.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

#### State Ownership

Responsibility for maintaining and controlling authoritative gameplay information.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#state-model-and-authoritative-ownership).

#### State Restoration

Reestablishment of gameplay state from compatible validated saved gameplay information using an applicable restoration baseline.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state), [Saved-Game Contract](../architecture/contracts/SAVED_GAME_CONTRACT.md#validation-and-restoration).

#### Structural Validation

Evaluation of applicable required information, permitted structures, data types and value constraints.

Reference: [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md#authoritative-validation).

### T

#### Transient Processing Information

Temporary information supporting engine operations without independently establishing authoritative gameplay facts.

Reference: [State Architecture](../architecture/STATE_ARCHITECTURE.md#state-model-and-authoritative-ownership).

### U

#### Unified Game Definition Loading

The product capability through which supported game definition representations converge on the same canonical representation while preserving equivalent gameplay semantics, including automatic use of the authoritative converter for language-based definitions without prior manual conversion.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#game-preparation-distribution-and-loading).

#### Unified Gameplay Interaction

The product principle that equivalent gameplay interactions share underlying engine behavior regardless of the interaction method used.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

### W

#### World

The authored environment in which gameplay occurs.

Reference: [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md#game-world-and-entities).

#### World Behavior

The behavior of an authored game world as governed by its game rules, gameplay state and applicable engine mechanics.

Reference: [Product Overview](PRODUCT_OVERVIEW.md#gameplay-behavior-and-state).

## Terminology Cross-References

The following alternative expressions refer to the principal glossary terms. These cross-references do not establish internal types, class names, data structures or API identifiers.

| Alternative expression | Principal term |
| --- | --- |
| Authoring Language | [Declarative Authoring Language](#declarative-authoring-language) |
| Authoring Script | [Declarative Authoring Language](#declarative-authoring-language) |
| Build Tool | [Asterweave Build Tool](#asterweave-build-tool) |
| Choice | [Authored Choice](#authored-choice) |
| Converter | [Language Converter](#language-converter) |
| Creator | [Asterweave Creator](#asterweave-creator) |
| Core | [Core Engine](#core-engine) |
| Declarative Scripting Language | [Declarative Authoring Language](#declarative-authoring-language) |
| Engine State | [Gameplay State](#gameplay-state) |
| Extension | [First-Party Extension](#first-party-extension) |
| Game Configuration | [Game Definition](#game-definition) (when referring to authored game data) |
| Gameplay Foundation | [Prepared Gameplay Foundation](#prepared-gameplay-foundation) |
| Host | [Host Application](#host-application) |
| Integrated Language-Based Loading | [Unified Game Definition Loading](#unified-game-definition-loading) |
| Player-Facing Interface | [Player Interface](#player-interface) |
| Player Session | [Game Session](#game-session) |
| Save Data | [Saved Game](#saved-game) |
| Text-Based Command | [Command](#command) |

## Related Documentation

- [Build Tool Architecture](../architecture/BUILD_TOOL_ARCHITECTURE.md)
- [Distribution Architecture](../architecture/DISTRIBUTION_ARCHITECTURE.md)
- [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908)
- [Application Integration Architecture](../architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Host Integration Contract](../architecture/contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](../architecture/contracts/PRESENTATION_CONTRACT.md)
- [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Authoring Language Architecture](../architecture/AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Authoring Language Contract](../architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md)
- [Conversion Contract](../architecture/contracts/CONVERSION_CONTRACT.md)
- [DOC-00104 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/104#issuecomment-7505838675)
- [Game Definition Architecture](../architecture/GAME_DEFINITION_ARCHITECTURE.md)
- [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](../architecture/contracts/GAME_DEFINITION_LOADING_CONTRACT.md)
- [DOC-00103 Decision 1.9](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504875567)
- [State Architecture](../architecture/STATE_ARCHITECTURE.md)
- [State Contract](../architecture/contracts/STATE_CONTRACT.md)
- [Saved-Game Contract](../architecture/contracts/SAVED_GAME_CONTRACT.md)
- [DOC-00102 — Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501390033)
- [Product Overview](PRODUCT_OVERVIEW.md)
- [Functional Requirements](FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](NON_FUNCTIONAL_REQUIREMENTS.md)
- [Requirements Documentation](README.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [Architecture](../architecture/README.md)
- [Engine Architecture](../architecture/ENGINE_ARCHITECTURE.md)
- [Engine Extension Contract](../architecture/contracts/ENGINE_EXTENSION_CONTRACT.md)
- [Technical Contracts](../architecture/contracts/README.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Modules and Encapsulation](../development/coding/MODULES_AND_ENCAPSULATION.md)
- [Engineering Concepts](../development/ENGINEERING_CONCEPTS.md)
- [Security Policy](../../SECURITY.md)
- [Decision 5.3.1 — Approved glossary coverage](https://github.com/ja-sanborn/asterweave/issues/93#issuecomment-7401553151)
- [DOC-00096 — Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/96#issuecomment-7472080925)
- [DOC-00098 — Decision 4.1](https://github.com/ja-sanborn/asterweave/issues/98#issuecomment-7491832042)
- [DOC-00100 — Decision 2.2](https://github.com/ja-sanborn/asterweave/issues/100#issuecomment-7499438458)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
