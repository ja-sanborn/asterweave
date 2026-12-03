# Testing Standards — Coverage and Risk

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Meaningful Coverage and Risk-Based Verification](#meaningful-coverage-and-risk-based-verification)
  - [Coverage Principles](#coverage-principles)
  - [Requirements and Acceptance Coverage](#requirements-and-acceptance-coverage)
  - [Behavioral Coverage](#behavioral-coverage)
  - [Contract and Interface Coverage](#contract-and-interface-coverage)
  - [Risk-Based Verification Principles](#risk-based-verification-principles)
  - [Verification Prioritization and Depth](#verification-prioritization-and-depth)
  - [Representative Conditions and Input Coverage](#representative-conditions-and-input-coverage)
  - [Combination and State-Transition Coverage](#combination-and-state-transition-coverage)
  - [Structural Coverage](#structural-coverage)
  - [Quantitative Coverage Measurements](#quantitative-coverage-measurements)
  - [Coverage Targets and Automated Enforcement](#coverage-targets-and-automated-enforcement)
  - [Coverage Scope and Exclusions](#coverage-scope-and-exclusions)
  - [Complementary Verification Coverage](#complementary-verification-coverage)
  - [Security and Integrity Coverage](#security-and-integrity-coverage)
  - [Coverage Gap Identification and Disposition](#coverage-gap-identification-and-disposition)
  - [Verification Sufficiency Assessment](#verification-sufficiency-assessment)
  - [Coverage Evidence and Reporting](#coverage-evidence-and-reporting)
  - [Coverage Review and Maintenance](#coverage-review-and-maintenance)

## Meaningful Coverage and Risk-Based Verification

### Coverage Principles

Establish meaningful verification coverage according to applicable approved requirements, implementation responsibilities, technical contracts, material risks and development scope.

Coverage concerns the extent to which identified verification subjects, requirements, conditions, behaviors, implementation structures or other relevant properties are addressed by applicable verification activities.

Distinguish planned verification coverage, implemented verification resources, actual verification execution and successfully established verification evidence.

Do not represent an intended test, existing fixture, test inventory, generated scenario or planned verification activity as successfully established coverage without applicable execution or other sufficient verification evidence.

Assess coverage using complementary requirements-driven, behavioral, structural, integration, regression, compatibility and risk-oriented perspectives where appropriate.

Do not assume that coverage established from one perspective independently establishes sufficient coverage from another perspective.

Prioritize meaningful verification of required behavior over arbitrary test counts, assertion counts, execution volumes or numerical coverage targets.

Use quantitative coverage information as supporting evidence where it provides meaningful diagnostic or assessment value.

Do not represent a coverage measurement as sufficient evidence of overall product correctness, security, reliability, maintainability or development completion.

Apply the approved requirements traceability, testing categories, test design, isolation, reliability, outcome verification and change-related verification requirements.

### Requirements and Acceptance Coverage

Assess whether applicable approved requirements and acceptance criteria are addressed by appropriate verification activities.

Identify the required behavior, properties, responsibilities and constraints associated with the applicable deliverable.

Establish meaningful relationships between applicable requirements, verification objectives and available evidence.

Use proportionate traceability according to the requirements traceability provisions established in these standards.

Do not require a separate executable test for every requirement where another verification method provides more appropriate evidence.

A verification activity may address multiple applicable requirements where its conditions, observations and assertions provide sufficient evidence for each.

A requirement may require multiple complementary verification activities where one activity cannot sufficiently establish its applicable properties.

Distinguish requirements that have been implemented and verified from requirements that remain unimplemented, partially implemented, unverified or subject to an approved disposition.

Do not infer requirement coverage solely from the existence of a corresponding test name, source declaration, documentation section or traceability reference.

Do not exclude an applicable requirement from coverage assessment solely because its implementation is absent or its verification is difficult.

Identify applicable acceptance criteria that require documentation, configuration, repository, architectural, operational or other non-test verification.

Apply the authoritative Issue Management standard and Definition of Done when assessing acceptance and completion.

### Behavioral Coverage

Assess coverage of observable behavior according to the applicable approved requirements and verification objectives.

Identify materially different supported conditions, operation responsibilities, expected outcomes and required effects.

Applicable behavioral coverage may include:

- Representative successful operations.
- Intentionally supported unsuccessful outcomes.
- Rejected operations and invalid conditions.
- Unexpected failures and applicable recovery.
- Required state changes and preservation.
- Applicable invariants and ownership boundaries.
- Relevant numeric, representation and lifecycle boundaries.
- Required ordering and deterministic behavior.
- Applicable resource acquisition, retention and release.
- Required output and information-disclosure behavior.
- Other approved observable responsibilities.

Select coverage conditions according to their relevance to the actual requirements.

Do not require every behavioral dimension to be exercised for every operation irrespective of its responsibilities.

Verify materially distinct behavior rather than accumulating redundant examples of equivalent conditions without meaningful additional evidence.

Do not assume that execution of a production operation establishes behavioral coverage when the applicable outcome or effect has not been meaningfully evaluated.

Assess whether assertions distinguish relevant incorrect behavior from correct behavior.

Verify applicable prohibited effects as well as required effects.

Preserve the distinction between successful execution of a scenario and sufficient verification of its intended behavioral objective.

### Contract and Interface Coverage

Assess verification coverage of applicable approved interfaces, technical contracts and responsibility boundaries.

Identify required input representations, invocation conditions, operation semantics, outputs, errors, ownership characteristics and applicable invariants.

Assess representative valid, invalid, boundary and interacting conditions according to the governing contract.

Verify applicable public commitments and independently meaningful internal contracts through their intended verification boundaries.

Do not assume that verification of an internal implementation establishes public interface conformity.

Do not assume that successful public interface verification establishes every independently meaningful internal responsibility.

Select complementary verification scopes where the applicable requirements justify them.

Do not establish new interface commitments, mandatory implementation structures or technical contracts solely to facilitate coverage assessment.

Apply the actual approved architectural and technical requirements.

### Risk-Based Verification Principles

Assess material risks when determining verification scope, priorities, depth, techniques and complementary evidence requirements.

Consider both the likelihood of relevant incorrect behavior and the consequences if that behavior occurs.

Risk assessment may be qualitative or use an appropriately justified approved quantitative approach.

Prefer proportionate engineering assessment that communicates the material risks and their verification implications without unnecessary administrative complexity.

Relevant risk considerations may include:

- Incorrect, corrupted or lost state.
- Unauthorized operations or information disclosure.
- Violations of public interfaces or technical contracts.
- Incorrect rejection, failure handling or recovery.
- Inadequate validation of external information.
- Arithmetic, representation or boundary defects.
- Unintended interactions between components.
- Shared implementation responsibilities with broad effects.
- Resource exhaustion, unintended retention or incomplete cleanup.
- Loss of determinism or verification reliability.
- Compatibility and distribution failures.
- Historical defects and recurring implementation risks.
- Significant complexity, novelty or uncertainty.
- Other material consequences associated with the approved responsibilities.

Assess risk according to the actual implementation and intended operating conditions.

Do not infer that a particular component is low risk solely because it contains little source code or has a simple interface.

Do not infer that a large or complex implementation necessarily requires greater verification effort for every responsibility than a smaller implementation.

Consider the consequences of incorrect behavior, the relevance of the affected conditions and the strength of existing evidence.

Preserve applicable security and confidential reporting boundaries when assessing risks.

Do not require a universal numerical risk score, probability model, risk register or formal risk-management framework through these standards.

### Verification Prioritization and Depth

Use risk assessment to prioritize verification activities and determine the appropriate depth of applicable evidence.

Give particular attention to responsibilities whose incorrect behavior could produce significant integrity, security, compatibility, reliability or other material consequences.

Increase verification depth where uncertainty, complexity, shared dependencies, failure consequences or inadequate existing evidence justify additional assessment.

Appropriate additional verification may include representative adverse conditions, broader integration scenarios, independent reference expectations, controlled repeated execution, structural inspection or other complementary techniques.

Do not equate greater verification depth solely with a larger number of tests.

Prefer verification activities that address materially distinct risks and provide useful additional evidence.

Focus early verification on important requirements, uncertain responsibilities and conditions capable of invalidating dependent work.

Maintain applicable verification of less complex and lower-risk responsibilities.

Risk-based prioritization does not independently authorize omission, deferral or weakening of an approved requirement, acceptance criterion or mandatory verification obligation.

Resource constraints and execution costs may inform selection of verification methods but do not independently establish that insufficient verification is acceptable.

Obtain applicable approval and disposition where a required verification obligation cannot be satisfied.

### Representative Conditions and Input Coverage

Select representative input conditions according to approved requirements, relevant input partitions, supported representations and material risks.

Use appropriate test design techniques to identify conditions that exercise materially different behavior.

Consider valid, invalid, empty, absent, boundary, specialized and incompatible representations where applicable.

Assess whether representative values meaningfully distinguish required behavior within and between relevant input partitions.

Do not assume that inputs within an apparent partition are equivalent where their representation, interpretation, state effects or implementation behavior may materially differ.

Use relevant boundary values and adjacent domain conditions where they provide meaningful evidence.

Include additional representative conditions where defects could be concealed by an overly broad equivalence assumption.

Do not require exhaustive enumeration of every possible input where proportionate representative verification provides appropriate evidence.

Do not represent representative input coverage as proof of correctness for every possible input.

Apply the detailed negative, failure, boundary, numeric and fixture requirements established in these standards.

### Combination and State-Transition Coverage

Assess combinations of conditions and operation sequences where interactions may materially affect required behavior.

Identify relevant dependencies between inputs, initial conditions, operation responsibilities, state transitions and applicable constraints.

Use representative combinations, decision-oriented scenarios, state-transition scenarios and other appropriate techniques where they provide meaningful evidence.

Verify applicable supported transitions, prohibited transitions, repeated operations and terminal conditions.

Assess whether individually verified conditions may produce incorrect behavior when combined.

Give appropriate attention to combinations that affect validation, authority, state integrity, failure handling, ordering or other material requirements.

Do not assume that individual condition coverage establishes coverage of relevant interaction effects.

Do not require exhaustive combinations of all possible inputs, states and operations without an applicable justified requirement.

Where a systematic combination-selection technique is appropriate, establish its scope, limitations and applicability to the intended verification objective.

Do not treat a particular combination-selection technique as sufficient evidence that every relevant interaction has been verified.

Do not introduce mandatory combinatorial testing tools, modeling frameworks or state-machine architectures through these standards.

### Structural Coverage

Use structural coverage assessment where knowledge of implementation structure provides meaningful additional verification evidence.

Structural coverage may concern executable statements, source lines, functions, branches, decisions, conditions, execution paths, dependencies or other defined implementation properties.

Select structural coverage measures according to their relevance to the actual verification objectives and supported measurement capabilities.

Distinguish execution of a structural element from meaningful verification of its behavior.

Execution of a statement, function or branch does not independently establish that its resulting behavior has been evaluated against a correct expectation.

Assess material unexercised implementation structures where they may indicate missing verification conditions, unexpected behavior, unused implementation or other relevant quality concerns.

Give appropriate attention to unexercised validation, rejection, failure, cleanup, security and integrity responsibilities where applicable.

Do not assume that complete statement or line coverage establishes complete branch, condition, path or behavioral coverage.

Do not assume that complete branch coverage establishes complete verification of relevant condition combinations, state relationships or contractual behavior.

Do not require exhaustive execution of every theoretical path through implementations whose possible paths are unbounded, infeasible or not relevant to approved requirements.

Use structural inspection and other complementary methods where they provide appropriate evidence concerning relevant implementation properties.

Apply approved architectural, security and Coding Standards requirements when evaluating structural verification findings.

### Quantitative Coverage Measurements

Quantitative coverage measurements may be used where they provide meaningful evidence about identified verification or implementation properties.

Identify what each reported measurement represents.

Establish the applicable measurement scope, coverage items, included resources, excluded resources and relevant execution conditions.

Distinguish statement coverage, line coverage, function coverage, branch coverage, condition coverage and other metrics according to their actual measurement semantics.

Do not treat different coverage measurements as interchangeable.

Assess coverage measurements according to the capabilities, limitations and behavior of the approved measurement mechanism.

Distinguish deliberate verification of relevant behavior from incidental execution arising through supporting operations or broader workflows.

Interpret coverage measurements together with applicable requirements, assertion quality, scenario selection, risk assessment and actual verification results.

Do not infer that a high aggregate measurement establishes adequate coverage of every material component, responsibility or risk.

Do not infer that a lower aggregate measurement independently establishes insufficient verification without assessing the affected scope and requirements.

Where meaningful, assess measurements for affected resources, changed behavior and materially important responsibilities rather than relying solely on a project-wide aggregate.

Compare coverage measurements only where the relevant scope, measurement semantics and execution conditions support meaningful comparison.

Identify material differences in instrumentation, resource inclusion, environment, execution scope or other conditions that affect measurement interpretation.

Do not fabricate coverage values or infer numerical measurements from test counts, source inspection or successful test execution.

Record actual measured values only where the corresponding measurement has been performed.

### Coverage Targets and Automated Enforcement

Do not establish a universal mandatory numerical code coverage threshold through these Testing Standards.

Do not require a fixed project-wide percentage of statements, lines, functions, branches, conditions or execution paths as an independent development completion requirement.

A coverage threshold may be proposed through an applicable separately approved decision where a demonstrated engineering requirement justifies its use.

Such a proposal must identify the intended measurement, applicable scope, rationale, limitations, consequences and enforcement responsibilities.

Assess the risk that a numerical target may encourage ineffective verification, unnecessary tests, misleading exclusions or inappropriate implementation changes.

Any approved numerical coverage threshold supplements rather than replaces applicable requirements, risk assessment and verification sufficiency obligations.

Do not represent achievement of a coverage threshold as authorization to omit required verification.

Do not introduce mandatory coverage instrumentation, reporting services, coverage dependencies, automated quality gates or CI enforcement through these general standards.

Establish specific measurement technologies and automated enforcement requirements through their applicable approved development infrastructure and workflow decisions.

### Coverage Scope and Exclusions

Establish meaningful coverage scope according to the implementation and verification responsibilities being evaluated.

Distinguish production implementation, test implementations, supporting verification resources, generated output, external material, platform-specific resources and other relevant resource classifications.

Determine applicable inclusion and exclusion responsibilities according to the intended measurement and verification objectives.

Do not automatically exclude a resource solely because it is difficult to exercise, contains defensive behavior or negatively affects an aggregate coverage measurement.

Do not exclude relevant failure paths, validation behavior or security-sensitive implementation merely to achieve a favorable measurement.

Where a measurement excludes a resource or structural element, preserve sufficient information concerning the nature and material implications of that exclusion.

Distinguish a measurement exclusion from an approved determination that verification is not applicable.

Exclusion from quantitative coverage measurement does not independently remove applicable verification obligations.

Assess alternative verification where instrumentation is unsuitable, unavailable or insufficient for the intended responsibility.

Identify unreachable, infeasible or environment-specific conditions according to available evidence.

Do not classify a condition as unreachable or irrelevant solely because existing tests do not exercise it.

Assess whether apparently unreachable implementation is necessary, defective, unsupported or obsolete.

Do not remove defensive mechanisms or otherwise alter production behavior solely to improve a coverage measurement.

Obtain applicable approval for material exclusions, changes to mandatory measurement scope or changes to verification requirements.

### Complementary Verification Coverage

Assess coverage across applicable testing scopes, verification dimensions and execution contexts.

Use focused unit, domain or component verification where it provides sufficient evidence concerning independently meaningful responsibilities.

Use integration verification where required cooperation, exchanges or responsibility boundaries cannot be established through isolated testing alone.

Use system, end-to-end, host and distribution verification where applicable approved requirements concern assembled behavior or complete workflows.

Use inspection, analysis, documentation validation, configuration verification and other appropriate methods where they address properties not sufficiently established through executable testing.

Do not infer coverage of actual integration behavior solely from successful verification against controlled substitutes.

Do not infer coverage of supported runtime, host or distribution behavior solely from successful development-runtime execution.

Do not require every applicable requirement to receive verification at every testing scope.

Select complementary activities according to actual requirements, material risks and existing evidence.

Avoid unnecessary duplication while preserving verification that addresses distinct responsibilities or materially different conditions.

Apply the approved testing categories, architecture verification, regression and compatibility requirements.

### Security and Integrity Coverage

Assess verification coverage of applicable security, trust, authority, state integrity and resource protection responsibilities.

Identify relevant permitted and prohibited conditions, boundary crossings and material adverse behavior.

Assess applicable validation, rejection, failure, isolation, ownership, arithmetic, resource management and information-disclosure conditions.

Verify relevant defensive mechanisms against actual approved requirements.

Do not infer security coverage solely from successful ordinary functional verification or high structural coverage measurements.

Do not treat a finite collection of successful security tests as proof that vulnerabilities cannot exist.

Use complementary security verification methods where required by the applicable risks and approved requirements.

Preserve applicable authorization, containment and information protection boundaries.

Follow the authoritative Security Policy and applicable private vulnerability reporting requirements.

Apply the detailed security and defensive verification requirements established in these standards.

### Coverage Gap Identification and Disposition

Identify material gaps between applicable verification requirements and available evidence.

Coverage gaps may concern missing verification resources, insufficient scenario selection, inadequate assertions, unexecuted activities, uncontrolled conditions, unverified environments or other deficiencies affecting verification sufficiency.

Distinguish an identified gap from its underlying cause and applicable disposition.

Assess the significance of a gap according to the affected requirements, material risks, existing evidence and consequences of insufficient verification.

Correct applicable verification deficiencies within authorized development scope.

Extend verification where existing evidence does not adequately establish applicable requirements.

Use appropriate alternative verification methods where they provide sufficient evidence for the intended objective.

Do not represent an unperformed test, unavailable measurement, missing environment or insufficient observation as successful verification.

Do not classify a required verification activity as not applicable solely because it is difficult, expensive, unavailable or unsuccessful.

Record material gaps, limitations, affected requirements and actual verification results according to the authoritative Issue Management standard.

Obtain applicable approval for required deferrals, exceptions or material changes to verification obligations.

Preserve the actual verification result when an applicable exception is approved.

Do not establish competing verification result classifications or an independent coverage-based completion status.

### Verification Sufficiency Assessment

Assess whether the available evidence sufficiently establishes the applicable approved requirements for the deliverable and development scope.

Consider:

- Coverage of applicable requirements and acceptance criteria.
- Meaningful evaluation of required behavior and prohibited effects.
- Applicable successful, unsuccessful, boundary and failure conditions.
- Material risks and relevant defensive responsibilities.
- Applicable structural and implementation findings.
- State, ownership, isolation and determinism requirements.
- Relevant component and integration responsibilities.
- Change impacts and regression protection.
- Applicable compatibility and environment requirements.
- Assertion quality and expected-result independence.
- Actual verification outcomes and unresolved limitations.

Assess evidence quality rather than relying solely on the quantity of verification resources or activities.

Do not treat successful execution of every available test as sufficient evidence where the available tests omit material approved requirements.

Do not treat a favorable coverage measurement as sufficient evidence where material behavioral or contractual gaps remain.

Do not require additional verification solely to increase a numerical measurement when no meaningful verification objective has been established.

Preserve the distinction between sufficient evidence for a focused development increment and sufficient evidence for integration, acceptance, release or final completion.

Apply all applicable authoritative completion requirements.

Required failed, incomplete or unperformed verification remains subject to its applicable resolution and approval obligations.

These standards do not establish independent authority to declare development completion or close issues.

### Coverage Evidence and Reporting

Record meaningful verification coverage and sufficiency information according to the applicable development context.

Identify the actual verification scope, relevant requirements, implementation revision and applicable execution conditions.

Record material coverage findings, selected verification methods, applicable gaps and limitations.

Where quantitative measurements are used, identify the actual metric, measured scope, relevant exclusions and applicable measurement conditions.

Distinguish planned coverage, selected activities, executed activities and successfully established verification evidence.

Distinguish actual measured information from estimates, engineering assessments and anticipated results.

Do not present a generated report, test inventory or AI-generated coverage assessment as independent evidence of successful execution.

Preserve meaningful traceability between coverage findings, requirements, actual verification evidence and applicable corrective responsibilities.

Do not require a formal coverage matrix, numerical report or separate coverage artifact for every development activity without a demonstrated requirement.

Use existing authoritative development records and verification evidence mechanisms where they provide sufficient traceability.

Preserve applicable security, confidentiality, licensing and repository exclusion requirements.

Establish specific automated reporting formats and coverage artifact responsibilities through their applicable approved decisions.

### Coverage Review and Maintenance

Review applicable verification coverage when requirements, implementation responsibilities, dependencies, interfaces, risks or execution environments materially change.

Assess whether existing verification resources remain relevant, effective and proportionate.

Review whether new or changed responsibilities introduce material verification gaps.

Reassess existing coverage evidence where its underlying conditions, implementation revision or applicable requirements have changed.

Correct ineffective, misleading, incomplete or obsolete verification resources within applicable authorized scope.

Maintain meaningful regression protection and preserve applicable historical evidence.

Do not weaken assertions, remove required scenarios, manipulate measurement scope or introduce ineffective tests solely to improve reported coverage.

Obtain applicable approval before materially changing verification requirements, coverage enforcement mechanisms or established exception dispositions.

Apply equivalent substantive coverage and verification sufficiency requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow applicable test maintenance, security, execution, evidence, exception and development completion requirements.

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
