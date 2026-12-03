# Testing Standards — Test Design and Assertions

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Design, Assertions and Readability](#test-design-assertions-and-readability)
  - [Test Design Principles](#test-design-principles)
  - [Test Scenario Cohesion](#test-scenario-cohesion)
  - [Test Structure and Logical Organization](#test-structure-and-logical-organization)
  - [Test Preparation and Preconditions](#test-preparation-and-preconditions)
  - [Exercising the Intended Behavior](#exercising-the-intended-behavior)
  - [Assertion Principles](#assertion-principles)
  - [Comparison Semantics and Precision](#comparison-semantics-and-precision)
  - [Verifying Outcomes, State and Side Effects](#verifying-outcomes-state-and-side-effects)
  - [Assertions Concerning Rejection, Errors and Exceptions](#assertions-concerning-rejection-errors-and-exceptions)
  - [Interaction and Structural Assertions](#interaction-and-structural-assertions)
  - [Representative, Parameterized and Generated Scenarios](#representative-parameterized-and-generated-scenarios)
  - [Test Logic and Supporting Calculations](#test-logic-and-supporting-calculations)
  - [Test Helpers and Abstraction](#test-helpers-and-abstraction)
  - [Readability and Diagnostic Usefulness](#readability-and-diagnostic-usefulness)
  - [Verification Integrity and Test Review](#verification-integrity-and-test-review)

## Test Design, Assertions and Readability

### Test Design Principles

Design test implementations to provide meaningful, understandable and maintainable verification of applicable approved requirements.

Establish a clear verification objective for each test case or cohesive group of related verification scenarios.

Identify the relevant test subject, applicable conditions, required behavior, independently established expectations and observable outcomes needed to evaluate the intended verification objective.

Apply the requirements-driven verification, expected-result independence, traceability and verification boundary requirements established in these standards.

Prefer straightforward test designs that make the relationship between the test conditions, exercised behavior and expected results apparent.

Design tests to distinguish correct behavior from relevant incorrect behavior.

Do not create tests that merely execute production code without establishing meaningful observations or applicable verification expectations.

Do not represent successful execution without an appropriate verification basis as evidence that the intended behavior is correct.

Successful execution without an exception may constitute an applicable verification objective where the absence of an exception is itself a meaningful established requirement.

Select test complexity according to the actual verification responsibilities rather than attempting to reproduce the complete complexity of the production implementation.

Apply the approved Coding Standards, testing-specific naming requirements and applicable verification resource organization requirements.

### Test Scenario Cohesion

Prefer test cases that address a single cohesive behavioral scenario, requirement, responsibility or verification objective.

A cohesive test scenario may evaluate multiple related outcomes, state properties, side effects, invariants or conditions where they collectively establish the intended verification objective.

A test case may exercise multiple operations where their sequence, interaction or combined outcome forms part of the intended verification scenario.

Do not impose a universal requirement that each test case exercise exactly one production function, method, operation or assertion.

Separate materially unrelated verification objectives where separation improves understanding, failure diagnosis, isolation or maintenance.

Avoid accumulating unrelated assertions or verification activities within an existing test solely because they use similar setup resources.

Do not fragment cohesive verification scenarios into unnecessarily repetitive tests solely to satisfy an arbitrary assertion count or test case count.

Prefer focused test cases that identify relevant incorrect behavior without requiring investigation of unrelated verification activities.

Use broader cohesive scenarios where the intended verification evidence depends on multiple operations, interacting responsibilities, state transitions or complete workflows.

Assess test cohesion according to approved requirements, intended evidence, scenario complexity, diagnostic usefulness and maintenance responsibilities.

### Test Structure and Logical Organization

Organize test implementations so that the applicable preparation, exercised behavior, observations and verification expectations are understandable.

Prefer Arrange, Act, Assert as the ordinary logical structure for focused test cases where it improves clarity.

Arrange establishes the applicable inputs, initial state, supporting resources, controlled collaborators and relevant expected results.

Act exercises the intended behavior and obtains applicable observations.

Assert evaluates the observed results, behavior, state changes or other relevant effects against established expectations.

Use appropriate setup, cleanup and resource management arrangements according to the applicable isolation, ownership and execution requirements.

Apply equivalent logical organization to broader workflows, state-transition scenarios, integration tests and manually performed testing activities where appropriate.

Multiple preparation, execution and verification stages may be used where the scenario's intended behavior requires them.

Make material relationships between scenario stages understandable.

Do not impose mandatory literal Arrange, Act and Assert comments, fixed section templates or unnecessary intermediate variables solely to achieve structural conformity.

Use descriptive identifiers, logical whitespace, appropriate helper functions and explanatory comments where they improve understanding.

Alternative test structures may be used where they communicate the intended verification objective more clearly or appropriately represent the applicable scenario.

Preserve applicable asynchronous completion, execution ordering, isolation and cleanup requirements regardless of the selected test structure.

### Test Preparation and Preconditions

Establish the conditions required to exercise the intended verification behavior.

Prepare inputs, initial state, collaborators and supporting resources according to the applicable approved requirements and intended verification scenario.

Prefer explicit, understandable setup that makes material conditions and assumptions apparent.

Include sufficient setup to establish the intended scenario without introducing unrelated data, behavior or environmental dependencies.

Use representative valid inputs and appropriate independently established baseline state where required.

Intentionally invalid inputs, exceptional conditions and specialized representations must preserve the characteristics necessary to exercise the intended verification objective.

Do not inadvertently transform an invalid or specialized input into an ordinary valid input during test preparation.

Verify material setup assumptions where incorrect preparation could cause misleading test results or prevent the intended behavior from being exercised.

Do not assume that a successfully constructed fixture, initialized collaborator or prepared environment necessarily satisfies every relevant test precondition.

Distinguish verification of a test precondition from verification of the primary behavior being tested.

A setup failure must not be represented as successful verification of the intended test subject.

Use production behavior during test setup where doing so is appropriate to the scenario and does not undermine the independence or clarity of the intended verification.

Assess relevant dependencies between setup behavior and the behavior being verified.

Where a defect in setup behavior could conceal a defect in the test subject, establish appropriate independent conditions, additional verification or controlled supporting resources.

Apply the applicable test data, fixture, test double, isolation and resource ownership requirements.

### Exercising the Intended Behavior

Exercise the relevant test subject through its intended interface or another approved verification boundary.

Ensure that the test actually reaches the behavior, operation, condition or execution path relevant to its intended verification objective.

Do not treat successful preparation or invocation of unrelated behavior as evidence that the intended test subject has been exercised.

Make the material operation or workflow being verified sufficiently apparent within the test implementation.

Prefer directly understandable execution steps for focused verification.

Use multiple operations where the applicable verification objective concerns state transitions, cooperation, repeated behavior, lifecycle, sequencing or broader workflows.

Do not combine unrelated operations solely to reduce test setup or execution overhead.

Observe applicable return values, operation outcomes, errors, state changes, outputs, collaborator behavior or other required effects.

Ensure that asynchronous operations and relevant resulting behavior are observed according to the applicable execution and completion requirements.

Do not inadvertently bypass the applicable production behavior through unnecessary substitution, interception or direct state manipulation.

Use test doubles and controlled dependencies according to their approved verification purposes.

Do not represent behavior of a substitute implementation as evidence of production behavior that has not been exercised.

### Assertion Principles

Use assertions or equivalent explicit verification checks to evaluate the applicable observed behavior against established expectations.

An assertion must evaluate a meaningful condition relevant to the intended verification objective.

Use sufficiently precise assertions to distinguish the expected behavior from relevant incorrect outcomes.

Establish expected results independently in accordance with the applicable requirements traceability and expected-result independence requirements.

Do not compare a value with itself or derive both actual and expected results solely from the same unverified implementation behavior where doing so undermines the verification objective.

Do not use assertions that are unconditionally successful or otherwise incapable of detecting the relevant incorrect behavior.

Do not use assertions merely to satisfy an assertion-count convention or an assumed testing framework requirement.

Prefer assertion forms that clearly communicate the property being verified and provide useful information when the verification fails.

Select assertion scope according to the applicable requirement.

A narrow assertion may be appropriate where the verification objective concerns a specific property or observable effect.

A broader structural or representation comparison may be appropriate where the complete structure, representation or relationship forms part of the intended verification objective.

Do not assert unrelated properties, incidental ordering, implementation details or representation characteristics solely because they are present in an observed result.

Do not omit required properties or effects solely to simplify an assertion.

A single assertion may establish a meaningful combined condition where its semantics and diagnostic usefulness are appropriate.

Multiple assertions may be used where they collectively establish a cohesive verification objective or provide clearer failure information.

Do not impose a mandatory numerical limit or minimum count of assertions per test case.

Apply assertion semantics consistently with approved JavaScript value semantics, technical contracts and applicable verification requirements.

### Comparison Semantics and Precision

Select comparison mechanisms according to the actual property, value semantics or relationship being verified.

Apply the approved Coding Standards equality, comparison, numeric and data representation requirements.

Use strict value comparisons for ordinary exact primitive-value verification.

Distinguish primitive equality, object identity, structural equivalence, collection membership, ordering, numerical approximation and other applicable comparison semantics.

Do not substitute truthiness for required Boolean values, exact primitive values or more precise contractual outcomes.

Truthiness or falsiness checks may be used where that characteristic is itself the intended verification property.

Do not substitute reference identity for required structural equivalence.

Do not substitute structural equivalence for required reference identity or independence.

Use appropriate comparisons for required ownership, isolation, copying and detached-reference behavior.

Use order-sensitive comparisons where ordering forms part of the applicable requirement.

Avoid requiring incidental ordering where only collection contents, membership or another unordered relationship is relevant.

Use exact comparisons where the applicable requirement establishes exact values.

Use approximate numeric comparisons only where justified by the applicable numerical behavior, representation, algorithm or technical requirement.

Establish a meaningful tolerance or approximation rule where approximate comparison is required.

Do not introduce an arbitrary tolerance solely to make an otherwise incorrect result pass.

Account for relevant numerical and representation characteristics, including non-finite values, signed zero, precision limitations and other applicable ECMAScript value semantics.

Do not assume that ordinary equality operators provide the intended semantics for every specialized value.

Use appropriate approved comparison facilities according to the intended verification property.

Do not use general serialization as a substitute for structural comparison where serialization may omit meaningful values, alter representations or otherwise conceal relevant differences.

Compare exact serialized or textual representations where the representation itself is an applicable approved verification requirement.

Do not normalize, reorder, trim or otherwise transform observed or expected values in ways that conceal a relevant verification failure.

### Verifying Outcomes, State and Side Effects

Verify the observable outcomes and effects required by the applicable approved requirements.

Applicable verification objectives may include:

- Exact returned values and semantic operation outcomes.
- Required output, messages or diagnostic information.
- Expected rejection and unsuccessful behavior.
- Applicable exceptions and failure handling.
- Required state changes.
- Required preservation of existing state.
- Applicable invariants and consistency properties.
- Resource ownership, release and cleanup behavior.
- Required collaborator interactions.
- Prohibited or unintended side effects.

Select assertions according to the relevant behavior rather than automatically verifying every possible observable property.

Do not assume that a correct return value establishes correct state changes, resource handling or other required effects.

Do not assume that an expected rejection or exception establishes preservation of state or absence of prohibited side effects.

Verify associated state and side-effect requirements where they form part of the intended verification objective.

Establish appropriate independently retained baseline values or observations when verifying state preservation or mutation behavior.

Do not retain an expected baseline through a writable reference that may be changed by the same operation being verified where doing so would conceal relevant mutation.

Verify required ownership and reference independence using comparisons appropriate to the applicable requirements.

Do not require implementation-specific intermediate state, private values or incidental operation sequences where the approved requirements concern observable outcomes.

Verify intermediate states or sequences where those characteristics are themselves applicable requirements or necessary to establish the intended verification objective.

Apply the detailed success, rejection, failure, integrity and isolation requirements established in these standards.

### Assertions Concerning Rejection, Errors and Exceptions

Establish the expected unsuccessful outcome, rejection, error or exception from applicable approved requirements.

Use verification checks appropriate to the required outcome and relevant observable characteristics.

Do not represent every thrown exception as successful verification of an expected rejection or failure condition.

A test intended to verify a particular exception must distinguish that exception from materially different unexpected failures where the applicable requirements provide such a distinction.

Verify applicable exception types, semantic result classifications, diagnostic codes, error properties or other contractual characteristics where they form part of the intended verification objective.

Do not require exact exception message text, stack traces or incidental error representations unless those characteristics are applicable approved requirements.

Restrict exception verification to the relevant operation or execution scope sufficiently to avoid inadvertently accepting exceptions caused by unrelated preparation, assertion or cleanup behavior.

Do not suppress unexpected exceptions or promise rejections solely to allow a test to complete successfully.

Ensure that a test expecting a required exception or rejection fails when the expected behavior does not occur.

Verify asynchronous rejection and failure behavior using applicable approved completion and observation mechanisms.

Distinguish an expected unsuccessful product outcome from an unsuccessful verification result.

Apply the approved product and technical contracts when determining the required form of unsuccessful behavior.

These requirements do not establish a product-specific error hierarchy, exception model, diagnostic format or failure classification.

### Interaction and Structural Assertions

Prefer verification of observable behavior, applicable contracts and required outcomes over assertions about incidental internal collaborator interactions.

Verify collaborator interactions where the interaction itself is an applicable requirement or necessary to establish a meaningful verification objective.

Applicable interaction verification may concern required communication, prohibited calls, resource release, authority boundaries, necessary ordering, duplication prevention or other externally relevant effects.

Do not require exact collaborator call counts, argument representations or invocation sequences unless they materially contribute to the intended verification objective.

Avoid tests that depend on private implementation details solely because those details are available through a test double, instrumentation mechanism or structural observation.

Preserve legitimate implementation flexibility when the approved observable behavior and technical constraints remain unchanged.

Use structural assertions where they evaluate applicable approved architectural, dependency, interface, encapsulation or resource requirements.

Distinguish structural verification from behavioral verification.

Do not represent structural conformity as evidence of runtime behavior that has not been exercised.

Apply the applicable test double, architecture, security and requirements traceability provisions.

### Representative, Parameterized and Generated Scenarios

Use representative test scenarios and applicable test design techniques according to the requirements, risks, input conditions and behavior being verified.

Related scenarios may be expressed as separate test cases, parameterized cases, data-driven cases, controlled generated inputs or another appropriate verification arrangement.

Select the arrangement according to clarity, diagnostic usefulness, scenario independence, execution behavior and maintainability.

Prefer grouping scenarios that share a genuinely cohesive verification objective and materially equivalent preparation and observation requirements.

Do not force unrelated scenarios into a single parameterized structure solely to reduce duplicated source text.

Establish independently justified expected results for the applicable scenarios.

Do not calculate scenario expectations using the same unverified implementation logic exercised by the corresponding tests.

Maintain sufficient identification of individual scenarios and applicable reproduction conditions.

Ensure that failure information identifies the relevant scenario or condition sufficiently to support investigation.

Assess whether the selected grouping could prevent other relevant scenarios from being exercised after a failure.

Where independent scenario execution or reporting is material to the verification requirements, use an arrangement that preserves the required independence and evidence.

Do not represent scenarios that were not reached or executed as successfully verified.

Use representative conditions, boundary values, relevant input partitions, state transitions, meaningful combinations and independently established invariants where appropriate.

Do not introduce unapproved generators, property-testing frameworks, modeling languages or execution technologies solely to implement a test design technique.

Apply detailed coverage, boundary, determinism, evidence and resource management requirements.

### Test Logic and Supporting Calculations

Prefer straightforward test implementations whose verification behavior can be readily understood and reviewed.

Minimize unnecessary conditional logic, branching, iteration and complex computation within test cases.

Use control flow where it provides a meaningful and justified verification responsibility, including representative scenario iteration, controlled workflows, independently established reference calculations and appropriate resource management.

Do not use test logic that conditionally bypasses required assertions or verification activities without accurately identifying the applicable outcome and limitation.

Ensure that each applicable verification scenario reaches its required observations and checks.

Do not allow an empty scenario collection, skipped iteration or unexecuted conditional branch to produce misleading evidence of successful verification.

Use explicit scenario definitions and independently established expected results where they provide a simpler and more reliable verification basis.

Where calculations, algorithms or reference implementations are necessary to establish expected results, assess their independence, correctness and applicability.

Verify material supporting logic where defects could undermine the validity of associated verification.

Do not reproduce production implementation complexity within tests solely to establish matching results.

Do not treat a reference calculation as correct merely because it uses a different implementation structure or resides in a test support module.

Prefer independently reviewable verification logic over unnecessary generalized testing mechanisms.

### Test Helpers and Abstraction

Introduce test helpers, fixture factories, supporting functions, assertion helpers and reusable test structures where they provide a clear verification, readability or maintenance benefit.

Prefer abstractions based on meaningful shared verification responsibilities rather than superficial source similarity.

Keep material test conditions, exercised behavior and expected outcomes sufficiently visible or understandable within the test implementation and its applicable supporting resources.

Do not hide important verification assumptions or behavior behind unnecessary abstraction, implicit configuration or complex support mechanisms.

Use shared setup and helper resources where they establish genuinely common conditions without compromising applicable test independence, state ownership or diagnostic clarity.

Prefer explicit test-specific setup where shared setup would obscure material scenario differences or introduce unnecessary coupling.

A small amount of straightforward repetition may be preferable to an abstraction that materially reduces test readability or independence.

Do not require elimination of all repeated test source text.

Avoid unnecessary duplication of authoritative expected values, shared reference data or independently maintained support behavior where such duplication creates material consistency or maintenance risks.

Maintain appropriate boundaries between test helpers, test implementations, production implementation and approved verification infrastructure.

Do not introduce speculative test frameworks, generalized extension mechanisms, custom assertion systems or additional dependencies solely to avoid ordinary test repetition.

Apply the Coding Standards and applicable source documentation requirements to independently meaningful test support declarations.

Verify material helper behavior where incorrect helper logic could conceal failures, establish incorrect expectations or compromise associated verification.

### Readability and Diagnostic Usefulness

Maintain test implementations that communicate their intended verification objectives, relevant conditions and expected behavior clearly.

Apply the approved naming, formatting, source documentation and resource organization requirements.

Prefer descriptive test names, meaningful identifiers, straightforward control flow and understandable assertion expressions.

Use appropriate comments to explain non-obvious expectations, unusual setup, significant verification rationale, specialized representations and relevant limitations.

Do not rely on comments or descriptive names as substitutes for assertions that actually evaluate the stated behavior.

Prefer assertion and scenario arrangements that provide sufficient information to identify the relevant failed expectation.

Where an assertion combines several independent conditions, assess whether separate assertions or more expressive verification mechanisms would materially improve diagnosis.

Include contextual assertion descriptions or supporting diagnostic information where the ordinary verification result would otherwise be ambiguous.

Do not require redundant assertion messages where the applicable execution mechanism already provides sufficient identification and diagnostic information.

Preserve applicable information protection requirements when including inputs, expected values, actual values, diagnostic messages or supporting context in failure output.

Do not expose credentials, confidential information, private content or other unauthorized material through test diagnostics.

Do not introduce unauthorized operational logging or public error-reporting behavior into production implementation solely to improve test diagnostics.

Apply the detailed test execution, failure reporting and verification evidence requirements established in these standards.

### Verification Integrity and Test Review

Review test implementations according to their actual verification responsibilities and applicable approved requirements.

Assess whether:

- The test establishes the intended conditions.
- The relevant test subject is actually exercised.
- Expected results are appropriately independent and justified.
- Assertions evaluate the required observable behavior.
- Relevant incorrect behavior would produce unsuccessful verification.
- Applicable state, resource and side-effect requirements are addressed.
- Scenario identification and failure information are sufficiently meaningful.
- Supporting resources and calculations preserve verification integrity.
- Test organization, abstraction and implementation remain maintainable.
- Applicable isolation, security, portability and execution requirements are satisfied.

Review material test design and assertion behavior rather than relying solely on successful test execution, source conformity or numerical coverage information.

Where uncertainty exists about whether a test can detect relevant incorrect behavior, assess an appropriate controlled verification of the test's effectiveness.

Such assessment may include reasoning against representative incorrect outcomes, reviewing assertion behavior, exercising an approved synthetic negative control or another authorized verification approach.

Do not require intentional modification of production implementation, mutation-testing infrastructure or a separate negative-control execution for every test case.

Do not introduce unauthorized production changes solely to demonstrate that a test can fail.

Do not weaken assertions, suppress failures, remove meaningful scenarios or change expected results solely to obtain favorable verification results.

Correct inaccurate expectations, unreliable supporting logic and inappropriate verification conditions according to applicable approved requirements.

Obtain applicable approval before changing verification behavior in ways that materially alter underlying requirements or approved verification obligations.

Apply equivalent substantive review requirements to human-authored, AI-assisted and authorized AI-generated tests.

Preserve the distinction between review of test design, verification of test supporting behavior, actual test execution and verification of production behavior.

Maintain relevant verification resources as approved requirements and implementation responsibilities evolve.

Follow applicable coverage, execution, reporting, maintenance, review, exception and completion requirements.

Establish framework-specific test declarations, assertion interfaces, execution controls and automated test quality mechanisms only through their applicable separately approved decisions.

## Related Documentation

- [Authoritative entry point](../TESTING_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../TESTING_STANDARDS.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
