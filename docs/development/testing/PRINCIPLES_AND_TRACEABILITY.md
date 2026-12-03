# Testing Standards — Principles, Categories and Traceability

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Testing Principles and Requirements Traceability](#testing-principles-and-requirements-traceability)
  - [Testing Principles and Engineering Objectives](#testing-principles-and-engineering-objectives)
  - [Requirements-Driven Verification](#requirements-driven-verification)
  - [Independent Establishment of Expected Results](#independent-establishment-of-expected-results)
  - [Observable Behavior and Verification Boundaries](#observable-behavior-and-verification-boundaries)
  - [Testability and Incremental Verification](#testability-and-incremental-verification)
  - [Requirements Traceability](#requirements-traceability)
  - [Verification Scope and Proportionality](#verification-scope-and-proportionality)
  - [Traceability Maintenance and Verification Integrity](#traceability-maintenance-and-verification-integrity)
- [Testing Categories and Verification Dimensions](#testing-categories-and-verification-dimensions)
  - [Classification Principles](#classification-principles)
  - [Testing Scope](#testing-scope)
  - [Cross-Cutting Testing Categories](#cross-cutting-testing-categories)
  - [Verification Dimensions](#verification-dimensions)
  - [Verification Contexts](#verification-contexts)
  - [Testing Methods and Test Design Approaches](#testing-methods-and-test-design-approaches)
  - [Other Verification Methods](#other-verification-methods)
  - [Selection and Combination of Verification Activities](#selection-and-combination-of-verification-activities)

## Testing Principles and Requirements Traceability

### Testing Principles and Engineering Objectives

Design testing and verification activities to provide meaningful evidence that applicable approved requirements are satisfied and that relevant implementation behavior, deliverables and development outcomes are correct within the verified scope and conditions.

Apply testing and verification as integral engineering activities rather than solely as final completion checks.

Testing and verification must support the following engineering objectives:

- Demonstrate conformity with applicable approved requirements.
- Detect incorrect, incomplete, inconsistent or unintended behavior.
- Identify relevant defects, security weaknesses, integrity failures and verification gaps.
- Establish evidence of correct behavior under applicable conditions.
- Protect previously verified behavior against unintended regressions.
- Support reliable maintenance, refactoring and approved evolution.
- Identify material uncertainty, limitations and remaining verification obligations.
- Support informed development, review and acceptance decisions.

Design tests to be capable of revealing incorrect behavior relevant to their intended verification objectives.

Do not create tests solely to increase test counts, satisfy an arbitrary coverage metric, demonstrate successful execution or produce favorable verification reports without meaningful verification value.

Testing contributes to confidence in implemented behavior but does not establish the absence of every possible defect.

Do not infer unrestricted correctness, security, compatibility or reliability from successful results obtained within a limited verification scope.

Select verification methods according to the applicable requirements, nature of the deliverable, risks, execution conditions and intended evidence.

Use complementary testing, inspection, analysis and operational verification activities where they provide materially different or additional evidence.

Do not substitute one verification method for another when the substituted method cannot establish the required evidence.

Prefer straightforward, maintainable verification approaches that provide sufficient evidence without unnecessary test complexity, infrastructure or administrative overhead.

### Requirements-Driven Verification

Establish verification objectives from applicable approved requirements and relevant development obligations.

Applicable verification requirements may originate from:

- Approved product requirements.
- Approved architectural requirements and technical designs.
- Approved technical contracts.
- Applicable development and technical standards.
- Approved security and information protection requirements.
- Applicable compatibility and runtime requirements.
- Approved issue scope and acceptance criteria.
- Approved defect corrections and regression protection requirements.
- Applicable licensing, documentation, repository and configuration requirements.
- Other explicitly approved requirements and decisions.

Identify the applicable governing requirements before designing or materially changing verification activities.

Determine the behavior, outcomes, properties, constraints and conditions that must be demonstrated.

Assess relevant verification requirements for clarity, consistency and practical verifiability.

Where approved requirements are sufficiently clear, contributors may derive ordinary verification scenarios and expected results through engineering judgment without obtaining separate approval for each test case.

Do not introduce additional product behavior, public interfaces, architectural constraints or technical contract requirements through test design.

When an intended verification scenario exposes a material missing, ambiguous or conflicting requirement, raise the discrepancy for maintainer resolution in accordance with the applicable authority and development requirements.

Exploratory testing and investigation may identify previously undocumented behavior, potential defects, unexpected conditions and possible requirements.

Clearly distinguish exploratory observations and proposed expectations from verification of approved requirements.

Do not represent a newly observed behavior as an approved requirement solely because it has been captured in a test or verification record.

### Independent Establishment of Expected Results

Establish expected results from applicable approved requirements, relevant test conditions and independently reasoned interpretations of the behavior or outcome being verified.

Expected results must be sufficiently independent of the implementation being verified to provide meaningful detection of incorrect behavior.

Independence concerns the basis and reasoning used to establish the expected result. It does not inherently require a different human contributor, AI contributor, organization, programming language or verification technology.

A contributor may implement both a capability and its tests, provided the tests establish appropriate independent expectations and satisfy applicable review and verification requirements.

Derive expected results using appropriate approaches, including:

- Direct application of approved requirements or documented contracts.
- Independently established concrete example values.
- Independently reasoned calculations or relationships.
- Applicable invariants and required state properties.
- Approved reference data or known correct representations.
- Previously established and verified behavior where it remains consistent with applicable requirements.
- An independently justified reference implementation or verification method where appropriate.

Verify the correctness and applicability of the approach used to establish expected results.

Do not derive expected results solely from the output of the implementation being verified.

Do not use the same implementation logic to generate both actual and expected results when doing so would prevent the test from detecting relevant shared defects.

Reusing approved constants, data definitions, fixtures, supporting utilities or independently verified behavior may be appropriate where such reuse does not undermine the intended verification objective.

Assess shared dependencies between the test subject and the test's expected-result calculation.

Where relevant defects could affect both the implementation and its verification reference in the same way, establish additional independent expectations or complementary verification.

Do not automatically treat a reference implementation, previously captured output, generated assertion or historical test as correct.

Review automatically generated tests, assertions, expected results and reference data against applicable approved requirements.

Do not change an expected result solely to accommodate existing implementation behavior, eliminate a failed test or obtain favorable verification results.

Correct an erroneous test expectation when the correct expected result can be established from applicable approved requirements.

Obtain applicable approval before changing expectations in ways that materially alter the underlying requirements.

### Observable Behavior and Verification Boundaries

Prefer verification of meaningful observable behavior, applicable contracts, required properties and externally relevant effects over incidental implementation details.

Observable behavior may include:

- Returned values and operation outcomes.
- Required errors, diagnostics or rejection behavior.
- Applicable state changes and preservation of state.
- Documented outputs, messages and other externally relevant effects.
- Required ordering or relationships between observable outcomes.
- Required resource ownership and cleanup behavior.
- Applicable interface, integration and compatibility behavior.
- Other observable properties established by approved requirements.

Select test subjects and verification boundaries according to their approved responsibilities and applicable requirements.

Verify public behavior through supported public interfaces where appropriate.

Internal functions, modules, components and supporting resources may be tested directly through their intended interfaces when they have independently meaningful responsibilities or verification objectives.

Do not assume that every useful test must exercise the complete application, public engine interface or final distribution.

Do not establish unintended public interfaces solely because an internal resource is accessed by a test.

Do not introduce production testing backdoors, weaken encapsulation or bypass required authority or validation boundaries solely to make verification easier.

Where direct verification of an internal responsibility is difficult, assess whether the difficulty indicates inappropriate coupling, unclear responsibilities, inadequate testability or a legitimate boundary that should be preserved.

Assess material architectural or interface changes through the applicable approval process.

Tests may verify implementation-specific properties when those properties are themselves approved requirements or are necessary to establish an applicable verification objective.

Examples may include approved dependency restrictions, platform independence, resource management, required algorithms, architectural boundaries or other explicitly established technical constraints.

Avoid unnecessary assertions about private implementation details, incidental collaborator interactions, intermediate values, internal representation or execution sequence when those characteristics are not required by the intended verification objective.

Preserve legitimate implementation flexibility while maintaining meaningful verification of approved requirements.

### Testability and Incremental Verification

Consider applicable testability and verification requirements when assessing approved requirements, technical designs and implementation approaches.

Identify material verification difficulties sufficiently early to permit appropriate resolution within authorized development scope.

Prefer implementation and test designs that support clear inputs, observable outcomes, controlled dependencies, independently verifiable responsibilities and appropriate isolation.

Do not introduce unnecessary production abstractions, generalized extension mechanisms, public interfaces or architectural complexity solely to accommodate speculative future testing needs.

Develop and maintain applicable verification resources as relevant capabilities and changes are introduced.

Perform applicable verification during development rather than unnecessarily postponing all verification until final integration or completion.

Select an appropriate sequence of implementation and verification activities according to the applicable development scope, dependencies and available environment.

Tests may be designed or implemented before, during or after the associated implementation activity where appropriate.

No particular test-driven development, behavior-driven development or other implementation methodology is mandatory solely by these Testing Standards.

Where a known defect can be reproduced and verified before correction, prefer establishing appropriate evidence of the defect before implementing the correction.

Apply detailed regression, execution and reporting requirements as established by the applicable sections of these standards.

Planned tests, incomplete test implementations and tests that have not been executed may support development planning but do not constitute evidence of successful behavior.

Resolve applicable verification difficulties, gaps and failures according to their materiality and applicable completion requirements.

### Requirements Traceability

Maintain sufficient traceability between applicable approved requirements, verification objectives, verification activities and resulting evidence to support reliable development, review, maintenance and acceptance.

Traceability must enable contributors and reviewers, within the applicable scope, to:

- Identify the governing requirements or legitimate verification objectives addressed by relevant tests and other verification activities.
- Identify the verification activities and evidence supporting applicable requirements and acceptance criteria.
- Identify material requirements or relevant conditions for which verification is incomplete, absent or insufficient.
- Assess affected verification resources when requirements, implementation behavior, dependencies or execution environments materially change.
- Distinguish current verification requirements and evidence from superseded, historical or invalidated requirements and evidence.

Establish traceability proportionately to the complexity, significance, risks, maintenance needs and applicable development responsibilities.

Use existing authoritative project resources and development records wherever they provide sufficient traceability.

Appropriate traceability mechanisms may include:

- Descriptive test file, suite and case names.
- Test organization corresponding to meaningful responsibilities.
- References to applicable authoritative requirements or technical contracts.
- References to approved issue scope, decisions or defect records.
- Relevant source documentation and explanatory test comments.
- Verification plans and evidence records maintained in applicable development issues.
- Explicit requirement-to-verification mappings where needed.
- Other approved mechanisms appropriate to the verification context.

Descriptive naming or resource organization may provide sufficient traceability for straightforward, unambiguous relationships.

Establish explicit references or mappings when relationships are otherwise unclear, when significant requirements span multiple verification resources, or when the applicable risks, review obligations or maintenance needs justify additional traceability.

A requirement may be addressed by multiple verification activities.

A verification activity may address multiple related requirements where its scope and evidence permit those requirements to be meaningfully evaluated.

Do not require an artificial one-to-one relationship between requirements, tests and acceptance criteria.

Do not duplicate tests solely to establish separate traceability entries when existing verification adequately addresses the applicable requirements.

Do not establish mandatory unique identifiers for every test case, separate traceability databases, permanent requirements matrices or additional traceability tooling without a demonstrated requirement and applicable approval.

Where an approved requirement already has a stable identifier, use that identifier when it materially improves clarity, traceability or maintenance.

Where a requirement has no dedicated identifier, an appropriate reference to its authoritative document, section, approved issue or decision may provide sufficient traceability.

A traceability reference identifies an applicable source or relationship. It does not independently establish that the referenced requirement is correct, implemented or successfully verified.

Distinguish intended verification coverage from actual executed verification and resulting evidence.

Do not represent a requirement as verified solely because one or more tests reference it.

### Verification Scope and Proportionality

Assess applicable verification requirements according to the actual deliverable and approved development scope.

Consider relevant behavioral responsibilities, technical constraints, integration boundaries, potential failure consequences, security implications, compatibility requirements, complexity and regression risks.

Select verification activities capable of providing sufficient evidence for the applicable requirements.

Do not assume that every deliverable requires every testing category, verification technique or execution environment.

A documentation-only, research, configuration or governance deliverable may require verification methods other than executable software tests.

An implementation deliverable may require complementary behavioral testing, source inspection, contract verification, integration verification or other applicable methods.

The absence of an applicable executable test requirement does not eliminate other verification obligations.

Conversely, successful executable tests do not eliminate applicable documentation, architecture, licensing, security, configuration or repository verification obligations.

Evaluate relevant verification limitations and remaining uncertainty without imposing unjustified numerical coverage thresholds or test-count requirements.

Apply the detailed coverage, evidence and completion requirements established in the applicable authoritative standards.

Record material verification scope decisions and limitations in the applicable development context where necessary to support review and completion.

### Traceability Maintenance and Verification Integrity

Review affected verification objectives, tests, supporting resources, traceability references and existing evidence when applicable approved requirements or implementation behavior materially change.

Maintain traceability consistent with current approved requirements and explicit supersession.

Preserve relevant historical verification evidence and approved decision records where required for development traceability.

Do not represent historical evidence as verification of a changed implementation or requirement without establishing its continued applicability.

Determine whether previously obtained evidence remains applicable based on the verified revision, affected behavior, execution conditions, dependencies and scope of the change.

Repeat or extend verification when existing evidence is insufficient for the current requirement or deliverable.

Identify and disclose affected verification gaps, invalidated evidence and limitations according to the applicable reporting and completion requirements.

Follow the applicable approval, maintenance, exception and corrective-work procedures when changes affect approved requirements, verification obligations or completion evidence.

Preserve the distinction between approved requirements, intended verification, implemented tests, actual execution results and accepted development completion.

## Testing Categories and Verification Dimensions

### Classification Principles

Classify testing and verification activities according to their intended verification objectives, applicable responsibilities, scope, conditions and evidence requirements.

Use testing categories and verification dimensions to support appropriate verification planning, communication, organization, coverage assessment and maintenance.

Distinguish the following complementary classification perspectives:

- Testing scope identifies the extent of the implementation or system being exercised.
- Verification dimensions identify the behavior, condition, quality, risk or change-related objective being evaluated.
- Verification context identifies the applicable product, component, environment, resource or development responsibility.
- Verification methods identify how the applicable observations and evidence are obtained.

Some testing categories describe responsibilities that span multiple classification perspectives.

A testing or verification activity may address multiple applicable categories, dimensions and contexts.

Do not assume that testing categories are mutually exclusive.

Do not require separate test implementations solely because a verification activity can be described using multiple applicable classifications.

Select classifications according to their practical value in communicating verification objectives and assessing applicable requirements.

Do not establish mandatory classification metadata, category identifiers, test annotations, reporting schemas or classification tooling without a demonstrated requirement and applicable approval.

The classification model does not independently establish a test directory hierarchy, execution sequence, testing methodology, testing infrastructure or architectural design.

### Testing Scope

Select testing scopes according to the responsibilities, boundaries and behavior being verified.

Apply the following testing scope categories where appropriate.

| Testing scope | Intended purpose |
|---|---|
| Unit and domain testing | Verify an individual function, type, operation or independently meaningful domain responsibility through focused test cases. |
| Component testing | Verify the applicable behavior and responsibilities of a cohesive implementation component, including meaningful cooperation among its internal implementation resources. |
| Integration testing | Verify cooperation, data exchange, responsibility boundaries and observable behavior across two or more relevant implementation or environmental boundaries. |
| System testing | Verify the behavior and applicable requirements of an assembled product, application or independently usable system. |
| End-to-end testing | Verify representative complete workflows through the applicable entry points, participating components and operational boundaries required to produce the intended outcomes. |

The appropriate distinction between unit, domain and component testing depends on the approved implementation responsibilities and the intended verification objectives.

Contributors may use more specific scope descriptions where they improve clarity and remain consistent with these standards.

Prefer focused verification of independently meaningful responsibilities when focused tests can provide sufficient evidence.

Use broader testing scopes where the intended evidence depends on actual cooperation, system behavior or complete workflows.

Do not assume that successful verification of individual components establishes correct integration behavior.

Do not assume that successful integration or system tests establish complete verification of independently meaningful component behavior.

Assess the need for focused and broader verification according to the applicable requirements, risks and evidence.

Do not impose a mandatory numerical ratio, test count, fixed distribution or universally applicable testing pyramid across testing scopes.

### Cross-Cutting Testing Categories

Recognize the following testing categories as useful descriptions of verification responsibilities that may apply at multiple testing scopes.

#### Contract Testing

Use contract testing to verify applicable approved interfaces, data representations, behavioral commitments, invariants and other technical obligations.

Contract testing may apply to public interfaces, internal component interfaces, data formats, integration boundaries and other approved contractual responsibilities.

Establish contract test expectations from the applicable approved contract rather than solely from existing implementation behavior.

Contract tests may exercise successful behavior, applicable unsuccessful outcomes, failure conditions, boundary conditions, required outputs, state changes, compatibility and other contractual obligations.

Distinguish verification of an individual implementation's contractual behavior from verification of actual cooperation between implementations.

Do not represent a test against a substitute implementation or controlled collaborator as evidence of actual integration with a collaborator that was not exercised.

#### Acceptance Testing

Use acceptance testing where exercising implemented behavior provides applicable evidence against approved acceptance objectives or acceptance criteria.

Acceptance tests may operate at any testing scope appropriate to the relevant acceptance objective.

Acceptance testing is a means of obtaining verification evidence. It does not independently establish maintainer approval, final acceptance, completion of the Definition of Done or authorization to integrate or close development work.

Acceptance criteria may require testing, inspection, documentation validation, configuration verification, operational verification or other appropriate evidence.

Do not require an executable acceptance test for a criterion that is more appropriately verified through another method.

Apply the authoritative acceptance and completion requirements established in the Issue Management standard.

#### Architecture Testing

Use architecture testing where applicable approved architectural properties or technical constraints can be meaningfully exercised through executable verification.

Applicable objectives may include dependency boundaries, component independence, permitted interactions, platform independence, encapsulation, resource ownership and other approved architectural obligations.

Architecture verification may also require source inspection, structural analysis, documentation review or other non-test verification methods.

Identify the actual method used and the architectural properties it evaluates.

Do not represent a source-convention check or structural inspection as proof of runtime behavior unless the relevant runtime behavior has also been exercised and verified.

Do not represent a limited structural checker as comprehensive architectural or security verification.

Architectural verification must evaluate applicable approved architectural requirements. It must not independently establish architectural requirements from historical designs, test implementations or verification infrastructure.

#### Host and Environment Testing

Use host and environment testing to verify applicable behavior within approved execution environments and integration contexts.

Evaluate responsibilities specific to the applicable host, platform, adapter, application or distribution.

Distinguish verification of platform-independent implementation behavior from verification of environment-specific integration behavior.

Where host-specific or platform-specific responsibilities exist, verify those responsibilities in appropriate environments according to approved requirements.

Do not assume that successful execution in the development runtime establishes compatibility with every intended host, platform or distribution.

Do not require verification in unapproved environments solely because they represent possible future deployment targets.

Apply the authoritative Language and Runtime Standards and applicable approved compatibility requirements.

#### Infrastructure Testing

Use infrastructure testing to exercise applicable approved development, verification, build, packaging or operational infrastructure responsibilities.

Select test subjects according to the actual approved infrastructure and its intended behavior.

Infrastructure testing may include verification of execution mechanisms, applicable configuration behavior, resource handling and integration with approved development workflows.

Infrastructure smoke tests may provide limited evidence that an execution mechanism or essential workflow is operational.

A successful infrastructure smoke test does not independently establish product functionality, comprehensive test coverage or successful verification of unrelated requirements.

Distinguish testing infrastructure behavior from the results of product tests executed through that infrastructure.

Establish specific infrastructure and execution mechanisms through applicable separately approved decisions.

### Verification Dimensions

Assess verification dimensions according to applicable approved requirements, intended behavior, relevant conditions and material risks.

Apply the following verification dimensions where appropriate.

| Verification dimension | Intended purpose |
|---|---|
| Successful behavior | Verify correct outcomes and effects when applicable requirements and operation conditions are satisfied. |
| Expected unsuccessful behavior | Verify correct rejection, denial, unsuccessful completion or other intentionally supported unsuccessful outcomes. |
| Invalid input and negative conditions | Verify appropriate handling of invalid, malformed, unauthorized, unsupported or otherwise inappropriate inputs and conditions. |
| Boundary conditions | Verify behavior at and around applicable limits, transitions, thresholds and exceptional values. |
| Unexpected failures and recovery | Verify applicable handling of unexpected failures, interruption, error propagation, cleanup and recovery. |
| State and data integrity | Verify applicable invariants, correct state changes, preservation requirements, ownership and consistency. |
| Isolation | Verify that applicable independent subjects, operations, resources and state do not improperly affect one another. |
| Determinism | Verify required equivalence, ordering or repeatable behavior under equivalent applicable conditions. |
| Defect confirmation | Verify that a previously identified defect has been corrected under the applicable reproduction conditions. |
| Regression protection | Verify that existing required behavior has not been adversely affected by changes. |
| Compatibility and interoperability | Verify applicable behavior across approved interfaces, versions, formats, environments and integration boundaries. |
| Security and information protection | Verify applicable defensive behavior, authority boundaries, confidentiality, integrity and protection against relevant unsafe conditions. |
| Reliability and resilience | Verify applicable behavior under repeated operation, relevant interruption, adverse conditions and recovery scenarios. |
| Performance and resource behavior | Verify applicable timing, capacity, scalability, resource consumption and resource management requirements. |
| Usability and accessibility | Verify applicable interaction, presentation and accessibility requirements for relevant user-facing resources. |

These verification dimensions describe intended objectives. They do not independently establish product requirements, supported capabilities, performance thresholds, accessibility obligations, compatibility matrices or technical contracts.

Apply each dimension only to the extent that it is relevant to approved requirements, material risks or legitimate verification objectives.

A single test may verify multiple applicable dimensions where its conditions, assertions and resulting evidence meaningfully address those objectives.

Distinguish an expected unsuccessful product outcome from a failed test.

A test that observes the correct required rejection or unsuccessful outcome may pass.

A test that unexpectedly observes incorrect behavior must not be represented as successful merely because the product completed an operation or produced an error.

Detailed expectations for successful behavior, unsuccessful outcomes, invalid input, failure conditions, boundary conditions, regression, compatibility, isolation, determinism, coverage and security are established in their applicable sections of these standards.

### Verification Contexts

Select verification contexts according to the applicable deliverables, approved product responsibilities and execution environments.

Relevant contexts may include:

- The platform-independent engine.
- Creator and other approved authoring resources.
- Official host implementations.
- Other approved first-party products and integrations.
- Approved sample and demonstration resources.
- Development utilities and verification infrastructure.
- Approved packaging and distribution resources.
- Applicable external integration boundaries.

A verification context may contain tests at multiple testing scopes addressing multiple verification dimensions.

Apply equivalent substantive testing standards across verification contexts while respecting their different responsibilities, environmental requirements and applicable constraints.

Do not infer shared architectural structures or implementation requirements solely from the use of common testing categories.

Verify context-specific responsibilities using appropriate evidence.

Preserve the distinction between verified behavior in one context and unverified behavior in another context.

The identification of a possible verification context does not establish its implementation, official support or development authorization.

### Testing Methods and Test Design Approaches

Select testing methods and test design approaches according to the intended verification objectives, applicable requirements and available evidence.

Testing may be performed manually or through approved automated execution mechanisms.

Prefer repeatable automated testing for applicable recurring behavioral verification where it provides meaningful value and can be implemented and maintained proportionately.

Manual testing may be appropriate for user interaction, exploratory investigation, operational workflows, environment-specific behavior and other verification objectives where direct observation or human assessment provides relevant evidence.

Do not represent a manual observation as automated test execution.

Do not represent an automated check as verification of subjective or operational properties that the check did not evaluate.

Specification-based testing derives applicable test conditions and expectations from approved requirements, contracts and independently established behavioral expectations.

Structure-based testing uses knowledge of implementation structure to identify relevant conditions, execution paths, properties and verification gaps.

Both approaches may contribute meaningful evidence.

Structure-based test design does not authorize replacing approved expected behavior with observed implementation behavior.

Specification-based test design does not eliminate the need to assess relevant implementation-specific risks or approved structural requirements.

Use appropriate test design techniques where they provide meaningful verification value.

Applicable techniques may include:

- Representative example-based testing.
- Input partitioning and boundary-value selection.
- Relevant combinations of conditions and outcomes.
- State-based and transition-based scenarios.
- Invariant-based and property-oriented verification.
- Controlled generation of test inputs.
- Comparison against independently established reference results.
- Exploratory testing.
- Other appropriate and approved verification techniques.

A particular test design technique does not independently require adoption of a dedicated framework, generator, modeling language or verification tool.

Exploratory testing may identify relevant unexpected behavior, possible defects and additional verification objectives.

Record material exploratory observations and their relevant conditions. Distinguish exploratory findings from reproducible verification of approved requirements.

Where an exploratory finding reveals a confirmed defect or material verification gap, assess appropriate reproducible verification or regression protection through applicable approved procedures.

### Other Verification Methods

Testing is one method of verification under the terminology established in these standards.

Select other verification methods where they provide evidence appropriate to the applicable deliverable and requirements.

| Verification method | Intended purpose |
|---|---|
| Source inspection and analysis | Evaluate applicable source properties, coding requirements, dependencies, implementation structure and potential defects. |
| Architecture inspection and analysis | Evaluate conformity with applicable approved architectural responsibilities, boundaries and technical constraints. |
| Documentation validation | Evaluate applicable documentation content, consistency, authority, presentation, references and preservation requirements. |
| Configuration verification | Evaluate actual configuration against applicable approved requirements. |
| Repository state verification | Evaluate repository identity, revisions, files, metadata, protections, relationships and authorized changes. |
| Operational verification | Evaluate actual operation of applicable workflows, environments, integrations or configured mechanisms. |
| Research and technical assessment | Evaluate applicable technical claims, alternatives, constraints, feasibility and supporting evidence. |

Verification methods may overlap.

An operational verification activity may include manual or automated testing. An architecture verification activity may combine source inspection and executable tests.

Identify the actual verification methods used and the evidence obtained from each.

Apply the applicable subject-specific standards to verification activities outside the primary responsibilities of these Testing Standards.

Do not classify a non-executed inspection or analytical assessment as runtime testing under the terminology established in these standards.

Do not represent successful verification of one property as successful verification of another property without appropriate evidence.

### Selection and Combination of Verification Activities

Select testing scopes, categories, verification dimensions, contexts and methods according to the actual approved development scope and intended verification evidence.

Consider:

- Applicable approved requirements and acceptance criteria.
- The responsibilities and behavior being introduced or changed.
- Relevant implementation and integration boundaries.
- Applicable environments and dependencies.
- Potential failure consequences and material risks.
- Security, integrity and regression considerations.
- Existing applicable verification resources and evidence.
- Verification limitations and maintenance responsibilities.

Use complementary verification activities where different scopes, contexts or methods are needed to establish sufficient evidence.

Prefer focused, maintainable verification where broader verification would introduce unnecessary execution cost, complexity or diagnostic difficulty without meaningful additional evidence.

Use integration, system and end-to-end verification where focused testing cannot sufficiently demonstrate required cooperation, assembled behavior or complete workflows.

Avoid unnecessary duplication while preserving independent or complementary verification that addresses materially different risks, requirements or conditions.

Do not require every story, component or implementation increment to include every testing category, verification dimension, context or method.

Do not omit an applicable verification activity merely because it falls outside the predominant testing scope or category of a deliverable.

Assess material verification omissions, gaps and limitations according to applicable approved requirements, reporting obligations and completion criteria.

Do not treat a testing classification, test inventory or intended verification plan as evidence of successful execution.

Apply the applicable execution, evidence, maintenance and exception requirements established in these standards and the Issue Management standard.

Extend or refine testing classifications incrementally where approved project requirements and demonstrated engineering needs justify additional distinctions.

Maintain existing terminology and traceability where practical, and obtain applicable approval for material classification or requirements changes.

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
