# Testing Standards — Repeatability and Reliability

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Repeatability, Determinism and Reliability](#repeatability-determinism-and-reliability)
  - [Reliability Principles and Terminology](#reliability-principles-and-terminology)
  - [Repeatable Test Conditions](#repeatable-test-conditions)
  - [Reproduction Information](#reproduction-information)
  - [Control of Time and Temporal Conditions](#control-of-time-and-temporal-conditions)
  - [Control of Randomness and Generated Inputs](#control-of-randomness-and-generated-inputs)
  - [Verification of Intentionally Variable Behavior](#verification-of-intentionally-variable-behavior)
  - [Ordering and Sequencing](#ordering-and-sequencing)
  - [Asynchronous Completion and Scheduling](#asynchronous-completion-and-scheduling)
  - [Environment and External Dependency Variability](#environment-and-external-dependency-variability)
  - [Verification of Product Determinism](#verification-of-product-determinism)
  - [Repeated and Varied Verification](#repeated-and-varied-verification)
  - [Intermittent Failures and Reliability Investigation](#intermittent-failures-and-reliability-investigation)
  - [Reruns, Retries and Verification Results](#reruns-retries-and-verification-results)
  - [Reliability Findings and Completion](#reliability-findings-and-completion)
  - [Reliability Review and Maintenance](#reliability-review-and-maintenance)

## Repeatability, Determinism and Reliability

### Reliability Principles and Terminology

Design testing and supporting verification activities to provide reliable evidence under their applicable approved requirements, verification conditions and execution environments.

Use the following terminology when describing repeatability, determinism and verification reliability.

| Term | Meaning |
|---|---|
| Repeatability | Obtaining consistent verification results when materially equivalent verification conditions are re-established. |
| Reproducibility | Re-establishing relevant verification conditions sufficiently to investigate or repeat an observed verification result. |
| Determinism | Producing equivalent required observable behavior from equivalent applicable inputs, initial conditions and dependencies. |
| Verification reliability | The degree to which a verification activity consistently provides trustworthy evidence of its intended verification objective. |
| Intermittent verification failure | An unsuccessful verification outcome that occurs inconsistently across apparently equivalent or materially related verification conditions. |

These definitions establish project terminology and do not replace specialized definitions established by applicable approved technical contracts.

Distinguish reliable verification from deterministic product behavior.

Verification may reliably evaluate intentionally variable product behavior where the applicable expectations, permitted variability and verification conditions are established appropriately.

Deterministic product behavior does not independently establish the reliability of the verification activities used to evaluate it.

Establish sufficient control of relevant verification conditions to support meaningful interpretation of actual results.

Do not require identical concrete observations where applicable approved requirements permit meaningful variation.

Do not treat uncontrolled or unexplained variation as acceptable solely because a product capability is intended to involve variable behavior.

Apply the approved requirements traceability, test design, isolation, resource ownership and verification evidence requirements.

### Repeatable Test Conditions

Establish test conditions that support consistent verification of applicable approved requirements.

Identify the material inputs, initial state, supporting resources, collaborators, execution conditions and environmental characteristics that affect the intended verification objective.

Control relevant conditions according to their influence on the expected behavior and reliability of the resulting verification evidence.

Prefer explicitly established conditions over incidental values obtained from the surrounding execution environment.

Maintain appropriate independence between test cases and repeated test executions.

Preserve applicable fixture characteristics, test state, resource ownership and expected-result independence.

Do not depend on unintended state retained from previous test executions.

Do not rely on incidental execution order, resource availability, environmental configuration or other uncontrolled conditions where they materially affect the intended verification outcome.

Establish and communicate applicable prerequisites where verification legitimately depends on a particular environment, configuration or supporting resource.

Do not represent verification performed without required prerequisites as successful verification of the intended behavior.

Where materially equivalent conditions produce inconsistent results, investigate the discrepancy according to the applicable reliability and reporting requirements.

### Reproduction Information

Preserve sufficient information to identify and reproduce material verification scenarios, observed failures and relevant execution conditions.

Select reproduction information according to the actual verification activity, observed behavior, material variability and applicable evidence requirements.

Relevant information may include:

- The verified implementation revision and applicable verification resource revision.
- The affected test case, suite, procedure or verification objective.
- Applicable inputs, fixtures and initial conditions.
- Relevant action or operation sequences.
- Controlled collaborator behavior.
- Applicable runtime and execution environment information.
- Relevant configuration, locale, time zone or environmental conditions.
- Generated scenario identifiers, recorded seeds or concrete generated inputs.
- Applicable execution order, scheduling or concurrency conditions.
- Actual observations, expected outcomes and failure information.
- Other conditions necessary to investigate or reproduce the observed result.

Do not require collection of every possible environmental characteristic for every ordinary verification activity.

Record additional reproduction information where unexplained variation, material risk, complex dependencies or maintenance needs justify doing so.

Prefer concise, actionable reproduction information sufficient to re-establish the relevant verification conditions.

Do not assume that a test name, random seed, error message or recorded implementation revision alone is sufficient to reproduce every verification failure.

Identify known limitations where exact reproduction is not currently possible.

Preserve applicable confidentiality, information protection and repository exclusion requirements when recording reproduction information.

Do not include credentials, private content, unauthorized state, sensitive environment values or other protected material merely to improve reproducibility.

Apply the detailed verification evidence, failure reporting and security requirements established in these standards.

### Control of Time and Temporal Conditions

Identify time-dependent behavior and temporal conditions that materially affect an applicable verification objective.

Distinguish calendar time, elapsed duration, scheduling behavior, logical progression, operation ordering and other applicable temporal concepts.

Use controlled temporal inputs or appropriately managed time-dependent conditions where required to establish reliable expectations.

Prefer explicitly supplied, fixed or otherwise controlled time values for verification that does not require observation of actual environmental time.

Do not make ordinary verification dependent on the current date, wall-clock time, time zone or incidental execution duration where those characteristics are unrelated to the intended verification objective.

Where time zone, locale, calendar transitions or temporal boundaries form part of an applicable approved requirement, establish representative conditions appropriate to that requirement.

Verify applicable temporal boundary behavior using independently established expectations.

Do not substitute arbitrary waiting periods for meaningful observation of required asynchronous completion, state changes or other applicable outcomes.

Where actual elapsed-time measurement or real scheduling behavior is an applicable verification objective, use appropriate approved measurement and observation mechanisms.

Account for applicable clock semantics, measurement precision, execution scheduling, resource contention and environmental limitations.

Do not assume that a wall-clock value provides a suitable monotonic duration measurement.

Do not introduce arbitrary product timing thresholds, semantic limits or execution deadlines solely to simplify verification.

Operational test timeouts and product behavior deadlines are distinct responsibilities.

Establish test execution limits, timeout mechanisms and related operational policies through their applicable approved infrastructure decisions.

Apply approved platform-independence, asynchronous execution, resource ownership and compatibility requirements.

These conventions do not establish a production clock abstraction, logical time model, scheduling architecture or mandatory timing API.

### Control of Randomness and Generated Inputs

Identify random generation, randomized selection and other variable input mechanisms that materially affect verification conditions or expected outcomes.

Prefer controlled or reproducible random inputs where verification requires specific outcomes, boundary conditions, execution paths or repeatable investigation.

Use explicitly selected values, controlled sequences, independently prepared generated inputs or appropriately reproducible generation mechanisms where they provide meaningful verification evidence.

Do not rely on an uncontrolled random source to exercise a particular required verification condition.

Do not assume that repeatedly executing a randomly generated test will necessarily exercise every materially relevant behavior.

Where reproducible generation is used, preserve sufficient information to identify and reproduce relevant generated scenarios.

A seed may provide useful reproduction information where the generation mechanism, relevant configuration, execution conditions and consumption sequence are also sufficiently established.

Do not assume that a seed independently guarantees reproduction across different generation algorithms, implementation revisions or execution environments.

Do not assume that the ordinary JavaScript random-number interface provides caller-controlled seeding or a reproducible sequence.

Prefer recording concrete generated inputs where doing so provides more reliable or accessible reproduction evidence.

Apply appropriate bounds, resource management and termination requirements to generated verification activities.

Do not introduce unbounded input generation or unnecessary execution workloads solely to increase verification volume.

Preserve applicable test isolation and expected-result independence when generating verification inputs.

Do not use the same unverified behavior to generate actual results and their expected values in ways that conceal relevant defects.

Distinguish deterministic test-data generation from the approved randomness and security requirements of the product being verified.

Do not weaken required production randomness, entropy or security properties solely to obtain convenient test reproducibility.

Do not introduce production random-number interfaces, seed formats, randomization algorithms, generation libraries or property-testing frameworks solely through these general testing conventions.

Establish applicable product randomness requirements and specific verification mechanisms through their separately approved decisions.

### Verification of Intentionally Variable Behavior

Verify intentionally variable behavior according to its applicable approved requirements.

Identify which outcomes, properties, relationships, distributions or constraints are required and which variations are permitted.

Establish independently justified verification expectations appropriate to the intended behavior.

Applicable verification approaches may include:

- Controlled examples that exercise particular required outcomes.
- Assertions concerning permitted values or ranges.
- Assertions concerning required invariants.
- Verification of applicable relationships between variable outcomes.
- Controlled verification of distinct selection or generation paths.
- Statistical assessment where an approved requirement concerns probabilistic behavior.

Select verification approaches according to the actual requirements and material risks.

Do not require a specific concrete outcome where the applicable contract permits multiple outcomes.

Do not use broad permitted-outcome assertions as substitutes for more specific verification of required selection behavior, boundary conditions or probabilities.

Do not infer correct probability distributions, independence of random events or completeness of reachable outcomes solely from successful range checks or a limited collection of observations.

Where statistical verification is required, establish an appropriate method, meaningful sample conditions, acceptance basis and interpretation of uncertainty.

Assess the possibility of incorrect acceptance and incorrect rejection when selecting statistical verification methods.

Do not introduce arbitrary statistical thresholds, confidence levels, sample counts or probabilistic acceptance criteria without applicable justification and approval.

Do not repeatedly execute an inconclusive or unsuccessful statistical verification solely until a favorable result is observed.

Identify applicable limitations and distinguish statistical evidence from deterministic proof.

Establish specific statistical, probabilistic and specialized generation requirements through their applicable approved technical decisions.

### Ordering and Sequencing

Verify ordering and sequencing where they form part of an applicable approved requirement.

Establish the expected order of relevant operations, outputs, events, diagnostics, data records or state transitions according to the governing requirements.

Use order-sensitive assertions where ordering is required.

Use appropriately order-independent assertions where the applicable requirement concerns membership, equivalence or another relationship that does not require a particular order.

Do not establish additional product ordering requirements solely because the current implementation produces a particular observable sequence.

Do not rely on incidental enumeration, insertion, discovery, filesystem or scheduling order where the relevant contract does not establish that behavior.

Account for applicable JavaScript language semantics and approved technical contracts when determining required and permitted ordering.

Where an approved ordering rule applies, verify meaningful conditions that distinguish the required rule from incidental input or implementation ordering.

Do not sort, normalize or otherwise reorder observations before comparison where doing so would conceal a required ordering violation.

Where order-independent comparison is appropriate, preserve other meaningful characteristics, including applicable multiplicity, identity, value and representation requirements.

Distinguish product operation sequencing from the execution order of independent test cases.

Apply the approved test independence, assertion precision and resource ownership requirements.

### Asynchronous Completion and Scheduling

Design asynchronous verification to observe the behavior and completion conditions required by its applicable verification objectives.

Prefer explicit completion signals, observable state transitions, applicable promise completion and appropriately controlled scheduling conditions over arbitrary delays.

Do not assume that initiating an operation, allowing a particular period to elapse or reaching an intermediate execution stage establishes successful completion.

Ensure that relevant asynchronous results, rejections, callbacks, events and side effects are observed within their applicable verification responsibilities.

Do not rely on incidental execution timing to determine whether required assertions are performed.

Where timing variation or concurrent execution forms part of the intended verification objective, exercise appropriate conditions according to the approved requirements.

Use controlled ordering, synchronization or coordination where needed to evaluate relevant interactions reliably.

Do not assume that delaying execution eliminates concurrency defects or establishes required ordering.

Distinguish an operational verification timeout from evidence of a specific product failure unless the applicable requirement establishes that relationship.

Investigate unexpected timeout behavior according to the actual execution conditions, dependencies and observed evidence.

Preserve applicable asynchronous resource ownership, cancellation, cleanup and environment integrity requirements.

Do not introduce unapproved scheduling controls, concurrency mechanisms, timeout infrastructure or execution frameworks through these standards.

### Environment and External Dependency Variability

Identify execution-environment characteristics and external dependencies that materially influence applicable verification behavior.

Relevant characteristics may include runtime versions, platform capabilities, locale, time zone, text encoding, filesystem behavior, resource availability, configuration and applicable external integrations.

Prefer controlled and appropriately repeatable environments for verification that does not require actual environmental variation.

Avoid unnecessary dependence on live external services, network availability, changing remote content, personal configuration or production data.

Use controlled collaborators or appropriately isolated resources where they provide sufficient evidence for the intended verification objective.

Do not substitute controlled collaborators for actual external integration verification where the applicable requirement requires evidence of that integration.

Where verification intentionally evaluates different environments, configurations or dependencies, identify the applicable conditions and evaluate each against its established expectations.

Do not treat differences between environments as verification failures where those differences are permitted by the applicable requirements.

Do not treat unsupported or unexplained environmental differences as acceptable solely because individual executions may otherwise succeed.

Preserve approved runtime, compatibility, portability, platform-independence and information protection requirements.

Do not infer support for unverified environments solely from successful execution in another environment.

Establish actual environment matrices, provisioning mechanisms, external-service controls and infrastructure configuration through their applicable separately approved decisions.

### Verification of Product Determinism

Verify deterministic product behavior where it is established by applicable approved product requirements, architecture documentation or technical contracts.

Identify the applicable inputs, initial conditions, dependencies, operation sequences and observable outcomes that define the required equivalence.

Establish materially equivalent relevant conditions for the compared verification scenarios.

Use independently controlled subjects or appropriately re-established initial conditions where necessary to avoid unintended state dependence.

Exercise representative operations, workflows or state transitions under the applicable equivalent conditions.

Compare the required observable behavior using assertion semantics appropriate to the governing requirements.

Relevant determinism objectives may concern:

- Returned values and semantic operation outcomes.
- State changes and required invariants.
- Diagnostic classifications and required diagnostic ordering.
- Output values, relationships and required ordering.
- Derived data and required query results.
- Applicable serialization and representation behavior.
- Required continuation behavior following an approved persistence or restoration operation.
- Other explicitly established deterministic responsibilities.

Do not infer deterministic behavior solely from one successful execution.

Do not represent matching outcomes from a limited collection of repeated executions as proof of universal determinism.

Compare complete relevant outcomes where the governing requirement establishes equivalence across multiple observable properties.

Do not require equality of unrelated identifiers, metadata, timing measurements, internal representations or other characteristics that the applicable requirements permit to differ.

Do not normalize away differences that form part of the required observable behavior.

Where determinism is required across different approved environments or versions, establish verification conditions appropriate to that compatibility requirement.

Do not establish a universal deterministic product architecture, state representation, randomization model, serialization format, persistence mechanism or cross-environment equivalence contract through these general testing conventions.

Apply the actual approved product requirements when determining which behavior must be deterministic.

### Repeated and Varied Verification

Use repeated verification or controlled variation of relevant conditions where it provides meaningful additional evidence.

Applicable approaches may include repeated execution, independent reconstruction, controlled execution-order variation, representative environment changes, varied input ordering, controlled generated scenarios and repeated operation sequences.

Select repeated and varied verification activities according to their intended objectives, relevant risks and existing evidence.

Do not require an arbitrary universal repetition count for every test or verification activity.

Establish justified execution counts, observation periods or scenario bounds where they are necessary to support a particular verification objective.

Do not infer absence of intermittent defects, resource leaks, race conditions or other reliability problems solely from a finite sequence of successful executions.

Preserve relevant differences between repeated observations and intentionally varied verification conditions.

Do not classify expected differences arising from materially different conditions as intermittent failures without considering the applicable requirements.

Record meaningful conditions and actual outcomes when repeated or varied verification reveals inconsistent behavior.

Use complementary verification where repeated execution alone cannot adequately establish the relevant requirement.

Apply the applicable coverage, resource management, execution and evidence requirements.

### Intermittent Failures and Reliability Investigation

Investigate intermittent verification failures and unexplained inconsistencies that materially affect the reliability of verification evidence.

Distinguish an observed intermittent failure from an established cause.

Do not assume that an inconsistent test result is necessarily caused by a defective test implementation.

Assess applicable possible causes, including:

- Incorrect or incomplete production behavior.
- Test design or assertion defects.
- Inadequately controlled initial conditions.
- Unintended shared state or execution-order dependencies.
- Uncontrolled time, randomization or scheduling behavior.
- Incomplete asynchronous completion or resource cleanup.
- Environment, configuration or infrastructure failures.
- External dependency variability.
- Other material changes or uncontrolled conditions.

Preserve sufficient evidence of the original observed failure and applicable reproduction conditions.

Use appropriate authorized investigation and reproduction activities to determine the affected scope, possible causes and implications for verification reliability.

Where practical, establish a reproducible verification scenario or other meaningful evidence of the underlying defect.

Do not invent a root cause where the available evidence does not establish one.

Distinguish confirmed causes, supported hypotheses, unresolved findings and limitations.

Correct confirmed test or implementation defects through applicable authorized development procedures.

Establish appropriate regression protection where a material defect has been identified and reproducible verification is practical.

Follow applicable security reporting requirements where investigation reveals a potential vulnerability or protected information.

### Reruns, Retries and Verification Results

Use reruns and retries only for legitimate verification, investigation or recovery purposes.

A rerun may support reproduction, investigation of intermittent behavior, verification after correction or evaluation of an established transient environmental failure.

Preserve the actual outcome of each material verification attempt.

Do not replace, conceal or discard an observed failure solely because a subsequent execution succeeds.

Do not repeatedly rerun a failed verification activity solely until a passing result can be reported.

A successful rerun establishes the result of that execution within its actual conditions.

It does not independently establish that the cause of an earlier failure has been identified, corrected or rendered irrelevant.

Distinguish rerunning a verification activity under equivalent conditions from performing a new verification after an applicable implementation, environment, dependency or configuration change.

Where an identified transient environmental condition justifies repeating verification, document the applicable condition, its disposition and the evidence obtained after recovery.

Assess whether earlier failures invalidate or limit later verification evidence.

Do not treat retry counts, passing reruns or aggregate success rates as substitutes for meaningful assessment of unresolved verification failures.

Do not silently exclude, disable, skip, quarantine or otherwise suppress a failing or unreliable test to obtain favorable development or verification results.

Where temporary restriction of a verification activity is justified, obtain applicable approval and record the affected requirements, reasons, risks, actual verification status and required corrective disposition.

An approved temporary restriction or exception does not convert an unperformed, incomplete or failed verification activity into a passed activity.

Follow the authoritative verification result classifications and exception requirements established in the Issue Management standard.

Establish specific automatic retry, quarantine, reporting and execution policies through their applicable separately approved infrastructure and workflow decisions.

### Reliability Findings and Completion

Assess the effect of material verification inconsistencies on applicable requirements, acceptance criteria and development completion obligations.

Preserve distinctions between product defects, test defects, execution failures, environmental failures and unresolved causes according to the available evidence.

Report actual verification results, relevant unsuccessful attempts, reproduction limitations and unresolved reliability findings.

Do not represent unresolved reliability problems as successful verification solely because a selected execution produced the expected outcome.

Do not automatically invalidate unrelated verification evidence where the identified failure does not affect its applicable conditions, dependencies or requirements.

Assess affected scope and preserve reliable evidence where its applicability can be established.

Stop or restrict affected verification activities where uncontrolled conditions, environmental contamination or resource-integrity failures prevent reliable continuation.

Restore appropriate conditions or establish an independently controlled environment before relying on affected verification.

Resolve material verification defects, gaps and limitations according to applicable approval, corrective-work and completion requirements.

Required failed, incomplete or unperformed verification must receive its applicable disposition before final acceptance and closure readiness can be established.

Preserve actual verification classifications when an applicable authorized exception is approved.

Do not introduce competing verification result classifications or independent completion criteria through reliability reporting conventions.

Apply the authoritative Issue Management and Definition of Done requirements.

### Reliability Review and Maintenance

Review applicable test implementations, supporting resources and verification procedures for repeatability, determinism and reliability.

Assess whether:

- Material verification conditions are established and appropriately controlled.
- Relevant failures can be meaningfully investigated or reproduced.
- Expected outcomes distinguish required behavior from permitted variability.
- Time, randomization and generated inputs are appropriately managed.
- Required ordering and completion behavior are meaningfully verified.
- Environmental dependencies and limitations are understood.
- Repeated and varied verification provides appropriate evidence.
- Intermittent failures receive an evidence-based disposition.
- Reruns and retries preserve accurate verification history.
- Resource ownership, isolation and information protection remain satisfied.

Review affected verification resources when applicable requirements, implementation behavior, generation mechanisms, timing dependencies, execution environments or verification infrastructure materially change.

Assess whether previously obtained reliability and determinism evidence remains applicable to the changed conditions.

Repeat or extend verification where existing evidence no longer establishes the applicable requirements.

Preserve meaningful reproduction information, approved requirement relationships and historical verification evidence.

Correct reliability defects and maintain supporting resources within applicable authorized scope.

Obtain applicable approval before establishing materially different verification requirements, statistical acceptance criteria, infrastructure mechanisms or exceptions.

Apply equivalent substantive reliability requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow the applicable test maintenance, security, execution, reporting, exception and development completion requirements.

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
