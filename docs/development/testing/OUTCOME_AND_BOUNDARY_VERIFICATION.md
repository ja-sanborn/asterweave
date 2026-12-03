# Testing Standards — Outcome and Boundary Verification

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Success, Rejection, Failure and Boundary Verification](#success-rejection-failure-and-boundary-verification)
  - [Outcome Verification Principles](#outcome-verification-principles)
  - [Successful Behavior](#successful-behavior)
  - [Expected Unsuccessful Behavior](#expected-unsuccessful-behavior)
  - [Rejection and Prevention of Prohibited Operations](#rejection-and-prevention-of-prohibited-operations)
  - [Invalid Input and Negative Conditions](#invalid-input-and-negative-conditions)
  - [Validation Dependencies and Findings](#validation-dependencies-and-findings)
  - [Unexpected Execution Failures](#unexpected-execution-failures)
  - [Programming Errors and External Failures](#programming-errors-and-external-failures)
  - [State Changes, Preservation and Invariants](#state-changes-preservation-and-invariants)
  - [Atomicity and Partial Effects](#atomicity-and-partial-effects)
  - [Boundary Identification and Representative Conditions](#boundary-identification-and-representative-conditions)
  - [Numeric and Arithmetic Verification](#numeric-and-arithmetic-verification)
  - [Lifecycle, Transition and Repeated Operation Verification](#lifecycle-transition-and-repeated-operation-verification)
  - [Combined Conditions and Interaction Effects](#combined-conditions-and-interaction-effects)
  - [Failure and Boundary Review](#failure-and-boundary-review)

## Success, Rejection, Failure and Boundary Verification

### Outcome Verification Principles

Verify successful behavior, expected unsuccessful behavior, rejection, invalid conditions, unexpected failures and applicable boundary conditions according to approved requirements.

Establish expected outcomes from the applicable product requirements, technical contracts, execution conditions and independently justified verification expectations.

Distinguish product operation outcomes from test execution outcomes and development verification classifications.

An unsuccessful product outcome may satisfy its applicable requirements and result in successful verification.

A successful product operation may result in unsuccessful verification where its observable behavior, effects or required properties violate applicable requirements.

Do not treat successful invocation, ordinary completion, an exception or an unsuccessful operation result as sufficient evidence of contractual correctness without evaluating the relevant expectations.

Preserve meaningful distinctions between invalid input, rejection, expected unsuccessful completion, unexpected execution failure, programming error and platform or dependency failure according to applicable approved requirements.

Do not impose a universal product outcome enumeration, result envelope, exception hierarchy, diagnostic representation or failure-handling mechanism through these standards.

Select verification conditions according to applicable operation responsibilities, supported behavior, trust boundaries, failure consequences, state integrity and material risks.

Apply the approved requirements traceability, assertion, isolation, determinism, security and verification evidence requirements.

### Successful Behavior

Verify successful behavior where applicable approved requirements establish supported operations, valid conditions and intended outcomes.

Establish representative valid inputs, applicable initial state, necessary collaborators and relevant execution conditions.

Exercise the intended behavior through its applicable approved verification boundary.

Verify required results, state changes, outputs, resource effects and other observable properties according to the intended verification objective.

Do not infer complete correctness from successful invocation or the presence of a successful result indicator.

Verify applicable postconditions and invariants where they form part of the governing requirements.

Verify preservation of unrelated state, externally owned resources and other unaffected properties where required.

Include representative variations of valid conditions where those variations exercise materially different responsibilities, supported paths or outcome semantics.

Do not assume that a single representative successful scenario establishes correctness for every supported input or operation condition.

Use proportionate verification of successful behavior without imposing arbitrary scenario counts or requiring redundant equivalent cases.

### Expected Unsuccessful Behavior

Verify intentionally supported unsuccessful outcomes according to their applicable approved requirements.

Distinguish an operation that completes according to its rules without achieving its intended objective from an operation that is rejected or experiences an unexpected execution failure.

Evaluate the required result, outputs, state effects, resource effects and other relevant contractual consequences of the unsuccessful outcome.

Do not assume that every unsuccessful outcome requires complete preservation of prior state.

Where approved behavior permits or requires consequences following an unsuccessful completion, verify those consequences and applicable preservation requirements.

Do not treat required unsuccessful behavior as a defect merely because its result does not indicate achievement of the operation's intended objective.

Do not accept an unexpected exception, rejection or invalid result as equivalent to an approved unsuccessful completion.

Apply the actual operation-specific contracts when determining which unsuccessful outcomes are supported and how their consequences must be verified.

### Rejection and Prevention of Prohibited Operations

Verify rejection behavior where applicable requirements establish conditions under which an operation must not proceed or must not produce particular effects.

Establish the relevant invalid, unsupported, ineligible, unauthorized or otherwise prohibited operation conditions.

Verify the required rejection outcome and applicable observable characteristics.

Verify that prohibited behavior and effects do not occur.

Where rejection must preserve state, resources, output boundaries or other relevant properties, establish appropriate independent baselines and verify their preservation.

Do not infer correct rejection solely from the absence of successful completion.

Do not infer correct state preservation solely from a rejection indicator or thrown exception.

Verify applicable rejection behavior at the responsibility boundary where the governing prerequisites, constraints or authority requirements must be evaluated.

Distinguish rejection of invalid external information from rejection of a structurally valid request that does not satisfy applicable operation conditions.

Where multiple rejection conditions may apply simultaneously, verify required precedence, independent findings or equivalent contractual behavior where established.

Do not impose a universal rejection precedence or diagnostic ordering rule where the applicable requirements permit alternatives.

Apply the detailed security, authority and integrity verification requirements where rejection protects a trust or access boundary.

### Invalid Input and Negative Conditions

Verify handling of invalid inputs and inappropriate operation conditions according to applicable approved boundaries and requirements.

Select negative scenarios that meaningfully exercise the required validation responsibilities and distinguish permitted representations from prohibited representations.

Applicable negative conditions may include:

- Missing required information.
- Explicit null or undefined values.
- Unsupported types.
- Malformed representations.
- Invalid structural relationships.
- Invalid or out-of-range values.
- Unsupported identifiers or references.
- Inconsistent combinations of otherwise valid information.
- Invalid operation or lifecycle conditions.
- Unauthorized or inappropriate access requests.
- Unsupported versions, formats or compatibility conditions.
- Other applicable invalid prerequisites.

Apply these conditions according to the actual supported representations, trust boundaries and applicable contracts.

Do not assume that every listed condition is relevant to every interface or resource.

Distinguish invalid syntax, invalid structure, invalid semantic values, invalid references, authorization failures and violated invariants where these distinctions affect required behavior.

Verify meaningful differences between omitted values, explicit null values, explicit undefined values, empty representations and supplied values where established by the applicable requirements.

Verify that implicit coercion, unintended normalization or inappropriate default substitution does not cause prohibited representations to be accepted.

Do not establish additional input restrictions solely because a particular representation is unusual or difficult to process.

Preserve intentionally invalid inputs during preparation, execution and maintenance.

Do not correct or normalize an invalid test input in a way that removes the condition being verified.

Do not introduce production support for invalid or unsupported representations solely to make negative verification easier.

Apply the approved runtime validation, fixture preservation, defensive coding and security requirements.

### Validation Dependencies and Findings

Verify applicable validation responsibilities according to the approved validation contracts and relevant dependency relationships.

Distinguish independent validation conditions from conditions whose meaningful evaluation depends on valid prerequisites.

Where applicable requirements establish collection of independent findings, exercise representative scenarios containing multiple independent invalid conditions.

Verify the required inclusion, exclusion, completeness and representation of applicable findings.

Where invalid prerequisites prevent safe or meaningful evaluation of dependent conditions, verify applicable suppression of misleading secondary findings or inappropriate dependent processing.

Do not require dependent processing to continue where its prerequisites cannot be established safely.

Do not require validation to stop after the first finding where applicable approved requirements establish continued evaluation of independent conditions.

Verify required diagnostic ordering, precedence, location information, deduplication and other diagnostic properties where established.

Avoid assertions concerning incidental message wording, internal validation sequences or diagnostic properties that are not required by the applicable contract.

Verify that validation does not produce unintended changes to inputs, protected state or unrelated resources.

Do not assume that successful parsing establishes semantic validity, reference integrity, authorization or satisfaction of applicable invariants.

Do not assume that verification of one validation layer establishes correctness of every other validation responsibility.

Establish applicable diagnostic aggregation, severity, precedence, error reporting and validation architecture through their separately approved technical contracts.

### Unexpected Execution Failures

Verify handling of unexpected execution failures where applicable approved responsibilities establish meaningful failure behavior.

Identify relevant failure conditions, responsibility boundaries, affected resources and required consequences.

Use appropriately controlled failure conditions or supporting collaborators where they provide meaningful verification of the intended failure behavior.

Applicable failure scenarios may include:

- Exceptions raised by applicable collaborators.
- Rejected asynchronous operations.
- Failure during initialization or resource acquisition.
- Failure during an otherwise supported operation.
- Failure after applicable intermediate changes have occurred.
- Invalid results received from executable collaborators.
- Failure during cleanup, release or restoration.
- Failure of applicable platform or external facilities.
- Other relevant execution failures.

Select failure conditions according to actual implementation responsibilities and approved requirements.

Do not require speculative failure injection mechanisms or architectural interfaces solely to exercise hypothetical conditions.

Verify applicable error propagation, translation, containment, state preservation, partial effects, resource handling and recovery responsibilities.

Do not treat arbitrary exceptions as equivalent where the governing requirements distinguish their types, causes, consequences or reporting behavior.

Preserve the primary failure and applicable failure context where required.

Verify material cleanup failures and restoration behavior where they affect correctness, security or resource availability.

Do not represent successful recovery or restored integrity solely from completion of a recovery operation.

Verify the relevant recovered conditions and applicable subsequent behavior where recovery is an approved responsibility.

Do not require universal recovery from unexpected failures where the applicable requirements establish termination, restricted operation or another safe disposition.

### Programming Errors and External Failures

Distinguish programming errors from expected product outcomes, invalid external information and failures originating from applicable external facilities.

Verify applicable handling of programming errors at the responsibility boundaries established by approved requirements.

Do not require internal programming defects to be translated into ordinary invalid-input results where such translation would conceal their actual nature.

Verify applicable preservation of exception causes or other required failure context when errors are wrapped or translated.

Where external collaborators may produce arbitrary thrown values, malformed results or unsupported failure representations, verify appropriate defensive handling according to the applicable contracts.

Do not assume that all externally thrown values have ordinary Error object semantics.

Verify platform and dependency failure behavior in the applicable authorized context.

Distinguish verification of simulated dependency failure from verification of actual external failure behavior.

Use controlled collaborators where they provide sufficient evidence for the intended failure-handling responsibility.

Exercise actual external integrations where the applicable requirements demand evidence of their behavior.

Do not expose internal stacks, credentials, private information or other unauthorized implementation details through public results where applicable requirements prohibit such disclosure.

Do not establish unapproved logging, error hierarchies, translation mechanisms or platform dependencies through these verification requirements.

### State Changes, Preservation and Invariants

Verify applicable state changes, preservation obligations and invariants for successful, unsuccessful, rejected and failed operations.

Establish the relevant initial conditions using appropriately independent observations, baseline values or other verification representations.

Identify which state, resources, relationships and observable effects may change and which must remain unchanged.

Compare actual state and relevant effects against independently established expectations.

Do not assume that distinct object identities establish independence or preservation of all relevant state.

Do not assume that a correct result independently establishes correct state transitions.

Verify applicable invariants after successful operations and other outcomes where the governing requirements establish their continued validity.

Verify preservation of unrelated state and resources where required.

Assess relevant derived values, retained references, authoritative data and other representations according to approved responsibilities.

Where an operation may intentionally modify selected properties, verify the required changes without imposing preservation requirements on properties that are permitted to change.

Where state preservation is required, verify all materially relevant preservation properties rather than only an incidental subset.

Do not expose internal production state or introduce unauthorized mutation interfaces solely to simplify state verification.

Apply approved ownership, encapsulation, isolation, authority and technical contract requirements.

### Atomicity and Partial Effects

Verify atomic behavior where applicable approved requirements establish that a group of changes, operations or outputs must succeed or fail as an indivisible unit.

Identify the applicable atomicity boundary and the relevant committed, observable or externally effective properties.

Establish meaningful initial conditions and independently justified expectations for completion and failure scenarios.

Verify successful completion of the required combined effects.

Verify that rejected or failed operations do not leave prohibited partial effects where atomicity is required.

Exercise representative failure conditions at materially relevant stages where they provide evidence of the required atomic behavior.

Do not infer atomicity solely from failure before meaningful work begins.

Do not infer atomicity solely from a final result indicator or the absence of an immediately apparent state change.

Verify applicable publication, output, resource and other externally observable effects where they form part of the atomicity requirement.

Where approved behavior permits partial completion, incremental commitment or externally irreversible effects, verify the actual permitted consequences and applicable failure-handling responsibilities.

Do not require rollback of effects that the governing requirements explicitly permit or that belong outside the established atomicity boundary.

Do not establish a universal transaction model, rollback mechanism, candidate-state architecture, output publication mechanism or persistence design through these standards.

Apply the actual approved operation and technical contracts when determining atomicity and partial-effect expectations.

### Boundary Identification and Representative Conditions

Identify relevant boundaries, transitions and partitions according to applicable approved requirements and implementation responsibilities.

Applicable boundaries may concern:

- Numeric ranges and precision.
- Collection sizes and capacities.
- Text lengths and supported representations.
- Presence and absence of information.
- Reference and identity validity.
- Lifecycle and state transitions.
- Resource acquisition and release.
- Version and compatibility conditions.
- Temporal and sequencing requirements.
- Access and authorization conditions.
- Other relevant operation constraints.

Select representative conditions that exercise materially different expected behavior.

Where an ordered boundary is relevant, assess conditions at the boundary and on its applicable sides.

Use the nearest meaningful representable or domain-relevant values where adjacent conditions provide meaningful evidence.

Do not assume that adding or subtracting one is appropriate for every numeric representation or domain boundary.

Do not require testing values outside a representation's meaningful or safely constructible range merely to satisfy a generic boundary convention.

Distinguish inclusive and exclusive limits according to the governing requirements.

Verify both permitted and prohibited conditions where necessary to demonstrate correct boundary handling.

Use equivalence partitioning, boundary-value selection, decision-oriented scenarios, state-transition scenarios and other appropriate test design techniques where they provide meaningful evidence.

Assess the applicability of presumed equivalent input partitions.

Do not treat representative partition coverage as proof that every input in the partition behaves correctly.

Do not impose arbitrary product limits, mandatory coverage percentages or universal boundary test counts through these conventions.

### Numeric and Arithmetic Verification

Verify applicable numeric representation, range, precision and arithmetic safety requirements.

Distinguish ordinary numeric values, finite numbers, integers, safe integers and other approved numeric representations according to the governing requirements.

Select representative valid and invalid numeric values that meaningfully distinguish the applicable requirements.

Applicable verification conditions may include:

- Zero and signed-zero representations.
- Positive and negative values.
- Fractional values.
- Non-finite values.
- Minimum and maximum supported values.
- Values adjacent to applicable boundaries.
- Values outside applicable safe-integer ranges.
- Numeric-looking values of unsupported types.
- Arithmetic results outside applicable precision or range constraints.
- Other relevant numeric conditions.

Apply these conditions only where they are meaningful to the intended verification objective.

Do not assume that every numeric requirement concerns integers or safe integers.

Verify applicable arithmetic preconditions, intermediate values and resulting representations where violations could compromise required behavior.

Include conditions where individually permitted operands may produce an unsupported result.

Do not rely solely on verification of operand validity to establish arithmetic safety.

Verify that prohibited overflow, rounding, truncation, wrapping, coercion or other unintended numeric behavior does not result in accepted invalid state or incorrect output.

Establish independently justified expectations using suitable numeric representations and comparison semantics.

Do not derive expected arithmetic results through the same unsafe or unverified calculations being exercised.

Use approximate comparison only where the applicable requirements justify it.

Do not introduce arbitrary numeric limits or tolerances solely to facilitate testing.

Apply approved ECMAScript numeric semantics, Coding Standards and applicable technical contracts.

### Lifecycle, Transition and Repeated Operation Verification

Verify applicable lifecycle and state-transition requirements according to approved responsibilities.

Establish meaningful initial states, permitted operations, relevant conditions and independently justified expected transitions.

Exercise supported transitions and prohibited transitions where they are relevant to the verification objective.

Verify the required resulting state, operation outcome, effects and invariants.

Where the governing requirements distinguish valid operations according to lifecycle or state conditions, exercise representative variations of those conditions.

Verify repeated operations, terminal conditions, initialization restrictions and applicable recovery transitions where established by approved requirements.

Do not infer that an operation is idempotent, reversible, repeatable or valid after termination unless the applicable requirements establish that behavior.

Verify applicable repeated or duplicate request behavior without introducing unapproved deduplication, replay protection or lifecycle requirements.

Use representative operation sequences where individual isolated operations would not sufficiently establish the required transition behavior.

Preserve the distinction between a coordinated state-transition scenario and unintended dependencies between independent test cases.

Do not establish a mandatory state-machine architecture, lifecycle enumeration or operation progression model through these testing conventions.

### Combined Conditions and Interaction Effects

Verify combinations of relevant conditions where their interaction may produce materially different behavior, affect precedence or compromise applicable requirements.

Identify meaningful combinations according to approved constraints, decision rules, state dependencies, trust boundaries and material risks.

Use representative decision tables, operation sequences, input combinations or other appropriate verification techniques where they improve clarity and evidence.

Include applicable combinations of valid conditions, invalid conditions, boundary values and interacting responsibilities.

Do not assume that successful verification of each condition independently establishes correct behavior when those conditions occur together.

Do not require exhaustive Cartesian combinations of all possible inputs and conditions without an applicable justified requirement.

Assess combinations according to the likelihood and consequences of incorrect behavior, relevant implementation relationships and available evidence.

Verify required handling of incompatible combinations of individually valid values.

Verify applicable interactions between multiple simultaneous invalid conditions where they affect required diagnostics, rejection precedence, processing restrictions or state integrity.

Avoid unnecessary combinations that do not exercise meaningfully different behavior or contribute relevant evidence.

Apply the detailed coverage and risk-based verification requirements established in these standards.

### Failure and Boundary Review

Review applicable test implementations and verification procedures for meaningful treatment of successful behavior, unsuccessful outcomes, rejection, invalid conditions, unexpected failures and relevant boundaries.

Assess whether:

- Expected outcomes originate from applicable approved requirements.
- Successful scenarios verify relevant results and effects.
- Expected unsuccessful outcomes remain distinct from unexpected failures.
- Rejection scenarios evaluate prohibited effects and applicable preservation requirements.
- Invalid conditions exercise the intended validation responsibilities.
- Failure scenarios reach the relevant failure conditions.
- Applicable state, invariants, atomicity and resource responsibilities are meaningfully verified.
- Boundary scenarios distinguish permitted and prohibited conditions.
- Combined conditions address material interaction risks.
- Verification remains proportionate, understandable and maintainable.

Do not claim successful verification of failure, integrity or boundary behavior solely because a test implementation includes an invalid input or expects an exception.

Identify material verification gaps, unsupported assumptions and applicable limitations.

Review affected verification resources when operation semantics, validation requirements, state responsibilities, numerical constraints, lifecycle behavior or failure-handling contracts change.

Correct inaccurate expectations and insufficient verification within applicable authorized scope.

Obtain applicable approval before introducing material changes to underlying requirements, outcome semantics, product limits, technical contracts or verification obligations.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow applicable security, execution, reporting, coverage, maintenance, exception and development completion requirements.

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
