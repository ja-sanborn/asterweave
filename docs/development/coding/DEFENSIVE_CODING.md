# Coding Standards — Defensive Coding and Security

This page is an authoritative part of [Coding Standards](../CODE_STYLE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Defensive Coding and Security](#defensive-coding-and-security)
  - [Trust Boundaries and External Input](#trust-boundaries-and-external-input)
  - [Runtime Validation](#runtime-validation)
  - [Validation Responsibilities and Failure Propagation](#validation-responsibilities-and-failure-propagation)
  - [Safe Data Inspection](#safe-data-inspection)
  - [Property Names, Dynamic Keys and Prototype Safety](#property-names-dynamic-keys-and-prototype-safety)
  - [References, Relationships and Cyclic Data](#references-relationships-and-cyclic-data)
  - [Numeric and Arithmetic Safety](#numeric-and-arithmetic-safety)
  - [Authorization and Protected Operations](#authorization-and-protected-operations)
  - [Safe Execution and Interpretation](#safe-execution-and-interpretation)
  - [Safe External Interaction and Presentation](#safe-external-interaction-and-presentation)
  - [State Integrity and Reference Protection](#state-integrity-and-reference-protection)
  - [Failure Classification and Handling](#failure-classification-and-handling)
  - [Exceptions and Error Objects](#exceptions-and-error-objects)
  - [Catching, Propagation and Translation](#catching-propagation-and-translation)
  - [Cleanup and Failure Preservation](#cleanup-and-failure-preservation)
  - [Diagnostics and Information Disclosure](#diagnostics-and-information-disclosure)
  - [Logging and Operational Reporting](#logging-and-operational-reporting)
  - [Credentials and Sensitive Information](#credentials-and-sensitive-information)
  - [Resource Ownership and Management](#resource-ownership-and-management)
  - [Computational Resource Safety](#computational-resource-safety)
  - [Defensive Coding and Design Patterns](#defensive-coding-and-design-patterns)
  - [Fail-Safe Behavior and Integrity Uncertainty](#fail-safe-behavior-and-integrity-uncertainty)
  - [Defensive Coding Verification and Maintenance](#defensive-coding-verification-and-maintenance)

## Defensive Coding and Security

Implement applicable defensive programming and secure coding practices to protect correctness, state integrity, resource availability, authorization boundaries and sensitive information.

Follow the authoritative Security Policy, Programming Language and Runtime Standards, applicable architecture, technical contracts and approved development requirements.

Apply equivalent defensive coding requirements to human-authored, AI-generated and AI-assisted implementation resources.

Evaluate defensive measures according to actual trust boundaries, supported representations, implementation responsibilities, security risks and consequences of failure.

Prefer appropriate complementary safeguards over reliance on a single defensive mechanism where material risks justify additional protection.

Do not introduce unnecessary defensive complexity, redundant validation or speculative security infrastructure without meaningful justification.

Do not sacrifice applicable security requirements for implementation convenience, performance or stylistic simplicity.

These conventions do not independently establish a product security architecture, authentication mechanism, authorization model, domain validation contract or supported execution capability.

### Trust Boundaries and External Input

Treat externally supplied data as untrusted until its applicable requirements have been established through appropriate validation.

Identify meaningful trust boundaries between implementation resources, callers, external data, execution environments and other collaborating responsibilities.

Apply appropriate validation and authorization before relying on externally supplied information or performing protected operations.

Account for data received through public interfaces, authored content, configuration, saved data, imported resources, external integrations, user interaction and other applicable input mechanisms.

Do not treat information as trusted solely because it originates from a local file, familiar caller, previously approved source, generated resource or apparently valid serialized representation.

Distinguish executable collaborators from data-only inputs according to applicable approved interface and security requirements.

Preserve applicable trust assumptions when passing information between collaborating implementations.

Do not transfer trust implicitly across an established boundary.

Follow approved runtime validation and public interface requirements.

Specific trust relationships, supported input channels and component security responsibilities are established through applicable architectural and technical decisions.

### Runtime Validation

Perform runtime validation at applicable key boundaries as required by the Programming Language and Runtime Standards and approved technical contracts.

Validate the applicable representation, type, structure, required properties, value constraints, references and semantic requirements of received information.

Apply validation before relying on values whose validity is necessary for safe and correct behavior.

Prefer explicit acceptance requirements over relying solely on rejection of individually identified invalid representations.

Reject unsupported or invalid representations according to their applicable contracts.

Do not use JSDoc annotations, static analysis, source naming conventions, successful parsing or implicit JavaScript coercion as substitutes for required runtime validation.

Distinguish structural validity from semantic validity, reference validity, authorization and satisfaction of applicable invariants.

Preserve meaningful distinctions between absent values, explicitly supplied values and supported optional information.

Do not silently replace, normalize or discard invalid required information unless an applicable approved contract establishes that behavior.

Apply validation at the responsibility boundary where the required information and constraints can appropriately be evaluated.

Prefer validating and establishing an appropriate internal representation once where its subsequent validity and ownership can be reliably preserved.

Do not unnecessarily repeat complete external-input validation within every internal operation.

Revalidate applicable information when its representation, ownership, trust status or relevant constraints may have changed.

Internal preconditions and invariant checks must remain appropriate to the associated implementation responsibilities.

These conventions do not establish a universal schema language, validation framework, validation pipeline or mandatory diagnostic representation.

### Validation Responsibilities and Failure Propagation

Keep validation responsibilities understandable and consistent with applicable implementation and interface requirements.

Prefer cohesive validation logic that can be reused where multiple operations genuinely depend on the same authoritative constraints.

Avoid independently maintaining inconsistent implementations of the same applicable validation requirements.

Prefer validation operations without unrelated side effects where their responsibilities permit.

Do not allow validation to unintentionally modify externally owned input, protected internal state or unrelated resources.

Do not continue processing a dependent operation when an invalid prerequisite makes the operation unsafe or its outcome unreliable.

Collect independent validation findings where appropriate to the applicable validation contract.

Avoid misleading secondary findings caused solely by an already invalid prerequisite.

Stop unsafe inspection or processing branches when sufficient validity cannot be established.

Preserve applicable requirements for validation ordering, completeness, diagnostics and failure behavior.

Exact diagnostic accumulation, ordering, reporting and severity requirements are established through applicable technical contracts.

### Safe Data Inspection

Inspect externally supplied representations according to their actual semantics and applicable trust requirements.

Prefer data-only representations where an interface is intended to receive data rather than executable behavior.

Prefer appropriately parsed data representations where an applicable interface accepts serialized data.

Do not assume that successfully parsed data satisfies its applicable technical contract.

Distinguish ordinary records, arrays, primitives, callable values, class instances, accessors and other JavaScript representations.

Validate supported object and collection representations according to their actual applicable contracts.

Distinguish directly owned properties from inherited properties.

Use appropriate own-property inspection when a contract requires directly owned data.

Do not invoke caller-supplied getters or other executable property behavior merely to inspect data expected to be passive.

Use appropriate property descriptor inspection where required to distinguish ordinary data properties from accessor properties.

Account for the fact that reflective operations on JavaScript Proxy objects may invoke executable traps, alter observable behavior or throw exceptions.

Do not claim that reflective object inspection is inherently side-effect-free for arbitrary JavaScript values.

Do not treat a data validation mechanism as a sandbox for hostile executable objects.

Handle inspection failures according to applicable error-handling, security and integrity requirements.

Do not rely on generic object classification, serialization or shallow copying as sufficient evidence that arbitrary externally supplied objects are safe.

Specific permitted prototypes, property descriptors, value types and data representations are established by applicable technical contracts.

### Property Names, Dynamic Keys and Prototype Safety

Treat externally influenced property names, identifiers and dynamic keys as data.

Do not interpret arbitrary external keys as unrestricted object traversal or mutation instructions.

Prevent externally influenced object access, merging, copying and assignment operations from modifying native prototypes or unintended implementation properties.

Validate property names and key structures where their applicable contracts impose constraints.

Use appropriate own-property checks rather than assuming that a readable property belongs directly to an object.

Prefer suitable keyed collections, explicitly controlled object properties or null-prototype dictionaries where their semantics reduce applicable risks.

Do not require a particular dictionary representation where another appropriate mechanism satisfies the required semantics and security constraints.

Account for prototype behavior, accessors and assignment semantics when copying, merging or constructing objects.

Do not perform unrestricted recursive merging of untrusted object structures into protected configuration or state.

Do not rely solely on a list of known dangerous property names as the complete protection against unsafe property modification.

Do not modify native prototypes or built-in language facilities in ordinary first-party implementation.

Preserve exact externally governed identifiers where required without treating those identifiers as executable property paths or mutation authority.

Follow applicable JavaScript language, data representation, validation and encapsulation requirements.

### References, Relationships and Cyclic Data

Validate applicable references and relationships before relying on their existence, identity or correctness.

Distinguish a correctly formed identifier from an existing resource, a permitted relationship and an authorized operation.

Account for missing references, duplicate identities, inconsistent relationships and unsupported cycles where relevant to the applicable contract.

Do not assume that an externally supplied graph, hierarchy or object structure is acyclic.

Detect and handle cycles where they could violate applicable requirements, prevent termination or compromise implementation integrity.

Distinguish a prohibited cycle from an intentional repeated reference or supported cyclic representation.

Do not reject supported relationships merely because their representation contains shared references.

Select traversal and inspection algorithms appropriate to the supported structures and their expected depth and size.

Prefer explicit traversal state or iterative approaches where externally influenced depth could make recursive processing unsafe.

Preserve applicable termination, resource and validation requirements.

These conventions do not establish a universal reference grammar, graph representation, hierarchy model or cycle prohibition.

### Numeric and Arithmetic Safety

Preserve applicable numeric types, ranges, precision and arithmetic constraints throughout implementation operations.

Validate numeric operands before performing calculations where invalid representations could compromise required behavior or state integrity.

Use appropriate native numeric predicates according to the required representation.

Distinguish finite-number, integer and safe-integer requirements.

Do not assume that an integer is necessarily representable within JavaScript's safe-integer range.

Account for arithmetic results and intermediate values that may exceed applicable precision, range or representation requirements.

Check applicable arithmetic preconditions and results where required to prevent invalid, rounded, nonfinite or otherwise unsupported values from being accepted.

Account for division by zero, negative values, invalid conversions and other arithmetic conditions according to their actual relevance.

Do not silently clamp, wrap, truncate, round or substitute invalid arithmetic results unless an applicable approved contract explicitly establishes that behavior.

Use appropriate checked operations or specialized numeric representations where ordinary arithmetic cannot reliably satisfy the applicable requirements.

Prefer cohesive reusable arithmetic safeguards where multiple operations genuinely require the same numeric guarantees.

Preserve applicable constraints when converting between numeric representations.

Do not introduce arbitrary numeric limits or assume that all project values require integer or safe-integer semantics.

Domain-specific arithmetic, measurement, precision and range requirements are established through applicable technical contracts.

### Authorization and Protected Operations

Distinguish authentication, identification, validation, authorization and implementation accessibility.

Establish applicable authority before performing operations that access, disclose or modify protected information or resources.

Do not infer authorization solely from possession of an identifier, access to a JavaScript object, successful validation or the availability of an implementation method.

Apply authorization according to the actual caller, operation, resource, context and applicable approved requirements.

Do not permit alternative implementation paths to bypass required authorization or ownership checks.

Preserve applicable authority restrictions when delegating operations to collaborating implementations.

Prefer granting and using only the capabilities and information required for an applicable responsibility.

Do not grant protected access when required authority cannot be established.

Do not rely exclusively on presentation-layer restrictions to enforce applicable protected-operation requirements.

Preserve the approved requirement that UI and network-originated engine interactions pass through applicable public interfaces.

Apply appropriate authorization checks within the responsibilities established by applicable architecture and technical contracts.

These conventions do not establish a particular authentication protocol, player-control model, capability system, access-control framework or multiplayer architecture.

### Safe Execution and Interpretation

Preserve the distinction between data and executable instructions.

Do not execute externally supplied data as arbitrary JavaScript or other unrestricted executable instructions.

Do not use `eval`, dynamic `Function` construction or equivalent dynamic code-generation mechanisms in ordinary first-party implementation.

Do not use the JavaScript `with` statement.

Do not bypass restrictions on dynamic code execution through indirect invocation, generated modules or intermediary execution mechanisms.

Use explicit, approved interpretation mechanisms where authored or externally supplied data represents commands, expressions, conditions or other supported behavior.

Validate applicable interpretation inputs and enforce their supported semantics and constraints.

Do not infer permission to execute code from the presence of a resource identifier, package declaration, configuration value or externally supplied module specifier.

Preserve applicable authorization, provenance, compatibility and security requirements when loading or invoking executable collaborators.

Treat executable JavaScript collaborators as possessing the execution capabilities available to them unless an independently established isolation mechanism demonstrably restricts those capabilities.

Do not represent ordinary interface restrictions, private fields or data validation as an execution sandbox.

These conventions do not establish an executable extension model, plugin architecture, expression language, sandbox mechanism or unrestricted authored scripting capability.

### Safe External Interaction and Presentation

Treat externally influenced data according to the actual context in which it is used.

Do not assume that successfully validated input is automatically safe for presentation, execution, storage, transport or another interpretation context.

Use appropriate context-sensitive encoding, escaping, parameterization or safe platform mechanisms where applicable.

Prefer mechanisms that preserve data as data rather than interpreting it as executable instructions or unrestricted markup.

Prevent externally influenced paths, resource names, commands and other structured values from acquiring unintended authority or interpretation.

Apply appropriate restrictions to applicable filesystem, storage, network, rendering and other external interactions.

Preserve the engine's approved platform independence.

Do not introduce prohibited platform-specific security, authentication, rendering, storage or networking dependencies into portable engine implementation.

Assign context-specific protections according to applicable approved component responsibilities.

These conventions do not establish a particular rendering system, storage mechanism, transport protocol, host architecture or external integration.

### State Integrity and Reference Protection

Preserve applicable state ownership, consistency, isolation and access requirements.

Do not expose protected internal state through unintended writable references, unrestricted mutation interfaces or shared mutable values.

Account for nested references, collection mutability and the limitations of shallow copying and freezing.

Use appropriate detachment, controlled access, validated mutation or other justified mechanisms to preserve applicable ownership boundaries.

Do not modify or freeze externally owned objects merely to enforce an internal implementation preference.

Avoid retaining externally supplied mutable references where their subsequent modification could invalidate established guarantees.

Reassess applicable validation and integrity requirements when ownership or reference-sharing responsibilities change.

Perform protected mutations only when their applicable preconditions, authority and required constraints are established.

Preserve applicable invariants across successful operations and failure paths.

Do not publish or expose partially established state as a successfully completed result.

Where an operation has documented atomicity or state-preservation requirements, ensure that failure handling satisfies those requirements.

Do not continue operations that depend on protected state when its required integrity cannot be established.

Follow applicable JavaScript reference semantics, module encapsulation, maintainability and technical contract requirements.

These conventions do not establish a mandatory immutable baseline, normalized state representation, transaction mechanism, snapshot format or persistence architecture.

### Failure Classification and Handling

Distinguish expected outcomes from unexpected execution failures and internal programming errors.

Evaluate failure semantics according to the applicable operation, caller expectations and approved technical contracts.

Preserve meaningful distinctions among invalid external input, operation rejection, expected unsuccessful outcomes, unexpected execution failures, programming errors and applicable platform failures.

Do not represent an internal programming defect as ordinary invalid external input merely to simplify error handling.

Do not treat an expected unsuccessful outcome as an unexpected execution failure where its applicable contract establishes otherwise.

Use documented ordinary return behavior for expected outcomes where appropriate to the applicable interface.

Use exceptions where unexpected failures, programming errors or applicable interface contracts justify exceptional control flow.

Prefer understandable handling of expected conditions rather than using exceptions as a substitute for ordinary branching or validation logic.

Preserve operation-specific failure semantics.

Do not force all operations to use a universal error representation or identical failure-handling mechanism.

Specific result envelopes, diagnostic formats, error codes, severity levels and failure classifications are established by applicable technical contracts.

### Exceptions and Error Objects

Throw native ECMAScript Error objects or appropriate justified subclasses when an exception is required.

Use an appropriate native error type where its semantics accurately communicate the failure.

Do not intentionally throw strings, numbers, ordinary data objects or other non-Error values in ordinary first-party implementation.

Introduce custom error types only where their distinct responsibilities or applicable contracts justify them.

Do not establish a custom exception hierarchy solely to provide a separate class for every possible failure.

Use meaningful error messages that communicate appropriate failure context without unnecessarily exposing sensitive information.

Preserve the original cause when wrapping an exception to add meaningful context, using the applicable native Error cause mechanism.

Avoid repeatedly wrapping exceptions without providing useful additional context.

Account for arbitrary thrown values when interacting with callers, executable collaborators and external facilities.

Do not assume that every caught value is an Error instance or has safely accessible error properties.

Follow applicable source documentation requirements for material exceptions and failure behavior.

These conventions do not establish a mandatory Asterweave error base class or a project-wide exception hierarchy.

### Catching, Propagation and Translation

Catch exceptions at meaningful recovery, cleanup, isolation, translation or other applicable responsibility boundaries.

Prefer allowing exceptions to propagate when the current responsibility cannot meaningfully handle them.

Do not add catch blocks solely to rethrow an unchanged exception without a useful purpose.

Use `error` as the preferred catch-binding name where a binding is required.

Do not silently swallow unexpected failures.

Do not use empty catch blocks in ordinary first-party implementation.

Intentionally handled or ignored failure conditions must have a justified meaning consistent with applicable requirements.

Use an appropriate implementation structure or explanation where an intentionally ignored condition would otherwise be misleading.

Do not treat catching an exception as proof that required state, resource or execution integrity has been restored.

Translate failures at appropriate interface and responsibility boundaries where applicable contracts require a different representation.

Preserve meaningful distinctions between expected failures and unexpected execution defects during translation.

Do not expose raw exception objects, internal causes, stack traces or unrestricted diagnostic details through interfaces where recipients are not authorized to receive them.

Follow approved asynchronous programming requirements for promise rejection and asynchronous failure propagation.

These conventions do not establish a universal exception translation boundary or public error-result architecture.

### Cleanup and Failure Preservation

Maintain applicable resource, lifecycle and state responsibilities when an operation succeeds, fails or exits early.

Use `finally` or another appropriate mechanism where cleanup must occur regardless of the preceding operation's outcome.

Do not return from a `finally` block or deliberately replace an existing result or failure through incidental cleanup control flow.

Account for cleanup operations that may themselves fail.

Preserve the primary failure and appropriately handle or record material cleanup failures.

Do not silently discard cleanup failures that affect resource safety, state integrity or applicable responsibilities.

Do not assume that attempted cleanup establishes successful resource release or restored integrity.

Release partially acquired resources where an operation fails before completing their intended initialization.

Preserve applicable cancellation, disposal and ownership requirements.

Verify cleanup behavior where it materially affects correctness, security or resource availability.

These conventions do not establish a mandatory disposal interface, universal cleanup mechanism or operation lifecycle architecture.

### Diagnostics and Information Disclosure

Produce diagnostic and failure information appropriate to its intended recipient, purpose and applicable interface.

Distinguish internal engineering diagnostics from information intended for external callers, users or other less-privileged recipients.

Preserve useful failure information without unnecessarily disclosing implementation details, protected state, credentials, personal information or unauthorized private content.

Use approved stable machine-readable identifiers where an applicable interface establishes them.

Do not rely on human-readable diagnostic message text as a stable machine-readable contract.

Do not include unrestricted serialized input, internal objects, stack traces or exception causes in externally visible diagnostics.

Account for externally influenced diagnostic content and its applicable presentation or logging context.

Use safe representations and appropriate information filtering where required.

Do not assume that diagnostic generation, formatting or serialization is inherently safe for arbitrary externally supplied values.

Preserve applicable ownership and information-disclosure restrictions when returning diagnostic collections or details.

Follow the Security Policy and applicable source documentation, interface and error-handling requirements.

These conventions do not establish particular diagnostic codes, message formats, severity levels, source paths or public result schemas.

### Logging and Operational Reporting

Use logging and operational reporting only where justified by applicable implementation responsibilities.

Preserve the distinction between application behavior, diagnostic information, development verification and operational reporting.

Do not introduce hidden or unnecessary logging side effects.

Do not introduce operational console logging into portable engine implementation.

Keep platform-specific operational reporting within applicable approved execution-environment responsibilities.

Preserve applicable information protection, confidentiality and authorization requirements for logged information.

Do not log actual credentials, unrestricted sensitive data or unauthorized private content.

Account for externally influenced log content and prevent unintended interpretation or modification of log records.

Do not rely on logging as the sole mechanism for enforcing required validation, authorization or state integrity.

Do not introduce a global error bus, mandatory logging framework, telemetry service or operational reporting architecture without applicable approval.

Follow applicable Security Policy, development infrastructure and technical requirements.

### Credentials and Sensitive Information

Preserve all applicable credential and sensitive-information protection requirements established by the Security Policy.

Do not hardcode, commit, publish, transmit or otherwise expose credentials or unauthorized sensitive information.

Use appropriate authorized credential-handling mechanisms according to applicable execution-environment responsibilities.

Minimize unnecessary access to, retention of and transmission of sensitive information.

Use nonfunctional placeholders or synthetic values in examples, fixtures and verification resources.

Do not use actual credentials solely to demonstrate or verify implementation behavior.

Assess source code, configuration, diagnostic information, generated resources, logs and verification evidence for inappropriate information exposure.

Preserve appropriate confidentiality when using AI assistance, connected tools, external services and collaborative development mechanisms.

Do not treat ignore rules, automated scanners, code comments or source visibility conventions as complete information-protection boundaries.

Report actual or suspected credential exposure and other applicable security concerns according to the Security Policy.

These conventions do not establish new credential storage infrastructure, secret management services or repository security configuration.

### Resource Ownership and Management

Maintain clear responsibility for acquiring, retaining, transferring and releasing implementation resources.

Acquire resources only where their use is justified by applicable requirements.

Preserve applicable ownership and lifecycle expectations when resources are shared or transferred.

Release owned resources, subscriptions, listeners and other retained responsibilities when their applicable lifecycle requires release.

Avoid unnecessary retention of objects, callbacks, closures, caches and other references.

Do not rely on garbage-collection timing or finalization behavior to satisfy required resource release, correctness or security guarantees.

Account for resources acquired before a subsequent initialization or execution failure.

Use appropriate cancellation and cleanup mechanisms where applicable.

Preserve required isolation between independent operations and instances.

Do not introduce unnecessary background activity, resource pools or lifecycle-management frameworks.

Follow applicable approved architectural, execution-environment and resource-management requirements.

Specific disposal interfaces, resource ownership models and operational lifecycle contracts are established separately.

### Computational Resource Safety

Evaluate externally influenced processing for inappropriate computational, memory and other resource consumption.

Select algorithms and data structures appropriate to supported workloads and applicable resource requirements.

Account for input size, traversal depth, repeated processing, collection growth, numeric calculations and other factors that could compromise termination or resource availability.

Avoid unnecessary repeated work, uncontrolled accumulation and unbounded retention where they create material resource risks.

Evaluate regular expressions and other potentially expensive processing mechanisms according to their expected inputs and execution behavior.

Use appropriate progress, termination and cycle-handling safeguards.

Apply resource limits and operational budgets where justified by applicable requirements and risks.

Do not introduce arbitrary semantic limits solely to simplify implementation resource management.

Distinguish valid product requirements from operational limits necessary to protect an applicable execution environment.

Account for concurrency, cancellation and failure behavior where multiple operations may consume shared resources.

Do not represent timeouts, cancellation requests or resource-budget checks as complete protection against arbitrary executable behavior.

Preserve applicable security, performance, maintainability and compatibility requirements.

Specific resource limits, time budgets, denial-of-service protections and operational enforcement mechanisms require applicable approved decisions.

### Defensive Coding and Design Patterns

Evaluate the security, state-integrity and resource-management consequences of significant design-pattern selections.

Preserve the approved GoF and other established design-pattern guidance.

Do not introduce pattern-related abstractions that bypass applicable validation, authorization, ownership or visibility requirements.

Account for shared-state risks, indirect access, executable collaborators, notification behavior, resource retention and lifecycle responsibilities where applicable.

Preserve appropriate security responsibilities when adapting established patterns to native JavaScript.

Do not treat adoption of an established design pattern as evidence that its implementation is secure.

Follow applicable architecture, technical contracts and approved pattern-selection requirements.

### Fail-Safe Behavior and Integrity Uncertainty

Handle invalid, unexpected and unsupported conditions in a manner that preserves applicable safety, authorization and integrity requirements.

Fail closed when required authorization, validation or integrity conditions cannot be established.

Do not grant protected access, publish unverified state or perform an unsafe operation merely to maintain apparent execution continuity.

Preserve verified unaffected responsibilities where their continued operation is appropriate and permitted.

Do not automatically classify every isolated failure as a compromise of all implementation state or resources.

Assess applicable failure consequences according to the affected responsibilities and available evidence.

Do not continue dependent operations when their required assumptions are no longer reliable.

Establish recovery behavior according to applicable approved requirements.

Do not represent attempted recovery as successful recovery without sufficient applicable verification.

These conventions do not establish a universal runtime health model, recovery mechanism, rollback architecture or mandatory process-termination policy.

### Defensive Coding Verification and Maintenance

Review applicable implementation risks, trust assumptions, validation responsibilities, error handling, state ownership, resource behavior and information-disclosure boundaries.

Verify relevant defensive measures against actual applicable requirements and supported behavior.

Include applicable invalid-input, boundary, failure, unauthorized-operation, state-integrity, isolation, information-protection and resource-handling conditions in verification.

Preserve meaningful distinctions between implementation inspection, security review, automated analysis and actual execution evidence.

Do not claim security guarantees, successful protection or verified remediation solely because defensive mechanisms have been introduced.

Review affected defensive responsibilities when modifying interfaces, data representations, dependencies, algorithms, state ownership or resource behavior.

Correct material defensive coding failures within applicable authorized scope.

Raise suspected vulnerabilities and sensitive security concerns through the authoritative private reporting process.

Preserve applicable confidentiality when documenting findings, verification results, uncertainties and limitations.

Do not introduce actual credentials, unauthorized sensitive information or unnecessary vulnerability details into public verification evidence.

Follow applicable approved testing requirements, Security Policy, development verification requirements and coding standards maintenance and exception procedures.

Do not introduce mandatory security scanners, security-analysis dependencies, vulnerability testing frameworks or automated enforcement infrastructure without applicable separate approval.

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
