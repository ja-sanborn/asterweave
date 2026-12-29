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

**Supplementary representations.** The engine may establish derived indexes, caches and other supplementary structures without replacing or modifying the authoritative authored definition. Concrete structures for the foundational increment are established below. Internal optimization structures, additional gameplay schemas and normalization algorithms remain subsequent design responsibilities.

**Foundational operations.** Provide reusable nonmutating capabilities for accessing authored definition objects, locating objects by identity, determining role membership, selecting objects by role and resolving explicit authored references. Establish predictable handling of unsuccessful or ambiguous lookups; do not silently select a target, substitute a target or create an object. Derived lookup structures shall not return inconsistent authored information. Directly constructed in-memory definitions shall not require serialization, parsing or transformation. No particular class, factory, function signature, algorithm or internal module organization is prescribed.

Approval: [DEV-00200 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7750646101); [Decision 5.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755235421).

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

### Foundational canonical structure

The following fields establish the initial canonical definition contract, not an exhaustive schema for all future gameplay capabilities.

| Game field | Type | Presence |
| --- | --- | --- |
| `gameId` | String | Required |
| `gameVersion` | String | Required |
| `formatVersion` | Object | Required |
| `formatVersion.major` | Non-negative integer | Required |
| `formatVersion.minor` | Non-negative integer | Optional |
| `metadata` | Object | Optional |
| `metadata.title` | String | Optional |
| `metadata.authors` | Array of strings | Optional |
| `requiredCapabilities` | Array of strings | Required |
| `presentation` | Object | Optional |
| `objects` | Array | Required |

| Authored object field | Type | Presence |
| --- | --- | --- |
| `id` | String | Required |
| `roles` | Array of strings | Required |
| `name` | String | Optional |
| `properties` | Object | Optional |
| `roleConfig` | Object | Optional |
| `initialConditions` | Object | Optional |
| `presentation` | Object | Optional |
| `presentation.shortDescription` | String | Optional |
| `presentation.longDescription` | String | Optional |

Maintain a unified array of independently identifiable authored gameplay objects. Represent each independently identifiable authored gameplay element once. Permit supplementary identity and role indexes without replacing the canonical collection. Keep embedded values that do not require independent identity within their applicable authored objects. Do not require a spatial hierarchy, primary gameplay role or generalized graph framework.

Each authored object shall support common authored information independently of its gameplay roles. Gameplay role participation shall be explicitly declared through the role array. Applicable role-specific configuration shall be organized by role within the optional role configuration object. Roles shall not require empty or placeholder configuration when no additional information is necessary. Role-specific configuration shall not implicitly establish participation in an undeclared role. Common authored information shall not be duplicated across role configurations.

The initial canonical role identifiers are `world`, `location`, `connection`, `player`, `character`, `object` and `container`. Role declarations describe supported gameplay semantics, not inheritance, JavaScript classes, runtime components or physical module organization. The object role shall not be a mandatory base role. Objects may explicitly declare multiple compatible roles, including object and container. No individual role shall be universally mandatory; non-spatial experiences shall not require spatial roles. Possession shall be treated as a relationship rather than a gameplay role. Properties and relationships remain distinct authored concepts. Recognition of a role shall not independently establish availability of associated runtime behavior. Authoritative validation shall distinguish supported authored semantics from unsupported gameplay requirements; unknown roles or unavailable required capabilities shall not be silently accepted for gameplay. Additional roles and role-specific semantics require their responsible approved development work without introducing a competing definition model.

Canonical definition objects shall distinguish definition-only authored properties from authored initial mutable property values. Authored initial conditions shall be represented separately from definition-only properties. Both categories shall support applicable JSON-compatible values, subject to supported gameplay semantics and validation. Supported engine semantics shall determine which properties are valid, mutable and subject to applicable constraints. Property placement alone shall not authorize mutation. The same gameplay fact shall not be independently defined in both categories as competing authoritative information. Neither category shall require placeholder information when unnecessary. Gameplay shall not modify either category within the authored definition.

Approval: [DEV-00200 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7749404079); [Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7749448775); [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7749486686); [Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7749545782); [Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7750534830); [Decision 3.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7754794977); [Decision 6.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755253411).

**Initial validation subset.** Require at least one recognized role and no duplicate roles. Accept each of the seven roles individually and the combination of object and container, independently of declaration order. Defer other combinations until their semantics are approved. Restrict role configuration to explicitly declared roles and supported fields. The optional definition-only property `properties.material` accepts a string without establishing material-related gameplay mechanics. Reject unknown gameplay fields while preserving conforming extensible presentation data. The initial validity contract does not require any universal role or spatial hierarchy.

Approval: [DEV-00202 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877036).

### Initial exploration configuration

The DEV-00206 design extends the previously approved validation subset with the following optional definition-only fields. All are immutable authored information, not initial mutable facts or executable conditions.

| Field | Type | Applicable roles | Default when absent |
| --- | --- | --- | --- |
| `properties.visible` | Boolean | character, object, container, connection | true |
| `properties.accessible` | Boolean | character, object, container | true |
| `roleConfig.connection.traversable` | Boolean | connection | true |
| `roleConfig.connection.successFeedback` | String | connection | Omitted |
| `roleConfig.connection.unavailableFeedback` | String | connection | Omitted |

Use common properties once for an allowed object/container combination. Reject incompatible role/field combinations, unknown gameplay fields and invalid types; do not coerce values. The existing required directional endpoints remain required independently of optional fields. The defaults do not independently establish presence, disclosure, traversal, action participation or authority; visibility and traversability apply to Move without requiring Look. Authored feedback is literal content applicable only to its supported circumstance, not an instruction or condition. Evaluation, disclosure and outcomes are governed by the [initial exploration interaction contract](GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation). No additional mutable state, generalized expressions or new roles are established.

Approval: DEV-00206 [Decision 2](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128522358) and [Decision 6](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128648979). The authoritative acceptance implementation enforces these requirements; see the [exploration verification suite](../../../tests/spatialExploration.test.js).

### Identity and reference conventions

Each independently identifiable authored object shall have a required author-defined string identifier unique across the entire canonical game definition, regardless of gameplay role. Identifiers shall start with an ASCII letter and contain only ASCII letters, digits, hyphens and underscores. Identity comparisons shall use exact, case-sensitive string equality without implicit normalization or type coercion. Object identifiers shall remain unchanged during gameplay. Automatic generation, global uniqueness across games and nested identity namespaces are not required.

Foundational authored object references shall use the target object's canonical string identifier. Only fields defined by supported gameplay semantics as reference-bearing shall be interpreted as object references. Foundational references resolve within the same canonical game definition through exact case-sensitive identifier comparison. Relationship definitions determine permitted cardinality, target roles and other compatibility constraints. References shall not duplicate authoritative definition objects or depend on JavaScript object pointers, presentation names or array positions.

| Relationship field | Target role | Cardinality |
| --- | --- | --- |
| `roleConfig.location.worldId` | world | Optional, one |
| `roleConfig.connection.fromLocationId` | location | Required for connections, one |
| `roleConfig.connection.toLocationId` | location | Required for connections, one |
| `initialConditions.locationId` | location | Optional, one, for player, character, object or container roles |

Fixed role-specific relationships shall reside within the applicable role configuration. Authored initial mutable relationships shall reside within initial conditions. World membership shall be optional and shall not require spatial organization in unrelated gameplay experiences. Each connection shall identify its origin and destination locations. Foundational connections shall be directional; reverse traversal shall not be implicitly established. Applicable entities shall support authored initial placement independently of subsequent runtime location changes. Each relationship fact shall have one authoritative authored representation; inverse associations and lookup indexes may be derived. Possession, containment, inventory and advanced traversal semantics remain deferred to their responsible development work.

Approval: [DEV-00200 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7751969864); [Decision 2.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7752083215); [Decision 2.3](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7752295225).

Initial placement is supported for player, character, object and container roles only. When supplied, it shall reference a location. The conditional placed-player requirement for declared initial exploration is governed by [capability declarations](#capability-declarations); otherwise placement remains optional. Configuration for connection roles requires both endpoint fields; location world membership remains optional. Restrict initial conditions to supported mutable initial information, without introducing possession or containment mechanics.

Approval: [DEV-00202 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877036).

**Implementation deferral.** Additional gameplay schemas, class models, physical organization and lookup algorithms remain subsequent detailed design or implementation responsibilities.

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

**Initial core capability declaration.** The required `requiredCapabilities` array shall contain semantic string identifiers, each declared once, independently of declaration order. Identifiers shall start with an ASCII lowercase letter, contain only ASCII lowercase letters, digits and hyphens, and use exact string equality. Capability identifiers shall not contain version information. Games shall not be required to declare unrelated capabilities or internal engine dependencies. Foundational engine services do not require separate authored gameplay capability declarations. Capability compatibility shall be governed by the approved definition compatibility requirements and functionality supported by the engine.

The initial independently declarable gameplay capabilities are `look` (Look) and `move` (Move), as governed by the [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md#action-evaluation-and-coordination). Neither capability inherently requires the other. Additional capabilities shall be introduced through subsequent approved development work. Core capabilities, roles, individual authored objects and internal components do not require independent versioning.

Approval: [DEV-00200 Decision 4.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755112018); [Decision 4.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755216909).

**Initial declaration consistency.** A directional connection requires an explicit `move` declaration. World and location roles, initial entity placement, names, descriptions, container role and common entity eligibility properties alone do not inherently require either action. Neither action independently requires the other. For the DEV-00206 bounded spatial capabilities, a definition declaring `look` or `move` shall contain exactly one object declaring the player role, with valid `initialConditions.locationId` referencing a location. Resolve that player from the accepted definition; ongoing placement belongs to authoritative state. No additional world, connection or unrelated entity role is required merely to support observation. Definitions declaring neither capability retain existing nonspatial validity. Player switching and multiple-player participation remain deferred. This resolves the DEV-00202 player-count and starting-location deferral.

Approval: [DEV-00202 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877426); DEV-00206 [Decision 1](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128493331) and [Decision 2](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128522358).

**Implementation deferral.** Extension declaration details, additional capability identifiers, authoring assistance mechanisms, dependency-resolution algorithms, module mappings, additional compatibility expressions and compilation mechanisms remain subsequent detailed design responsibilities.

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

**Initial capability resolution.** Coordinate acceptance with the approved [composition planning boundary](CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md) using trusted internal provider descriptors. Reuse `planComposition()` rather than duplicate dependency validation. Reject unavailable, unsupported or incompatible requirements. Acceptance does not initialize providers, establish authoritative state or imply instance readiness. Test-only providers verify positive and negative composition outcomes for the predecessor increment; they do not establish actual gameplay availability. DEV-00206 requires compatible actual Look and Move providers independently, with the exploration-specific canonical checks above enforced by the same authoritative acceptance boundary.

Approval: [DEV-00202 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877426).

**Implementation deferral.** Additional gameplay schemas, validation algorithms, component interfaces, validation ordering, diagnostic representations, additional resource limits and validation optimization mechanisms remain subsequent detailed design responsibilities.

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

**Foundational identification.** Each canonical game definition shall contain a required author-defined `gameId` conforming to the object identifier syntax and exact comparison conventions above, in an independent game identity namespace. The game identifier shall remain stable across authored revisions of the same game and independent of titles, authors, constituent object identifiers, physical storage and runtime instances. Authors shall be responsible for avoiding conflicting game identities within their applicable distribution and usage contexts. Each definition shall contain a required author-defined `gameVersion` identifying its authored revision or release. It shall be a non-empty, non-whitespace string. Authors may establish their own version numbering conventions without requiring Semantic Versioning or sequential numbering. Authors shall assign distinct revision identifiers when publishing distinct revisions of the same game. Game identity and revision comparisons shall use exact, case-sensitive string equality without implicit normalization or type coercion. Matching identifiers shall not independently establish definition, gameplay or saved-game compatibility.

**Descriptive metadata.** Descriptive game metadata shall reside within the optional metadata object; title and author names shall not establish canonical identity. Descriptive metadata shall not independently establish gameplay behavior or compatibility. Authored presentation information shall remain separate from descriptive metadata. Metadata shall not require empty objects or placeholder values. Additional descriptive metadata conventions may be introduced through subsequent approved design work.

**Definition format versioning.** Definition format release identifiers shall conform to Semantic Versioning. Major definition format releases may introduce breaking changes; minor releases may introduce backward-compatible definition changes and additions; patch releases shall not change the canonical definition contract. The required `formatVersion` declaration establishes the required major version and optionally the minimum minor version; an omitted minor is interpreted as zero. No patch version is supported within this compatibility declaration. A supported definition format shall match the declared major version and meet or exceed the minimum minor version. Format compatibility shall not depend upon patch version numbers. A higher major may remain compatible, but compatibility is neither guaranteed nor automatically inferred; explicitly established and verified cross-major support requires subsequent approved work. Format compatibility does not independently establish support for all required gameplay capabilities.

Approval: [DEV-00200 Decision 3.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7754794977); [Decision 3.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7754824325); [Decision 3.3](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755046857).

**Initial format support.** Establish canonical definition format 1.0 as the initial acceptance target, applying the approved major and minimum-minor compatibility rules. This design does not independently establish verified compatibility.

Approval: [DEV-00202 Decision 2.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877426).

**Implementation deferral.** Global identity registries, automatic identifier generation, revision fingerprints, historical major-version support, extension compatibility expressions, deprecation policies, migration and saved-game compatibility determination remain subsequent detailed design responsibilities. Broader first-party release versioning governance is separate from this contract elaboration.

Approval: [DOC-00103 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504760945).

## Definition Acceptance and Integrity

**Failure rejection.** Invalid, unsupported, incomplete or incompatible game definitions shall not be accepted for gameplay.

**No silent recovery.** Loading and validation shall not silently repair invalid authored information, substitute incompatible functionality or alter authored gameplay semantics.

**State integrity.** Loading, normalization and validation failures shall not establish unintended partial authoritative gameplay state or compromise existing valid game instances.

**Ownership protection.** Once accepted for gameplay, a definition shall be protected against unintended modification through externally retained or returned references, including nested objects and arrays. Mutable gameplay state shall not share mutable references in a manner that permits gameplay changes to modify authored definitions. No mandatory copying, freezing, proxying or other specific reference-protection mechanism shall be prescribed. Any protected canonical representation shall preserve the approved definition structure and semantics.

Approval: [DEV-00200 Decision 5.1](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755235421).

**Input trust.** Externally supplied game definition information shall remain subject to applicable trust-boundary validation regardless of its representation, origin or previous processing.

**Safe interpretation.** Loading and interpretation shall preserve the approved prohibition against arbitrary authored executable code and conform to applicable defensive coding requirements.

**Resource protection.** Applicable loading and validation capabilities shall address excessive or otherwise unsupported processing and resource demands through proportionate safeguards.

**Initial defensive data boundary.** Accept canonical data without mutating or freezing externally supplied objects. Protect all accepted nested information against modification through retained and returned references. Reject executable and noncanonical values, including functions, symbols, BigInt, undefined, non-finite numbers, accessor properties, sparse arrays, cycles, unsupported object types and noncanonical properties. Do not invoke authored accessors or interpret authored executable content. Direct JavaScript object acceptance is not a sandbox for hostile executable JavaScript; reflection on proxies may invoke traps. Host isolation of hostile code remains outside this boundary.

**Initial resource safeguards.** Apply fixed engine-owned bounds to the entire definition, including presentation. Count the root as container depth one, each data value and each object property key toward the entry limit (array elements count as values), and all string data and object keys in UTF-16 code units.

| Resource | Maximum |
| --- | --- |
| Nested container depth | 64 |
| Total data values and property keys | 100,000 |
| Aggregate string data including keys | 8,000,000 UTF-16 code units |

These limits are defensive acceptance requirements, not performance guarantees. The separate [initial plain JSON representation safeguards](PLAIN_JSON_LOADING_CONTRACT.md#resource-safeguards) and duplicate-name/numeric fidelity checks apply to supplied text only; they do not change direct canonical object acceptance or the native finite Number domain. Verify boundaries empirically. Defer configuration of limits. Resource rejection shall be distinguishable from semantic validation, capability, compatibility and operational failure. Recoverable failures shall preserve previously accepted definitions and permit subsequent valid acceptance attempts.

Approval: [DEV-00202 Decision 3.1](https://github.com/ja-sanborn/asterweave/issues/202#issuecomment-7872877733).

Shared failure classification, diagnostics, recovery and information protection are governed by the [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md#failures-and-diagnostics). Applicable acceptance checks do not depend on the original representation. The approved [System Architecture](../SYSTEM_ARCHITECTURE.md#security-and-trust-boundaries) governs the security responsibility boundary.

Approval: [DOC-00103 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/103#issuecomment-7504828172).

## Extensible Presentation Configuration

**Canonical configuration authority.** The canonical JSON game definition shall constitute the sole authoritative representation of authored game configuration, including applicable game-specific presentation configuration.

**Extensible presentation data.** Canonical game definitions shall support author-defined, extensible JSON-compatible presentation data without requiring the portable engine to recognize every supported host or presentation parameter.

**Semantic separation.** Authored presentation data shall remain distinguishable from engine-interpreted gameplay configuration and shall not independently establish authoritative gameplay behavior.

**Representation preservation.** Applicable authoring, conversion, normalization, compilation and loading capabilities shall preserve authored presentation data without silently discarding unfamiliar conforming presentation parameters.

**Foundational presentation fields.** Support optional presentation objects at both the game and individual definition-object levels. Establish shortDescription and longDescription as the initial recognized object-level presentation fields. Object names remain independent of presentation configuration and canonical identity. Permit either description or both to be omitted without requiring placeholder content or imposing arbitrary length limits. Permit and preserve additional conforming JSON-compatible presentation parameters without requiring engine interpretation. Preserve the distinction between recognized authored descriptions and unfamiliar presentation parameters for applicable validation. Retain authoritative engine responsibility for description selection and information disclosure. Defer graphical, auditory, multimedia and host-specific presentation semantics, resource handling and rendering. Presentation configuration shall not independently authorize state changes or bypass gameplay validation. Preserve authored presentation information independently of mutable gameplay state.

Approval: [DEV-00200 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7750534830).

**Validation separation.** Canonical definition validation shall enforce applicable presentation data structure, type, integrity and resource-safety requirements independently of host-specific presentation semantics.

**Gameplay validation integrity.** Extensible presentation data shall not permit unsupported gameplay constructs, undeclared gameplay capabilities or invalid gameplay configuration to bypass authoritative engine validation.

This approved elaboration preserves strict gameplay validation and definition acceptance. Conforming presentation data has an explicit generic data boundary, not permission to accept unknown gameplay properties everywhere. Host-specific meaning and resource validation belong to the [Presentation Contract](PRESENTATION_CONTRACT.md); applicable public exposure and disclosure belong to the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md). Mutable gameplay state remains separate; presentation data is not an engine extension. See the [future integration verification objectives](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations).

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

Subsequent authorized implementation verification shall address the following objectives. These are not evidence of implementation, verification, release or support.

- Demonstrate direct canonical JSON-compatible object representation using representative in-memory definitions and automated tests for the approved fields, identity, role membership, role selection, reference resolution and predictable unsuccessful or ambiguous lookups.
- Verify nonmutating foundational operations, consistent derived information, accepted-definition reference protection and mutable state isolation within their respective responsible implementation increments.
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

The [initial public integration contract](PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) is separately versioned; its optional compatibility declaration is establishment data, not part of the canonical definition, and does not change formatVersion or author-defined gameVersion. Its bounded presentation query uses existing canonical validation and disclosure without adding an authored capability or schema.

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
