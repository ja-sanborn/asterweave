# Coding Standards — Modules and Encapsulation

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Modules and Encapsulation](#modules-and-encapsulation)
  - [ECMAScript Module Conventions](#ecmascript-module-conventions)
  - [Import Conventions](#import-conventions)
  - [Export Conventions](#export-conventions)
  - [Module Responsibilities and Visibility](#module-responsibilities-and-visibility)
  - [Dependency Clarity and Organization](#dependency-clarity-and-organization)
  - [Platform Independence and Component Boundaries](#platform-independence-and-component-boundaries)
  - [Module Initialization and Side Effects](#module-initialization-and-side-effects)
  - [Source File Structure](#source-file-structure)
  - [Classes and Functional Implementation](#classes-and-functional-implementation)
  - [Class Members and Encapsulation](#class-members-and-encapsulation)
  - [Constructors and Initialization](#constructors-and-initialization)
  - [Properties, Getters and Setters](#properties-getters-and-setters)
  - [Static Members](#static-members)
  - [Class Member Organization](#class-member-organization)
  - [Composition and Inheritance](#composition-and-inheritance)
  - [Encapsulation and Reference Ownership](#encapsulation-and-reference-ownership)
  - [Module and Encapsulation Maintenance](#module-and-encapsulation-maintenance)

## Modules and Encapsulation

Organize JavaScript implementations into cohesive modules with clear responsibilities, explicit dependencies and appropriate visibility boundaries.

Use approved native ECMAScript module semantics.

Follow the approved Programming Language and Runtime Standards, source organization conventions and applicable architectural and technical requirements.

Prefer module structures that support comprehension, independent maintenance, appropriate verification and controlled access to implementation details.

Encapsulate implementation details according to actual responsibilities, ownership and applicable interface requirements.

Do not introduce unnecessary architectural complexity, speculative module hierarchies, mandatory design patterns or unapproved dependencies through module conventions.

These conventions do not independently establish product architecture, component hierarchies, public interface structure or a particular implementation model.

### ECMAScript Module Conventions

Use native ECMAScript modules for applicable first-party JavaScript source.

Use standard `import` and `export` syntax according to approved ECMAScript and execution-environment requirements.

Do not introduce CommonJS, alternative module systems, proprietary module transformations or mandatory transpilation without an approved change to applicable technical standards.

Preserve strict-mode semantics provided by native ECMAScript modules.

Do not introduce redundant strict-mode directives solely to reproduce behavior already established by module execution.

Use explicit relative module specifiers, including the actual file extension, for ordinary imports between first-party JavaScript files.

Include the actual filename when referencing a module rather than relying on implicit directory-index resolution.

Match filename and directory capitalization exactly.

Preserve approved platform-specific, package-level and externally governed module specifiers where applicable.

Do not rely on proprietary aliases, implicit extension resolution, unapproved import maps or other environment-specific resolution mechanisms for portable engine modules.

Module specifier conventions do not establish package management, distribution structure or module-loading configuration.

Verify applicable module loading and language-feature compatibility according to the approved execution-environment requirements.

### Import Conventions

Prefer static imports for dependencies that are known as part of the ordinary module implementation.

Prefer named imports where they clearly identify the declarations used by the importing module.

Use default imports where the applicable module exports a default declaration.

Namespace imports may be used where grouped access to a cohesive module interface provides a meaningful readability or organizational benefit.

Avoid importing unnecessarily broad module namespaces when only a small number of specific declarations are required.

Prefer importing immediate collaborators from their applicable authoritative modules or established approved interface boundaries.

Do not bypass an approved public interface or component boundary merely to import an implementation detail directly.

Use import aliases where necessary to resolve naming conflicts, preserve applicable external interfaces or provide meaningful clarity.

Avoid unnecessary aliases that obscure the identity of imported declarations.

Remove imports that are not required by the implementation.

Organize imports consistently, using the following ordinary groups where applicable:

- Approved platform-provided and third-party imports.
- First-party module imports.

Use blank lines to distinguish meaningful import groups where appropriate.

Maintain consistent organization within related modules.

Do not require alphabetical import ordering where another logical ordering improves clarity.

Preserve required evaluation behavior when reorganizing imports.

Do not reorder imports solely for presentation where the change could alter required initialization or side-effect behavior.

Apply the approved language, runtime, portability and dependency requirements to all imports.

### Export Conventions

Prefer named exports for ordinary first-party JavaScript modules.

Use default exports where they provide a meaningful benefit or satisfy an applicable approved integration or platform requirement.

Prefer export declarations adjacent to the corresponding principal declaration where that placement improves clarity.

Separate export lists may be used where they provide a clearer representation of the module's intended interface.

Use explicit re-exports where an approved interface boundary, cohesive aggregation or other justified responsibility requires them.

Avoid unnecessary wildcard re-exports and indiscriminate aggregation of unrelated declarations.

Do not export implementation details solely because they exist in a module.

Export declarations according to the responsibilities and actual requirements of their consumers.

Do not infer supported public API status solely from the presence of an export declaration.

Supported public interfaces and compatibility obligations must be established through their applicable approved technical contracts and interface documentation.

Preserve established public interface identifiers and behavior according to applicable compatibility and change-management requirements.

Do not introduce unapproved public API commitments through module export conventions.

### Module Responsibilities and Visibility

Maintain cohesive module responsibilities in accordance with approved source organization and architectural requirements.

Prefer keeping implementation details within the narrowest appropriate visibility boundary.

Keep module-local declarations unexported when they are not required by other modules.

Use module scope, function scope, closures, native private class members and other applicable standard language facilities to establish appropriate encapsulation.

Do not expose internal declarations, mutable state or implementation mechanisms unnecessarily.

Distinguish declarations shared between implementation modules from declarations forming part of a supported public interface.

Maintain appropriate documented behavioral expectations for interfaces used by collaborating modules.

Use explicit module interfaces rather than relying on another module's undocumented internal representations or incidental implementation behavior.

Do not introduce access mechanisms solely to bypass an established encapsulation boundary.

Additional visibility for verification purposes must be justified by applicable design and testing requirements rather than automatically exposing otherwise private implementation details.

These conventions do not establish a mandatory facade, a required number of public modules or a particular internal interface architecture.

### Dependency Clarity and Organization

Keep module dependencies explicit, understandable and reviewable.

Introduce dependencies according to actual implementation responsibilities and applicable approved requirements.

Prefer direct and appropriately scoped dependencies over hidden dependencies and unnecessary intermediary abstractions.

Use explicit parameters, established module interfaces or other appropriate native mechanisms where they make collaboration and required dependencies clearer.

Avoid hidden global dependencies, unnecessary service-location mechanisms and speculative dependency-management infrastructure.

Avoid circular module dependencies.

Prefer dependency structures that do not require fragile initialization-order assumptions or unnecessary mutual coupling.

Where a circular dependency is materially justified, assess its initialization behavior, maintenance implications, applicable architectural constraints and verification requirements.

Record material deviations from the preferred dependency organization according to applicable review and exception requirements.

Do not introduce a circular dependency where an applicable approved architecture prohibits it.

Avoid unnecessary internal aggregation or barrel modules that conceal dependencies, increase coupling or introduce unintended initialization behavior.

Aggregation modules may be used where an approved interface boundary or demonstrated organizational benefit justifies them.

Do not introduce mandatory dependency-injection containers, service locators, architectural layers or framework-based module-management mechanisms through these conventions.

Follow the approved maintainability, architectural and dependency requirements.

### Platform Independence and Component Boundaries

Preserve the engine's approved platform independence.

Engine modules must not depend on prohibited host-specific APIs, platform-specific modules or third-party runtime dependencies.

Apply the approved Programming Language and Runtime Standards to direct dependencies, indirect dependencies and required execution behavior.

Do not conceal prohibited platform or dependency requirements behind an intermediary module or abstraction.

Keep application-specific and development-specific dependencies within their applicable approved responsibilities.

Platform-provided facilities may be used by applicable first-party hosts, Creator and development utilities according to approved execution-environment and dependency requirements.

Preserve applicable offline operation requirements.

Do not introduce network-loaded modules or other external execution dependencies that compromise approved offline, portability or security requirements.

Follow approved component and architectural boundaries when they are established.

These conventions do not establish the internal engine component hierarchy, host adapter architecture or distribution structure.

### Module Initialization and Side Effects

Prefer modules whose ordinary initialization establishes their declarations and necessary internal values without unnecessary externally observable side effects.

Keep module initialization understandable and consistent with the module's approved responsibilities.

Avoid unnecessary import-time state changes, external resource acquisition, background execution, registration, logging or other observable behavior.

Do not rely on hidden import-time behavior to satisfy another module's undocumented initialization requirements.

Prefer explicit initialization operations where they provide clearer control over meaningful initialization, lifecycle, failure or resource-management behavior.

Side-effect-only imports may be used where their purpose is intentional, justified and consistent with applicable approved requirements.

Make material side-effect dependencies evident to maintainers.

Account for module evaluation, initialization ordering and the behavior of imported live bindings.

Do not rely on a particular number of module evaluations as an isolation or lifecycle guarantee without appropriate execution-environment evidence.

Use dynamic imports where an approved requirement or authorized implementation responsibility justifies deferred or conditional module loading.

Preserve applicable compatibility, offline operation, error handling, authorization and security requirements when using dynamic imports.

Do not resolve or execute arbitrary untrusted module specifiers.

Avoid unnecessary top-level asynchronous module execution.

Account for initialization ordering, failure behavior and applicable asynchronous execution requirements where asynchronous module initialization is justified.

Do not introduce unapproved plugin-loading systems, background initialization frameworks or module-lifecycle architectures.

### Source File Structure

Organize ordinary JavaScript source files in a consistent, understandable sequence.

Use the following ordinary source file structure where applicable:

1. Required source licensing and attribution header.
2. File or module overview documentation.
3. Import declarations.
4. Module-level constants and supporting shared declarations.
5. Applicable shared source documentation type declarations.
6. Principal class, function or cohesive implementation declarations.
7. Supporting implementation declarations.
8. Separate export declarations, where used.

Follow the applicable source licensing and source documentation requirements for exact header and documentation content.

Omit sections that are not applicable to the module's responsibilities.

Keep closely related declarations and their documentation together where separation would impair understanding.

Adapt declaration ordering where necessary to preserve initialization semantics, dependency relationships or meaningful logical organization.

Do not reorder declarations solely to impose visual conformity where doing so could alter program behavior.

Use consistent logical separation and formatting according to the approved source formatting requirements.

Avoid unrelated executable initialization between ordinary source declarations.

Source file structure does not establish mandatory use of classes, named types, module constants or separate export lists.

### Classes and Functional Implementation

Use native ECMAScript classes where they provide a meaningful representation of associated behavior, state, identity, lifecycle or encapsulation responsibilities.

Use functions, module-local declarations, closures and ordinary data representations where they more appropriately satisfy approved responsibilities.

Select class-based and functional implementation approaches according to actual requirements and applicable architectural decisions.

Do not introduce classes solely to group unrelated utility functions or satisfy an assumed object-oriented convention.

Prefer cohesive module functions over static-only utility classes where a class provides no meaningful additional benefit.

Do not require every implementation responsibility to be represented by a class.

Do not require every operation to use a functional programming approach when approved responsibilities require stateful behavior or mutation.

Use standard native language features rather than unnecessary custom object-model frameworks.

Avoid modifying native prototypes or built-in language facilities in ordinary first-party implementation.

Preserve applicable language, portability, encapsulation and security requirements.

These conventions do not establish mandatory domain classes, an approved hybrid architecture or a particular domain object model.

### Class Members and Encapsulation

Maintain class members according to their actual responsibilities, visibility and applicable behavioral expectations.

Prefer native private fields, methods and accessors for class implementation details that require class-enforced privacy.

Use other appropriate standard encapsulation mechanisms where they satisfy the required access and ownership boundaries.

Do not expose class implementation details through public fields or methods merely for implementation convenience.

Public members must represent intentional and appropriate parts of the class's applicable interface.

Distinguish public JavaScript accessibility from supported project-wide public API status.

Do not rely on underscore prefixes, naming conventions, source documentation annotations or other descriptive markers as substitutes for required runtime access restrictions.

Keep class members focused on the class's approved responsibilities.

Avoid exposing unrestricted mutation mechanisms that bypass applicable validation, invariants, ownership or authorization requirements.

Document applicable class and member behavior according to the approved source documentation requirements.

These conventions do not establish a universal prohibition on public fields or require all classes to use private fields.

### Constructors and Initialization

Use constructors to establish the valid initial state required by their applicable class contracts.

Validate constructor inputs where required by the applicable interface and validation requirements.

Do not publish or expose an incompletely initialized instance as though successful construction has occurred.

Prefer constructors with clear initialization responsibilities and understandable dependencies.

Avoid unrelated externally observable side effects during construction.

Avoid calling overridable methods during construction where doing so could access incompletely initialized state or produce unpredictable behavior.

Account for field initialization, superclass construction and applicable execution ordering when implementing classes.

Use factories or other explicit construction mechanisms where multistage initialization, validation, resource acquisition or controlled creation responsibilities make them appropriate.

Do not introduce factories solely to impose a universal construction pattern.

Preserve applicable error-handling, lifecycle, resource-management and state-integrity requirements.

Constructor conventions do not establish a project-wide construction API, mandatory engine-owned factories or a particular initialization result contract.

### Properties, Getters and Setters

Use properties and accessors according to their actual representation and behavioral responsibilities.

Prefer getters that provide predictable, inexpensive and side-effect-free access to associated values.

Prefer explicitly named methods where an operation performs substantial computation, traversal, mutation, asynchronous work or other behavior that would be unexpected from ordinary property access.

Use setters only where their mutation semantics are appropriate to the associated interface.

Do not allow setters or public properties to bypass applicable validation, state ownership, invariants or access restrictions.

Document material accessor behavior, side effects and applicable ownership expectations.

Do not assume that a getter without a corresponding setter makes a returned object or collection immutable.

Do not expose writable references to protected internal values unless the applicable approved interface intentionally permits such access.

Select appropriate copying, detachment, read-only representation or controlled access mechanisms according to actual requirements.

Follow approved JavaScript reference semantics, maintainability, defensive coding and technical contract requirements.

These conventions do not establish universal getter-only interfaces or a mandatory snapshot representation.

### Static Members

Use static members for responsibilities meaningfully associated with the class rather than an individual instance.

Prefer static methods for genuinely type-related operations.

Use static fields or initialization blocks where they provide a clear and justified class-level responsibility.

Do not introduce static members solely to avoid explicit dependencies or appropriate instance ownership.

Avoid using mutable static state as an implicit global coordination mechanism.

Prevent unintended sharing of mutable state between instances or independent operations where applicable isolation requirements exist.

Account for static member initialization order and the behavior of referenced values.

Do not treat a static field as inherently immutable or private.

Follow applicable naming, encapsulation, ownership, maintainability and architectural requirements.

### Class Member Organization

Organize class members consistently according to their responsibilities and relationships.

Prefer the following ordinary member sequence where applicable:

1. Static fields and associated static initialization declarations.
2. Instance fields.
3. Constructor.
4. Public accessors.
5. Public methods.
6. Private accessors and methods.

Place static methods within the applicable method grouping or alongside related static declarations where that organization improves clarity.

Keep related getters and setters together.

Keep associated declarations and their documentation together where their relationship improves understanding.

Omit inapplicable member groups.

Preserve meaningful field and initialization ordering.

Adapt the ordinary member sequence where required for correct initialization, related behavior or materially improved readability.

Do not introduce arbitrary class-length or member-count limits.

Apply approved naming, formatting and source documentation requirements to applicable members.

### Composition and Inheritance

Prefer composition where it provides a clear and appropriate representation of collaborating responsibilities.

Use inheritance where a genuine substitutable relationship, applicable behavioral contract or meaningful shared responsibility justifies it.

Avoid unnecessary inheritance depth, fragile coupling and inheritance structures introduced solely for superficial code reuse.

Do not impose arbitrary maximum inheritance depth without an applicable approved requirement.

Preserve applicable superclass and subclass behavioral expectations.

Do not use inheritance to bypass required visibility, validation, ownership or authorization boundaries.

Use delegation, composition, functional collaboration and other appropriate native implementation mechanisms where they better satisfy the applicable responsibilities.

Do not introduce class hierarchies or composition frameworks solely to anticipate future requirements.

These conventions do not establish a mandatory architectural pattern, inheritance model or domain classification system.

### Encapsulation and Reference Ownership

Identify applicable ownership and visibility expectations when exposing objects, collections, callbacks and other references between modules or classes.

Do not unintentionally expose protected internal state through returned values, public members, callbacks, exported declarations or shared references.

Distinguish read-only bindings, read-only interface descriptions, private members and actual runtime protection.

Account for live module bindings, mutable object references, shallow copies and specialized collection mutation behavior.

Use appropriate standard language mechanisms to enforce applicable access, ownership and isolation requirements.

Do not rely on naming, source documentation, `const`, private field declarations or shallow freezing alone to establish guarantees they do not provide.

Preserve applicable validation and access restrictions when accepting externally supplied references.

Intentional shared state and mutable reference access must have clear responsibilities and remain consistent with applicable approved interfaces and ownership requirements.

Do not introduce hidden mutable global state or unintended cross-instance coupling.

These conventions do not establish a universal state representation, mandatory deep-freezing policy or particular engine state ownership architecture.

### Module and Encapsulation Maintenance

Maintain clear module responsibilities, appropriate visibility and understandable dependency relationships as implementation evolves.

Evaluate module and class organization according to actual responsibilities, complexity, coupling, initialization behavior and maintenance requirements.

Correct material encapsulation failures, unnecessary exposure and misleading dependency structures within authorized scope.

Avoid unrelated architectural restructuring or broad module reorganization during otherwise focused development work.

Assess applicable public interface, compatibility, dependency, initialization, security, documentation and verification impacts before changing established module or class interfaces.

Obtain applicable approval for significant architectural changes, public interface changes and deviations from mandatory requirements.

Verify affected behavior, dependency relationships, module loading and applicable encapsulation requirements following authorized changes.

Follow applicable coding standards maintenance, review and exception requirements.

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
