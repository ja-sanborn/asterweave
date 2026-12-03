# Testing Standards

This document and [Testing Standards — Test Resources,
Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
together constitute the authoritative Testing Standards
for the Asterweave Interactive Fiction Engine.

This document establishes testing foundations,
organization, conventions, behavioral verification,
reliability and coverage requirements.

The companion document establishes requirements for test
resources, controlled dependencies, security verification,
execution, evidence, contributor accountability,
maintenance, review and exceptions.

Apply both documents according to their applicable
responsibilities. References to the Testing Standards
refer collectively to both documents unless a particular
section or responsibility is identified.

## Contents

### Foundations and Testing Practices

- [Purpose and Scope](#purpose-and-scope)
- [Testing Principles and Requirements Traceability](#testing-principles-and-requirements-traceability)
- [Testing Categories and Verification Dimensions](#testing-categories-and-verification-dimensions)
- [Test Organization and Resource Placement](#test-organization-and-resource-placement)
- [Test Naming and Identification](#test-naming-and-identification)
- [JavaScript and Supporting Resource Conventions](#javascript-and-supporting-resource-conventions)
- [Test Design, Assertions and Readability](#test-design-assertions-and-readability)
- [Test Isolation, State and Resource Ownership](#test-isolation-state-and-resource-ownership)
- [Repeatability, Determinism and Reliability](#repeatability-determinism-and-reliability)
- [Success, Rejection, Failure and Boundary Verification](#success-rejection-failure-and-boundary-verification)
- [Regression and Compatibility Verification](#regression-and-compatibility-verification)
- [Meaningful Coverage and Risk-Based Verification](#meaningful-coverage-and-risk-based-verification)
- [Illustrative Examples](#illustrative-examples)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

### Test Resources, Execution and Accountability

- [Test Data, Fixtures and Specialized Representations](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#test-data-fixtures-and-specialized-representations)
- [Test Doubles and Controlled Dependencies](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#test-doubles-and-controlled-dependencies)
- [Security, Defensive Coding and Integrity Verification](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#security-defensive-coding-and-integrity-verification)
- [Test Execution and Environment Responsibilities](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#test-execution-and-environment-responsibilities)
- [Results, Failure Reporting and Verification Evidence](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#results-failure-reporting-and-verification-evidence)
- [Human and AI Testing Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#human-and-ai-testing-accountability)
- [Test Maintenance, Review and Exceptions](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#test-maintenance-review-and-exceptions)

## Purpose and Scope

These Testing Standards establish the authoritative project-wide requirements and recommended practices for designing, organizing, implementing, executing, reviewing and maintaining tests and applicable supporting verification resources within the Asterweave project.

The standards establish applicable testing and verification expectations intended to support reliable demonstration that implemented capabilities and other development deliverables satisfy approved requirements.

Testing and verification must support correctness, reliability, maintainability, security, compatibility, reproducibility and effective collaboration among human and AI contributors.

Apply these standards to applicable first-party development and verification activities, including:

- Interactive fiction engine development.
- Creator development.
- Official host implementations.
- Other approved first-party product components.
- Applicable sample and demonstration resources.
- Development utilities and infrastructure.
- Test implementations and supporting verification resources.
- Applicable verification of other project deliverables.

Apply requirements according to the nature, purpose, scope, risks, approved responsibilities and applicable execution environment of the deliverable being verified.

The identification of components, resource categories, verification activities and execution environments in these standards does not establish corresponding product requirements, architectural decisions, implementation commitments, supported capabilities or development authorization.

Independent games, applications, integrations and other externally maintained resources are not required to adopt Asterweave's internal testing conventions solely because they use, modify or integrate Asterweave. Applicable licensing obligations, approved integration contracts and separately established requirements remain independent of these standards.

Material proposed for inclusion in the canonical Asterweave project must satisfy applicable project requirements and contribution evaluation procedures.

### Testing Standards Authority and Responsibilities

Maintain this document as the authoritative reference for Asterweave's approved testing-specific requirements and recommended practices, including:

- Testing principles and requirements traceability.
- Testing categories and their intended purposes.
- Test organization, resource placement and naming.
- Test design, assertions, readability and maintainability.
- Test isolation, repeatability and reliability.
- Meaningful test coverage and verification expectations.
- Test data, fixtures and controlled dependencies.
- Applicable behavioral, boundary, failure, regression, compatibility and security verification practices.
- Test execution responsibilities and applicable environment considerations.
- Test results, failure reporting and verification evidence.
- Human and AI testing accountability.
- Test review, maintenance and applicable exceptions.

Maintain substantive requirements in their respective authoritative documents. Reference related governing requirements rather than unnecessarily duplicating their contents.

The Testing Standards govern testing-specific practices and applicable general verification expectations. They do not replace the subject-specific requirements governing product behavior, architecture, technical contracts, documentation, coding, security, repository configuration, development infrastructure, contributor participation or development completion.

Human and AI contributors must follow the same applicable testing and verification requirements and recommended practices.

Contributors are responsible for identifying applicable requirements, assessing their verification activities and resources for conformity, accurately reporting results and limitations, maintaining affected resources within authorized scope and obtaining applicable approval for material changes or exceptions.

The maintainer retains authority over significant testing standards decisions, amendments, exceptions and final contribution acceptance, in accordance with the applicable contributor and issue management requirements.

### Testing and Verification Terminology

Use the following terminology consistently when describing testing and verification activities, resources and evidence.

| Term | Meaning |
|---|---|
| Verification | An activity that evaluates a deliverable, requirement, implementation, configuration or observed outcome against applicable approved requirements or established criteria. |
| Testing | Verification that exercises a subject under defined conditions and compares its observed behavior or outcomes with established expectations. |
| Test case | A defined verification scenario that identifies applicable conditions, inputs or actions and expected outcomes. |
| Test implementation | An executable implementation of one or more test cases. |
| Test procedure | Instructions or defined steps for performing applicable testing activities. |
| Test suite | A related collection of test cases or test implementations organized for verification purposes. |
| Test subject | The behavior, function, component, interface, system, integration or other capability being exercised by a test. |
| Expected result | The behavior or outcome established as correct according to applicable approved requirements and relevant test conditions. |
| Actual result | The behavior or outcome observed during execution or performance of the applicable verification activity. |
| Verification evidence | Recorded observations, results and supporting information sufficient to assess the applicable verification requirements within their stated scope and conditions. |
| Test coverage | The extent to which testing addresses applicable behavior, requirements, conditions, risks or other identified verification subjects. |

These definitions establish project terminology for testing and verification. They do not replace specialized terminology defined by applicable approved product requirements or technical contracts.

Testing may be automated or manually performed. Apply appropriate test design, execution and evidence requirements according to the nature of the activity.

Distinguish testing from other verification activities, including source inspection, documentation validation, architecture inspection, configuration verification, repository state verification and operational assessment.

A verification activity may involve multiple verification methods. Identify the methods actually used and the evidence each establishes.

Do not represent source inspection, configuration inspection, documentation review, planned test cases or other non-executed verification activities as evidence of actual runtime behavior.

Do not represent the existence of test implementations as evidence that the corresponding tests have been executed successfully.

Use the authoritative verification result classifications established in the Issue Management standard. Do not introduce competing completion or verification classifications.

### Relationships with Other Governing Requirements

Apply the following governing relationships according to their approved subject, scope and responsibilities.

| Governing source | Applicable responsibility |
|---|---|
| Project license and applicable licensing notices | Licensing obligations, copyright and attribution applicable to tests, verification resources and contributed material. |
| Contributor Policy | Contributor responsibilities, contribution rights, accountability and maintainer authority. |
| Code of Conduct | Community participation, conduct, truthful representation and confidentiality. |
| Security Policy | Security responsibilities, vulnerability verification, information protection and applicable reporting requirements. |
| Programming Language and Runtime Standards | Approved programming languages, execution environments, portability, compatibility, runtime validation and dependencies. |
| Documentation Standards | Documentation authority, organization, naming, presentation, decision records, references, accountability, maintenance and verification. |
| Coding Standards | General source organization, naming, formatting, documentation, licensing notices, engineering quality, defensive coding and maintainability conventions applicable to test source and supporting resources. |
| Issue Management and Definition of Done | Development authorization, approved scope, workflow, verification classifications, evidence, exceptions and completion requirements. |
| Testing Standards | Testing-specific practices, applicable verification expectations and test quality requirements. |
| Approved product requirements | Product objectives, capabilities, constraints and required outcomes to be verified. |
| Approved architecture documentation | Architectural principles, component responsibilities, system boundaries and technical designs to be verified. |
| Approved technical contracts | Normative interfaces, data formats, behavior, invariants and technical obligations to be verified. |
| Approved development infrastructure standards | Development environment, testing technologies, execution procedures, tooling and applicable infrastructure requirements. |
| Approved development workflow standards | Applicable development, review, integration and automated verification procedures. |
| Enduring decision records | Significant approved technical decisions, constraints, rationale, consequences and supersession. |
| GitHub Issues and approved issue records | Approved work scope, acceptance criteria, issue-specific decisions, authorization and development evidence. |
| AI contributor instructions | Operational instructions and authoritative references for AI contributors. |

The responsibilities of future governing resources apply when corresponding requirements and resources have been approved and established.

Do not interpret identification of a future governing resource or verification responsibility as establishing its substantive requirements or implementation.

Apply the Coding Standards to test implementations and supporting source resources. Apply approved testing-specific conventions according to their defined scope.

Preserve intentionally constructed test data, specialized representations and other verification resources whose meaningful characteristics require treatment different from ordinary source or documentation conventions, in accordance with applicable approved requirements.

Apply the Documentation Standards to applicable test documentation, verification guidance and supporting project documentation.

Apply the Issue Management standard to development verification evidence, acceptance criteria tracking, verification classifications, approved exceptions and completion.

Maintain detailed execution procedures and testing infrastructure instructions in their applicable authoritative development infrastructure or workflow documentation once established.

Testing technology, infrastructure configuration and automated verification mechanisms must conform to applicable approved testing requirements. Their configuration or observed behavior does not independently establish or amend those requirements.

### Authority, Precedence and Conflict Resolution

Apply the [authority, precedence and conflict resolution requirements](DOCUMENTATION_STANDARDS.md#authority-precedence-and-conflict-resolution) in the Documentation Standards according to the subject and scope of applicable approved requirements.

Do not infer precedence solely from a document's filename, location, revision date, publication date, author or presentation.

The project license and other applicable obligations remain binding. Testing standards, verification results, configuration, issue decisions and maintainer approval cannot waive obligations outside the maintainer's authority.

Testing conventions do not supersede applicable approved programming language, runtime, security, architectural, behavioral or technical contract requirements.

Approved technical contracts and architectural requirements do not independently amend general testing or coding conventions merely because their implementation requires verification.

Respect explicitly approved supersession, applicable approved amendments and authorized exceptions.

An explicitly approved decision may establish or amend applicable testing requirements before the corresponding authoritative documentation or infrastructure is updated. Preserve traceability, identify the discrepancy and reconcile affected resources through authorized work.

Do not treat an ordinary issue, proposed test, external recommendation, existing implementation, passing test, historical practice or configuration setting as an implicit amendment to an approved requirement.

Tests and expected results must be consistent with applicable approved requirements. Existing implementation behavior does not independently establish the correct expected result.

Actual test results and other verification evidence establish observed outcomes within their applicable scope and conditions. They do not independently establish new product requirements, amend approved requirements or demonstrate behavior outside the verified scope.

When applicable requirements appear ambiguous or conflicting, or when expected or observed results materially differ from approved requirements:

- Identify the governing requirements, applicable test expectations, affected resources and available evidence.
- Determine whether an explicitly approved amendment, superseding decision or applicable exception resolves the discrepancy.
- Assess the affected scope, requirements, risks, dependencies and verification obligations.
- Raise unresolved material discrepancies for maintainer resolution before proceeding with affected work.
- Record approved resolutions and reconcile affected tests, documentation, implementation resources and verification evidence through applicable authorization and verification procedures.

Do not change an expected result solely to make a test pass when the underlying approved requirement remains unchanged.

Unrelated authorized work may proceed where it does not depend on the unresolved requirement or compromise project integrity.

Preserve historical and superseded information where required for traceability. Do not automatically adopt historical testing conventions, test technologies, infrastructure, architectural requirements, technical contracts or implementation-specific verification procedures.

### Requirement Terminology

Apply the authoritative [requirement terminology](DOCUMENTATION_STANDARDS.md#requirement-terminology) in the Documentation Standards, including mandatory requirements, prohibitions, recommendations, permitted choices and capability distinctions.

Prefer lowercase requirement terminology in ordinary testing standards documentation.

Use ordinary imperative wording where it clearly establishes an applicable requirement.

Distinguish mandatory requirements, recommended practices, permitted choices, informative guidance and illustrative examples.

A permitted testing practice does not independently establish a supported capability or authorize adoption of a testing technology, dependency or significant architectural decision.

Recommended practices permit appropriate engineering judgment within approved requirements. Material deviations require justification in the applicable development or review context.

Deviations from mandatory requirements require an applicable approved exception or amendment. Contributors must not independently reinterpret mandatory requirements as preferences.

Follow applicable maintainer authorization, contributor autonomy, review and exception requirements.

### External References and Illustrative Examples

Use applicable authoritative technical specifications and reliable technical references to support the establishment, interpretation and maintenance of testing standards.

Distinguish binding technical specifications and approved project requirements from informative external testing guidance, recommendations and examples.

External testing standards, frameworks, methodologies and recommendations do not independently establish Asterweave testing requirements.

Adopt external conventions only through applicable project approval procedures.

Maintain illustrative examples consistent with applicable approved language, runtime, coding, security, licensing and documentation requirements.

Examples explain applicable testing and verification practices. They do not independently establish product behavior, public interfaces, architectural decisions, technical contracts, testing technologies or implemented capabilities.

Clearly identify pseudocode, hypothetical subjects, illustrative interfaces, example results and other representations whose limitations materially affect interpretation.

Verify material technical claims and examples according to applicable standards and their intended purpose.

Do not represent illustrative test results or generated verification examples as actual execution evidence.

### Testing Standards Boundaries

Establish testing practices according to approved programming languages, runtime requirements, product requirements, technical decisions and applicable development responsibilities.

Testing requirements may establish expectations for reliable test design, meaningful assertions, coverage, isolation, repeatability, security, maintainability and verification evidence without prescribing a particular testing framework, runner, testing architecture or product implementation design.

Do not use these standards to introduce unapproved:

- Programming languages or runtime environments.
- Testing frameworks, runners or assertion libraries.
- Development dependencies or package configurations.
- Automated testing infrastructure or coverage tooling.
- Continuous integration or deployment mechanisms.
- Product capabilities or implementation requirements.
- Architectural requirements, subsystem designs or technical contracts.

Establish specific testing technologies, infrastructure, execution mechanisms and automated verification procedures through their applicable separately approved decisions.

Establish product-specific and subsystem-specific verification requirements according to applicable approved product requirements, architecture documentation, technical contracts and development scope.

Extend testing conventions incrementally as relevant language, runtime, architecture, technical, infrastructure and development workflow decisions are approved.

Apply testing and verification requirements proportionately to the applicable deliverable. Do not impose unrelated testing activities solely to satisfy an arbitrary testing category, procedure or administrative expectation.

Approval of these Testing Standards or an individual testing standards decision does not independently authorize implementation, repository changes, pull request creation, merge or issue closure.

Follow applicable approved scope, authorization, implementation and verification requirements.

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

## Test Organization and Resource Placement

### Organizational Principles

Organize test implementations and supporting verification resources according to their approved responsibilities, relationships, verification objectives and applicable maintenance requirements.

Preserve the established repository organization and principal directory responsibilities.

Maintain an organization that supports discoverability, understandable verification boundaries, cohesive maintenance and meaningful relationships between implementation resources and their associated verification resources.

Prefer responsibility-oriented organization that broadly corresponds to approved product and implementation organization where appropriate.

Organize tests according to meaningful verification subjects and responsibilities rather than mechanically reproducing all testing categories, verification dimensions or implementation directories.

Use specialized verification groupings where their distinct responsibilities, cross-component scope, execution environments, supporting resources or maintenance requirements justify separation.

Do not require every test to belong to a separate directory for each applicable testing category or verification dimension.

Do not establish an artificial one-to-one relationship between source files, test files and test directories.

Introduce files and directories when actual approved resources or meaningful organizational responsibilities justify their existence.

Avoid speculative test hierarchies, empty category directories, placeholder test implementations and unnecessary organizational subdivisions.

Apply the applicable Coding Standards, Documentation Standards, repository organization requirements and approved technical decisions.

Test organization does not independently establish product architecture, implementation dependencies, public interfaces, authority boundaries, supported capabilities or development authorization.

### Principal Resource Locations

Apply the following established repository resource placement boundaries.

| Location | Principal responsibility |
|---|---|
| `src/` | First-party product source code and associated implementation resources. |
| `tests/` | Test implementations, test-specific data, fixtures, test doubles, utilities and supporting verification resources. |
| `samples/` | Approved public examples, demonstration games, illustrative integrations and associated demonstration resources. |
| `docs/` | Authoritative project documentation, requirements, architecture, technical contracts, development standards and general instructional resources. |

Maintain test implementations and test-specific supporting resources in `tests/` unless a separately approved resource placement requirement establishes another location.

Do not introduce ordinary test implementations into production source directories solely for convenience or proximity to the implementation being verified.

Maintain production implementation in its applicable approved source location.

Do not place reusable production behavior in test directories solely to avoid establishing appropriate implementation responsibilities.

Maintain authoritative Testing Standards and general development documentation in their designated authoritative documentation locations.

Resource-specific documentation may accompany test implementations and supporting verification resources where this improves understanding, usage or maintenance.

Maintain execution infrastructure, platform-required resources, development configuration and other supporting resources in their applicable approved locations.

Do not infer approval of a testing technology, configuration file, execution mechanism or additional resource location from the general resource placement boundaries.

### Responsibility-Oriented Test Organization

Establish internal test organization incrementally as approved implementation resources and verification responsibilities are introduced.

Prefer organizing focused tests according to the product, component, domain, interface or cohesive responsibility being verified.

Broad correspondence with approved source organization should support locating relevant tests and assessing verification impacts when implementation responsibilities change.

Exact mirroring of source directory structure is not mandatory.

Adapt test organization where the verification subject, implementation relationships, shared requirements, execution conditions or maintenance responsibilities justify a different structure.

A cohesive group of test cases may verify multiple related implementation resources.

Multiple test files may verify different meaningful responsibilities, conditions or contracts associated with the same implementation resource.

Do not create separate test files or directories solely because each source file, function, method or declaration exists.

Do not consolidate unrelated verification responsibilities into a single test file or directory solely to reduce resource counts.

Prefer test files and directories with clear principal responsibilities.

Assess organizational cohesion according to the verification objectives, affected requirements, readability, complexity, change patterns, execution needs and maintenance implications.

Do not impose arbitrary mandatory limits on test file length, case count, directory depth or the number of test resources associated with an implementation resource.

Separate or consolidate verification resources where doing so materially improves clarity, cohesion, independent maintenance or applicable execution responsibilities.

Maintain applicable source and test relationships without unnecessarily coupling test organization to incidental implementation structure.

### Specialized Verification Groupings

Establish specialized verification groupings where their responsibilities cannot be represented clearly or maintained appropriately within ordinary responsibility-oriented organization.

Applicable specialized groupings may include:

- Cross-component integration verification.
- Public interface and contract verification.
- System and end-to-end verification.
- Architecture and structural verification.
- Host-specific and environment-specific verification.
- Development and testing infrastructure verification.
- Packaging and distribution verification.
- Other approved specialized verification responsibilities.

The identification of these possible groupings does not establish mandatory directories, testing technologies, implementation structures or supported capabilities.

Locate specialized verification resources according to their principal verification responsibilities and applicable organizational boundaries.

A specialized grouping may contain tests addressing multiple testing scopes and verification dimensions.

Do not require a separate security, regression, boundary, determinism, isolation or other cross-cutting directory solely because tests address the corresponding verification dimension.

Maintain such tests with their relevant verification subjects unless a distinct grouping is justified by actual responsibilities, risks, resource needs, execution conditions or maintenance requirements.

Where specialized verification addresses multiple implementation responsibilities, organize the corresponding resources around the meaningful integration boundary, contract, workflow or other verification objective.

Avoid duplicating test implementations solely to place equivalent verification within multiple organizational groupings.

Use appropriate references, descriptions or existing development evidence to identify relevant relationships when a verification resource serves multiple responsibilities.

### Test Data and Fixture Placement

Maintain test-specific data and fixtures according to their intended verification purposes, ownership, applicable resource requirements and reuse.

Prefer simple inline test data where it is sufficiently clear, cohesive and maintainable within the associated test case or test implementation.

Use separate fixture resources where their size, representation, complexity, reuse, readability or verification purpose justifies separation from test implementations.

Locate fixtures used exclusively by a test file, suite or cohesive verification responsibility near the associated test resources where practical.

Locate fixtures shared within a component or verification area in an appropriate location within that area's test organization.

Locate fixtures shared across otherwise distinct verification areas in an appropriate shared fixture location when meaningful reuse or maintenance requirements justify shared ownership.

Do not establish a mandatory centralized fixture collection for all verification data.

Do not duplicate substantial fixture resources unnecessarily where shared ownership provides an appropriate and maintainable alternative.

Separate fixtures with materially different verification purposes, ownership, compatibility requirements or lifecycle responsibilities where appropriate.

Preserve intentionally malformed, specialized, version-specific and exact-representation fixtures according to applicable Coding Standards and testing-specific preservation requirements.

Do not reorganize, normalize, reformat or regenerate a fixture in ways that alter its intended verification characteristics without appropriate assessment and authorization.

Maintain fixture references, applicable provenance, licensing information and supporting documentation.

Protect private, confidential, sensitive and unauthorized material in accordance with applicable project security, contribution and information protection requirements.

Apply detailed test data, fixture and specialized representation requirements as established in the applicable sections of these standards.

### Test Support Resources

Organize test-specific supporting source resources according to their actual responsibilities and the verification resources they support.

Test support resources may include:

- Fixture construction utilities.
- Test setup and cleanup functions.
- Reusable verification helpers.
- Independently established reference calculations.
- Test-specific resource management utilities.
- Test doubles and controlled collaborators.
- Other approved supporting verification resources.

Prefer keeping test-specific support resources within the smallest cohesive organizational scope that satisfies their responsibilities.

Simple helpers used exclusively by a test file or cohesive suite may remain within the associated test implementation.

Extract support resources into separate files when their responsibilities, complexity, reuse or maintainability justify separation.

Maintain component-specific supporting resources within the associated test organization where appropriate.

Establish shared test support resources where demonstrated reuse or meaningful organizational benefit justifies shared ownership.

Shared test support resources must have clear responsibilities.

Avoid unnecessary aggregation of unrelated test functionality into miscellaneous utility modules, generic test frameworks or speculative abstractions.

Do not establish additional dependencies, generalized infrastructure or shared mutable test state solely to facilitate support resource reuse.

Maintain appropriate boundaries between test implementations, test fixtures, test support resources, production implementation and approved execution infrastructure.

Apply the Coding Standards to supporting source resources and the applicable Testing Standards to their verification-specific responsibilities.

Verify material supporting behavior where defects in a supporting resource could undermine the reliability or correctness of associated verification activities.

The presence of a supporting resource does not establish that the resource itself has been independently verified.

### Production and Verification Boundaries

Preserve the distinction between production implementation and test-only resources.

Production implementation must not depend on test implementations, test-only fixtures, test doubles or test-specific support resources.

Test resources may depend on applicable production resources through intended interfaces or other approved verification mechanisms.

Apply approved architectural, dependency, interface, security and authority requirements to the relationships between production implementation and verification resources.

Do not modify production dependency direction, expose additional public interfaces, weaken encapsulation or introduce production testing backdoors solely to accommodate test organization.

Test-only handlers, collaborators, synthetic implementations and other supporting resources must remain identifiable as verification resources.

Do not represent the behavior of test-only implementations as implemented production functionality.

Assess applicable resource inclusion and exclusion requirements when developing approved packaging or distribution mechanisms.

Do not introduce packaging mechanisms or specific distribution configurations solely through these organizational conventions.

### Samples, Demonstrations and Verification Resources

Distinguish resources intended primarily to demonstrate approved capabilities from resources intended primarily to verify applicable requirements.

Maintain test-only fixtures and supporting verification resources in the applicable test organization.

Maintain approved public examples and demonstration resources in `samples/`.

A public demonstration resource may also serve as an input or subject of applicable verification.

Where an approved sample or demonstration resource provides an appropriate verification subject, tests may reference that resource rather than unnecessarily duplicate it.

Preserve the sample's principal demonstration responsibility and applicable documentation, licensing and maintenance requirements.

Do not make the correctness of essential focused tests unnecessarily dependent on incidental changes to public demonstration content.

Assess whether changes to a shared demonstration resource could invalidate verification assumptions, expected results or previously established evidence.

Use dedicated test fixtures where stable controlled inputs, deliberately invalid content, specialized representations or independent maintenance responsibilities justify separation from demonstration resources.

Do not treat the existence of sample content, fixture data or illustrative integrations as evidence of successfully implemented or verified product capabilities.

### Generated and Local Verification Artifacts

Distinguish maintained test resources from artifacts generated during local or automated verification.

Generated and local verification artifacts may include:

- Test execution reports and logs.
- Coverage reports.
- Temporary fixture copies and generated test inputs.
- Temporary execution directories and intermediate files.
- Local diagnostic output.
- Local saves and other test-generated state.
- Other transient verification resources.

Do not commit generated test reports, local verification artifacts, private game content, local saves, credentials or other excluded resources.

Follow the approved repository exclusion requirements and applicable security and information protection policies.

Use appropriate approved temporary or excluded locations for transient verification resources.

Do not treat repository ignore rules as a security boundary or a substitute for reviewing material before publication.

Preserve intentionally maintained expected-result representations, approved reference data and committed verification fixtures as distinct from transient generated reports and local execution artifacts.

Where a generated representation is proposed for inclusion as a maintained verification resource, establish its verification purpose, applicable ownership, provenance, expected-result independence and maintenance requirements.

Do not automatically promote generated output into an authoritative test fixture or expected result.

Record applicable verification evidence in the designated development records using approved reporting practices.

Retain additional verification artifacts only according to applicable approved requirements, execution infrastructure and information protection responsibilities.

The organizational requirements for generated and local verification artifacts do not independently establish additional ignore rules, report formats, retention mechanisms, artifact storage infrastructure or execution tooling.

### Directory Documentation and Navigation

Maintain applicable directory documentation in accordance with the Documentation Standards and approved repository organization requirements.

Maintain `tests/README.md` as the principal entry point for the test directory.

Describe its approved purpose, responsibilities, boundaries, significant available resources and applicable authoritative references.

Maintain README files in established project-content directories according to the applicable Documentation Standards.

Assess the need for resource-specific documentation and local navigation when introducing meaningful test organizational areas.

Do not establish placeholder directories or unnecessary documentation solely to represent anticipated testing resources.

Directory documentation may describe:

- Principal verification responsibilities.
- Relationships with relevant implementation resources.
- Significant fixtures and supporting verification resources.
- Applicable environment or execution requirements.
- Specialized verification conditions and limitations.
- Relevant authoritative requirements and supporting documentation.

Maintain general testing requirements in the authoritative Testing Standards rather than duplicating them throughout directory README files.

Maintain general execution infrastructure and workflow procedures in their applicable authoritative locations.

Describe actual resource availability and established responsibilities accurately.

Do not represent anticipated test files, planned infrastructure, intended coverage or future verification capabilities as existing or successfully verified.

Maintain applicable links and navigation as significant verification resources and organizational responsibilities evolve.

### Path Consistency and Resource References

Apply the Coding Standards and Documentation Standards to applicable test paths, filenames, resource references, imports and documentation links.

Use exact filename and directory-name capitalization.

Preserve applicable filesystem and execution-environment portability requirements.

Do not rely on case-insensitive path resolution or undocumented environment-specific behavior.

Prefer maintainable resource references consistent with the approved programming language, module and execution environment requirements.

Resolve test-specific resource locations using appropriate approved mechanisms.

Do not introduce unapproved path aliases, module resolution mechanisms, loaders, directory discovery conventions or execution dependencies.

Assess applicable runner discovery, resource loading and execution requirements when the corresponding testing technologies and infrastructure are established.

Verify affected paths, imports, fixture references, documentation links and applicable configuration references when introducing, moving, renaming or removing verification resources.

Preserve resource identities where they form part of an applicable approved interface, compatibility requirement or externally governed resource convention.

### Organization Maintenance and Evolution

Maintain test organization incrementally as approved product capabilities, technical requirements, implementation responsibilities and verification resources evolve.

Prefer extending existing cohesive organizational structures where they continue to satisfy applicable verification responsibilities.

Assess whether changes to source organization, component responsibilities, contracts or integration boundaries require corresponding changes to test organization.

Do not mechanically mirror every source refactoring or implementation relocation when the applicable verification responsibilities and existing organization remain appropriate.

Maintain traceability between relevant approved requirements, implementation responsibilities, test resources and verification evidence.

Assess the effects of organizational changes on test discovery, execution, imports, resource loading, fixture ownership, documentation, applicable configuration and verification evidence.

Verify affected relationships and execution behavior as appropriate after authorized organizational changes.

Do not assume that moving or renaming a test resource preserves its discovery, execution or verification effectiveness.

Avoid unrelated test reorganizations solely to impose stylistic uniformity during otherwise focused development work.

Routine file and directory organization within approved boundaries may be performed as part of authorized engineering work.

Obtain applicable maintainer approval before materially changing principal repository responsibilities, approved organizational boundaries, architecture-dependent resource placement or established specialized conventions.

Preserve relevant historical verification evidence and traceability when reorganizing current verification resources.

Follow applicable test maintenance, execution, verification evidence, documentation and exception requirements.

Do not treat a proposed organizational improvement as independent authorization to restructure existing resources.

Establish specific test directory structures, testing technologies, execution discovery conventions and infrastructure-related resource locations incrementally through their applicable approved development and technical decisions.

## Test Naming and Identification

### Naming Principles

Use descriptive, consistent and meaningful names for test implementations, test suites, test cases, supporting resources and applicable verification identifiers.

Choose names that communicate the principal verification subject, intended behavior, relevant conditions or supporting responsibility of the associated resource.

Maintain naming consistency with applicable approved requirements, established project terminology, the Coding Standards, the Documentation Standards and approved repository organization.

Prefer descriptive English terminology appropriate to the applicable verification responsibility.

Names should support discoverability, comprehension, diagnostic interpretation, requirements traceability and maintenance.

Avoid unnecessarily generic names, ambiguous abbreviations, misleading descriptions and naming complexity that does not provide meaningful engineering value.

Apply naming conventions according to the actual responsibility of the named resource rather than solely according to its directory location or associated testing category.

Test naming does not independently establish product requirements, approved interfaces, implemented capabilities, verification coverage, execution behavior or testing infrastructure.

### Test Directory Naming

Apply the approved source directory naming conventions to ordinary test directories.

Use descriptive lowercase directory names.

Separate multiple words with hyphens where necessary.

Prefer names that communicate a meaningful verification subject, associated implementation responsibility, specialized verification responsibility or supporting resource ownership.

Maintain broad correspondence with approved source organization where appropriate.

Do not require exact directory-name correspondence where verification responsibilities justify a different organization.

Do not introduce mandatory category directories, numeric ordering prefixes, issue identifiers, temporary development descriptions or arbitrary version suffixes into ordinary test directory names.

Preserve applicable platform-required directories, externally governed resource structures and approved specialized naming conventions.

Introduce directories only where their actual verification responsibilities or approved organizational needs justify them.

Apply the test organization and resource placement requirements established in these standards.

### JavaScript Test Implementation Filenames

Use descriptive filenames for ordinary first-party JavaScript test implementation files.

Use the lowercase `.test.js` suffix for JavaScript files principally responsible for implementing executable test cases or suites.

Apply the following naming conventions to the filename portion preceding `.test.js`.

| Principal verification subject | Naming convention | Illustrative filename |
|---|---|---|
| A named class | PascalCase | `ValidationResult.test.js` |
| A named function | camelCase | `validateInput.test.js` |
| A cohesive collection of related functions | camelCase | `numericUtilities.test.js` |
| A component or behavioral responsibility | camelCase | `inputProcessing.test.js` |
| A contract, integration boundary or workflow | camelCase | `initializationWorkflow.test.js` |
| A specialized verification responsibility | camelCase | `moduleBoundaries.test.js` |

Where a test implementation principally verifies a named class or named function, prefer a filename corresponding to the applicable declaration's identifier.

Where the principal verification subject consists of multiple related implementation resources, use a descriptive filename representing their cohesive verification responsibility.

Where multiple test files verify distinct responsibilities associated with the same named implementation resource, use descriptive qualifiers or responsibility-oriented names to distinguish their intended verification objectives.

A test file that verifies behavior involving several classes does not independently require PascalCase naming.

A test file containing test-specific class declarations does not require PascalCase naming unless its principal verification subject otherwise justifies that convention.

Do not create unnecessary test files solely to establish filename correspondence with individual source declarations.

Distinguish test implementation filenames from ordinary supporting JavaScript module filenames.

Do not apply the `.test.js` suffix to files whose principal responsibility is providing fixtures, helpers, test doubles or other non-test supporting resources.

A test verifying the behavior of a supporting resource may use the ordinary test implementation naming convention.

Preserve the approved native ECMAScript module and JavaScript requirements.

Alternative extensions, specialized filenames or externally governed names may be used where an applicable approved environment, resource format, discovery requirement or technical decision justifies the variation.

Do not establish an alternative module system, additional programming language, test framework or execution technology through filename conventions.

The `.test.js` naming convention does not independently establish runner discovery behavior, test execution mechanisms or compatibility with a particular testing technology.

Verify applicable filename recognition and discovery behavior when the corresponding testing technologies and infrastructure are established.

### Test Suite Naming

Use descriptive suite names where test cases are organized into named suites or equivalent groupings.

A suite name should identify its principal verification subject, applicable responsibility, relevant behavioral area or meaningful verification context.

Prefer names that provide useful context for understanding the associated test cases and interpreting verification results.

A suite name may correspond to a named class, function, component, interface, technical contract, workflow or other meaningful verification responsibility.

Use established identifier spelling and capitalization where a suite name intentionally refers to an existing named implementation resource.

Use readable descriptive terminology where a suite represents behavior or responsibilities rather than an individual named declaration.

Nested suite names may provide additional context where the resulting organization improves clarity and maintainability.

Do not introduce nested suites solely to reproduce the source directory hierarchy, testing classification catalog or implementation call structure.

Do not require a named suite for every test implementation where the test cases and surrounding context already provide sufficient identification.

Avoid redundant suite names and unnecessary repetition of information already supplied by meaningful surrounding context.

Suite names and grouping conventions do not independently establish a required testing framework, suite declaration mechanism or execution hierarchy.

### Test Case Naming

Use descriptive test case names that communicate the intended verification objective and expected behavior.

Prefer concise present-tense behavioral phrases for ordinary test case descriptions.

Include relevant conditions, inputs, expected outcomes or required effects where they are necessary to distinguish the verification objective.

A useful test case name should enable contributors to understand the principal behavior being verified without requiring immediate inspection of the complete test implementation.

Use surrounding suite or verification context to avoid unnecessary repetition where the resulting test identification remains clear.

Prefer names that distinguish successful behavior, expected unsuccessful outcomes, invalid input, relevant boundary conditions, state preservation and other materially different verification objectives.

Describe the expected behavior of the test subject rather than merely stating that a test exists or an operation is being executed.

Do not use generic descriptions such as `test1`, `works correctly`, `basic test` or equivalent names when they fail to communicate a meaningful verification objective.

Do not require a universal test case naming prefix, sentence template or grammatical structure where another descriptive form communicates the verification objective more clearly.

Do not require every test name to include the complete setup, action sequence, expected result and applicable requirement reference.

Include sufficient information to distinguish materially different test scenarios.

Names should be distinguishable within their applicable suite, file or other meaningful reporting context.

Do not require test case names to be globally unique throughout the entire repository.

Where multiple test cases have equivalent descriptions in different verification contexts, preserve sufficient surrounding context to distinguish their execution results and intended responsibilities.

Do not treat a descriptive test name as evidence that its implementation actually verifies the stated behavior.

Maintain consistency between the test description, actual test conditions, assertions and applicable expected results.

### Parameterized and Generated Test Identification

Where approved test implementations exercise multiple representative inputs, conditions or generated scenarios, maintain sufficient identification of individual cases or relevant scenario groups.

Prefer descriptive scenario labels where they improve comprehension and diagnostic usefulness.

Include meaningful input characteristics, condition names, boundary descriptions or other appropriate distinctions where individual scenario outcomes need to be understood independently.

Do not rely solely on arbitrary numerical case positions where more meaningful identification is practical and materially improves diagnosis.

Numerical indexes may supplement descriptive identification or distinguish generated scenarios where appropriate.

Where scenario identity depends on generated inputs, random generation, recorded seeds or other relevant generation conditions, preserve sufficient applicable information to identify and reproduce material failures.

Do not include credentials, private content, sensitive values or unauthorized information in generated case names, reporting identifiers or diagnostic descriptions.

Do not generate excessively large or unintelligible case names from complete input representations where concise identification and separately controlled diagnostic information provide sufficient evidence.

Apply the applicable determinism, repeatability, test data, security and verification evidence requirements.

Parameterized and generated test naming conventions do not independently require a particular testing framework, data-driven execution mechanism, random generator or property-testing technology.

### Test Support Resource Naming

Apply the Coding Standards to ordinary JavaScript files and declarations whose principal responsibilities involve test support rather than executable test cases.

Use meaningful names that communicate the supporting responsibility of the resource.

| Principal supporting responsibility | Illustrative filename |
|---|---|
| Fixture construction function | `createTestInput.js` |
| Cohesive fixture construction utilities | `inputFixtures.js` |
| State preparation function | `prepareTestState.js` |
| Test-specific assertion helper | `assertStatePreserved.js` |
| Independently established reference calculation | `calculateReferenceTotal.js` |
| Synthetic collaborator class | `FakeInputProvider.js` |
| Test-specific resource management utilities | `testResources.js` |

Use test-specific qualifiers where they communicate a meaningful responsibility or distinguish a supporting resource from a corresponding production resource.

Do not require every helper, utility, variable or supporting type to contain a `test` prefix or suffix when its purpose is already clear from its name and context.

Avoid broad or misleading support resource names that obscure distinct responsibilities.

Prefer names that identify what a supporting operation creates, prepares, verifies, observes, substitutes or manages.

Where a supporting resource provides a substitute collaborator, use a name that accurately communicates its role and applicable behavior.

Do not represent a test double or synthetic implementation as a complete production implementation through its naming or documentation.

Apply the applicable test double, support resource, source documentation and maintainability requirements.

### Test Data and Fixture Naming

Use descriptive names for maintained test data and fixture resources.

Prefer lowercase, hyphen-separated descriptive filenames for ordinary non-source fixture resources.

Use filename extensions appropriate to the intended resource format or applicable specialized verification purpose.

Choose names that communicate the principal verification condition, data responsibility, relevant representation, applicable compatibility requirement or intended use.

| Fixture responsibility | Illustrative filename |
|---|---|
| Representative valid input | `valid-input.json` |
| Input containing an invalid identifier | `invalid-identifier.json` |
| Deliberately malformed representation | `malformed-input.json` |
| Required boundary scenario | `maximum-value.json` |
| Shared reference data | `reference-values.json` |
| Version-specific compatibility data | `format-v1.json` |

These examples do not establish product data schemas, identifier rules, format versions or supported limits.

Use qualifiers such as `valid`, `invalid`, `malformed`, `empty`, `minimum`, `maximum`, `reference` or version identifiers where they accurately communicate a meaningful verification distinction.

Do not name a resource as valid, canonical, authoritative or verified unless that characterization is justified by its intended conditions and applicable requirements.

Preserve exact externally governed filenames, format-specific identities, compatibility representations and intentionally specialized names where they are relevant to verification.

Do not rename, normalize or otherwise alter meaningful fixture identifiers or representations solely to impose ordinary source or resource naming conventions.

Deliberately invalid file extensions, filenames, paths and identifiers may be maintained where they are required to verify applicable behavior and can be represented safely within the approved development environment.

Assess applicable filesystem portability, repository integrity and security considerations when constructing specialized filename or path scenarios.

Where a specialized representation cannot be safely or portably maintained as a repository resource, use an appropriate approved verification approach that preserves the intended test objective.

Do not expose private content, confidential information, credentials or other sensitive values through fixture filenames or identifiers.

Apply the applicable test data, fixture preservation, security, licensing and information protection requirements.

### JavaScript Identifiers Within Test Resources

Apply the approved JavaScript identifier naming conventions to test implementations and supporting source resources.

Use descriptive identifiers that communicate relevant test conditions, inputs, expected values, observed results, affected state and supporting responsibilities.

Prefer meaningful distinctions between expected and actual results where both are represented.

Use contextual qualifiers where they improve understanding of state, ownership, lifecycle, conditions or verification objectives.

Appropriate illustrative identifiers include:

- `expectedResult`
- `actualResult`
- `validInput`
- `invalidInput`
- `initialState`
- `resultingState`
- `expectedCount`
- `actualCount`
- `referenceValue`
- `candidateValue`

These identifiers are examples rather than mandatory names.

Do not require test implementations to declare separate variables for values that are more clearly expressed directly within the applicable verification statements.

Do not introduce routine type-encoding prefixes, test-specific naming markers or redundant qualifiers where they do not improve comprehension.

Preserve applicable contract-defined property names, authored identifiers, diagnostic codes, serialized fields and other externally governed values.

Do not apply ordinary JavaScript identifier conventions to test data values whose exact representation forms part of the intended verification scenario.

Apply the applicable Coding Standards, source documentation and specialized representation requirements.

### Regression and Requirements Identification

Maintain meaningful identification of tests that verify approved requirements, defect corrections and regression protection.

Prefer naming regression tests according to the behavior or condition being protected rather than solely according to an issue number or historical defect identifier.

Include applicable issue, contract or requirement references where they materially improve traceability, comprehension or maintenance.

Such references may be established through descriptive test documentation, associated source comments, applicable development records or other appropriate traceability mechanisms.

An approved defect identifier may supplement a descriptive test name where doing so provides meaningful value.

Do not require issue identifiers, requirement identifiers or defect numbers in every regression test name, filename or directory.

Do not introduce mandatory test case identification schemes, numeric test identifiers, classification prefixes or separate test inventories without a demonstrated requirement and applicable approval.

Where an approved requirement or verification mechanism establishes a stable identifier, preserve its identity and applicable references.

Do not confuse a descriptive test identifier with successful verification evidence.

Apply the requirements traceability and regression verification requirements established in these standards.

### Naming Consistency, Portability and Maintenance

Apply the Coding Standards to applicable filename, directory-name, identifier and path consistency requirements.

Preserve applicable filesystem compatibility, exact path capitalization and approved execution environment requirements.

Do not introduce sibling resources whose names differ only by capitalization.

Avoid ordinary filenames and directory names containing spaces, filesystem-incompatible characters, reserved platform names or unnecessary punctuation.

Specialized verification resources may intentionally exercise such naming conditions where their representation and execution are safe, appropriate and authorized.

Maintain names consistent with the actual responsibilities and intended verification objectives of the associated resources.

Review affected test names, identifiers, references and supporting documentation when approved requirements, verification subjects or resource responsibilities materially change.

Correct misleading or obsolete test names where their continued use would impair comprehension, traceability or diagnostic interpretation.

Do not rename unrelated verification resources solely to impose stylistic uniformity during otherwise focused development work.

Assess applicable test discovery, execution filtering, reporting, fixture loading, import, documentation and configuration impacts before renaming established verification resources.

Verify affected resource references and applicable execution behavior following authorized changes.

Preserve relevant historical issue records, revision-specific verification evidence and traceability when current verification resources are renamed.

Do not assume that a renamed test remains discoverable or that previously recorded evidence independently verifies the renamed implementation.

Obtain applicable approval before introducing materially different naming conventions, externally significant identifier changes or specialized naming requirements.

Follow applicable organization, maintenance, review and exception procedures.

Establish additional technology-specific discovery, filtering, reporting and identification conventions through their applicable separately approved decisions.

## JavaScript and Supporting Resource Conventions

### Applicability of Existing Engineering Standards

Treat test implementations and supporting verification resources as maintained engineering resources subject to applicable approved project requirements.

Apply the Programming Language and Runtime Standards, Coding Standards, Documentation Standards, licensing requirements, security requirements and applicable approved technical decisions to test implementations and supporting resources.

Apply those requirements according to the actual responsibilities, execution environments, resource formats, verification objectives and applicable technical constraints of the resources.

Maintain the same applicable substantive engineering requirements for human-authored, AI-assisted and authorized AI-generated verification resources.

Testing-specific conventions supplement applicable general engineering standards. They do not independently replace or supersede requirements governing programming languages, runtime environments, coding, documentation, licensing, security or architecture.

Apply established specialized-resource variations where ordinary source or formatting conventions would alter meaningful verification characteristics.

Do not classify ordinary maintained test implementations or supporting source resources as specialized resources solely to avoid applicable engineering requirements.

Distinguish expressly permitted variations from departures requiring an approved exception or amendment.

Obtain applicable approval before introducing material requirements, conventions or exceptions not established by existing authoritative standards.

### Approved Programming Language and Module Requirements

Use standard ECMAScript JavaScript for first-party executable test implementations and supporting source resources.

Use native ECMAScript modules in accordance with the approved Programming Language and Runtime Standards and Coding Standards.

Use finalized ECMAScript language features supported by the applicable execution environments.

Assess language-feature compatibility according to the environments in which the test implementations or supporting resources are intended to execute.

Do not introduce TypeScript, alternative implementation languages, experimental language proposals, proprietary language extensions, alternative module systems or mandatory transpilation without applicable separate approval.

Supporting markup, styling, data, documentation and configuration formats may be used according to their approved responsibilities and applicable requirements.

Distinguish executable verification implementations from source representations maintained as data for verification purposes.

An intentionally unsupported, invalid or specialized source representation may be maintained as verification data where its representation is necessary to evaluate an applicable approved requirement.

Such a representation does not establish approval to use the represented programming language, module system, syntax or technology as an ordinary project implementation mechanism.

Preserve applicable security, licensing and execution boundaries when maintaining or exercising specialized source representations.

### Development Runtime and Execution Environment Boundaries

Use the approved development and verification runtime for official development verification in accordance with the Programming Language and Runtime Standards.

Apply the currently approved Node.js runtime version and maintenance requirements.

Development and verification resources may use applicable approved development-runtime facilities where their responsibilities justify such use.

Do not introduce development-runtime dependencies into the platform-independent engine through test implementations, test support resources, generated output or other verification mechanisms.

Distinguish the execution requirements of a test implementation from the execution requirements of the production implementation being verified.

A test implementation may use approved development-runtime capabilities that are not permitted within the production component being verified.

Use environment-specific verification mechanisms only where the applicable verification responsibilities and approved execution environments justify them.

Verify applicable host, application and distribution behavior in appropriate environments according to approved requirements.

Do not infer support for a browser, device, operating system, host, distribution format or offline execution solely from successful execution in the official development runtime.

Apply the authoritative runtime, portability, compatibility and platform-independence requirements.

Establish specific environment matrices, execution mechanisms, runtime installation procedures and infrastructure configuration through their applicable separately approved decisions.

### Dependencies and Verification Technologies

Apply the authoritative dependency requirements established in the Programming Language and Runtime Standards.

Preserve the engine's zero-third-party-runtime-dependency requirement.

Prefer approved native language and development-runtime capabilities when implementing applicable verification resources.

Third-party development dependencies require applicable evaluation, demonstrated justification and explicit maintainer approval before adoption.

Evaluate proposed verification dependencies according to the approved dependency requirements, including applicable security, licensing, maintenance, portability, reproducibility, resource and contributor-accessibility considerations.

Do not infer approval of a testing framework, runner, assertion library, mocking library, fixture generator, coverage tool or other verification technology solely because it is available within an approved execution environment.

Do not automatically adopt historical testing dependencies, technology choices or restrictions that have not been established by current approved requirements.

Distinguish development-only dependencies from dependencies executing within a distributed product or application.

Do not introduce prohibited runtime dependencies through verification tooling, generated resources, supporting modules or distribution procedures.

Do not establish package manifests, dependency installation procedures, runner configuration, automated quality enforcement or continuous integration mechanisms through these general testing conventions.

Establish specific testing technologies and their applicable dependencies through separately approved technical and development infrastructure decisions.

The approved operational testing technologies, configuration and procedures are maintained in [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md).

### JavaScript Coding and Module Conventions

Apply the Coding Standards to ordinary JavaScript test implementations and supporting source resources.

Use clear, cohesive and understandable implementation structures appropriate to the applicable verification responsibilities.

Apply approved language conventions concerning declarations, scope, equality, value semantics, type conversion, control flow, collections, mutation, asynchronous behavior and other applicable JavaScript practices.

Apply approved naming and resource organization conventions, including the testing-specific naming and placement requirements established in these standards.

Use applicable approved import conventions and meaningful module boundaries.

Import production resources through their intended interfaces or other approved verification boundaries.

Do not bypass approved architectural, encapsulation, interface or authority boundaries solely to simplify test implementation.

Apply ordinary export conventions to test support resources where their legitimate consumers require access to exported declarations.

Test implementation files do not require exported declarations solely because they are ECMAScript modules.

Do not introduce unnecessary exports, classes, interfaces, abstractions or module structures solely to satisfy an assumed testing convention.

Organize test implementation files consistently with the approved source file structure where applicable.

Maintain applicable licensing notices, module documentation, imports, supporting declarations and test implementation responsibilities in a clear and understandable arrangement.

Adapt the ordinary declaration arrangement where the test organization, execution semantics or applicable verification responsibilities justify doing so.

Preserve required initialization, registration, evaluation and execution behavior when organizing test declarations.

Do not reorder declarations, imports or test registration activities solely for stylistic conformity where doing so could alter applicable behavior.

Preserve the distinction between maintained test code and intentionally constructed source representations used as verification data.

### Asynchronous Test Implementations

Apply the approved JavaScript asynchronous programming and promise management conventions to test implementations and supporting resources.

Use asynchronous verification mechanisms where the applicable test subject, execution environment or supporting responsibility requires them.

Do not introduce unnecessary asynchronous execution solely to follow a uniform test declaration style.

Ensure applicable asynchronous operations, assertions, setup activities and cleanup activities complete or are appropriately managed before treating the associated verification activity as complete.

Await, return, handle or explicitly manage promises according to their applicable verification responsibilities and approved execution mechanisms.

Do not silently abandon asynchronous operations whose completion or rejection affects the intended verification result.

Do not assume that successful initiation of an asynchronous operation establishes its successful completion.

Verify applicable asynchronous rejection and failure behavior rather than inadvertently treating unobserved or unhandled failures as successful verification.

Preserve applicable execution ordering, resource ownership, isolation and cleanup requirements.

Do not assume that a rejected promise or failed coordination operation automatically cancels remaining underlying operations.

Apply the applicable test isolation, reliability, failure handling and execution requirements established in these standards.

Establish framework-specific asynchronous completion, timeout, cancellation and execution mechanisms through applicable approved testing infrastructure decisions.

### Formatting and Shared Configuration

Apply the approved Coding Standards formatting requirements to ordinary JavaScript test implementations and supporting source resources.

Apply the approved format-specific conventions to applicable markup, styling, data, documentation and configuration resources.

Follow the repository's approved shared editor-independent formatting configuration.

Maintain ordinary source formatting, indentation, encoding, line endings, whitespace, punctuation and logical separation consistent with applicable approved requirements.

Treat shared formatting configuration as a representation of approved requirements rather than an independent source of testing authority.

Do not introduce competing test-only formatting conventions solely because a resource is used for verification.

Do not require different formatting for test implementations and ordinary supporting source resources without an applicable justified and approved requirement.

Preserve meaningful whitespace, exact representations, encoding characteristics, malformed syntax and other intentionally constructed verification conditions where ordinary formatting would alter their intended purpose.

Use appropriate editing and maintenance practices to preserve specialized verification resources.

Do not automatically normalize, reformat or regenerate verification data where doing so would change the behavior or conditions being verified.

Do not introduce broad formatting exclusions or permanent configuration overrides solely to avoid correcting ordinary test source formatting.

Obtain applicable approval for configuration changes or specialized formatting requirements not covered by existing approved variations.

Maintain the distinction between an approved specialized-resource variation and an unapproved departure from mandatory coding requirements.

### Test Source Documentation

Apply the approved source documentation and commenting requirements to ordinary JavaScript test implementations and supporting source resources.

Include the required JSDoc file or module overview in ordinary first-party JavaScript test files and supporting modules.

Place the overview according to the approved source file structure and licensing header placement requirements.

Use `@fileoverview` to describe the principal verification or supporting responsibility of the resource.

Use `@module` to identify the applicable module.

Identify ordinary JavaScript modules maintained in `tests/` using their repository-relative paths beginning with `tests/`, omitting the `.js` extension and preserving actual path capitalization.

Use forward slashes in documented module identities.

Apply appropriately qualified module identities to approved verification resources located outside the ordinary test directory.

Documented module identities do not establish executable import specifiers, package namespaces, public interfaces or distribution paths.

Include additional module overview information where material verification boundaries, applicable requirements, assumptions, supporting responsibilities or limitations need to be communicated.

Do not use the module overview merely to repeat the filename, enumerate test cases or duplicate governing technical contracts.

Apply declaration-level JSDoc requirements to applicable classes, named functions, constructors, methods, fields, accessors, exported declarations, documented types and other independently meaningful supporting responsibilities.

Document applicable inputs, outputs, state changes, mutation, failure behavior, asynchronous completion, resource ownership and other material characteristics according to the declaration's responsibilities.

Maintain accurate documentation of reusable test support resources, including applicable fixture factories, reference calculations, assertion helpers, resource management utilities and synthetic collaborators.

Routine local variables, short inline test callbacks, straightforward local expressions and other declarations whose purposes are sufficiently evident do not require unnecessary separate documentation blocks.

Document significant callbacks and supporting declarations where their responsibilities, assumptions or behavior are not sufficiently evident.

Descriptive test names and meaningful test organization may communicate ordinary verification objectives without duplicating those objectives in separate comments.

Test names do not replace applicable required documentation for independently meaningful supporting declarations.

Use comments to explain material verification rationale, non-obvious expectations, specialized conditions, unusual setup, required representation preservation or other information necessary for correct understanding and maintenance.

Prefer comments that communicate why a particular verification approach or condition is necessary rather than restating readily understandable implementation statements.

Maintain applicable references to approved requirements, technical contracts, decisions and defect records where they materially improve traceability.

Do not represent illustrative behavior, test-only implementations, generated comments or planned verification as implemented or successfully verified production capabilities.

Apply the Documentation Standards to applicable accompanying documentation and explanatory resources.

### Source Licensing and Attribution

Apply the authoritative project licensing and attribution requirements to test implementations and supporting verification resources.

Include the exact approved ordinary JavaScript source license header established in the Coding Standards in ordinary first-party JavaScript test files and supporting modules governed by MPL-2.0.

Preserve the approved MPL Exhibit A wording, SPDX license identifier, placement requirements and applicable formatting.

Preserve applicable creator attribution, contributor attribution, copyright notices and other governing licensing information.

Do not substitute an inaccurate license identifier or abbreviated informal notice for the applicable approved ordinary header.

Apply applicable licensing and attribution requirements to test fixtures, reference implementations, generated resources, examples, synthetic data and externally sourced verification material.

Assess the actual governing terms and sufficient contribution rights before incorporating externally sourced or separately licensed verification resources.

Obtain applicable approval before introducing separately licensed material or material with unresolved licensing, attribution or contribution-rights concerns.

Do not assume that material is freely available for project incorporation solely because it is publicly accessible, generated automatically or intended for testing purposes.

Apply the existing approved licensing notice placement provisions where inline comments are unsuitable or would alter required verification characteristics.

Do not insert invalid comments, synthetic licensing properties or unapproved data fields into fixtures solely to communicate licensing information.

Preserve required licensing information through appropriate accompanying notices or other suitable approved locations where necessary.

Do not alter meaningful fixture contents, externally governed representations or intentionally malformed verification inputs solely to insert an ordinary source header.

Do not require new fixture-specific licensing infrastructure or individual notice files for every resource without a demonstrated requirement and applicable approval.

Apply the governing license, Contributor Policy, Coding Standards and applicable information protection requirements.

### Supporting Resource Formats

Use supporting resource formats according to their applicable verification purposes and approved technical requirements.

Apply the approved format-specific Coding Standards and Documentation Standards to ordinary supporting resources.

Applicable supporting resources may include JSON data, HTML markup, CSS stylesheets, SVG resources, YAML configuration, Markdown documentation and other appropriately approved representations.

The identification of these formats does not establish approval of a particular testing framework, data schema, configuration format, presentation technology or distribution mechanism.

Use valid ordinary resource syntax where the intended verification scenario requires a valid representation.

Preserve intentionally invalid, incomplete, ambiguous or specialized representations where those conditions form part of the intended verification objective.

Distinguish syntactic validity from compliance with an applicable data schema, technical contract, semantic requirement or authorization condition.

A syntactically valid fixture may intentionally violate an applicable semantic or technical contract requirement.

Do not correct intentionally invalid fixture content merely because it does not conform to an ordinary valid production representation.

Preserve applicable member names, ordering, numeric representations, text values, whitespace, encoding, line endings and other characteristics that materially affect the intended verification behavior.

Use appropriate accompanying documentation where ordinary inline documentation or licensing comments would alter the required resource representation.

Apply approved security, licensing, portability, resource management and information protection requirements to supporting resources.

Establish actual fixture schemas, resource loading mechanisms, generated representations and technology-specific configuration through applicable approved technical and development infrastructure decisions.

### Specialized Verification Representations

Maintain specialized verification representations where they are necessary to evaluate applicable approved requirements.

Such representations may include:

- Deliberately malformed or incomplete data.
- Syntactically valid data containing invalid semantic values.
- Unsupported or otherwise inappropriate source representations.
- Exact serialized representations.
- Version-specific compatibility data.
- Intentionally unusual filenames, paths or identifiers.
- Meaningful whitespace, encoding or line-ending variations.
- Applicable boundary, failure and security verification inputs.

Identify material specialized characteristics and their intended verification purposes sufficiently to prevent inadvertent correction or reinterpretation.

Preserve specialized representations through appropriate construction, storage, editing, loading and maintenance practices.

Do not normalize or transform an input before verification where the transformation would remove the condition the verification is intended to exercise.

Where specialized resources cannot safely or portably be maintained directly as ordinary repository files, use an appropriate approved representation or controlled construction approach that preserves the intended verification objective.

Distinguish specialized verification data from maintained executable implementation.

The presence of intentionally invalid or unsupported source representations does not authorize ordinary implementation using those representations.

Do not execute or expose specialized verification material outside its applicable approved verification boundaries.

Apply the detailed test data, fixture, security, isolation and resource ownership requirements established in these standards.

### Review, Maintenance and Conformity

Review ordinary test implementations and supporting source resources against applicable approved engineering requirements.

Assess the correctness, readability, maintainability, documentation, resource ownership, dependencies, formatting, licensing and security characteristics of verification resources according to their responsibilities.

Assess specialized resources according to their intended verification characteristics and applicable approved variations.

Do not classify an intentionally preserved verification characteristic as an ordinary coding defect solely because it differs from the corresponding valid production representation.

Do not use the existence of specialized verification resources to justify unrelated departures from approved engineering requirements.

Review generated and automatically modified verification resources against applicable approved requirements before relying on or incorporating them.

Verify material supporting behavior where incorrect helper logic, reference calculations, fixture construction or other supporting responsibilities could undermine associated verification.

Distinguish inspection of test source conformity from execution of tests and verification of actual production behavior.

Do not represent conformance with formatting, naming, documentation or licensing conventions as evidence that the associated tests execute successfully or verify the correct behavior.

Review affected verification resources when applicable language, runtime, coding, documentation, licensing, security or technical requirements change.

Preserve meaningful fixture characteristics, applicable notices, approved resource identities and relevant verification traceability during authorized maintenance.

Avoid unrelated formatting, naming or documentation changes solely to impose stylistic uniformity during otherwise focused development work.

Obtain applicable approval for material changes to specialized conventions, mandatory requirements or verification technology.

Follow the applicable review, maintenance, evidence, exception and development completion requirements.

Establish additional technology-specific coding, execution and configuration conventions only through their applicable approved decisions.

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

## Regression and Compatibility Verification

### Change-Related Verification Principles

Assess applicable verification requirements whenever approved development activities introduce or modify implementation behavior, technical contracts, dependencies, configuration, supporting resources or execution environments.

Distinguish defect confirmation, regression verification and compatibility verification.

Defect confirmation establishes whether an identified defect has been corrected.

Regression verification evaluates whether changes have adversely affected existing required behavior or other approved properties.

Compatibility verification evaluates conformity with applicable approved interface, representation, version, environment and interoperability requirements.

These verification responsibilities may overlap and may be addressed through common verification activities where the resulting evidence adequately addresses their respective objectives.

Do not require separate test implementations solely to classify equivalent verification activities differently.

Preserve applicable approved behavior rather than every historical or incidental implementation characteristic.

Establish verification expectations from current applicable approved requirements and explicitly preserved compatibility commitments.

Do not treat an observed historical behavior as a binding requirement solely because it existed in an earlier implementation, test, release or development branch.

Apply the authoritative Issue Management, Coding Standards, Language and Runtime Standards, technical contracts and applicable testing requirements.

### Change Impact Assessment

Assess the direct and indirect verification implications of authorized changes.

Identify applicable approved requirements, affected implementation responsibilities, relevant dependencies, integration boundaries and existing verification resources.

Consider changes to:

- Observable behavior and supported operations.
- Public and internal interfaces.
- Data representations and technical contracts.
- Validation and failure-handling responsibilities.
- State ownership, mutation and lifecycle behavior.
- Security and authority boundaries.
- Dependencies, algorithms and resource management.
- Runtime and environment requirements.
- Supporting fixtures and verification utilities.
- Development, packaging and execution infrastructure.
- Other materially affected requirements and responsibilities.

Assess verification impacts beyond the files or declarations directly modified where dependent behavior or shared responsibilities may be affected.

Do not assume that a small source change has a correspondingly small behavioral or compatibility impact.

Do not assume that a change with no intended behavioral effect cannot introduce a regression.

Identify existing verification evidence that remains applicable, evidence requiring renewal and material verification gaps.

Select verification activities according to actual change impacts, relevant requirements, available evidence and material risks.

Record material verification scope decisions, assumptions and limitations in the applicable development context.

Do not establish mandatory impact-analysis tooling, dependency-analysis infrastructure or formal change-impact matrices without a demonstrated requirement and applicable approval.

### Defect Investigation and Reproduction

Investigate suspected defects according to the authoritative Issue Management and Security Policy requirements.

Distinguish reported behavior, independently observed behavior, approved expectations, suspected causes and confirmed findings.

Establish the governing requirement before representing an observed behavior as a defect.

Where an applicable requirement is missing, ambiguous or conflicting, seek appropriate resolution rather than introducing an unapproved expectation through a regression test.

Preserve relevant reproduction conditions, including applicable implementation revisions, inputs, initial state, operation sequences, environment characteristics and observed results.

Prefer reproducible verification of the suspected defect where safe, practical and appropriate to the authorized investigation.

Establish sufficient evidence that a reproduction scenario reaches the intended behavior and evaluates the relevant incorrect outcome.

Do not treat an unrelated setup failure, exception or execution limitation as confirmation of the reported defect.

Failure to reproduce an intermittent or environment-dependent defect does not independently establish that the defect does not exist.

Evaluate credible diagnostic information and other applicable evidence where direct reproduction is unavailable or incomplete.

Preserve the distinction between confirmation of a defect and confirmation of its underlying cause.

Do not invent a cause where the available evidence does not establish one.

Do not perform unauthorized changes, destructive verification, production experiments or exposure of sensitive information solely to reproduce a defect.

Follow applicable private vulnerability reporting requirements.

Defect investigation does not independently authorize corrective implementation.

### Defect Confirmation and Corrective Verification

Establish verification objectives for authorized defect corrections according to the approved defect findings, corrective scope and applicable acceptance criteria.

Where safe and practical, prefer establishing a verification scenario that demonstrates the incorrect behavior before implementing the correction.

A pre-correction verification scenario should distinguish the identified defect from unrelated execution failures and incorrect test expectations.

Where an existing test already detects the defect adequately, use or refine that test rather than unnecessarily duplicating it.

Verify the corrected behavior against independently established expectations.

Where applicable, verify related successful behavior, unsuccessful outcomes, invalid conditions, boundaries, state effects, security responsibilities and affected invariants.

Do not infer successful correction solely from an implementation change, removal of an error message or successful execution of an unrelated test.

Verify the behavior that constituted the original defect.

A correction addressing one manifestation of a defect does not independently establish correction of every related condition.

Assess materially related scenarios and underlying responsibilities where the nature or consequences of the defect justify additional verification.

Where pre-correction execution is impractical, unsafe, unavailable or otherwise inappropriate, preserve the applicable defect evidence and document the relevant limitation.

Use sufficient alternative evidence to establish the correction within its actual verified scope.

Do not require execution of every historical implementation, restoration of retired environments or deliberate reintroduction of a defect solely to demonstrate pre-correction failure.

Apply the approved verification result classifications and completion requirements.

### Regression Protection for Corrected Defects

Establish durable regression protection for confirmed and corrected defects where applicable and practical.

Prefer maintained automated regression tests where recurring behavioral verification provides meaningful value and can be implemented proportionately.

A regression test should evaluate the required behavior or invariant whose violation constituted the defect.

Preserve meaningful verification of the conditions under which the defect occurred.

Use representative additional scenarios where they provide evidence that the relevant correction is not limited to an incidental reproduction case.

Avoid introducing unnecessarily broad test assertions that constrain unrelated implementation behavior.

Do not create a regression test that merely confirms the presence of a particular source change, internal implementation structure or corrective mechanism unless that characteristic is itself an applicable requirement.

Maintain appropriate references to defect records and governing requirements where they materially improve traceability or maintenance.

Prefer descriptive behavioral test names over names consisting solely of defect identifiers.

Where existing tests provide sufficient regression protection, identify the applicable evidence and avoid unnecessary duplication.

Where durable executable regression protection is not practical or applicable, assess appropriate alternative verification or documented corrective responsibilities.

Record material limitations and obtain applicable approval where a required verification obligation cannot be satisfied.

Preserve applicable security, information protection and licensing requirements when maintaining regression inputs and reproduction resources.

Do not retain actual credentials, unauthorized private information or uncontrolled external dependencies solely to reproduce a historical defect.

### Regression Verification for Other Changes

Assess regression verification requirements for feature development, refactoring, optimization, maintenance, dependency changes, infrastructure changes and other authorized modifications.

Verify existing required behavior that may be affected by the change.

Include applicable directly affected and indirectly affected responsibilities.

Select focused verification where the affected scope can be established reliably and focused checks provide sufficient evidence.

Extend verification to broader component, integration, system or end-to-end responsibilities where the change may affect their behavior.

Consider the need for broader verification when changes affect shared implementation resources, public interfaces, common validation mechanisms, security boundaries, state management, dependency relationships or other widely used responsibilities.

Do not limit regression verification solely to the tests associated with modified files when material indirect impacts are possible.

Do not require exhaustive execution of every available test for every intermediate development activity regardless of its scope.

Apply all applicable approved integration, review, release and completion verification requirements.

Where broader execution is practical and provides meaningful additional confidence, prefer obtaining that evidence at the appropriate development stage.

Preserve the distinction between targeted development verification and verification required for integration or final completion.

Do not represent targeted successful execution as successful execution of a broader test inventory that was not exercised.

### Refactoring and Behavior-Preserving Changes

Verify applicable existing behavior following authorized refactoring and other changes intended to preserve observable requirements.

Establish the behavior, properties and technical constraints that the change must preserve.

Assess affected architectural, security, compatibility, resource ownership and performance requirements where applicable.

Use existing verification evidence to establish an appropriate baseline where its applicability can be demonstrated.

Perform applicable pre-change verification where necessary to establish the baseline or investigate uncertainty.

Perform applicable post-change verification against the required preserved behavior.

Do not classify a change as behavior-preserving solely because it has been described as refactoring, cleanup or optimization.

Do not infer compatibility or behavioral equivalence solely from matching declaration names, method signatures or source organization.

Avoid modifying meaningful test expectations solely to accommodate an internal refactoring.

Test implementation changes may be necessary when internal verification boundaries or supporting mechanisms legitimately change.

Preserve the approved verification objective when making such changes.

Where a proposed refactoring requires material changes to approved behavior or technical contracts, resolve those changes through the applicable approval process.

### Approved Requirement Changes and Supersession

Distinguish unintended regressions from intentional changes to approved requirements.

Assess the effects of approved requirement changes on existing tests, fixtures, supporting resources, expected results and prior verification evidence.

Update affected verification expectations according to the newly approved requirements and applicable supersession.

Preserve verification of unaffected requirements.

Do not retain obsolete test expectations solely because they were previously approved or successfully verified.

Do not remove tests or weaken assertions solely because the implementation no longer satisfies an unchanged requirement.

Obtain applicable approval before retiring verification responsibilities associated with superseded requirements or materially changing verification obligations.

Maintain sufficient traceability to distinguish approved behavioral changes from unintended regressions.

Preserve applicable historical defect records, approved decisions and revision-specific verification evidence.

Do not rewrite historical verification results to make them appear consistent with subsequently changed requirements.

Apply applicable documentation, versioning, compatibility and change-management requirements.

### Compatibility Authority and Scope

Establish compatibility verification objectives from applicable approved compatibility commitments, technical contracts and support requirements.

Apply the authoritative Language and Runtime Standards and other applicable versioning, interface, distribution and product requirements.

Distinguish compatibility with a required capability from official support for a particular environment, product configuration or distribution.

Preserve the applicable support classifications established by the Language and Runtime Standards.

Do not introduce competing classifications of officially supported, potentially compatible or incompatible environments through testing conventions.

Identify the specific interface, representation, version, configuration, environment or combination of conditions to which a compatibility claim applies.

Distinguish intended compatibility, assessed potential compatibility and compatibility established through actual applicable verification.

Do not infer a universal compatibility commitment from a successful test, an existing fixture, a version identifier or the availability of a development runtime.

Do not infer compatibility with unverified versions, distributions, environments or integrations solely from successful verification of another supported context.

Apply compatibility requirements according to their actual approved scope.

These Testing Standards do not independently establish supported environments, version ranges, minimum platform capabilities, product support periods or release compatibility policies.

### Public Interface and Contract Compatibility

Verify preservation of applicable public interface and technical contract commitments when relevant changes are introduced.

Applicable verification objectives may concern:

- Supported entry points and invocation conditions.
- Required parameters and accepted representations.
- Return values and semantic outcomes.
- Documented error and rejection behavior.
- Required state changes and preservation.
- Observable outputs and ordering.
- Ownership and reference semantics.
- Applicable resource and lifecycle responsibilities.
- Other documented contractual properties.

Select verification objectives according to the actual approved interface commitments.

Verify behavioral compatibility rather than relying solely on declaration names, parameter lists or nominal type correspondence.

Distinguish internal implementation changes from changes to approved externally observable behavior.

Internal exports, test access paths and supporting declarations do not independently become public compatibility commitments because they exist or are exercised by tests.

Do not require indefinite compatibility with private implementation details or incidental behavior.

Verify applicable deprecation, replacement and removal behavior where established by approved requirements.

Obtain applicable approval for incompatible changes according to the governing versioning and development requirements.

### Data and Representation Compatibility

Verify compatibility of data representations, serialized formats and other exchanged resources where applicable approved requirements establish such obligations.

Identify the relevant supported formats, versions, interpretation rules and permitted transformations.

Use appropriate maintained fixtures, independently established reference representations and representative data conditions.

Verify applicable acceptance of supported representations.

Verify applicable rejection, reporting or other required treatment of unsupported, malformed or incompatible representations.

Distinguish successful parsing from successful interpretation, semantic compatibility and preservation of required information.

Do not infer compatibility solely because a representation can be loaded, decoded or parsed without an exception.

Verify required preservation of values, relationships, identifiers, optional information and other relevant representation characteristics.

Where migration or conversion behavior is explicitly supported, verify applicable source and target representations, transformations, failure handling and preservation requirements.

Do not establish implicit migration, conversion, upgrade or downgrade behavior solely through compatibility tests.

Verify exact representation characteristics only where they form part of an applicable requirement.

A successful round trip through the same implementation does not independently establish correctness of the representation or compatibility with another implementation or version.

Use independently established expected representations or other complementary verification where paired encoding and decoding defects could conceal incompatibility.

Preserve meaningful historical fixtures where they continue to represent applicable supported contracts or regression conditions.

Apply the detailed fixture preservation, provenance, licensing and specialized representation requirements.

### Version-Related Compatibility

Assess version-related compatibility according to the applicable approved versioning policies and technical contracts.

Distinguish product implementation versions, public interface versions, data format versions, content versions, saved representation versions and distribution versions where they have independently established responsibilities.

Do not assume that matching version numbers establish compatibility across independently versioned resources.

Do not assume that a product version change automatically requires corresponding changes to every associated representation version.

Verify backward compatibility, forward compatibility and interoperability only where the applicable approved requirements establish those commitments.

Identify the direction and scope of each applicable compatibility requirement.

Do not infer forward compatibility from demonstrated backward compatibility or the reverse.

Verify explicitly supported version combinations and representative incompatible conditions according to the applicable contracts.

Do not require support for retired, unsupported, unreleased or historical versions solely because they remain available.

Recognize applicable distinctions between initial development, pre-release development and stable interface commitments.

Do not use pre-stable development status as independent authorization to alter approved requirements or introduce undocumented incompatible behavior.

A version identifier communicates version-related information according to its governing policy. It does not independently constitute successful compatibility verification.

Establish actual version ranges, compatibility commitments, deprecation policies and migration responsibilities through their applicable approved decisions.

### Runtime, Host and Distribution Compatibility

Verify applicable runtime, host, application and distribution compatibility according to the authoritative Language and Runtime Standards and approved technical requirements.

Identify the relevant execution environments and required capabilities for the implementation or distribution being verified.

Assess applicable language features, module behavior, platform facilities, integration responsibilities and resource-loading requirements.

Verify implementation behavior in the approved development runtime according to its applicable responsibilities.

Verify actual target environment behavior before making official support claims that require such evidence.

Distinguish verification of platform-independent source behavior from verification of host-specific integration and assembled distribution behavior.

Do not infer browser, device, operating-system, embedded-runtime or offline compatibility solely from successful development-runtime execution.

Do not infer packaged-distribution compatibility solely from successful verification of individual source modules.

Where offline operation is an applicable approved requirement, exercise representative required behavior under appropriately established offline conditions.

Where a distribution has specific packaging, loading or environmental requirements, verify the applicable assembled distribution.

Use published specifications and applicable compatibility information to support technical assessment and selection of verification conditions.

Do not substitute published capability information for actual execution verification where official support requires such evidence.

Apply the established capability-based compatibility approach.

Do not unnecessarily restrict compatibility to particular brands, devices or current environment versions where the applicable requirements are expressed in terms of capabilities.

Establish specific environment support matrices and verification infrastructure through applicable separately approved decisions.

### Interoperability and External Integrations

Verify interoperability where approved requirements establish cooperation between distinct components, products, implementations or external facilities.

Identify the applicable integration boundaries, supported representations, operation semantics, ownership responsibilities and environmental conditions.

Verify representative interactions and applicable failure behavior across the required boundaries.

Where applicable compatibility depends on actual communication or resource exchange, exercise the relevant integration using an appropriate authorized environment.

Do not treat a controlled substitute as evidence of successful interaction with an actual external implementation that was not exercised.

Controlled substitutes may provide complementary evidence concerning individual contractual behavior and failure handling.

Distinguish first-party compatibility responsibilities from independent integrator responsibilities established by applicable requirements.

Do not make unsupported claims concerning third-party integrations or independently maintained extensions.

Preserve applicable security, information protection and authority boundaries during interoperability verification.

### Regression and Compatibility Evidence

Maintain sufficient evidence to identify the changes, applicable requirements, verification objectives and actual conditions addressed by regression and compatibility activities.

Identify the relevant implementation revision and verification resource revision.

Record material test selections, applicable execution environments, supported version combinations and other relevant conditions.

Distinguish tests selected for execution from tests actually executed and successfully completed.

Preserve applicable pre-correction, post-correction and regression verification evidence.

Identify where existing evidence has been reused and establish its continued applicability.

Do not claim successful regression verification solely because previously obtained evidence exists.

Do not claim successful compatibility across a range of versions or environments where only a subset has been verified.

Report material verification gaps, incompatible behavior, unverified combinations and limitations accurately.

Apply the authoritative verification classifications, support classifications and completion requirements.

Do not introduce competing result classifications through regression or compatibility reporting.

Where required verification cannot be performed or remains unsuccessful, obtain its applicable disposition without altering the actual verification result.

Preserve confidentiality and applicable repository exclusion requirements when recording verification evidence.

### Regression and Compatibility Maintenance

Maintain regression and compatibility verification resources as approved requirements, implementation responsibilities and support commitments evolve.

Review affected tests and supporting resources when defects are corrected, behavior changes, interfaces evolve, dependencies change or execution environments are modified.

Preserve relevant historical evidence and applicable defect traceability.

Assess whether existing regression tests continue to evaluate meaningful required behavior.

Correct invalid expectations, unreliable reproduction scenarios and obsolete supporting resources within applicable authorized scope.

Consolidate unnecessarily duplicated regression tests where sufficient verification effectiveness and traceability can be preserved.

Do not retire meaningful regression protection solely because a defect has not recurred recently.

Do not retain obsolete compatibility tests that impose superseded requirements after their appropriate approved disposition.

Review the applicability of historical fixtures, supported version combinations and compatibility claims when governing requirements change.

Assess verification effects when removing, replacing or reorganizing regression and compatibility resources.

Obtain applicable approval before materially changing supported compatibility commitments, verification requirements or established exception dispositions.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow the applicable testing, documentation, security, execution, evidence, maintenance, exception and development completion requirements.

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

## Illustrative Examples

The following examples are informative and hypothetical.
They illustrate application of the approved Testing
Standards without establishing additional product
requirements, technical contracts, testing technologies
or verification obligations.

The examples do not represent implemented or successfully
verified Asterweave capabilities.

### Independent Expected Results

A hypothetical requirement establishes that a calculation must double its input. For an input of `10`, an independently established expected result is `20`.

An expectation derived solely from the current implementation's calculation may reproduce an implementation defect. Establish the expected result from the applicable requirement rather than accepting the implementation output as correct.

### Meaningful Boundary Verification

A hypothetical operation accepts integer values from `1` through `10`, inclusive. Representative verification may include `0`, `1`, `2`, `9`, `10` and `11`, together with an appropriate ordinary supported value.

These values illustrate meaningful boundary selection. They do not establish an Asterweave numeric range, mandatory number of test cases or universal verification procedure.

### State Preservation and Required Effects

A hypothetical operation must reject an invalid request without modifying protected state.

Observing rejection alone does not establish the state preservation requirement. Verification must also evaluate the applicable protected state and any other relevant prohibited effects.

### Regression and Refactoring Verification

A previously corrected defect may remain relevant after the affected implementation has been refactored. Preserve meaningful behavioral regression protection rather than maintaining assertions concerning obsolete internal implementation details.

Successful execution of revised tests does not independently establish that their original verification responsibilities have been preserved.

## Technical References

The following references provide informative engineering
background. They do not independently establish Asterweave
requirements, supported capabilities, approved testing
technologies or mandatory external methodologies.

Apply the authoritative project requirements when
determining the relevance of external guidance.

| Reference | Purpose |
|---|---|
| [ISTQB Certified Tester Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/) | Verification principles, representative scenarios, regression and maintenance |
| [NIST IR 8397](https://csrc.nist.gov/pubs/ir/8397/final) | Complementary developer verification methods |
| [MDN — Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random) | Randomization characteristics |
| [MDN — Shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy) | Shared-reference semantics |
| [Google — Where Do Our Flaky Tests Come From?](https://testing.googleblog.com/2017/04/where-do-our-flaky-tests-come-from.html) | Intermittent verification and reliability |

## Related Documentation

- [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [Development Documentation](README.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](CODE_STYLE.md)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Contributor Policy](../../CONTRIBUTING.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Security Policy](../../SECURITY.md)
- [Code of Conduct](../../CODE_OF_CONDUCT.md)
- [Testing Directory](../../tests/README.md)
- [Shared Formatting Configuration](../../.editorconfig)
- [Project License](../../LICENSE)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| Unknown/Unknown/Unknown | AI |
| ChatGPT/GPT/6.2 | AI |
