# Coding Standards — Code Quality and Maintainability

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [General Code Quality and Maintainability](#general-code-quality-and-maintainability)
  - [Engineering Principles](#engineering-principles)
  - [Cohesion and Separation of Responsibilities](#cohesion-and-separation-of-responsibilities)
  - [Coupling and Collaboration](#coupling-and-collaboration)
  - [Simplicity and Implementation Complexity](#simplicity-and-implementation-complexity)
  - [Abstraction and Reuse](#abstraction-and-reuse)
  - [Duplication and Authoritative Knowledge](#duplication-and-authoritative-knowledge)
  - [Design Patterns and Implementation Approaches](#design-patterns-and-implementation-approaches)
  - [State Ownership and Consistency](#state-ownership-and-consistency)
  - [Mutation and Side Effects](#mutation-and-side-effects)
  - [Predictable Behavior and Reproducibility](#predictable-behavior-and-reproducibility)
  - [Performance and Algorithm Selection](#performance-and-algorithm-selection)
  - [Caching and Derived Representations](#caching-and-derived-representations)
  - [Resource Awareness](#resource-awareness)
  - [Testability and Reviewability](#testability-and-reviewability)
  - [Refactoring and Focused Maintenance](#refactoring-and-focused-maintenance)
  - [Technical Debt and Maintenance Findings](#technical-debt-and-maintenance-findings)
  - [Code Quality Assessment and Verification](#code-quality-assessment-and-verification)

## General Code Quality and Maintainability

Produce correct, understandable, cohesive and maintainable implementations that satisfy applicable approved requirements.

Treat code quality as an integral responsibility of implementation, review, verification and ongoing maintenance.

Apply the same engineering quality expectations to human-authored, AI-generated and AI-assisted implementation resources.

Evaluate implementation choices according to their actual responsibilities, correctness, complexity, maintainability, compatibility, security and applicable resource requirements.

Prefer implementations that communicate their intended behavior and responsibilities clearly to contributors and maintainers.

Do not sacrifice applicable correctness, security, licensing or technical requirements solely to achieve stylistic simplicity, implementation convenience or reduced source length.

Follow applicable approved coding, language, runtime, architectural, technical, documentation, testing and development requirements.

These quality conventions do not independently establish product architecture, domain models, public interfaces, technical contracts or implemented capabilities.

### Engineering Principles

Apply established engineering principles where they meaningfully improve implementation quality and maintainability.

Use the following principles as practical engineering guidance:

| Principle | Applicable guidance |
|---|---|
| Single responsibility | Maintain cohesive implementation responsibilities and understandable reasons for change. |
| Open/closed | Support justified extension through appropriate existing boundaries without unnecessary modification of unrelated behavior. |
| Liskov substitution | Preserve applicable behavioral expectations when substituting implementations or collaborators. |
| Interface segregation | Limit collaboration interfaces to meaningful and applicable responsibilities. |
| Dependency inversion | Prefer appropriate behavioral expectations and explicit dependencies over unnecessary coupling to implementation details. |
| Don't Repeat Yourself | Avoid independently maintaining duplicated authoritative knowledge. |
| Keep It Simple | Prefer the simplest implementation that adequately satisfies approved requirements. |
| You Aren't Gonna Need It | Avoid implementing speculative capabilities without a justified requirement. |

Apply established design patterns as complementary engineering guidance when they provide suitable solutions to recurring design problems.

Recognize the Gang of Four design-pattern catalog as a preferred reference for established creational, structural and behavioral design patterns.

Adapt these principles and patterns to native JavaScript and the actual responsibilities of functions, modules, classes, data representations and collaborating implementations.

Do not require formal class-based interfaces, inheritance structures, abstract base classes, dependency-injection frameworks or particular design patterns solely to demonstrate adherence to an engineering principle.

Evaluate relevant principles together rather than treating any individual principle as overriding applicable approved requirements.

Do not introduce unnecessary abstractions, indirection or architectural complexity solely to satisfy a named engineering principle.

### Cohesion and Separation of Responsibilities

Maintain cohesive responsibilities within functions, classes, modules and other implementation resources.

Organize related implementation behavior according to meaningful responsibilities and applicable approved boundaries.

Prefer separating materially different responsibilities where separation improves clarity, maintenance, verification or appropriate reuse.

Avoid combining unrelated behavior solely because it is convenient to place the behavior within an existing implementation resource.

Maintain appropriate distinctions between calculation, validation, coordination, data representation, state mutation and external interaction where those distinctions improve implementation quality.

Do not unnecessarily couple a reusable responsibility to the particular operation, presentation mechanism or data representation through which it is currently invoked.

Avoid fragmenting cohesive behavior into unnecessarily small declarations or resources when doing so would materially impair understanding.

Evaluate separation of responsibilities according to actual requirements, relationships and maintenance needs rather than arbitrary file, function or class counts.

Follow applicable source organization, module, encapsulation and architectural requirements.

These conventions do not establish mandatory architectural layers, subsystem boundaries or a particular allocation of orchestration and domain responsibilities.

### Coupling and Collaboration

Prefer implementation relationships that minimize unnecessary coupling while preserving clear and effective collaboration.

Maintain explicit dependencies and understandable interfaces between collaborating implementation resources.

Depend on applicable documented behavior rather than incidental implementation details where practical.

Avoid requiring collaborators to understand unrelated internal state, algorithms or implementation structures.

Preserve applicable behavioral expectations when replacing or modifying interchangeable implementations.

Do not introduce hidden dependencies, unnecessary shared state or implicit initialization requirements.

Avoid unnecessary intermediary abstractions that merely forward behavior without providing a meaningful responsibility or maintenance benefit.

Select collaboration mechanisms according to actual implementation requirements.

Do not introduce mandatory dependency-injection infrastructure, service locators, interface frameworks or speculative extension mechanisms.

Follow the approved module, visibility, encapsulation, dependency and architectural requirements.

### Simplicity and Implementation Complexity

Prefer straightforward implementations that adequately satisfy approved requirements.

Use clear expressions, understandable control flow, meaningful identifiers and cohesive declarations.

Evaluate implementation complexity according to actual behavior, responsibilities, dependencies, failure conditions and maintenance needs.

Reduce unnecessary complexity where doing so preserves required behavior and improves understanding.

Introduce intermediate declarations, supporting functions or other decomposition where they provide meaningful clarity.

Avoid excessive nesting, unnecessarily complicated Boolean expressions and indirect control flow where clearer alternatives satisfy the same requirements.

Do not obscure significant implementation behavior solely to reduce source length or achieve a compact representation.

Do not introduce unnecessary fragmentation or abstraction solely to reduce the apparent complexity of an individual declaration.

Do not establish arbitrary universal limits on function length, class length, parameter count, dependency count, inheritance depth or complexity measurements.

Complexity measurements may inform applicable engineering review where appropriately justified.

Do not treat satisfaction of a numerical quality threshold as sufficient evidence of correctness or maintainability.

Preserve complexity that is genuinely required by approved behavior, and document material reasons where they are not evident from the implementation.

### Abstraction and Reuse

Introduce abstractions when they provide a clear and justified implementation, organizational or maintenance benefit.

Prefer cohesive reusable functions, modules, classes or other appropriate native mechanisms over independently maintained implementations of the same responsibility.

Define abstractions according to meaningful shared behavior rather than superficial syntactic similarity.

Avoid speculative abstraction intended solely to accommodate hypothetical future requirements.

Do not introduce general-purpose frameworks, extensibility mechanisms or configuration systems without an applicable justified responsibility and appropriate authorization.

Prefer explicit implementations where an abstraction would introduce disproportionate complexity, coupling or indirection.

Preserve meaningful differences between implementations with different responsibilities, constraints or behavioral expectations.

Do not force unrelated behavior into a shared abstraction merely to reduce duplicated source text.

Evaluate abstraction and reuse according to actual maintenance costs, change relationships, interface clarity and verification requirements.

Follow applicable architectural, dependency and authorization requirements.

### Duplication and Authoritative Knowledge

Avoid maintaining multiple independent implementations of the same authoritative rule, constraint, calculation or other shared knowledge where a cohesive common implementation is appropriate.

Maintain meaningful constants, technical requirements and shared behavioral expectations through their applicable authoritative resources.

Prefer reusing existing approved implementations where they satisfy the applicable responsibilities.

Do not duplicate substantive requirements or technical contracts across source documentation and governing documents unnecessarily.

Distinguish duplicated authoritative knowledge from incidental repetition of straightforward implementation syntax.

Repeated syntax may remain separate where the associated responsibilities differ or where consolidation would materially impair clarity.

Do not introduce unnecessary abstraction solely to eliminate small or incidental repetitions.

Evaluate duplication according to the likelihood and consequences of inconsistent maintenance rather than source similarity alone.

When related implementations must remain separate, preserve applicable consistency through appropriate documentation, design and verification.

These conventions do not establish a universal shared module hierarchy or require a single implementation for all superficially similar operations.

### Design Patterns and Implementation Approaches

Use established design patterns and implementation approaches where they solve concrete, applicable engineering problems.

Select patterns according to their actual responsibilities, behavioral requirements, maintenance implications and compatibility with native JavaScript.

Prefer appropriate combinations of functions, modules, classes, composition, delegation and other standard language facilities.

Do not introduce patterns solely because they are conventionally associated with a particular programming methodology.

Do not require a pattern name, corresponding class structure or framework to demonstrate satisfactory implementation quality.

Preserve applicable approved architectural decisions and technical contracts.

Obtain applicable approval before introducing significant architectural patterns, new architectural boundaries or material changes to established implementation models.

Do not treat a general coding recommendation as approval of a particular architecture.

#### Gang of Four Design Patterns

Recognize the Gang of Four (GoF) design patterns described in *Design Patterns: Elements of Reusable Object-Oriented Software*, by Erich Gamma, Richard Helm, Ralph Johnson and John Vlissides, as a preferred engineering design reference.

Consider applicable GoF patterns when evaluating solutions to recurring implementation and design problems.

Prefer an appropriate established pattern over inventing a novel solution where the established pattern meaningfully satisfies the applicable responsibilities and constraints.

Evaluate pattern suitability according to the problem being solved, applicability, consequences, alternatives, coupling, implementation complexity, maintenance implications and verification requirements.

Consider the following recognized pattern categories and associated patterns:

| Category | Patterns |
|---|---|
| Creational | Abstract Factory, Builder, Factory Method, Prototype, Singleton |
| Structural | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| Behavioral | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

The catalog provides recognized design alternatives and shared engineering terminology. It does not establish a mandatory implementation checklist or an approved assignment of patterns to particular project responsibilities.

Do not require every pattern to be implemented or require a pattern to be selected for every implementation responsibility.

Select a simpler direct implementation where it adequately satisfies approved requirements without introducing unnecessary abstraction.

Do not introduce a pattern solely to anticipate hypothetical requirements or demonstrate familiarity with established design terminology.

#### Adaptation to Native JavaScript

Adapt design patterns according to their intended engineering responsibilities rather than mechanically reproducing class structures from other programming languages.

Use native functions, callbacks, closures, modules, object composition, classes, delegation and other appropriate standard ECMAScript facilities where they meaningfully express the selected pattern.

Do not introduce artificial interfaces, abstract base classes, unnecessary wrapper objects or framework dependencies merely to reproduce a traditional pattern representation.

Preserve applicable behavior, ownership, visibility, portability, security and compatibility requirements when adapting a pattern.

Do not require an implementation to use classes solely because its selected pattern originated in object-oriented design.

Use meaningful pattern terminology where it improves communication, design understanding and maintenance.

Do not introduce pattern-related identifier prefixes or suffixes where they do not communicate an actual implementation responsibility.

#### Pattern Selection and Safeguards

Evaluate the consequences of a proposed pattern before introducing its associated implementation structures.

Preserve clear ownership, appropriate isolation and explicit dependency relationships when introducing patterns involving shared state, coordination or lifecycle management.

Do not use Singleton or other shared-instance patterns to introduce hidden global mutable state or violate applicable instance-isolation requirements.

Evaluate applicable notification ordering, subscription ownership, lifecycle, resource management and failure behavior when introducing Observer or other notification-based patterns.

Do not interpret adoption of Memento or another state-capture pattern as independent authorization for gameplay undo, persistence behavior or a particular state representation.

Do not use Interpreter or another interpretation pattern to authorize unrestricted execution of externally supplied data or unapproved interpretation capabilities.

Preserve applicable security, encapsulation and resource-management requirements when evaluating Proxy, Flyweight and other patterns that introduce indirect access or shared representations.

Apply equivalent responsibility-based evaluation to other established patterns where their consequences materially affect implementation behavior or maintainability.

#### Other Established Design Patterns

Consider other established software design and architectural patterns where their actual responsibilities and consequences justify their use.

The GoF catalog does not exclude appropriate patterns or implementation approaches outside that catalog.

Evaluate other patterns according to the same applicability, correctness, simplicity, maintainability, compatibility, security and authorization requirements.

Do not introduce a pattern framework or additional dependency merely because an established design pattern can be implemented through that framework or dependency.

Preserve applicable approved language, runtime and dependency requirements.

#### Pattern Documentation and Approval

Document significant pattern selections where their identification, intent, responsibilities or consequences materially improve understanding and maintenance.

Explain material design trade-offs and meaningful departures from a conventional pattern representation where relevant.

Follow approved source documentation requirements for applicable implementation-level pattern documentation.

Record material architectural pattern selections and their consequences through applicable approved architectural decision and technical design processes.

Obtain applicable approval before establishing a pattern as an architectural requirement, introducing significant architectural structures or changing established technical contracts.

Routine use of a justified implementation-level pattern within authorized requirements does not independently require a separate architectural decision record.

Do not treat inclusion of a pattern in these Coding Standards as approval of a specific use, component structure, public interface, state model or implementation capability.

### State Ownership and Consistency

Establish understandable ownership and responsibility for mutable state and significant implementation data.

Maintain clear authority for values and operations whose consistency is necessary to satisfy applicable requirements.

Avoid competing independently mutable representations of information that is required to remain consistent.

Distinguish authoritative information from derived values, caches, snapshots, replicas and other representations.

Use derived values where they provide an appropriate representation without unnecessary duplicated state.

Additional representations may be maintained where applicable requirements justify them and their consistency, lifecycle and update responsibilities are established.

Document material state ownership, mutation and consistency expectations.

Do not introduce hidden shared mutable state or unintended coupling between independent instances or operations.

Preserve applicable isolation, lifecycle and state-integrity requirements.

Do not introduce unrestricted mutation paths that bypass applicable ownership, validation, authorization or behavioral constraints.

Follow approved JavaScript reference semantics, encapsulation, defensive coding and technical contract requirements.

These conventions do not establish a mandatory engine state store, immutable baseline model, snapshot format, transactional architecture or particular persistence mechanism.

### Mutation and Side Effects

Keep mutation and material side effects intentional, understandable and consistent with applicable implementation responsibilities.

Prefer pure functions for calculations, transformations and validation where purity appropriately supports the required behavior.

Do not require purity where approved responsibilities require controlled mutation, resource management or other effects.

Avoid unnecessary mutation of supplied arguments, shared references and externally owned values.

Perform intentional mutation according to applicable ownership, validation and interface requirements.

Make material side effects evident through implementation structure, meaningful naming and accurate documentation.

Distinguish operations that inspect information from operations that modify it where the distinction is material.

Do not conceal significant state changes or external interactions within otherwise unrelated responsibilities.

Avoid unnecessary side effects that complicate maintenance, verification or applicable execution ordering.

Preserve applicable behavioral, lifecycle and state-integrity requirements.

Follow approved encapsulation, source documentation, defensive coding and technical contract requirements.

These conventions do not establish mandatory immutable programming, universal side-effect-free execution or a particular state transition model.

### Predictable Behavior and Reproducibility

Implement behavior consistently with applicable documented expectations.

Make relevant execution ordering, state dependencies, input assumptions and external influences understandable.

Preserve determinism and reproducibility where required by applicable approved requirements.

Do not introduce unintended behavior dependencies on incidental execution order, ambient state, environment-specific behavior or unrelated implementation activity.

Make significant dependencies on time, randomness, external resources or other nondeterministic influences explicit where they affect required behavior, maintenance or verification.

Use such influences only where justified by applicable responsibilities and permitted by governing requirements.

Do not introduce host-specific or prohibited execution dependencies into portable engine implementation.

Preserve applicable ordering and value semantics when modifying algorithms, collections or implementation structure.

Do not assume that a behavior is reproducible merely because it produces the same result in one observed execution.

Verify applicable reproducibility and behavioral guarantees according to approved requirements.

These conventions do not establish an engine time model, random-number mechanism, ordering contract, turn progression model or universal determinism requirement.

### Performance and Algorithm Selection

Evaluate performance according to applicable requirements, anticipated workloads, resource constraints and intended execution environments.

Prioritize correctness, security and required behavior when selecting implementation approaches.

Prefer clear and suitable algorithms and data structures that satisfy applicable performance and maintenance requirements.

Consider relevant algorithmic complexity, repeated work, traversal behavior, allocation and resource consumption.

Avoid unnecessarily inefficient implementation where a comparably clear and appropriate alternative is available.

Do not introduce substantial implementation complexity solely to optimize speculative or insignificant performance concerns.

Use appropriate analysis, measurement or other evidence to justify material performance-related changes.

Evaluate optimization benefits against their maintenance, compatibility, security and verification costs.

Verify applicable behavior and performance claims following material optimization changes.

Do not establish arbitrary universal performance targets, benchmark thresholds or resource budgets through general coding conventions.

Establish specific performance and resource requirements through applicable approved requirements and technical decisions.

### Caching and Derived Representations

Introduce caching, memoization, precomputation and other additional representations where they provide a meaningful and justified benefit.

Identify the information or behavior on which a cached or derived representation depends.

Maintain appropriate ownership, consistency, invalidation and lifecycle responsibilities.

Do not allow stale or inconsistent representations to silently violate applicable behavioral requirements.

Evaluate cache-related memory consumption, retention and maintenance implications.

Do not introduce speculative caches or pooling mechanisms solely because they might improve future performance.

Preserve applicable state isolation, ordering, determinism and resource requirements.

Use appropriate evidence to support material performance claims.

Follow applicable defensive coding, resource-management, architectural and technical requirements.

These conventions do not establish mandatory caching infrastructure, cache invalidation protocols or a particular engine indexing strategy.

### Resource Awareness

Consider applicable computational, memory and external resource requirements when designing and maintaining implementations.

Avoid unnecessary work, allocation, retained references and resource acquisition.

Maintain understandable responsibilities for resources acquired, retained or released by an implementation.

Preserve applicable lifecycle, cleanup and failure-handling requirements.

Do not introduce background activity, concurrency, resource pools or additional lifecycle mechanisms without justified responsibilities and applicable authorization.

Do not introduce arbitrary semantic restrictions solely to simplify implementation resource management.

Distinguish applicable product behavior from operational resource constraints.

Follow approved defensive coding and resource-management requirements.

Specific resource budgets, disposal interfaces, operational limits and lifecycle architectures are established through applicable approved work.

### Testability and Reviewability

Produce implementations whose applicable responsibilities and behavior can be meaningfully reviewed and verified.

Prefer cohesive responsibilities, explicit dependencies and understandable behavioral expectations that support appropriate independent verification.

Avoid unnecessary coupling that prevents meaningful verification of otherwise independent behavior.

Make material assumptions, constraints and dependencies sufficiently clear to support applicable verification.

Do not introduce unnecessary implementation interfaces, state exposure or architectural mechanisms solely to simplify testing.

Preserve encapsulation, security, ownership and public interface requirements when designing verification access.

Evaluate meaningful behavioral correctness rather than optimizing implementation solely for numerical test or quality metrics.

Follow applicable [Testing Standards](../TESTING_STANDARDS.md) and [Testing Standards — Test Resources, Execution and Accountability](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) requirements.

Do not introduce testing frameworks, coverage thresholds, test-double infrastructure, automated quality analysis or test-specific architecture through these conventions.

### Refactoring and Focused Maintenance

Maintain implementation quality incrementally as approved resources evolve.

Correct material code quality and maintainability problems within authorized development scope.

Prefer cohesive, reviewable changes that address the applicable requirements and identified problems.

Avoid unrelated refactoring, broad stylistic rewrites and speculative restructuring during otherwise focused development work.

Preserve required behavior, compatibility, licensing, attribution, repository integrity and applicable documentation.

Assess the behavioral, architectural, security and verification implications of proposed refactoring.

Do not classify a change as behavior-preserving solely because its intended purpose is refactoring.

Verify applicable existing behavior and affected requirements following authorized refactoring.

Obtain applicable approval before making significant architectural changes, introducing new requirements or materially expanding development scope.

Do not use general maintainability objectives as independent authorization to restructure unrelated implementation resources.

### Technical Debt and Maintenance Findings

Identify material implementation limitations, maintainability concerns and unresolved technical problems discovered during authorized work.

Distinguish a confirmed defect, unmet requirement, technical enabler, improvement opportunity and speculative future enhancement according to applicable Issue Management requirements.

Assess the relevance, risk and impact of identified concerns on the current authorized work.

Resolve material problems that prevent satisfaction of applicable approved requirements or completion obligations.

Do not silently defer required corrective work, applicable verification or necessary implementation responsibilities.

Record significant unresolved concerns in the applicable development records and follow approved procedures for any required additional work.

Do not independently expand scope, create unapproved architectural obligations or alter backlog priorities solely because a maintenance opportunity has been identified.

Avoid treating every possible stylistic improvement as a defect or mandatory technical debt item.

Preserve approved decisions, limitations, exceptions and relevant maintenance context.

### Code Quality Assessment and Verification

Review applicable implementation quality according to actual responsibilities, requirements, complexity and consequences.

Evaluate meaningful conformity with applicable coding, documentation, licensing, architectural and technical requirements.

Assess correctness, readability, cohesion, dependencies, state ownership, side effects, resource behavior and maintenance implications where applicable.

Assess the applicability, implementation quality, consequences and continued justification of significant design-pattern selections.

Verify material technical claims, implementation behavior and applicable regression requirements.

Use appropriate actual evidence for claimed performance, compatibility, reproducibility and other quality characteristics.

Distinguish engineering review, static inspection, automated analysis, runtime verification and measured performance results.

Do not present an engineering recommendation, quality metric, AI-generated assessment or successful isolated check as sufficient proof of overall implementation quality.

Record material findings, approved deviations, applicable verification results and remaining limitations according to approved development requirements.

Do not introduce mandatory quality-analysis tools, numerical maintainability scores, benchmarking frameworks or automated enforcement infrastructure without applicable separate approval.

Follow the approved coding standards maintenance, review, exception and development verification requirements.

## Related Documentation

- [Authoritative entry point](../CODE_STYLE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../CODE_STYLE.md#illustrative-examples)
- [Engineering Concepts — informative reference](../ENGINEERING_CONCEPTS.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
