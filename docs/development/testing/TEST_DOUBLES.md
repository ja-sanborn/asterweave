# Testing Standards — Test Doubles and Controlled Dependencies

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Doubles and Controlled Dependencies](#test-doubles-and-controlled-dependencies)
  - [Test Double Principles and Terminology](#test-double-principles-and-terminology)
  - [Selection of Real and Substitute Dependencies](#selection-of-real-and-substitute-dependencies)
  - [Proportionate Test Double Design](#proportionate-test-double-design)
  - [Dependency Boundaries and Production Architecture](#dependency-boundaries-and-production-architecture)
  - [Test Double Fidelity and Contract Conformity](#test-double-fidelity-and-contract-conformity)
  - [Dummy Collaborators](#dummy-collaborators)
  - [Stubbed Responses and Controlled Failure Conditions](#stubbed-responses-and-controlled-failure-conditions)
  - [Fake Implementations](#fake-implementations)
  - [Spies and Interaction Observations](#spies-and-interaction-observations)
  - [Mocks and Interaction Expectations](#mocks-and-interaction-expectations)
  - [Expected-Result Independence](#expected-result-independence)
  - [Controlled Time, Randomness and Environmental Dependencies](#controlled-time-randomness-and-environmental-dependencies)
  - [Global and Module-Level Substitution](#global-and-module-level-substitution)
  - [Failure Simulation and Adverse Collaborators](#failure-simulation-and-adverse-collaborators)
  - [Test Double State, Ownership and Lifecycle](#test-double-state-ownership-and-lifecycle)
  - [Synthetic Extensions, Handlers and Domain Collaborators](#synthetic-extensions-handlers-and-domain-collaborators)
  - [Complementary Integration Verification](#complementary-integration-verification)
  - [Test Double Technology and Dependency Approval](#test-double-technology-and-dependency-approval)
  - [Test Double Organization and Documentation](#test-double-organization-and-documentation)
  - [Test Double Review and Maintenance](#test-double-review-and-maintenance)

## Test Doubles and Controlled Dependencies

### Test Double Principles and Terminology

Use test doubles and controlled dependencies where they provide meaningful benefits to verification effectiveness, isolation, reproducibility, failure-condition control or maintainability.

Apply the following terminology when describing verification collaborators.

| Term | Meaning |
|---|---|
| Test double | A substitute for a production dependency or collaborator used for an applicable verification purpose. |
| Dummy | A substitute supplied to satisfy an applicable interface or construction requirement whose behavior is not intended to be exercised by the verification scenario. |
| Stub | A substitute that supplies controlled responses, values or failure conditions. |
| Fake | A simplified working implementation that provides relevant behavior of an applicable collaborator for verification purposes. |
| Spy | A verification resource that records relevant collaborator interactions or observations for subsequent evaluation. |
| Mock | A substitute that evaluates interactions against established verification expectations. |
| Controlled dependency | A real or substitute dependency operated under intentionally established verification conditions. |

These descriptions establish project terminology and do not require particular classes, frameworks, declaration mechanisms or mutually exclusive implementations.

A verification collaborator may perform multiple test double roles where those responsibilities remain understandable.

Distinguish the implementation being verified from its supporting collaborators and substitute behavior.

Establish the intended verification purpose of a test double before relying on its behavior as supporting evidence.

Do not represent the successful behavior of a substitute as successful verification of production behavior that has not been exercised.

Apply the approved test design, dependency, isolation, reliability, fixture, coverage and verification evidence requirements.

### Selection of Real and Substitute Dependencies

Select dependencies for verification according to applicable requirements, intended verification boundaries, operational conditions and material risks.

Prefer using actual production implementations where they provide meaningful, sufficiently controlled and practical verification without introducing unnecessary environmental dependencies or resource costs.

Use controlled instances of real implementations where they provide appropriate verification conditions.

Consider lightweight substitute collaborators where actual dependencies cannot reliably, safely or proportionately establish the intended conditions.

Applicable reasons for using substitutes may include:

- Establishing controlled input or response conditions.
- Exercising otherwise difficult failure conditions.
- Controlling relevant time or randomization behavior.
- Preventing unintended external effects.
- Establishing appropriate test independence.
- Observing contractually significant interactions.
- Reducing unnecessary dependency acquisition or environmental requirements.
- Exercising applicable boundary and integration responsibilities independently.

Do not replace dependencies solely because a test is classified as a unit, domain or component test.

Do not assume that greater dependency substitution necessarily produces stronger test isolation, better maintainability or more meaningful verification.

Do not require actual external dependencies where controlled substitutes provide sufficient evidence for the intended verification objective.

Assess the limitations introduced by substitution and obtain complementary verification where applicable requirements cannot otherwise be established.

Prefer the simplest suitable collaborator arrangement that preserves meaningful verification evidence.

### Proportionate Test Double Design

Design test doubles according to their actual verification responsibilities.

Prefer straightforward native language mechanisms, including ordinary functions, objects, classes, closures and other appropriate approved facilities.

Use a simple controlled response where a more elaborate fake, mock or support abstraction would provide no meaningful additional benefit.

Introduce reusable test doubles where demonstrated shared responsibilities justify their maintenance.

Avoid speculative substitute hierarchies, generalized mocking systems, registration mechanisms and testing frameworks.

Do not reproduce substantial production implementation complexity within a test double solely to avoid exercising the real implementation.

Do not implement unrelated production behavior in a substitute where that behavior is unnecessary for its intended verification responsibility.

Maintain sufficient behavior to establish the applicable verification conditions accurately.

Make material simplifications and limitations understandable.

Do not allow supporting substitute logic to obscure the intended verification objective, material scenario conditions or expected results.

Apply the approved Coding Standards, test naming, support resource and abstraction requirements.

### Dependency Boundaries and Production Architecture

Use test doubles through applicable approved interfaces, collaboration boundaries and dependency relationships.

Prefer explicit dependencies that reflect meaningful implementation responsibilities.

Use appropriate native parameters, callbacks, objects, composition or established module interfaces where they preserve the applicable architecture.

Do not introduce production interfaces, constructors, factories, inheritance hierarchies or architectural layers solely to facilitate unnecessary dependency substitution.

Do not expose private state, implementation details or unrestricted mutation mechanisms solely to enable testing.

Do not introduce testing backdoors, authorization bypasses, test-only public methods or alternative production behavior selected solely by a testing flag.

Do not require every production dependency to support arbitrary replacement.

Do not establish mandatory dependency-injection containers, service locators, module interception infrastructure or a universal dependency substitution architecture.

Where a legitimate production design change would improve testability and implementation quality, assess its actual engineering benefits, interface implications, security responsibilities and applicable authorization requirements.

Preserve approved encapsulation, public interface, state ownership and platform-independence requirements.

Do not introduce host-specific dependencies into platform-independent implementation through a testing-related abstraction.

Preserve the distinction between authorized verification access and supported production public interfaces.

Establish actual dependency interfaces, component boundaries and extension mechanisms through their applicable approved architectural and technical decisions.

### Test Double Fidelity and Contract Conformity

Establish test double behavior according to the applicable collaborator contract and intended verification scenario.

Preserve relevant input, output, error, state, ownership, timing and interaction characteristics where they materially affect the behavior being verified.

Assess whether a substitute provides a sufficiently faithful representation of the relevant collaborator behavior.

Fidelity concerns the characteristics necessary for the intended verification objective rather than complete reproduction of every production responsibility.

A deliberately simplified collaborator may be appropriate where its omissions do not undermine the intended verification evidence.

Do not assume that a substitute conforms to its intended contract merely because its interface resembles the production interface.

Do not configure a substitute to return behavior that would be prohibited by the applicable collaborator contract unless deliberately verifying defensive handling of such behavior.

Distinguish contract-conforming substitute behavior from intentionally malformed, adverse or contract-violating behavior.

Do not silently substitute favorable behavior for meaningful production constraints, failures or state effects.

Verify material substitute behavior where defects or divergence could compromise associated verification.

Review substitutes against applicable contract changes and relevant production behavior.

Use independently justified contract expectations rather than assuming that matching a current production implementation establishes correctness.

Obtain complementary real-dependency verification where substitute fidelity cannot establish an applicable requirement.

### Dummy Collaborators

Use dummy collaborators where an applicable interface requires a resource whose behavior is not relevant to the intended verification scenario.

Keep dummy resources simple and appropriately scoped.

Establish sufficient confidence that unexpected use of a dummy does not conceal incorrect behavior or produce misleading successful verification.

Where unexpected invocation would invalidate the intended scenario, prefer a suitable mechanism that exposes that invocation as a verification finding.

Do not use a dummy where meaningful collaborator behavior must be exercised to establish the verification objective.

Do not supply arbitrary invalid collaborators where applicable construction or interface requirements require valid collaborators.

Distinguish a dummy from an intentionally nonconforming collaborator used for negative or defensive verification.

### Stubbed Responses and Controlled Failure Conditions

Use stubs where controlled responses or failure conditions provide meaningful verification of the intended behavior.

Establish stub responses according to the applicable scenario conditions and independently justified expectations.

Use explicit response values, controlled sequences, applicable exceptions or other appropriate behavior according to the intended verification objective.

Preserve relevant contractual distinctions between returned values, unsuccessful results, thrown exceptions, rejected asynchronous operations and other applicable outcomes.

Do not treat all unsuccessful collaborator responses as equivalent.

Do not allow a stub to bypass the production validation, processing or failure-handling behavior being verified.

Assess whether the configured response depends on assumptions that are inconsistent with the actual collaborator contract.

Avoid generalized response configuration where a simple explicit implementation communicates the scenario more clearly.

Where a stub deliberately produces an invalid result, document or otherwise identify the relevant adverse condition.

Apply the approved failure, boundary, defensive coding and expected-result independence requirements.

### Fake Implementations

Use fake implementations where a simplified working collaborator provides meaningful verification benefits beyond a fixed response.

Establish the actual responsibilities and applicable contract characteristics represented by the fake.

Maintain appropriate behavior, state ownership and resource lifecycle responsibilities.

Do not represent a fake as a complete substitute for production integration verification.

A fake may omit production characteristics that are irrelevant to its intended verification responsibilities.

Identify material omitted behavior where its absence affects interpretation of verification evidence.

Do not introduce production-like infrastructure into a fake solely to achieve unnecessary implementation similarity.

Assess whether a simpler stub, controlled real implementation or focused integration scenario would provide more maintainable evidence.

Verify meaningful fake behavior where its correctness is necessary to establish reliable associated verification.

Where justified, use common applicable contract verification scenarios to assess a fake and its corresponding production implementation.

Do not require identical test inventories for real and fake implementations where their responsibilities legitimately differ.

Do not treat successful shared contract verification as proof that every production characteristic is reproduced.

Preserve applicable ownership, security, compatibility and resource management requirements.

### Spies and Interaction Observations

Use spies and interaction observations where collaborator behavior provides meaningful evidence concerning an applicable verification objective.

Relevant observations may include invocation, arguments, returned values, required ordering, resource ownership, prohibited interactions and other contractually significant effects.

Record only the information necessary to evaluate the intended verification responsibility.

Preserve applicable value and reference semantics when retaining observations.

Where verification concerns values at the time of an interaction, ensure that subsequent mutation does not conceal the original relevant observation.

Where reference identity is itself the verification objective, preserve that identity rather than automatically replacing it with a copied representation.

Do not assume that recording mutable argument references establishes an accurate historical representation of their values.

Distinguish observing a real collaborator from replacing its behavior.

Where an observation mechanism wraps or delegates to a real collaborator, preserve applicable behavior, invocation semantics, error propagation and asynchronous completion.

Do not introduce observation behavior that materially alters the interaction being verified unless that alteration is part of an explicitly established scenario.

Preserve applicable confidentiality, information protection and resource cleanup requirements.

### Mocks and Interaction Expectations

Use mocks selectively where evaluating collaborator interactions provides meaningful evidence of required behavior.

Establish interaction expectations from applicable approved requirements and independently justified verification objectives.

Appropriate interaction expectations may concern required operations, prohibited calls, relevant arguments, required ordering, duplication prevention, authority boundaries, resource release and other meaningful effects.

Prefer verification of observable outcomes and required effects over assertions concerning incidental implementation interactions.

Do not require exact invocation counts, complete call sequences or internal argument representations unless they materially contribute to the applicable verification objective.

Do not reproduce the production call structure as the expected interaction sequence solely because the current implementation follows that structure.

Avoid interaction expectations that unnecessarily constrain legitimate internal refactoring.

Verify absence of prohibited interactions where applicable requirements establish that those interactions must not occur.

Ensure that interaction verification actually evaluates its established expectations.

Do not represent successful mock expectation verification as sufficient evidence of unrelated product behavior, state changes or external effects.

Apply the approved assertion precision, regression, state integrity and coverage requirements.

### Expected-Result Independence

Preserve independence between substitute behavior and the expectations used to evaluate the intended verification subject.

Establish controlled collaborator responses according to applicable scenario requirements.

Establish expected behavior of the verification subject independently of its unverified implementation.

A controlled response may legitimately form part of the input conditions used to determine the expected result.

Do not configure a substitute to produce the final expected outcome in a manner that bypasses the behavior the test is intended to verify.

Do not derive both observed behavior and expected behavior solely from the same unverified substitute logic where doing so undermines the verification objective.

Distinguish verification that a subject correctly forwards a response from verification that it correctly computes, transforms, validates or otherwise processes a response.

Select observations and assertions that evaluate the actual responsibility being verified.

Verify material support calculations and substitute logic where their defects could conceal incorrect behavior.

Apply the approved expected-result independence, test design and reference data requirements.

### Controlled Time, Randomness and Environmental Dependencies

Use controlled temporal, randomization and environmental conditions where they provide meaningful verification evidence.

Prefer explicit controlled values or existing approved dependency boundaries where they adequately establish the intended scenario.

Use controlled collaborators, sequences, scheduling conditions or real environmental facilities according to the applicable verification requirements.

Do not introduce production clock interfaces, randomization abstractions or platform dependencies solely to support unnecessary substitution.

Preserve relevant distinctions between logical progression, calendar time, elapsed duration, scheduling and random generation.

Do not assume that controlling one source of variability controls every applicable source.

Where actual clock, randomization, scheduling or environment behavior is an approved verification objective, obtain appropriate evidence of that actual behavior.

Do not weaken production randomness, security properties or environmental requirements solely to facilitate predictable tests.

Apply the approved reliability, asynchronous completion, isolation and resource ownership requirements.

Establish specific clock-control, randomization, scheduling and environment-substitution technologies through their applicable separately approved decisions.

### Global and Module-Level Substitution

Prefer explicit collaborator control over modification of shared global or module-level behavior.

Apply the approved isolation and resource ownership restrictions to any substitution affecting the execution environment.

Do not use ordinary global monkey patching, native prototype modification or unsupported module interception solely for verification convenience.

Do not assume that imported ECMAScript bindings or module namespace objects can be reassigned through ordinary test code.

Do not introduce unsupported module-loading behavior or production dependency indirection solely to enable module replacement.

Where an approved specialized verification objective requires shared-environment substitution, establish appropriate authorization, containment and restoration responsibilities.

Verify applicable restoration or disposal of the affected environment.

Do not continue affected verification where incomplete restoration or contamination undermines execution integrity.

Establish specific module mocking, global substitution and execution isolation mechanisms through applicable separately approved infrastructure decisions.

### Failure Simulation and Adverse Collaborators

Use controlled collaborator failures where they provide meaningful verification of applicable failure-handling and defensive responsibilities.

Establish realistic or deliberately adverse failure conditions according to the intended verification objective.

Applicable conditions may include unexpected exceptions, malformed responses, rejected asynchronous operations, unavailable resources, repeated interactions or other contract-relevant failures.

Verify the intended production responsibility rather than the substitute's ability to produce the simulated condition.

Establish that the relevant failure condition is actually reached.

Verify required propagation, translation, state preservation, containment, cleanup and recovery where established by applicable requirements.

Distinguish simulation of an external failure from verification of actual external failure behavior.

Do not introduce uncontrolled failures into production, personal or unauthorized external resources.

Preserve applicable security, containment and resource ownership requirements.

Do not require production fault-injection interfaces, specialized failure frameworks or arbitrary internal failure points solely through these standards.

### Test Double State, Ownership and Lifecycle

Establish clear ownership of test double instances, configuration, recorded interactions and associated mutable resources.

Prefer independently constructed stateful doubles for independent verification scenarios.

Where a double is reused, establish that its applicable configuration, observations, retained references and mutable state are appropriately restored or controlled.

Do not rely on residual interaction history or configuration left by another independent test.

Preserve applicable independence between repeated executions.

Manage asynchronous collaborator behavior, outstanding operations, timers, subscriptions and other retained resources according to their applicable lifecycle responsibilities.

Release or restore test-owned collaborators and affected resources across relevant success and failure conditions.

Do not assume that clearing recorded calls restores all relevant substitute state.

Preserve meaningful failure information where cleanup or restoration is unsuccessful.

Apply the approved isolation, fixture ownership, asynchronous activity and resource cleanup requirements.

### Synthetic Extensions, Handlers and Domain Collaborators

Use synthetic executable collaborators where applicable approved requirements establish meaningful extension, handler, callback or other executable collaboration boundaries.

Construct synthetic behavior according to the intended verification responsibilities.

Distinguish verification of collaborator registration, invocation, authority, result handling and lifecycle from verification of actual production implementations using those mechanisms.

Do not represent synthetic gameplay behavior, extension behavior or test-only handlers as implemented production capabilities.

Do not introduce placeholder production implementations solely to make verification scenarios executable.

Exercise synthetic collaborators through the applicable approved interfaces and authority boundaries.

Preserve relevant validation, ownership, execution and information-disclosure requirements.

Where adverse executable collaborators are used, establish appropriate authorized containment and verification conditions.

Do not establish additional trust models, sandbox guarantees, registration interfaces, handler contracts or extension architectures through these testing conventions.

Keep test-specific executable collaborators within their applicable verification resource boundaries.

Do not include test-only collaborators in production distributions solely because they are useful for verification.

### Complementary Integration Verification

Assess the effect of test double use on applicable integration and compatibility evidence.

Identify which production responsibilities are exercised and which are replaced or simulated.

Verify actual cooperation between production components where applicable requirements concern their integration.

Verify actual external interactions where applicable requirements demand evidence of those interactions.

Use focused substitute-based verification as complementary evidence where it establishes relevant individual behavior, controlled failure conditions or other requirements.

Do not treat successful substitute-based verification as proof of actual interoperability, platform compatibility or complete workflow behavior.

Do not require every substitute-based scenario to be duplicated using actual dependencies where the additional execution would provide no meaningful evidence.

Select complementary verification according to applicable requirements, material risks, substitute fidelity and existing evidence.

Apply the approved testing category, regression, compatibility and coverage requirements.

### Test Double Technology and Dependency Approval

Prefer approved native language and development-runtime facilities for ordinary test double requirements.

Apply the authoritative Programming Language and Runtime Standards to all proposed development and runtime dependencies.

Do not introduce a third-party mocking library, simulation framework, interception tool or other development dependency without applicable evaluation and explicit maintainer approval.

Consider native alternatives and demonstrate the engineering benefit of any proposed specialist dependency.

Preserve applicable security, licensing, portability, reproducibility, maintenance and offline operation requirements.

Do not introduce third-party engine runtime dependencies through testing-related implementation or generated resources.

Do not require contributors to implement a complex replacement framework from scratch solely to avoid proposing a justified development dependency.

These standards do not select a test runner, mocking interface, dependency interception mechanism or supporting library.

Establish specific execution and substitution technologies through their applicable separately approved infrastructure decisions.

### Test Double Organization and Documentation

Maintain test doubles according to their applicable verification responsibilities and approved repository organization.

Prefer local supporting declarations for simple scenario-specific substitutes.

Use reusable supporting modules where meaningful shared responsibilities justify separation.

Apply the approved naming, formatting, documentation, licensing and contribution-rights requirements.

Use descriptive names that communicate the substitute's actual purpose and behavior.

Document material assumptions, contract limitations, state responsibilities and intentionally adverse behavior where these characteristics are not sufficiently evident.

Do not require a separate class, file, directory or metadata resource for every test double.

Do not introduce a mandatory centralized mock registry or test-double catalog.

Maintain applicable provenance and information protection requirements for externally sourced or generated substitute implementations.

Do not represent test-only resources as supported production components.

### Test Double Review and Maintenance

Review test doubles and controlled dependency arrangements according to their actual verification responsibilities.

Assess whether:

- Substitution provides a meaningful engineering benefit.
- The intended production behavior is actually exercised.
- Applicable collaborator characteristics are sufficiently represented.
- Material substitute assumptions and limitations are understood.
- Expected results remain independently justified.
- Interaction expectations reflect actual verification objectives.
- Mutable resources preserve applicable independence and ownership.
- Applicable cleanup and restoration responsibilities are satisfied.
- Production architecture, encapsulation and authority remain protected.
- Complementary integration verification addresses material remaining gaps.
- Applicable dependency approval, licensing and information protection requirements are satisfied.

Review affected doubles when collaborator contracts, implementation responsibilities, execution environments or verification requirements materially change.

Correct substitute behavior that no longer provides reliable evidence.

Remove unnecessary substitutes and supporting abstractions where their verification responsibilities no longer justify maintenance.

Do not weaken meaningful interaction expectations solely to conceal a regression.

Do not retain incidental interaction expectations that unnecessarily constrain approved implementation changes.

Reassess applicable verification evidence when substitute behavior or its supporting resources materially change.

Obtain applicable approval before introducing material changes to dependency technology, production interfaces, verification obligations or established exception dispositions.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow applicable maintenance, security, execution, reporting, exception and development completion requirements.

## Related Documentation

- [Authoritative entry point](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
