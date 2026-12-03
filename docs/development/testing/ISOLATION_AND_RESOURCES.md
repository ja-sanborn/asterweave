# Testing Standards — Test Isolation and Resources

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Isolation, State and Resource Ownership](#test-isolation-state-and-resource-ownership)
  - [Isolation Principles](#isolation-principles)
  - [Test Case Independence](#test-case-independence)
  - [Mutable Test State](#mutable-test-state)
  - [Shared Immutable and Read-Only Resources](#shared-immutable-and-read-only-resources)
  - [Controlled Sharing of Stateful Resources](#controlled-sharing-of-stateful-resources)
  - [Module State and Global Environment Boundaries](#module-state-and-global-environment-boundaries)
  - [Test Resource Ownership](#test-resource-ownership)
  - [Test Preparation and Resource Acquisition](#test-preparation-and-resource-acquisition)
  - [Cleanup, Restoration and Disposal](#cleanup-restoration-and-disposal)
  - [Cleanup Failures and Verification Integrity](#cleanup-failures-and-verification-integrity)
  - [Asynchronous Activity and Concurrent Execution](#asynchronous-activity-and-concurrent-execution)
  - [Filesystem, Storage and External Resource Isolation](#filesystem-storage-and-external-resource-isolation)
  - [Verification of Product Isolation and Ownership](#verification-of-product-isolation-and-ownership)
  - [Isolation Review and Maintenance](#isolation-review-and-maintenance)

## Test Isolation, State and Resource Ownership

### Isolation Principles

Design testing and supporting verification activities to preserve appropriate independence, controlled state, resource ownership and reliable execution conditions.

Distinguish isolation of verification activities from verification of isolation requirements established for the implementation being tested.

Test isolation concerns preventing unintended interference between test cases, test executions, supporting resources and applicable execution environments.

Product isolation verification concerns evaluating applicable approved requirements for independence, ownership, access boundaries and prevention of unintended interference within the implementation being tested.

Establish both forms of isolation where applicable to the intended verification responsibilities.

Do not assume that isolated test execution independently establishes correct isolation within the implementation being verified.

Do not assume that successful product isolation tests establish independence of the complete verification environment.

Select isolation approaches according to the applicable requirements, mutable state, shared resources, execution conditions, ownership boundaries and potential consequences of interference.

Prefer straightforward and maintainable isolation mechanisms appropriate to the actual verification responsibilities.

Do not introduce unnecessary execution infrastructure, process boundaries, resource duplication or architectural complexity solely to impose a universal isolation mechanism.

Apply the approved Coding Standards, security requirements, test design requirements and applicable technical contracts.

### Test Case Independence

Maintain independent test cases according to their applicable verification objectives and execution responsibilities.

An independent test case must not rely on another independent test case having executed previously, completed successfully, changed shared state or left supporting resources in a particular condition.

Establish the conditions required by each test case through its applicable preparation and supporting resources.

Do not rely on incidental test execution order to establish valid test conditions or successful verification outcomes.

Do not use one test case as an undocumented setup procedure for another independent test case.

Do not require contributors to execute unrelated tests merely to establish the conditions necessary for an independent test case.

Preserve appropriate independence between repeated executions of the same test.

A previous test execution must not unintentionally alter the conditions or expected results of a subsequent execution.

Maintain independence regardless of whether tests execute individually, within a suite, as part of a broader verification activity or through an approved concurrent execution mechanism.

Recognize applicable suite-level, environment-level and infrastructure-level preparation responsibilities where they establish legitimate shared execution conditions without creating unintended dependencies between independent test cases.

A test may require applicable approved environment preparation, fixture availability or supporting infrastructure.

Such requirements must be distinguishable from unintended dependencies on the outcomes or residual state of other test cases.

Multi-stage workflows, lifecycle scenarios and ordered operation sequences may be verified within a cohesive test case or explicitly coordinated verification scenario.

Preserve and communicate intentional relationships between stages where the applicable verification objective depends on their sequence or shared state.

Do not represent dependent stages of a coordinated scenario as independently verified test cases when their execution conditions depend on preceding stages.

Apply the applicable test design, repeatability, execution and verification evidence requirements.

### Mutable Test State

Establish clear ownership of mutable state used by test implementations and supporting verification resources.

Prefer newly constructed mutable state for independent test cases where the verification activity may modify, retain or otherwise affect that state.

Mutable test state may include:

- Production implementation instances.
- Synthetic input objects and collections.
- Parsed or constructed fixture data.
- Test doubles and controlled collaborators.
- Supporting reference values and expected-result representations.
- Test-specific counters, observations and recorded interactions.
- Temporary files, storage records and environment resources.
- Other mutable resources relevant to verification.

Ensure that test-specific mutation does not unintentionally affect other independent verification activities.

Do not establish shared mutable test state solely to reduce ordinary setup repetition or avoid appropriate resource construction.

Do not assume that creating a new variable, constant binding, object wrapper or shallow copy establishes independent mutable state.

Assess nested references, collection contents, closures, module-level values, callbacks and other relationships that may retain or share mutable state.

Use suitable construction, copying, resetting, isolation or ownership mechanisms according to the actual state representation and verification requirements.

Do not establish a universal mandatory deep-copy, serialization, freezing or state-reset mechanism for all verification resources.

Where an existing mutable resource is intentionally reused, establish sufficient evidence that the reuse preserves the required initial conditions, ownership boundaries and test independence.

Resetting a resource must address all material state, retained references, collaborators and side effects relevant to the intended verification objective.

Do not assume that invoking a reset operation establishes complete isolation without assessing its applicable behavior.

Prefer independent construction where reuse or resetting would introduce unnecessary complexity, uncertainty or verification risk.

Apply approved JavaScript reference semantics, source ownership, lifecycle and integrity requirements.

### Shared Immutable and Read-Only Resources

Permit sharing of resources whose relevant characteristics can be preserved without introducing unintended interference between verification activities.

Such resources may include primitive constants, appropriately immutable reference data, maintained read-only fixture files, approved static representations and other suitable resources.

Establish the applicable immutability or read-only access characteristics according to the actual representation and execution conditions.

Do not infer runtime immutability solely from a constant binding, source annotation, naming convention, shallow object freeze or stated read-only intention.

Account for nested object references, mutable collection contents, accessor behavior, externally managed resources and other characteristics that may permit relevant modification.

Distinguish the maintained fixture representation from mutable runtime objects constructed or parsed from that representation.

A maintained read-only fixture may be shared while the corresponding mutable runtime values are constructed independently for applicable test cases.

Do not expose shared reference resources to uncontrolled mutation by the test subject or supporting verification mechanisms.

Where shared resources are retained for efficiency, ensure that their sharing does not compromise the independence of expected results or actual observations.

Assess the continued suitability of shared resources when their representation, usage, dependencies or associated verification requirements materially change.

Apply the relevant fixture, data preservation, licensing, security and resource management requirements.

### Controlled Sharing of Stateful Resources

Share stateful verification resources only where their actual responsibilities, acquisition costs, operational constraints or applicable verification objectives provide meaningful justification.

Establish clear ownership, permitted access, initialization, state management, synchronization where applicable, restoration and release responsibilities for shared stateful resources.

Maintain appropriate separation of test-specific mutable data and observations within shared environments.

Establish the conditions necessary for each applicable test or coordinated scenario without relying on unintended residual state.

Assess whether failure, interruption or incomplete cleanup could affect subsequent verification activities.

Provide appropriate isolation or recovery mechanisms where shared resource contamination could undermine later verification.

Do not use shared stateful resources where their ownership, behavior or restoration cannot be controlled sufficiently for the intended verification requirements.

Do not assume that sequential execution alone makes shared mutable state reliable.

Do not assume that an approved shared environment establishes independence of every resource used within that environment.

Communicate material shared-resource assumptions, execution constraints and verification limitations through applicable documentation and development records.

Prefer independently owned state where the cost and complexity of controlled sharing would outweigh its benefit.

Controlled sharing does not establish approval of resource pools, centralized state services, containers, databases, concurrency frameworks or other infrastructure technologies.

### Module State and Global Environment Boundaries

Avoid unintended test dependencies on module-level mutable state, global values, process-level configuration, import-time side effects and other shared execution-environment characteristics.

Account for applicable ECMAScript module evaluation behavior, retained module state, live bindings and runtime-specific module loading responsibilities.

Do not assume that repeatedly importing a module creates independently initialized module state.

Do not assume that a test runner, process boundary or module discovery mechanism provides a particular isolation guarantee without appropriate evidence.

Prefer verification through intended interfaces and explicit controlled dependencies rather than modification of unrelated global facilities.

Do not introduce ordinary test implementations that modify native prototypes, globally replace language facilities or leave shared execution-environment behavior altered.

Where an applicable approved verification objective specifically requires exercising unusual global, prototype, module-loading or environmental behavior, establish appropriate authorization and a sufficiently isolated verification environment.

Such specialized verification must not compromise other tests, production resources, contributor environments or applicable repository and information protection boundaries.

Use controlled environment substitution only where justified by the intended verification responsibility and applicable approved testing mechanisms.

Establish the applicable scope, original conditions, affected resources and restoration obligations before performing a material environment modification.

Restore affected shared environment state reliably where restoration is applicable.

Where reliable restoration cannot be established, use an appropriately isolated and disposable verification environment or another approved approach.

Do not proceed with dependent verification activities where environmental integrity remains uncertain.

Do not introduce production testing backdoors, unrestricted state-reset interfaces or unauthorized module-loading mechanisms solely to establish test isolation.

Apply applicable test double, security, execution environment and technical approval requirements.

### Test Resource Ownership

Establish understandable ownership and lifecycle responsibilities for resources acquired, created, retained, borrowed, modified or shared during verification.

Identify which verification activity or supporting resource is responsible for initialization, access, mutation, release, restoration and applicable disposal.

Distinguish resources owned by an individual test case, a coordinated scenario, a suite, an approved verification environment or another established resource owner.

Do not assume ownership of a resource solely because it is accessible from a test implementation.

Do not modify, release, delete or otherwise interfere with externally owned resources without appropriate authority and applicable verification requirements.

Apply the appropriate ownership boundaries to production instances, fixtures, test doubles, temporary resources, environment configuration and supporting infrastructure.

Maintain test-specific resource identifiers or locations where necessary to avoid collisions, accidental interference or unauthorized access.

Preserve sufficient identification of acquired resources to support appropriate cleanup and failure diagnosis.

Prefer local, bounded resource ownership where it provides meaningful clarity and isolation.

Avoid retaining resources beyond their applicable verification responsibilities without a demonstrated requirement.

Do not introduce unnecessary persistent state, background execution, resource acquisition or shared lifecycle mechanisms solely for test convenience.

Apply the Coding Standards, security requirements and applicable resource management provisions.

### Test Preparation and Resource Acquisition

Prepare verification resources according to their applicable ownership, initial-state and execution requirements.

Establish relevant resource conditions before exercising the intended test subject.

Assess resource acquisition and preparation failure paths where incomplete initialization could leave acquired resources, modified state or environmental changes behind.

Ensure that responsibility for cleanup or restoration is established when resources are acquired or material environmental changes are performed.

Account for partial preparation and acquisition failures.

Do not assume that all preparation activities completed successfully merely because some required resources were acquired.

A test whose necessary preparation fails must not be represented as successfully verifying its intended production behavior.

Avoid unnecessary resource acquisition before it is required for the applicable verification activity.

Prefer preparation mechanisms that make significant ownership and lifecycle responsibilities apparent.

Shared preparation and setup mechanisms may be used where their responsibilities are cohesive and their behavior preserves applicable test independence.

Do not hide material scenario conditions, ownership changes or cleanup responsibilities behind unrelated support abstractions.

Apply the applicable test design, fixture, test double, execution and failure reporting requirements.

### Cleanup, Restoration and Disposal

Release, restore or dispose of verification resources according to their applicable ownership, lifecycle and execution requirements.

Perform applicable cleanup after successful verification, assertion failure, unexpected operation failure, partial setup failure and other relevant execution outcomes.

Design cleanup arrangements so that ordinary assertion failures or operation exceptions do not inadvertently bypass required cleanup.

Use appropriate approved language facilities and execution mechanisms to establish reliable cleanup responsibilities.

Account for resource acquisition, initialization and release ordering where dependencies between resources affect correct cleanup.

Preserve appropriate cleanup responsibilities when multiple resources have been acquired.

A cleanup failure affecting one resource must not unnecessarily prevent applicable cleanup of other independently releasable resources.

Restore intentionally modified shared state and environment configuration where restoration is required.

Release applicable file handles, temporary resources, subscriptions, timers, controlled collaborators, asynchronous tasks and other resources according to their established responsibilities.

Do not rely solely on garbage collection timing, eventual process termination or implicit environment resets to satisfy an applicable explicit cleanup obligation.

Do not introduce a mandatory universal production disposal interface solely to facilitate verification cleanup.

Where cleanup mechanisms depend on approved infrastructure or execution-environment guarantees, verify the applicability of those guarantees.

Where abrupt termination or another interruption prevents ordinary cleanup, apply appropriate approved containment, recovery or environmental disposal mechanisms according to the applicable risks and resource responsibilities.

Do not assume that every interruption can be handled by ordinary language-level cleanup facilities.

Distinguish intentional preservation of approved diagnostic artifacts from unintended retention of verification resources.

Do not retain private data, credentials, unauthorized content or excluded transient artifacts contrary to applicable project requirements.

### Cleanup Failures and Verification Integrity

Treat material cleanup failures, incomplete restoration and unintended resource retention as verification findings.

Do not suppress cleanup failures solely to produce favorable test results.

Preserve meaningful information concerning the original verification outcome and applicable cleanup failures where both occur.

Do not allow an unrelated cleanup exception to conceal the original failure without appropriate diagnostic information.

Assess whether an unsuccessful cleanup operation invalidates the intended verification result, compromises subsequent verification conditions or introduces an operational or security risk.

Report material cleanup failures and limitations according to the applicable verification evidence requirements.

A successful behavioral assertion does not independently establish successful resource cleanup.

Distinguish successful verification of an intended behavior from incomplete or unsuccessful resource management where the available evidence supports that distinction.

Do not represent the complete verification activity as successful when a required cleanup or restoration obligation remains unsatisfied.

Stop affected verification activities where environmental contamination, ownership uncertainty or integrity failures prevent reliable continuation.

Resume affected verification only after applicable conditions have been restored or an appropriately independent environment has been established.

Do not automatically classify all unrelated tests as failed solely because another activity experienced a cleanup failure.

Assess actual dependencies, affected resources, execution conditions and available evidence.

Follow the authoritative verification result classifications, limitation reporting and completion requirements established in the Issue Management standard.

### Asynchronous Activity and Concurrent Execution

Maintain clear ownership of asynchronous operations initiated or controlled by verification activities.

Observe applicable completion, rejection, cancellation and resource release according to the approved execution requirements.

Do not allow unobserved asynchronous activity to continue unintentionally beyond the verification responsibility that established it.

Account for timers, queued operations, event subscriptions, callbacks and other deferred activity that may affect test state or subsequent verification.

Do not assume that a failed assertion, rejected promise, timeout or completed test automatically cancels underlying asynchronous activity.

Use appropriate approved mechanisms to complete, cancel, contain or otherwise manage asynchronous activity according to its actual lifecycle responsibilities.

Verify relevant completion and cleanup conditions where outstanding activity could compromise test independence or intended evidence.

Concurrent execution may be used where applicable test independence, resource ownership, environment constraints and execution mechanisms support reliable verification.

Do not require every test to support concurrent execution where the applicable verification responsibilities legitimately require controlled sequential or exclusive execution.

Establish and communicate material execution restrictions required by shared resources, environment modifications or specialized verification conditions.

Do not use sequential execution solely to conceal an unintended dependency between otherwise independent test cases.

Avoid uncontrolled resource competition and unintended concurrent access to shared mutable state.

Assess the effect of execution concurrency on applicable verification resources, diagnostics, reproducibility and failure handling.

Do not infer approval of a particular concurrent execution model, worker mechanism, process-isolation strategy or runner configuration through these standards.

Establish specific concurrency controls and infrastructure mechanisms through their applicable separately approved decisions.

### Filesystem, Storage and External Resource Isolation

Where applicable verification activities use filesystem, storage, network, operating-system or other external resources, establish appropriate resource ownership and execution boundaries.

Use external resources only where their use is relevant to applicable approved verification responsibilities.

Distinguish verification-owned resources from production, personal, unrelated project and externally managed resources.

Use controlled test-specific data, locations, identities or other suitable isolation mechanisms where applicable.

Prevent unintended modifications to maintained fixtures, production resources, unrelated repository files, contributor configuration and existing user data.

Do not perform destructive verification operations against resources whose ownership and intended verification purpose have not been established.

Do not use actual credentials, private content, unauthorized data or live production resources merely to simplify verification setup.

Preserve applicable path, authority, validation and security boundaries when constructing temporary resources or exercising specialized resource conditions.

Restrict cleanup operations to resources that the applicable verification activity is authorized to release, restore or remove.

Do not allow malformed test paths, identifiers or resource representations to cause uncontrolled access or deletion outside approved verification boundaries.

Prefer controlled and repeatable local or appropriately isolated resources where external interaction is not itself an applicable verification objective.

Where actual external integration is required, use an appropriate authorized environment and accurately identify its responsibilities, dependencies and limitations.

Do not represent testing against an isolated substitute as successful verification of an external integration that was not exercised.

Apply approved platform-independence requirements to the implementation being tested.

Test-specific use of external resources does not authorize introducing external resource dependencies into platform-independent production components.

Establish actual storage mechanisms, external testing environments, temporary resource conventions and infrastructure configuration through their applicable approved decisions.

### Verification of Product Isolation and Ownership

Verify product isolation, ownership and resource lifecycle requirements where they are established by applicable approved requirements, architecture documentation or technical contracts.

Establish independently controlled subjects, state, collaborators or resources sufficient to evaluate the intended isolation behavior.

Applicable verification objectives may include:

- Independence of separately constructed implementation instances.
- Independence of mutable state associated with different subjects or operations.
- Preservation of externally owned inputs and resources.
- Prevention of unintended writable reference exposure.
- Applicable authorization and resource ownership boundaries.
- Prevention of unintended cross-instance effects.
- Required state preservation following rejection or failure.
- Appropriate lifecycle, release and restoration behavior.
- Applicable independence of configuration, supporting resources or execution contexts.

Select representative interactions and observable effects according to the actual approved isolation requirements.

Where independent instances are required, verify applicable behavior that could reveal unintended shared state or retained references.

Do not assume that successfully constructing multiple instances establishes independent behavior.

Do not assume that distinct outer object identities establish independence of all relevant nested state or resources.

Exercise meaningful changes, observations or access attempts where they are necessary to demonstrate the applicable independence or ownership requirement.

Verify relevant unaffected state and required preservation behavior where an operation must not influence another independently owned subject.

Verify required resource access and ownership restrictions using appropriate approved interfaces and authorized adverse conditions.

Do not establish unapproved state representations, transaction architectures, authority mechanisms, snapshot contracts, persistence models or lifecycle interfaces through product isolation testing conventions.

Apply the actual approved product requirements when determining which isolation, state and ownership properties must be verified.

### Isolation Review and Maintenance

Review test implementations and supporting verification resources for applicable isolation, ownership and lifecycle requirements.

Assess whether:

- Independent tests establish their own required conditions.
- Relevant mutable state is independently constructed or appropriately controlled.
- Shared resources have justified and understandable ownership.
- Expected results and retained baselines remain independent of relevant mutations.
- Module and global state dependencies are appropriately controlled.
- Applicable resources are released, restored or otherwise managed reliably.
- Preparation, operation and assertion failures do not bypass required cleanup.
- Asynchronous activity and concurrent execution preserve applicable independence.
- External resources remain within authorized verification boundaries.
- Product isolation assertions evaluate the applicable approved requirements.

Where material isolation uncertainty exists, assess appropriate complementary verification.

Such verification may include independent execution, repeated execution, controlled execution-order variation, resource ownership inspection, deliberate adverse conditions or other authorized verification approaches.

Do not require a particular isolation-testing tool, execution-order randomization mechanism or concurrent execution procedure solely through these standards.

Do not treat successful isolated execution as sufficient evidence that a test cannot interfere with other tests.

Do not treat successful suite execution as sufficient evidence that every test can execute independently.

Review affected verification resources when implementation state, resource ownership, module initialization, execution environments, shared dependencies or test infrastructure materially change.

Correct isolation and ownership defects within applicable authorized development scope.

Disclose material interference risks, incomplete cleanup, environmental contamination and other limitations affecting verification reliability.

Obtain applicable approval before introducing material changes to isolation mechanisms, shared environment responsibilities, specialized verification conventions or mandatory requirements.

Follow the applicable test maintenance, execution, evidence, security, exception and completion requirements.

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
