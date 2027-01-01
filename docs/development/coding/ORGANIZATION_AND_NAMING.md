# Coding Standards — Organization and Naming

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Source Organization and Resource Placement](#source-organization-and-resource-placement)
  - [Source Directory Naming](#source-directory-naming)
  - [JavaScript File Naming](#javascript-file-naming)
  - [Supporting Resource Naming](#supporting-resource-naming)
  - [File and Module Cohesion](#file-and-module-cohesion)
  - [Path Consistency and Resource References](#path-consistency-and-resource-references)
  - [Source Organization Maintenance](#source-organization-maintenance)
- [Identifier Naming](#identifier-naming)
  - [JavaScript Identifier Capitalization](#javascript-identifier-capitalization)
  - [Variables, Parameters and Local Identifiers](#variables-parameters-and-local-identifiers)
  - [Constants and Fixed Values](#constants-and-fixed-values)
  - [Function and Method Naming](#function-and-method-naming)
  - [Class and Type Naming](#class-and-type-naming)
  - [Property, Accessor and Private Member Naming](#property-accessor-and-private-member-naming)
  - [Boolean and Predicate Naming](#boolean-and-predicate-naming)
  - [Collection and Lookup Naming](#collection-and-lookup-naming)
  - [Acronyms, Initialisms and Abbreviations](#acronyms-initialisms-and-abbreviations)
  - [Units, Representations and Semantic Qualifiers](#units-representations-and-semantic-qualifiers)
  - [External and Authored Identifiers](#external-and-authored-identifiers)
  - [Identifier Consistency and Maintenance](#identifier-consistency-and-maintenance)

## Source Organization and Resource Placement

Organize source code and supporting implementation resources according to their approved responsibilities, relationships and applicable architectural requirements.

Preserve established repository organization and directory responsibilities.

Apply the following resource placement boundaries:

| Location | Principal responsibility |
|---|---|
| `src/` | First-party product source code and associated implementation resources. |
| `tests/` | Test implementations, test-specific data, fixtures, utilities and supporting verification resources, subject to separately approved placement requirements. |
| `samples/` | Approved instructional examples, illustrative source code, sample game definitions, example integrations and associated resources. |
| `demos/` | Approved complete executable demonstration games and associated resources, subject to the approved verification-resource placement requirements. |
| `docs/` | Project documentation, authoritative standards, requirements, architecture, technical contracts and instructional resources. |

Keep complete executable demonstrations separate from instructional samples and portable engine implementation. Preserve the approved placement and separation of verification resources in the [Testing Standards — Test Organization and Naming](../testing/ORGANIZATION_AND_NAMING.md#test-organization-and-resource-placement).

Maintain application-specific markup, styling, data, configuration and other supporting resources alongside their associated implementations where appropriate.

Maintain development utilities, infrastructure resources and platform-specific files in locations appropriate to their approved responsibilities and applicable platform conventions.

Establish additional resource locations through applicable approved development and infrastructure decisions.

Do not introduce speculative directories, placeholder implementation structures or premature component hierarchies.

Introduce directories when actual approved resources or meaningful organizational responsibilities justify their existence.

Preserve applicable engine platform independence when organizing implementation resources.

Directory placement does not independently establish component architecture, dependency direction, public interfaces, access authority or implementation capabilities.

Follow applicable repository organization, documentation, testing, architecture and development infrastructure requirements.

### Source Directory Naming

Use descriptive lowercase names for ordinary source directories.

Separate multiple words with hyphens where necessary.

Prefer names that communicate a directory's principal responsibility, associated component or meaningful organizational boundary.

Avoid unnecessarily generic names, ambiguous abbreviations, temporary names and organizational subdivisions without meaningful responsibilities.

Use names that are compatible with applicable development and execution environments.

Avoid names containing spaces, filesystem-incompatible characters or reserved platform names in ordinary project source directories.

Do not introduce sibling resources whose names differ only by capitalization.

Preserve platform-required directory names, externally governed resource structures and explicitly approved specialized naming conventions.

Do not introduce numeric ordering prefixes, issue identifiers or version suffixes into ordinary source directory names unless an applicable approved requirement justifies their use.

### JavaScript File Naming

Use descriptive JavaScript filenames that communicate the principal declaration, behavior or responsibility of the module.

Use the following conventions for ordinary first-party JavaScript source files:

| Principal file responsibility | Naming convention | Illustrative filename |
|---|---|---|
| A principal class | PascalCase | `ValidationResult.js` |
| A principal named function | camelCase | `validateInput.js` |
| A cohesive collection of related functions | camelCase | `numericUtilities.js` |
| Related constants or data declarations | camelCase | `statusCodes.js` |
| Other ordinary JavaScript module responsibilities | camelCase | `inputProcessing.js` |

When a file is principally responsible for defining a named class or named function, its filename should correspond to that declaration's identifier.

When a file contains several related declarations without a single principal named class or function, use a descriptive filename representing their cohesive responsibility.

A supporting class declaration does not require an otherwise functional module to adopt PascalCase naming.

A supporting function does not require a principally class-oriented file to adopt camelCase naming.

Use the lowercase `.js` extension for ordinary first-party JavaScript source files.

Follow the approved native ECMAScript module and runtime requirements.

Alternative extensions or specialized filenames required by an approved execution environment, platform convention or technical requirement may be used where justified and appropriately approved.

Do not introduce alternative module systems, transpilation requirements, additional programming languages or tooling through filename or extension conventions.

Preserve the identities of established public entry points, externally governed files and other resources whose filenames have applicable compatibility or platform significance.

Do not infer public API status from filename capitalization, file location, declaration type or module naming.

### Supporting Resource Naming

Use descriptive and consistent names for implementation-associated markup, stylesheets, data, visual resources and configuration files.

Prefer lowercase, hyphen-separated descriptive filenames for ordinary supporting resources, with extensions appropriate to their formats.

Preserve applicable platform-required names, configuration discovery conventions, approved data format requirements and externally defined resource identifiers.

Use filenames that communicate the resource's actual responsibility without implying unsupported capabilities or unapproved architecture.

Do not introduce arbitrary version suffixes, issue identifiers or temporary development descriptions into ordinary living resource filenames.

Version-specific filenames and specialized identifiers may be used where applicable approved compatibility, distribution or format requirements justify them.

Maintain Markdown documentation according to the authoritative Documentation Standards, including approved document naming and directory README conventions.

Apply testing-specific file naming and organization requirements in accordance with the approved [Testing Standards](../TESTING_STANDARDS.md).

Apply additional format-specific requirements established by these Coding Standards.

### File and Module Cohesion

Organize each source file around a clear and cohesive principal responsibility.

Prefer one principal class, principal function or cohesive group of related declarations per file.

Closely related supporting functions, constants, types and private implementation details may share a file where doing so improves cohesion, readability and maintainability.

Multiple related declarations may share a file when they form a coherent responsibility and separate files would introduce unnecessary fragmentation or indirection.

Separate unrelated responsibilities when their coexistence materially reduces clarity, increases unnecessary coupling or impairs independent maintenance.

Do not create a separate source file for every declaration solely to satisfy a universal file-count convention.

Do not establish arbitrary mandatory limits on file length, declaration count or directory depth.

Evaluate file size and organization according to actual responsibilities, readability, complexity, change patterns and applicable architectural requirements.

Avoid unnecessary aggregation of unrelated implementation details into broadly named utility or miscellaneous modules.

Shared resources should have a clear responsibility and demonstrated reuse or organizational benefit.

Do not introduce speculative shared libraries, generic frameworks or abstractions solely to accommodate anticipated future implementation.

These organizational conventions do not establish mandatory domain types, component hierarchies, design patterns, inheritance structures, public API architecture or dependency-injection mechanisms.

Select applicable implementation structures in accordance with approved architecture, technical contracts and authorized engineering responsibilities.

### Path Consistency and Resource References

Use exact filename and directory-name capitalization in imports, resource references, documentation links and applicable configuration.

Do not rely on case-insensitive filesystem behavior to resolve incorrectly capitalized paths.

Use filenames and paths that preserve applicable portability requirements.

Follow approved ECMAScript module resolution requirements and applicable import conventions.

Verify affected references when introducing, moving, renaming or removing source files and associated resources.

Assess applicable compatibility, public interface, platform discovery, configuration and documentation impacts before changing established resource identities.

Preserve resources whose names or locations form part of an approved public interface, integration contract or compatibility requirement unless the applicable change has been authorized.

Perform case-only filename changes using a method appropriate to the development environment and version-control system.

Verify the resulting repository path and affected references rather than assuming that a local filesystem operation establishes the intended version-controlled change.

Do not establish a particular Git command, rename procedure or development tooling requirement through this convention.

### Source Organization Maintenance

Maintain source organization and naming consistently as approved implementation resources are introduced and evolve.

Prefer extending existing cohesive organizational structures where they satisfy approved responsibilities.

Introduce additional files and directories when their responsibilities or maintenance needs justify them.

Avoid reorganizing unrelated resources solely to impose stylistic uniformity during otherwise focused development work.

Evaluate material inconsistencies and applicable corrective maintenance requirements.

Routine file organization within approved boundaries may be performed as part of authorized engineering work.

Obtain applicable maintainer approval before materially changing repository organization, principal directory responsibilities, approved architectural boundaries, public resource identities or established specialized naming conventions.

Maintain applicable directory README files and navigation in accordance with the Documentation Standards.

Update affected references and supporting documentation through authorized work.

Do not treat a proposed organizational improvement as independent authorization to restructure existing implementation resources.

## Identifier Naming

Use descriptive, consistent and meaningful identifiers that communicate the purpose, responsibility or intended meaning of the associated declaration or value.

Prefer descriptive English terminology appropriate to the approved project domain and the identifier's scope.

Maintain consistency with established project terminology, applicable requirements, approved architecture and technical contracts.

Choose names that support comprehension, review, maintenance and effective collaboration among human and AI contributors.

Do not introduce misleading names, unnecessary naming complexity or conventions that obscure the responsibilities of the associated code.

Identifier naming does not independently establish behavior, data validation, immutability, access authority, compatibility guarantees or architectural requirements.

### JavaScript Identifier Capitalization

Apply the following conventions to ordinary first-party JavaScript identifiers and applicable source documentation declarations.

| Identifier category | Naming convention | Illustrative identifier |
|---|---|---|
| Classes | PascalCase | `ValidationResult` |
| Named JSDoc types | PascalCase | `InputOptions` |
| Functions | camelCase | `validateInput` |
| Methods | camelCase | `calculateTotal` |
| Variables | camelCase | `candidateValue` |
| Parameters | camelCase | `maximumCount` |
| Ordinary properties and accessors | camelCase | `currentValue` |
| Meaningful fixed constants | UPPER_SNAKE_CASE | `MAXIMUM_COUNT` |
| Native private class members | Applicable capitalization following the native `#` prefix | `#currentValue` |

Apply naming conventions according to the identifier's actual responsibility.

Use valid identifiers according to the applicable ECMAScript syntax and approved language-feature compatibility requirements.

Preserve externally governed identifiers, language-defined names, platform-defined names and identifiers established by applicable approved contracts.

Specialized identifier conventions may be established when justified by approved technical, format, integration or compatibility requirements.

Do not introduce unapproved programming languages, technical contracts or architectural requirements through identifier capitalization conventions.

### Variables, Parameters and Local Identifiers

Name variables and parameters according to the values they represent or the responsibilities they fulfill.

Prefer names that communicate meaningful distinctions between related values.

Distinguish applicable input, intermediate, candidate, existing, expected and resulting values where those distinctions improve understanding.

Avoid generic names such as `data`, `value`, `item`, `result` or `object` when additional context is necessary to understand the identifier's purpose.

Such names may be appropriate within narrowly scoped code where their meaning is evident.

Short identifiers may be used for conventional loop indexes, simple mathematical expressions, coordinates and other narrowly scoped contexts where their meaning is clear.

Do not use unnecessarily abbreviated names merely to reduce source line length.

Avoid Hungarian notation, routine type-encoding prefixes and other naming conventions that duplicate information without improving understanding.

Use meaningful qualifiers when an identifier's units, representation, ownership, lifecycle or other semantic characteristics materially affect its correct interpretation.

Do not use qualifiers that imply guarantees the associated value does not provide.

### Constants and Fixed Values

Use UPPER_SNAKE_CASE for named constants that represent meaningful fixed values, stable tokens, established limits, constant definitions or other intentionally fixed project values.

Use camelCase for ordinary variables, intermediate results, local values and object references, including those declared using `const`.

Do not use uppercase naming solely because a binding is declared with `const`.

Distinguish the immutability of a binding from the mutability of its referenced value.

Use meaningful constant names that communicate the purpose and applicable semantics of their values.

Include relevant units or other semantic qualifications when their absence could cause ambiguity.

Do not introduce named constants solely to replace every literal value regardless of its meaning or context.

Evaluate the use of meaningful constants according to the applicable JavaScript language and maintainability conventions.

Naming a value as a constant does not establish runtime immutability, a particular data representation or an approved domain requirement.

Preserve externally defined constant identifiers and applicable language or platform conventions.

### Function and Method Naming

Use descriptive function and method names that communicate their principal observable purpose.

Prefer meaningful verbs or verb phrases for operations that perform actions, calculations, transformations, validation or other behavior.

Use names that distinguish materially different responsibilities where the distinction assists callers and maintainers.

Prefer established project terminology over multiple inconsistent names for equivalent concepts.

Avoid vague operation names where more descriptive names would materially improve comprehension.

Do not introduce redundant words that merely identify a declaration as a function, method, callback or utility without communicating useful meaning.

Choose accessor names that accurately communicate the values or properties they expose.

Avoid naming operations in a manner that materially misrepresents their behavior, side effects, cost, state changes or applicable failure conditions.

Do not imply that an operation validates, authorizes, copies, freezes, persists or otherwise guarantees a property unless its applicable implementation and contract establish that behavior.

Naming conventions do not independently establish return types, error behavior, state ownership, mutation authority or public interface guarantees.

Document applicable behavioral contracts according to the approved source documentation and technical requirements.

### Class and Type Naming

Use descriptive PascalCase names for ordinary JavaScript classes and named JSDoc types.

Prefer names that communicate the represented concept, responsibility, abstraction or meaningful role.

Avoid unnecessary type-related prefixes or suffixes that duplicate information already established by the declaration and its context.

Use role-related suffixes where they communicate a genuine and useful distinction.

Maintain consistent terminology between principal class declarations, corresponding source filenames and applicable source documentation.

Follow the approved source file naming conventions.

Do not introduce unnecessary classes, types, inheritance structures or design patterns to satisfy naming preferences.

Class and type naming conventions do not establish a required object model, architectural hierarchy or domain representation.

### Property, Accessor and Private Member Naming

Use descriptive camelCase names for ordinary first-party JavaScript properties, fields and accessors.

Maintain consistency between related property, accessor, parameter and local identifier names where appropriate.

Preserve externally governed property names, serialized keys and approved public interface identifiers.

Do not rename externally governed identifiers solely to achieve internal naming consistency.

Apply native private member naming conventions when using ECMAScript private fields, methods or accessors.

Use the native `#` prefix required by the applicable private member syntax, followed by a name consistent with the member's responsibility and applicable capitalization conventions.

Do not use leading underscores or other naming markers as substitutes for actual encapsulation or access restrictions.

A naming marker alone does not establish privacy, authorization or protection of internal state.

Follow the applicable module, encapsulation and security requirements when establishing visibility and access boundaries.

These naming conventions do not require every implementation to use classes or private class members.

### Boolean and Predicate Naming

Prefer descriptive Boolean names that express the condition, capability or relationship represented by the value.

Use meaningful predicate forms such as `is`, `has`, `can`, `should` or other context-appropriate terminology where they improve clarity.

Prefer names that read naturally in conditional expressions.

Avoid unnecessary negative naming and confusing double negation.

Negative or otherwise specialized predicate names may be used where they accurately and clearly express the applicable condition.

Prefer corresponding positive and negative conditions that are understandable without requiring unnecessary inverse naming conventions.

Do not introduce redundant Boolean prefixes or suffixes where the existing name clearly communicates a predicate.

Avoid names that imply validation, permission, authorization or availability guarantees not established by the applicable implementation and requirements.

Predicate names do not independently establish a return contract or authorization decision.

### Collection and Lookup Naming

Prefer descriptive plural or collective names for values that represent multiple related items.

Use names that communicate the contents or responsibilities of collections, indexes and lookup structures.

Distinguish the individual elements of a collection from the collection itself where both are used within the same scope.

Use meaningful qualifiers to communicate grouping, indexing or lookup relationships when they materially improve understanding.

Do not require collection names to encode a particular JavaScript implementation type solely for naming consistency.

Use representation-specific terminology where that distinction is important to correct interpretation or use.

Collection naming does not independently establish ordering, uniqueness, mutability, ownership or data-structure requirements.

### Acronyms, Initialisms and Abbreviations

Prefer descriptive words over unclear or unnecessary abbreviations.

Use established domain abbreviations and commonly understood technical terms where they improve clarity or preserve meaningful terminology.

Treat ordinary acronyms and initialisms as words when constructing camelCase and PascalCase identifiers.

For example, use `actorId`, `apiVersion`, `resourceUrl`, `parseJson`, `JsonReader` and `ApiClient` for ordinary first-party identifiers.

Preserve uppercase acronym forms within UPPER_SNAKE_CASE constant identifiers.

Preserve exact capitalization where identifiers are defined by ECMAScript, platform APIs, external specifications, approved technical contracts or established public interfaces.

Do not alter externally governed names merely to conform to internal acronym conventions.

Avoid inconsistent abbreviations for the same concept within related code.

Use conventional short identifiers where their meaning is evident from the applicable scope.

### Units, Representations and Semantic Qualifiers

Include meaningful units, representations or other semantic qualifiers in identifier names when they are necessary to distinguish values or prevent ambiguity.

Prefer names that communicate relevant distinctions between values expressed in different units, formats or representations.

Use established and consistently applied abbreviations for units where appropriate.

Do not introduce unnecessary unit suffixes or representation qualifiers where the meaning is already unambiguous and their inclusion would not improve clarity.

Do not use naming conventions to establish unapproved measurement systems, time models, numeric representations, data formats or domain contracts.

Verify applicable conversions, numeric operations and value constraints according to the approved technical and defensive coding requirements.

### External and Authored Identifiers

Distinguish JavaScript source identifiers from externally governed names, authored content identifiers, serialized property names, protocol fields, diagnostic codes and other data values.

Preserve identifiers and values whose exact identity, spelling, capitalization or representation is established by an applicable approved contract or external requirement.

Apply the applicable technical contract and validation requirements to externally supplied identifiers.

Do not automatically normalize, rename, trim, case-fold or otherwise transform externally supplied identifiers merely to achieve internal source naming consistency.

Perform intentional identifier transformations only where their semantics and applicable requirements justify them.

Source naming conventions do not independently establish identifier grammars, namespaces, diagnostic code formats, serialized data conventions or authored content requirements.

### Identifier Consistency and Maintenance

Maintain consistent identifier terminology throughout related source code and applicable documentation.

Prefer names that communicate distinct concepts clearly without introducing unnecessary synonyms.

Avoid confusing shadowing, misleading name reuse and unnecessary distinctions between identifiers representing the same concept.

Evaluate identifier clarity according to the declaration's purpose, scope and actual usage.

Correct material naming problems within authorized development scope.

Avoid unrelated identifier changes solely to impose stylistic uniformity.

Assess compatibility, public interface, serialization, integration, documentation and verification impacts before renaming established identifiers.

Obtain applicable approval before changing identifiers whose identity forms part of an approved public interface, technical contract or compatibility requirement.

Verify affected references and applicable behavior following authorized identifier changes.

Follow the approved coding standards maintenance, review and exception requirements.

## Related Documentation

- [Authoritative entry point](../CODE_STYLE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../CODE_STYLE.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
