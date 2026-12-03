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

This established entry point and the linked authoritative subject pages together constitute the Testing Standards. Use [the local subject index](testing/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Contents

### Foundations and Testing Practices

- [Purpose and Scope](#purpose-and-scope)
- [Testing Principles and Requirements Traceability](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-principles-and-requirements-traceability)
- [Testing Categories and Verification Dimensions](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-categories-and-verification-dimensions)
- [Test Organization and Resource Placement](testing/ORGANIZATION_AND_NAMING.md#test-organization-and-resource-placement)
- [Test Naming and Identification](testing/ORGANIZATION_AND_NAMING.md#test-naming-and-identification)
- [JavaScript and Supporting Resource Conventions](testing/IMPLEMENTATION_CONVENTIONS.md#javascript-and-supporting-resource-conventions)
- [Test Design, Assertions and Readability](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-design-assertions-and-readability)
- [Test Isolation, State and Resource Ownership](testing/ISOLATION_AND_RESOURCES.md#test-isolation-state-and-resource-ownership)
- [Repeatability, Determinism and Reliability](testing/REPEATABILITY_AND_RELIABILITY.md#repeatability-determinism-and-reliability)
- [Success, Rejection, Failure and Boundary Verification](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#success-rejection-failure-and-boundary-verification)
- [Regression and Compatibility Verification](testing/REGRESSION_AND_COMPATIBILITY.md#regression-and-compatibility-verification)
- [Meaningful Coverage and Risk-Based Verification](testing/COVERAGE_AND_RISK.md#meaningful-coverage-and-risk-based-verification)
- [Illustrative Examples](#illustrative-examples)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

### Test Resources, Execution and Accountability

- [Test Data, Fixtures and Specialized Representations](testing/FIXTURES_AND_TEST_DATA.md#test-data-fixtures-and-specialized-representations)
- [Test Doubles and Controlled Dependencies](testing/TEST_DOUBLES.md#test-doubles-and-controlled-dependencies)
- [Security, Defensive Coding and Integrity Verification](testing/SECURITY_VERIFICATION.md#security-defensive-coding-and-integrity-verification)
- [Test Execution and Environment Responsibilities](testing/EXECUTION_AND_ENVIRONMENT.md#test-execution-and-environment-responsibilities)
- [Results, Failure Reporting and Verification Evidence](testing/RESULTS_AND_EVIDENCE.md#results-failure-reporting-and-verification-evidence)
- [Human and AI Testing Accountability](testing/CONTRIBUTOR_ACCOUNTABILITY.md#human-and-ai-testing-accountability)
- [Test Maintenance, Review and Exceptions](testing/MAINTENANCE_AND_REVIEW.md#test-maintenance-review-and-exceptions)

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

[Read the authoritative testing principles and requirements traceability requirements](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-principles-and-requirements-traceability).

- <a name="testing-principles-and-engineering-objectives"></a>[Testing Principles and Engineering Objectives](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-principles-and-engineering-objectives)
- <a name="requirements-driven-verification"></a>[Requirements-Driven Verification](testing/PRINCIPLES_AND_TRACEABILITY.md#requirements-driven-verification)
- <a name="independent-establishment-of-expected-results"></a>[Independent Establishment of Expected Results](testing/PRINCIPLES_AND_TRACEABILITY.md#independent-establishment-of-expected-results)
- <a name="observable-behavior-and-verification-boundaries"></a>[Observable Behavior and Verification Boundaries](testing/PRINCIPLES_AND_TRACEABILITY.md#observable-behavior-and-verification-boundaries)
- <a name="testability-and-incremental-verification"></a>[Testability and Incremental Verification](testing/PRINCIPLES_AND_TRACEABILITY.md#testability-and-incremental-verification)
- <a name="requirements-traceability"></a>[Requirements Traceability](testing/PRINCIPLES_AND_TRACEABILITY.md#requirements-traceability)
- <a name="verification-scope-and-proportionality"></a>[Verification Scope and Proportionality](testing/PRINCIPLES_AND_TRACEABILITY.md#verification-scope-and-proportionality)
- <a name="traceability-maintenance-and-verification-integrity"></a>[Traceability Maintenance and Verification Integrity](testing/PRINCIPLES_AND_TRACEABILITY.md#traceability-maintenance-and-verification-integrity)

## Testing Categories and Verification Dimensions

[Read the authoritative testing categories and verification dimensions requirements](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-categories-and-verification-dimensions).

- <a name="classification-principles"></a>[Classification Principles](testing/PRINCIPLES_AND_TRACEABILITY.md#classification-principles)
- <a name="testing-scope"></a>[Testing Scope](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-scope)
- <a name="cross-cutting-testing-categories"></a>[Cross-Cutting Testing Categories](testing/PRINCIPLES_AND_TRACEABILITY.md#cross-cutting-testing-categories)
- <a name="contract-testing"></a>[Contract Testing](testing/PRINCIPLES_AND_TRACEABILITY.md#contract-testing)
- <a name="acceptance-testing"></a>[Acceptance Testing](testing/PRINCIPLES_AND_TRACEABILITY.md#acceptance-testing)
- <a name="architecture-testing"></a>[Architecture Testing](testing/PRINCIPLES_AND_TRACEABILITY.md#architecture-testing)
- <a name="host-and-environment-testing"></a>[Host and Environment Testing](testing/PRINCIPLES_AND_TRACEABILITY.md#host-and-environment-testing)
- <a name="infrastructure-testing"></a>[Infrastructure Testing](testing/PRINCIPLES_AND_TRACEABILITY.md#infrastructure-testing)
- <a name="verification-dimensions"></a>[Verification Dimensions](testing/PRINCIPLES_AND_TRACEABILITY.md#verification-dimensions)
- <a name="verification-contexts"></a>[Verification Contexts](testing/PRINCIPLES_AND_TRACEABILITY.md#verification-contexts)
- <a name="testing-methods-and-test-design-approaches"></a>[Testing Methods and Test Design Approaches](testing/PRINCIPLES_AND_TRACEABILITY.md#testing-methods-and-test-design-approaches)
- <a name="other-verification-methods"></a>[Other Verification Methods](testing/PRINCIPLES_AND_TRACEABILITY.md#other-verification-methods)
- <a name="selection-and-combination-of-verification-activities"></a>[Selection and Combination of Verification Activities](testing/PRINCIPLES_AND_TRACEABILITY.md#selection-and-combination-of-verification-activities)

## Test Organization and Resource Placement

[Read the authoritative test organization and resource placement requirements](testing/ORGANIZATION_AND_NAMING.md#test-organization-and-resource-placement).

- <a name="organizational-principles"></a>[Organizational Principles](testing/ORGANIZATION_AND_NAMING.md#organizational-principles)
- <a name="principal-resource-locations"></a>[Principal Resource Locations](testing/ORGANIZATION_AND_NAMING.md#principal-resource-locations)
- <a name="responsibility-oriented-test-organization"></a>[Responsibility-Oriented Test Organization](testing/ORGANIZATION_AND_NAMING.md#responsibility-oriented-test-organization)
- <a name="specialized-verification-groupings"></a>[Specialized Verification Groupings](testing/ORGANIZATION_AND_NAMING.md#specialized-verification-groupings)
- <a name="test-data-and-fixture-placement"></a>[Test Data and Fixture Placement](testing/ORGANIZATION_AND_NAMING.md#test-data-and-fixture-placement)
- <a name="test-support-resources"></a>[Test Support Resources](testing/ORGANIZATION_AND_NAMING.md#test-support-resources)
- <a name="production-and-verification-boundaries"></a>[Production and Verification Boundaries](testing/ORGANIZATION_AND_NAMING.md#production-and-verification-boundaries)
- <a name="samples-demonstrations-and-verification-resources"></a>[Samples, Demonstrations and Verification Resources](testing/ORGANIZATION_AND_NAMING.md#samples-demonstrations-and-verification-resources)
- <a name="generated-and-local-verification-artifacts"></a>[Generated and Local Verification Artifacts](testing/ORGANIZATION_AND_NAMING.md#generated-and-local-verification-artifacts)
- <a name="directory-documentation-and-navigation"></a>[Directory Documentation and Navigation](testing/ORGANIZATION_AND_NAMING.md#directory-documentation-and-navigation)
- <a name="path-consistency-and-resource-references"></a>[Path Consistency and Resource References](testing/ORGANIZATION_AND_NAMING.md#path-consistency-and-resource-references)
- <a name="organization-maintenance-and-evolution"></a>[Organization Maintenance and Evolution](testing/ORGANIZATION_AND_NAMING.md#organization-maintenance-and-evolution)

## Test Naming and Identification

[Read the authoritative test naming and identification requirements](testing/ORGANIZATION_AND_NAMING.md#test-naming-and-identification).

- <a name="naming-principles"></a>[Naming Principles](testing/ORGANIZATION_AND_NAMING.md#naming-principles)
- <a name="test-directory-naming"></a>[Test Directory Naming](testing/ORGANIZATION_AND_NAMING.md#test-directory-naming)
- <a name="javascript-test-implementation-filenames"></a>[JavaScript Test Implementation Filenames](testing/ORGANIZATION_AND_NAMING.md#javascript-test-implementation-filenames)
- <a name="test-suite-naming"></a>[Test Suite Naming](testing/ORGANIZATION_AND_NAMING.md#test-suite-naming)
- <a name="test-case-naming"></a>[Test Case Naming](testing/ORGANIZATION_AND_NAMING.md#test-case-naming)
- <a name="parameterized-and-generated-test-identification"></a>[Parameterized and Generated Test Identification](testing/ORGANIZATION_AND_NAMING.md#parameterized-and-generated-test-identification)
- <a name="test-support-resource-naming"></a>[Test Support Resource Naming](testing/ORGANIZATION_AND_NAMING.md#test-support-resource-naming)
- <a name="test-data-and-fixture-naming"></a>[Test Data and Fixture Naming](testing/ORGANIZATION_AND_NAMING.md#test-data-and-fixture-naming)
- <a name="javascript-identifiers-within-test-resources"></a>[JavaScript Identifiers Within Test Resources](testing/ORGANIZATION_AND_NAMING.md#javascript-identifiers-within-test-resources)
- <a name="regression-and-requirements-identification"></a>[Regression and Requirements Identification](testing/ORGANIZATION_AND_NAMING.md#regression-and-requirements-identification)
- <a name="naming-consistency-portability-and-maintenance"></a>[Naming Consistency, Portability and Maintenance](testing/ORGANIZATION_AND_NAMING.md#naming-consistency-portability-and-maintenance)

## JavaScript and Supporting Resource Conventions

[Read the authoritative javascript and supporting resource conventions requirements](testing/IMPLEMENTATION_CONVENTIONS.md#javascript-and-supporting-resource-conventions).

- <a name="applicability-of-existing-engineering-standards"></a>[Applicability of Existing Engineering Standards](testing/IMPLEMENTATION_CONVENTIONS.md#applicability-of-existing-engineering-standards)
- <a name="approved-programming-language-and-module-requirements"></a>[Approved Programming Language and Module Requirements](testing/IMPLEMENTATION_CONVENTIONS.md#approved-programming-language-and-module-requirements)
- <a name="development-runtime-and-execution-environment-boundaries"></a>[Development Runtime and Execution Environment Boundaries](testing/IMPLEMENTATION_CONVENTIONS.md#development-runtime-and-execution-environment-boundaries)
- <a name="dependencies-and-verification-technologies"></a>[Dependencies and Verification Technologies](testing/IMPLEMENTATION_CONVENTIONS.md#dependencies-and-verification-technologies)
- <a name="javascript-coding-and-module-conventions"></a>[JavaScript Coding and Module Conventions](testing/IMPLEMENTATION_CONVENTIONS.md#javascript-coding-and-module-conventions)
- <a name="asynchronous-test-implementations"></a>[Asynchronous Test Implementations](testing/IMPLEMENTATION_CONVENTIONS.md#asynchronous-test-implementations)
- <a name="formatting-and-shared-configuration"></a>[Formatting and Shared Configuration](testing/IMPLEMENTATION_CONVENTIONS.md#formatting-and-shared-configuration)
- <a name="test-source-documentation"></a>[Test Source Documentation](testing/IMPLEMENTATION_CONVENTIONS.md#test-source-documentation)
- <a name="source-licensing-and-attribution"></a>[Source Licensing and Attribution](testing/IMPLEMENTATION_CONVENTIONS.md#source-licensing-and-attribution)
- <a name="supporting-resource-formats"></a>[Supporting Resource Formats](testing/IMPLEMENTATION_CONVENTIONS.md#supporting-resource-formats)
- <a name="specialized-verification-representations"></a>[Specialized Verification Representations](testing/IMPLEMENTATION_CONVENTIONS.md#specialized-verification-representations)
- <a name="review-maintenance-and-conformity"></a>[Review, Maintenance and Conformity](testing/IMPLEMENTATION_CONVENTIONS.md#review-maintenance-and-conformity)

## Test Design, Assertions and Readability

[Read the authoritative test design, assertions and readability requirements](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-design-assertions-and-readability).

- <a name="test-design-principles"></a>[Test Design Principles](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-design-principles)
- <a name="test-scenario-cohesion"></a>[Test Scenario Cohesion](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-scenario-cohesion)
- <a name="test-structure-and-logical-organization"></a>[Test Structure and Logical Organization](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-structure-and-logical-organization)
- <a name="test-preparation-and-preconditions"></a>[Test Preparation and Preconditions](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-preparation-and-preconditions)
- <a name="exercising-the-intended-behavior"></a>[Exercising the Intended Behavior](testing/TEST_DESIGN_AND_ASSERTIONS.md#exercising-the-intended-behavior)
- <a name="assertion-principles"></a>[Assertion Principles](testing/TEST_DESIGN_AND_ASSERTIONS.md#assertion-principles)
- <a name="comparison-semantics-and-precision"></a>[Comparison Semantics and Precision](testing/TEST_DESIGN_AND_ASSERTIONS.md#comparison-semantics-and-precision)
- <a name="verifying-outcomes-state-and-side-effects"></a>[Verifying Outcomes, State and Side Effects](testing/TEST_DESIGN_AND_ASSERTIONS.md#verifying-outcomes-state-and-side-effects)
- <a name="assertions-concerning-rejection-errors-and-exceptions"></a>[Assertions Concerning Rejection, Errors and Exceptions](testing/TEST_DESIGN_AND_ASSERTIONS.md#assertions-concerning-rejection-errors-and-exceptions)
- <a name="interaction-and-structural-assertions"></a>[Interaction and Structural Assertions](testing/TEST_DESIGN_AND_ASSERTIONS.md#interaction-and-structural-assertions)
- <a name="representative-parameterized-and-generated-scenarios"></a>[Representative, Parameterized and Generated Scenarios](testing/TEST_DESIGN_AND_ASSERTIONS.md#representative-parameterized-and-generated-scenarios)
- <a name="test-logic-and-supporting-calculations"></a>[Test Logic and Supporting Calculations](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-logic-and-supporting-calculations)
- <a name="test-helpers-and-abstraction"></a>[Test Helpers and Abstraction](testing/TEST_DESIGN_AND_ASSERTIONS.md#test-helpers-and-abstraction)
- <a name="readability-and-diagnostic-usefulness"></a>[Readability and Diagnostic Usefulness](testing/TEST_DESIGN_AND_ASSERTIONS.md#readability-and-diagnostic-usefulness)
- <a name="verification-integrity-and-test-review"></a>[Verification Integrity and Test Review](testing/TEST_DESIGN_AND_ASSERTIONS.md#verification-integrity-and-test-review)

## Test Isolation, State and Resource Ownership

[Read the authoritative test isolation, state and resource ownership requirements](testing/ISOLATION_AND_RESOURCES.md#test-isolation-state-and-resource-ownership).

- <a name="isolation-principles"></a>[Isolation Principles](testing/ISOLATION_AND_RESOURCES.md#isolation-principles)
- <a name="test-case-independence"></a>[Test Case Independence](testing/ISOLATION_AND_RESOURCES.md#test-case-independence)
- <a name="mutable-test-state"></a>[Mutable Test State](testing/ISOLATION_AND_RESOURCES.md#mutable-test-state)
- <a name="shared-immutable-and-read-only-resources"></a>[Shared Immutable and Read-Only Resources](testing/ISOLATION_AND_RESOURCES.md#shared-immutable-and-read-only-resources)
- <a name="controlled-sharing-of-stateful-resources"></a>[Controlled Sharing of Stateful Resources](testing/ISOLATION_AND_RESOURCES.md#controlled-sharing-of-stateful-resources)
- <a name="module-state-and-global-environment-boundaries"></a>[Module State and Global Environment Boundaries](testing/ISOLATION_AND_RESOURCES.md#module-state-and-global-environment-boundaries)
- <a name="test-resource-ownership"></a>[Test Resource Ownership](testing/ISOLATION_AND_RESOURCES.md#test-resource-ownership)
- <a name="test-preparation-and-resource-acquisition"></a>[Test Preparation and Resource Acquisition](testing/ISOLATION_AND_RESOURCES.md#test-preparation-and-resource-acquisition)
- <a name="cleanup-restoration-and-disposal"></a>[Cleanup, Restoration and Disposal](testing/ISOLATION_AND_RESOURCES.md#cleanup-restoration-and-disposal)
- <a name="cleanup-failures-and-verification-integrity"></a>[Cleanup Failures and Verification Integrity](testing/ISOLATION_AND_RESOURCES.md#cleanup-failures-and-verification-integrity)
- <a name="asynchronous-activity-and-concurrent-execution"></a>[Asynchronous Activity and Concurrent Execution](testing/ISOLATION_AND_RESOURCES.md#asynchronous-activity-and-concurrent-execution)
- <a name="filesystem-storage-and-external-resource-isolation"></a>[Filesystem, Storage and External Resource Isolation](testing/ISOLATION_AND_RESOURCES.md#filesystem-storage-and-external-resource-isolation)
- <a name="verification-of-product-isolation-and-ownership"></a>[Verification of Product Isolation and Ownership](testing/ISOLATION_AND_RESOURCES.md#verification-of-product-isolation-and-ownership)
- <a name="isolation-review-and-maintenance"></a>[Isolation Review and Maintenance](testing/ISOLATION_AND_RESOURCES.md#isolation-review-and-maintenance)

## Repeatability, Determinism and Reliability

[Read the authoritative repeatability, determinism and reliability requirements](testing/REPEATABILITY_AND_RELIABILITY.md#repeatability-determinism-and-reliability).

- <a name="reliability-principles-and-terminology"></a>[Reliability Principles and Terminology](testing/REPEATABILITY_AND_RELIABILITY.md#reliability-principles-and-terminology)
- <a name="repeatable-test-conditions"></a>[Repeatable Test Conditions](testing/REPEATABILITY_AND_RELIABILITY.md#repeatable-test-conditions)
- <a name="reproduction-information"></a>[Reproduction Information](testing/REPEATABILITY_AND_RELIABILITY.md#reproduction-information)
- <a name="control-of-time-and-temporal-conditions"></a>[Control of Time and Temporal Conditions](testing/REPEATABILITY_AND_RELIABILITY.md#control-of-time-and-temporal-conditions)
- <a name="control-of-randomness-and-generated-inputs"></a>[Control of Randomness and Generated Inputs](testing/REPEATABILITY_AND_RELIABILITY.md#control-of-randomness-and-generated-inputs)
- <a name="verification-of-intentionally-variable-behavior"></a>[Verification of Intentionally Variable Behavior](testing/REPEATABILITY_AND_RELIABILITY.md#verification-of-intentionally-variable-behavior)
- <a name="ordering-and-sequencing"></a>[Ordering and Sequencing](testing/REPEATABILITY_AND_RELIABILITY.md#ordering-and-sequencing)
- <a name="asynchronous-completion-and-scheduling"></a>[Asynchronous Completion and Scheduling](testing/REPEATABILITY_AND_RELIABILITY.md#asynchronous-completion-and-scheduling)
- <a name="environment-and-external-dependency-variability"></a>[Environment and External Dependency Variability](testing/REPEATABILITY_AND_RELIABILITY.md#environment-and-external-dependency-variability)
- <a name="verification-of-product-determinism"></a>[Verification of Product Determinism](testing/REPEATABILITY_AND_RELIABILITY.md#verification-of-product-determinism)
- <a name="repeated-and-varied-verification"></a>[Repeated and Varied Verification](testing/REPEATABILITY_AND_RELIABILITY.md#repeated-and-varied-verification)
- <a name="intermittent-failures-and-reliability-investigation"></a>[Intermittent Failures and Reliability Investigation](testing/REPEATABILITY_AND_RELIABILITY.md#intermittent-failures-and-reliability-investigation)
- <a name="reruns-retries-and-verification-results"></a>[Reruns, Retries and Verification Results](testing/REPEATABILITY_AND_RELIABILITY.md#reruns-retries-and-verification-results)
- <a name="reliability-findings-and-completion"></a>[Reliability Findings and Completion](testing/REPEATABILITY_AND_RELIABILITY.md#reliability-findings-and-completion)
- <a name="reliability-review-and-maintenance"></a>[Reliability Review and Maintenance](testing/REPEATABILITY_AND_RELIABILITY.md#reliability-review-and-maintenance)

## Success, Rejection, Failure and Boundary Verification

[Read the authoritative success, rejection, failure and boundary verification requirements](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#success-rejection-failure-and-boundary-verification).

- <a name="outcome-verification-principles"></a>[Outcome Verification Principles](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#outcome-verification-principles)
- <a name="successful-behavior"></a>[Successful Behavior](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#successful-behavior)
- <a name="expected-unsuccessful-behavior"></a>[Expected Unsuccessful Behavior](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#expected-unsuccessful-behavior)
- <a name="rejection-and-prevention-of-prohibited-operations"></a>[Rejection and Prevention of Prohibited Operations](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#rejection-and-prevention-of-prohibited-operations)
- <a name="invalid-input-and-negative-conditions"></a>[Invalid Input and Negative Conditions](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#invalid-input-and-negative-conditions)
- <a name="validation-dependencies-and-findings"></a>[Validation Dependencies and Findings](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#validation-dependencies-and-findings)
- <a name="unexpected-execution-failures"></a>[Unexpected Execution Failures](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#unexpected-execution-failures)
- <a name="programming-errors-and-external-failures"></a>[Programming Errors and External Failures](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#programming-errors-and-external-failures)
- <a name="state-changes-preservation-and-invariants"></a>[State Changes, Preservation and Invariants](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#state-changes-preservation-and-invariants)
- <a name="atomicity-and-partial-effects"></a>[Atomicity and Partial Effects](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#atomicity-and-partial-effects)
- <a name="boundary-identification-and-representative-conditions"></a>[Boundary Identification and Representative Conditions](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#boundary-identification-and-representative-conditions)
- <a name="numeric-and-arithmetic-verification"></a>[Numeric and Arithmetic Verification](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#numeric-and-arithmetic-verification)
- <a name="lifecycle-transition-and-repeated-operation-verification"></a>[Lifecycle, Transition and Repeated Operation Verification](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#lifecycle-transition-and-repeated-operation-verification)
- <a name="combined-conditions-and-interaction-effects"></a>[Combined Conditions and Interaction Effects](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#combined-conditions-and-interaction-effects)
- <a name="failure-and-boundary-review"></a>[Failure and Boundary Review](testing/OUTCOME_AND_BOUNDARY_VERIFICATION.md#failure-and-boundary-review)

## Regression and Compatibility Verification

[Read the authoritative regression and compatibility verification requirements](testing/REGRESSION_AND_COMPATIBILITY.md#regression-and-compatibility-verification).

- <a name="change-related-verification-principles"></a>[Change-Related Verification Principles](testing/REGRESSION_AND_COMPATIBILITY.md#change-related-verification-principles)
- <a name="change-impact-assessment"></a>[Change Impact Assessment](testing/REGRESSION_AND_COMPATIBILITY.md#change-impact-assessment)
- <a name="defect-investigation-and-reproduction"></a>[Defect Investigation and Reproduction](testing/REGRESSION_AND_COMPATIBILITY.md#defect-investigation-and-reproduction)
- <a name="defect-confirmation-and-corrective-verification"></a>[Defect Confirmation and Corrective Verification](testing/REGRESSION_AND_COMPATIBILITY.md#defect-confirmation-and-corrective-verification)
- <a name="regression-protection-for-corrected-defects"></a>[Regression Protection for Corrected Defects](testing/REGRESSION_AND_COMPATIBILITY.md#regression-protection-for-corrected-defects)
- <a name="regression-verification-for-other-changes"></a>[Regression Verification for Other Changes](testing/REGRESSION_AND_COMPATIBILITY.md#regression-verification-for-other-changes)
- <a name="refactoring-and-behavior-preserving-changes"></a>[Refactoring and Behavior-Preserving Changes](testing/REGRESSION_AND_COMPATIBILITY.md#refactoring-and-behavior-preserving-changes)
- <a name="approved-requirement-changes-and-supersession"></a>[Approved Requirement Changes and Supersession](testing/REGRESSION_AND_COMPATIBILITY.md#approved-requirement-changes-and-supersession)
- <a name="compatibility-authority-and-scope"></a>[Compatibility Authority and Scope](testing/REGRESSION_AND_COMPATIBILITY.md#compatibility-authority-and-scope)
- <a name="public-interface-and-contract-compatibility"></a>[Public Interface and Contract Compatibility](testing/REGRESSION_AND_COMPATIBILITY.md#public-interface-and-contract-compatibility)
- <a name="data-and-representation-compatibility"></a>[Data and Representation Compatibility](testing/REGRESSION_AND_COMPATIBILITY.md#data-and-representation-compatibility)
- <a name="version-related-compatibility"></a>[Version-Related Compatibility](testing/REGRESSION_AND_COMPATIBILITY.md#version-related-compatibility)
- <a name="runtime-host-and-distribution-compatibility"></a>[Runtime, Host and Distribution Compatibility](testing/REGRESSION_AND_COMPATIBILITY.md#runtime-host-and-distribution-compatibility)
- <a name="interoperability-and-external-integrations"></a>[Interoperability and External Integrations](testing/REGRESSION_AND_COMPATIBILITY.md#interoperability-and-external-integrations)
- <a name="regression-and-compatibility-evidence"></a>[Regression and Compatibility Evidence](testing/REGRESSION_AND_COMPATIBILITY.md#regression-and-compatibility-evidence)
- <a name="regression-and-compatibility-maintenance"></a>[Regression and Compatibility Maintenance](testing/REGRESSION_AND_COMPATIBILITY.md#regression-and-compatibility-maintenance)

## Meaningful Coverage and Risk-Based Verification

[Read the authoritative meaningful coverage and risk-based verification requirements](testing/COVERAGE_AND_RISK.md#meaningful-coverage-and-risk-based-verification).

- <a name="coverage-principles"></a>[Coverage Principles](testing/COVERAGE_AND_RISK.md#coverage-principles)
- <a name="requirements-and-acceptance-coverage"></a>[Requirements and Acceptance Coverage](testing/COVERAGE_AND_RISK.md#requirements-and-acceptance-coverage)
- <a name="behavioral-coverage"></a>[Behavioral Coverage](testing/COVERAGE_AND_RISK.md#behavioral-coverage)
- <a name="contract-and-interface-coverage"></a>[Contract and Interface Coverage](testing/COVERAGE_AND_RISK.md#contract-and-interface-coverage)
- <a name="risk-based-verification-principles"></a>[Risk-Based Verification Principles](testing/COVERAGE_AND_RISK.md#risk-based-verification-principles)
- <a name="verification-prioritization-and-depth"></a>[Verification Prioritization and Depth](testing/COVERAGE_AND_RISK.md#verification-prioritization-and-depth)
- <a name="representative-conditions-and-input-coverage"></a>[Representative Conditions and Input Coverage](testing/COVERAGE_AND_RISK.md#representative-conditions-and-input-coverage)
- <a name="combination-and-state-transition-coverage"></a>[Combination and State-Transition Coverage](testing/COVERAGE_AND_RISK.md#combination-and-state-transition-coverage)
- <a name="structural-coverage"></a>[Structural Coverage](testing/COVERAGE_AND_RISK.md#structural-coverage)
- <a name="quantitative-coverage-measurements"></a>[Quantitative Coverage Measurements](testing/COVERAGE_AND_RISK.md#quantitative-coverage-measurements)
- <a name="coverage-targets-and-automated-enforcement"></a>[Coverage Targets and Automated Enforcement](testing/COVERAGE_AND_RISK.md#coverage-targets-and-automated-enforcement)
- <a name="coverage-scope-and-exclusions"></a>[Coverage Scope and Exclusions](testing/COVERAGE_AND_RISK.md#coverage-scope-and-exclusions)
- <a name="complementary-verification-coverage"></a>[Complementary Verification Coverage](testing/COVERAGE_AND_RISK.md#complementary-verification-coverage)
- <a name="security-and-integrity-coverage"></a>[Security and Integrity Coverage](testing/COVERAGE_AND_RISK.md#security-and-integrity-coverage)
- <a name="coverage-gap-identification-and-disposition"></a>[Coverage Gap Identification and Disposition](testing/COVERAGE_AND_RISK.md#coverage-gap-identification-and-disposition)
- <a name="verification-sufficiency-assessment"></a>[Verification Sufficiency Assessment](testing/COVERAGE_AND_RISK.md#verification-sufficiency-assessment)
- <a name="coverage-evidence-and-reporting"></a>[Coverage Evidence and Reporting](testing/COVERAGE_AND_RISK.md#coverage-evidence-and-reporting)
- <a name="coverage-review-and-maintenance"></a>[Coverage Review and Maintenance](testing/COVERAGE_AND_RISK.md#coverage-review-and-maintenance)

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
| ChatGPT/GPT/6.2 | AI |
