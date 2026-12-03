# Testing Standards — Test Resources, Execution and Accountability

This document forms part of the authoritative
[Testing Standards](TESTING_STANDARDS.md) for the
Asterweave Interactive Fiction Engine.

Apply the purpose, scope, authority, terminology and
testing principles established in the primary Testing
Standards document.

This document establishes complementary requirements
for test resources, security verification, execution,
verification evidence, human and AI accountability,
maintenance, review and exceptions.

Neither document establishes separate or competing
testing authority.

This established entry point and the linked authoritative subject pages together constitute the Testing Standards. Use [the local subject index](testing/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Contents

- [Test Data, Fixtures and Specialized Representations](testing/FIXTURES_AND_TEST_DATA.md#test-data-fixtures-and-specialized-representations)
- [Test Doubles and Controlled Dependencies](testing/TEST_DOUBLES.md#test-doubles-and-controlled-dependencies)
- [Security, Defensive Coding and Integrity Verification](testing/SECURITY_VERIFICATION.md#security-defensive-coding-and-integrity-verification)
- [Test Execution and Environment Responsibilities](testing/EXECUTION_AND_ENVIRONMENT.md#test-execution-and-environment-responsibilities)
- [Results, Failure Reporting and Verification Evidence](testing/RESULTS_AND_EVIDENCE.md#results-failure-reporting-and-verification-evidence)
- [Human and AI Testing Accountability](testing/CONTRIBUTOR_ACCOUNTABILITY.md#human-and-ai-testing-accountability)
- [Test Maintenance, Review and Exceptions](testing/MAINTENANCE_AND_REVIEW.md#test-maintenance-review-and-exceptions)
- [Illustrative Examples](#illustrative-examples)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Test Data, Fixtures and Specialized Representations

[Read the authoritative test data, fixtures and specialized representations requirements](testing/FIXTURES_AND_TEST_DATA.md#test-data-fixtures-and-specialized-representations).

- <a name="test-data-and-fixture-principles"></a>[Test Data and Fixture Principles](testing/FIXTURES_AND_TEST_DATA.md#test-data-and-fixture-principles)
- <a name="synthetic-and-representative-test-data"></a>[Synthetic and Representative Test Data](testing/FIXTURES_AND_TEST_DATA.md#synthetic-and-representative-test-data)
- <a name="test-data-selection-and-sufficiency"></a>[Test Data Selection and Sufficiency](testing/FIXTURES_AND_TEST_DATA.md#test-data-selection-and-sufficiency)
- <a name="inline-data-fixture-files-and-construction-utilities"></a>[Inline Data, Fixture Files and Construction Utilities](testing/FIXTURES_AND_TEST_DATA.md#inline-data-fixture-files-and-construction-utilities)
- <a name="fixture-placement-and-shared-responsibilities"></a>[Fixture Placement and Shared Responsibilities](testing/FIXTURES_AND_TEST_DATA.md#fixture-placement-and-shared-responsibilities)
- <a name="mutable-fixture-state-and-ownership"></a>[Mutable Fixture State and Ownership](testing/FIXTURES_AND_TEST_DATA.md#mutable-fixture-state-and-ownership)
- <a name="valid-baselines-and-controlled-variations"></a>[Valid Baselines and Controlled Variations](testing/FIXTURES_AND_TEST_DATA.md#valid-baselines-and-controlled-variations)
- <a name="invalid-and-specialized-representations"></a>[Invalid and Specialized Representations](testing/FIXTURES_AND_TEST_DATA.md#invalid-and-specialized-representations)
- <a name="serialized-and-runtime-representations"></a>[Serialized and Runtime Representations](testing/FIXTURES_AND_TEST_DATA.md#serialized-and-runtime-representations)
- <a name="exact-representation-preservation"></a>[Exact Representation Preservation](testing/FIXTURES_AND_TEST_DATA.md#exact-representation-preservation)
- <a name="independent-expected-results-and-reference-data"></a>[Independent Expected Results and Reference Data](testing/FIXTURES_AND_TEST_DATA.md#independent-expected-results-and-reference-data)
- <a name="maintained-expected-output-representations"></a>[Maintained Expected-Output Representations](testing/FIXTURES_AND_TEST_DATA.md#maintained-expected-output-representations)
- <a name="generated-and-parameterized-test-data"></a>[Generated and Parameterized Test Data](testing/FIXTURES_AND_TEST_DATA.md#generated-and-parameterized-test-data)
- <a name="historical-and-compatibility-fixtures"></a>[Historical and Compatibility Fixtures](testing/FIXTURES_AND_TEST_DATA.md#historical-and-compatibility-fixtures)
- <a name="representative-domain-and-integration-fixtures"></a>[Representative Domain and Integration Fixtures](testing/FIXTURES_AND_TEST_DATA.md#representative-domain-and-integration-fixtures)
- <a name="public-samples-and-demonstration-resources"></a>[Public Samples and Demonstration Resources](testing/FIXTURES_AND_TEST_DATA.md#public-samples-and-demonstration-resources)
- <a name="information-protection-and-credential-handling"></a>[Information Protection and Credential Handling](testing/FIXTURES_AND_TEST_DATA.md#information-protection-and-credential-handling)
- <a name="provenance-licensing-and-contribution-rights"></a>[Provenance, Licensing and Contribution Rights](testing/FIXTURES_AND_TEST_DATA.md#provenance-licensing-and-contribution-rights)
- <a name="fixture-documentation-and-identification"></a>[Fixture Documentation and Identification](testing/FIXTURES_AND_TEST_DATA.md#fixture-documentation-and-identification)
- <a name="temporary-and-generated-verification-artifacts"></a>[Temporary and Generated Verification Artifacts](testing/FIXTURES_AND_TEST_DATA.md#temporary-and-generated-verification-artifacts)
- <a name="fixture-review-and-maintenance"></a>[Fixture Review and Maintenance](testing/FIXTURES_AND_TEST_DATA.md#fixture-review-and-maintenance)

## Test Doubles and Controlled Dependencies

[Read the authoritative test doubles and controlled dependencies requirements](testing/TEST_DOUBLES.md#test-doubles-and-controlled-dependencies).

- <a name="test-double-principles-and-terminology"></a>[Test Double Principles and Terminology](testing/TEST_DOUBLES.md#test-double-principles-and-terminology)
- <a name="selection-of-real-and-substitute-dependencies"></a>[Selection of Real and Substitute Dependencies](testing/TEST_DOUBLES.md#selection-of-real-and-substitute-dependencies)
- <a name="proportionate-test-double-design"></a>[Proportionate Test Double Design](testing/TEST_DOUBLES.md#proportionate-test-double-design)
- <a name="dependency-boundaries-and-production-architecture"></a>[Dependency Boundaries and Production Architecture](testing/TEST_DOUBLES.md#dependency-boundaries-and-production-architecture)
- <a name="test-double-fidelity-and-contract-conformity"></a>[Test Double Fidelity and Contract Conformity](testing/TEST_DOUBLES.md#test-double-fidelity-and-contract-conformity)
- <a name="dummy-collaborators"></a>[Dummy Collaborators](testing/TEST_DOUBLES.md#dummy-collaborators)
- <a name="stubbed-responses-and-controlled-failure-conditions"></a>[Stubbed Responses and Controlled Failure Conditions](testing/TEST_DOUBLES.md#stubbed-responses-and-controlled-failure-conditions)
- <a name="fake-implementations"></a>[Fake Implementations](testing/TEST_DOUBLES.md#fake-implementations)
- <a name="spies-and-interaction-observations"></a>[Spies and Interaction Observations](testing/TEST_DOUBLES.md#spies-and-interaction-observations)
- <a name="mocks-and-interaction-expectations"></a>[Mocks and Interaction Expectations](testing/TEST_DOUBLES.md#mocks-and-interaction-expectations)
- <a name="expected-result-independence"></a>[Expected-Result Independence](testing/TEST_DOUBLES.md#expected-result-independence)
- <a name="controlled-time-randomness-and-environmental-dependencies"></a>[Controlled Time, Randomness and Environmental Dependencies](testing/TEST_DOUBLES.md#controlled-time-randomness-and-environmental-dependencies)
- <a name="global-and-module-level-substitution"></a>[Global and Module-Level Substitution](testing/TEST_DOUBLES.md#global-and-module-level-substitution)
- <a name="failure-simulation-and-adverse-collaborators"></a>[Failure Simulation and Adverse Collaborators](testing/TEST_DOUBLES.md#failure-simulation-and-adverse-collaborators)
- <a name="test-double-state-ownership-and-lifecycle"></a>[Test Double State, Ownership and Lifecycle](testing/TEST_DOUBLES.md#test-double-state-ownership-and-lifecycle)
- <a name="synthetic-extensions-handlers-and-domain-collaborators"></a>[Synthetic Extensions, Handlers and Domain Collaborators](testing/TEST_DOUBLES.md#synthetic-extensions-handlers-and-domain-collaborators)
- <a name="complementary-integration-verification"></a>[Complementary Integration Verification](testing/TEST_DOUBLES.md#complementary-integration-verification)
- <a name="test-double-technology-and-dependency-approval"></a>[Test Double Technology and Dependency Approval](testing/TEST_DOUBLES.md#test-double-technology-and-dependency-approval)
- <a name="test-double-organization-and-documentation"></a>[Test Double Organization and Documentation](testing/TEST_DOUBLES.md#test-double-organization-and-documentation)
- <a name="test-double-review-and-maintenance"></a>[Test Double Review and Maintenance](testing/TEST_DOUBLES.md#test-double-review-and-maintenance)

## Security, Defensive Coding and Integrity Verification

[Read the authoritative security, defensive coding and integrity verification requirements](testing/SECURITY_VERIFICATION.md#security-defensive-coding-and-integrity-verification).

- <a name="security-verification-principles"></a>[Security Verification Principles](testing/SECURITY_VERIFICATION.md#security-verification-principles)
- <a name="authorization-and-safe-verification-conditions"></a>[Authorization and Safe Verification Conditions](testing/SECURITY_VERIFICATION.md#authorization-and-safe-verification-conditions)
- <a name="security-risk-and-trust-boundary-assessment"></a>[Security Risk and Trust Boundary Assessment](testing/SECURITY_VERIFICATION.md#security-risk-and-trust-boundary-assessment)
- <a name="external-input-and-runtime-validation-verification"></a>[External Input and Runtime Validation Verification](testing/SECURITY_VERIFICATION.md#external-input-and-runtime-validation-verification)
- <a name="javascript-representation-and-property-safety"></a>[JavaScript Representation and Property Safety](testing/SECURITY_VERIFICATION.md#javascript-representation-and-property-safety)
- <a name="authentication-identification-and-authorization-verification"></a>[Authentication, Identification and Authorization Verification](testing/SECURITY_VERIFICATION.md#authentication-identification-and-authorization-verification)
- <a name="state-integrity-and-reference-protection-verification"></a>[State Integrity and Reference Protection Verification](testing/SECURITY_VERIFICATION.md#state-integrity-and-reference-protection-verification)
- <a name="atomicity-failure-containment-and-recovery"></a>[Atomicity, Failure Containment and Recovery](testing/SECURITY_VERIFICATION.md#atomicity-failure-containment-and-recovery)
- <a name="numeric-computational-and-resource-safety"></a>[Numeric, Computational and Resource Safety](testing/SECURITY_VERIFICATION.md#numeric-computational-and-resource-safety)
- <a name="safe-interpretation-and-executable-collaboration"></a>[Safe Interpretation and Executable Collaboration](testing/SECURITY_VERIFICATION.md#safe-interpretation-and-executable-collaboration)
- <a name="reentrancy-and-operation-interference"></a>[Reentrancy and Operation Interference](testing/SECURITY_VERIFICATION.md#reentrancy-and-operation-interference)
- <a name="information-disclosure-and-diagnostic-safety"></a>[Information Disclosure and Diagnostic Safety](testing/SECURITY_VERIFICATION.md#information-disclosure-and-diagnostic-safety)
- <a name="host-external-interaction-and-presentation-verification"></a>[Host, External Interaction and Presentation Verification](testing/SECURITY_VERIFICATION.md#host-external-interaction-and-presentation-verification)
- <a name="architectural-and-dependency-security-verification"></a>[Architectural and Dependency Security Verification](testing/SECURITY_VERIFICATION.md#architectural-and-dependency-security-verification)
- <a name="complementary-security-verification-methods"></a>[Complementary Security Verification Methods](testing/SECURITY_VERIFICATION.md#complementary-security-verification-methods)
- <a name="verification-of-repository-security-safeguards"></a>[Verification of Repository Security Safeguards](testing/SECURITY_VERIFICATION.md#verification-of-repository-security-safeguards)
- <a name="security-findings-and-confidential-reporting"></a>[Security Findings and Confidential Reporting](testing/SECURITY_VERIFICATION.md#security-findings-and-confidential-reporting)
- <a name="security-corrections-and-regression-verification"></a>[Security Corrections and Regression Verification](testing/SECURITY_VERIFICATION.md#security-corrections-and-regression-verification)
- <a name="security-verification-evidence-and-limitations"></a>[Security Verification Evidence and Limitations](testing/SECURITY_VERIFICATION.md#security-verification-evidence-and-limitations)
- <a name="security-verification-review-and-maintenance"></a>[Security Verification Review and Maintenance](testing/SECURITY_VERIFICATION.md#security-verification-review-and-maintenance)

## Test Execution and Environment Responsibilities

[Read the authoritative test execution and environment responsibilities requirements](testing/EXECUTION_AND_ENVIRONMENT.md#test-execution-and-environment-responsibilities).

- <a name="verification-execution-principles"></a>[Verification Execution Principles](testing/EXECUTION_AND_ENVIRONMENT.md#verification-execution-principles)
- <a name="execution-authorization-and-scope"></a>[Execution Authorization and Scope](testing/EXECUTION_AND_ENVIRONMENT.md#execution-authorization-and-scope)
- <a name="approved-development-runtime"></a>[Approved Development Runtime](testing/EXECUTION_AND_ENVIRONMENT.md#approved-development-runtime)
- <a name="local-and-remote-verification-environments"></a>[Local and Remote Verification Environments](testing/EXECUTION_AND_ENVIRONMENT.md#local-and-remote-verification-environments)
- <a name="verification-subject-and-revision-identity"></a>[Verification Subject and Revision Identity](testing/EXECUTION_AND_ENVIRONMENT.md#verification-subject-and-revision-identity)
- <a name="execution-prerequisites-and-environment-readiness"></a>[Execution Prerequisites and Environment Readiness](testing/EXECUTION_AND_ENVIRONMENT.md#execution-prerequisites-and-environment-readiness)
- <a name="execution-scope-and-verification-selection"></a>[Execution Scope and Verification Selection](testing/EXECUTION_AND_ENVIRONMENT.md#execution-scope-and-verification-selection)
- <a name="test-discovery-and-selection-integrity"></a>[Test Discovery and Selection Integrity](testing/EXECUTION_AND_ENVIRONMENT.md#test-discovery-and-selection-integrity)
- <a name="execution-completion-and-result-integrity"></a>[Execution Completion and Result Integrity](testing/EXECUTION_AND_ENVIRONMENT.md#execution-completion-and-result-integrity)
- <a name="setup-cleanup-and-environment-integrity"></a>[Setup, Cleanup and Environment Integrity](testing/EXECUTION_AND_ENVIRONMENT.md#setup-cleanup-and-environment-integrity)
- <a name="asynchronous-and-concurrent-execution"></a>[Asynchronous and Concurrent Execution](testing/EXECUTION_AND_ENVIRONMENT.md#asynchronous-and-concurrent-execution)
- <a name="resource-safeguards-timeouts-and-interrupted-execution"></a>[Resource Safeguards, Timeouts and Interrupted Execution](testing/EXECUTION_AND_ENVIRONMENT.md#resource-safeguards-timeouts-and-interrupted-execution)
- <a name="skipped-disabled-and-inapplicable-verification"></a>[Skipped, Disabled and Inapplicable Verification](testing/EXECUTION_AND_ENVIRONMENT.md#skipped-disabled-and-inapplicable-verification)
- <a name="reruns-retries-and-execution-recovery"></a>[Reruns, Retries and Execution Recovery](testing/EXECUTION_AND_ENVIRONMENT.md#reruns-retries-and-execution-recovery)
- <a name="automated-and-continuous-verification"></a>[Automated and Continuous Verification](testing/EXECUTION_AND_ENVIRONMENT.md#automated-and-continuous-verification)
- <a name="product-and-target-environment-verification"></a>[Product and Target Environment Verification](testing/EXECUTION_AND_ENVIRONMENT.md#product-and-target-environment-verification)
- <a name="manual-and-non-executable-verification"></a>[Manual and Non-Executable Verification](testing/EXECUTION_AND_ENVIRONMENT.md#manual-and-non-executable-verification)
- <a name="execution-evidence-and-reproducibility"></a>[Execution Evidence and Reproducibility](testing/EXECUTION_AND_ENVIRONMENT.md#execution-evidence-and-reproducibility)
- <a name="execution-artifacts-and-environment-protection"></a>[Execution Artifacts and Environment Protection](testing/EXECUTION_AND_ENVIRONMENT.md#execution-artifacts-and-environment-protection)
- <a name="execution-review-and-maintenance"></a>[Execution Review and Maintenance](testing/EXECUTION_AND_ENVIRONMENT.md#execution-review-and-maintenance)

## Results, Failure Reporting and Verification Evidence

[Read the authoritative results, failure reporting and verification evidence requirements](testing/RESULTS_AND_EVIDENCE.md#results-failure-reporting-and-verification-evidence).

- <a name="verification-result-and-evidence-principles"></a>[Verification Result and Evidence Principles](testing/RESULTS_AND_EVIDENCE.md#verification-result-and-evidence-principles)
- <a name="authoritative-verification-classifications"></a>[Authoritative Verification Classifications](testing/RESULTS_AND_EVIDENCE.md#authoritative-verification-classifications)
- <a name="passed-verification"></a>[Passed Verification](testing/RESULTS_AND_EVIDENCE.md#passed-verification)
- <a name="failed-verification"></a>[Failed Verification](testing/RESULTS_AND_EVIDENCE.md#failed-verification)
- <a name="incomplete-verification"></a>[Incomplete Verification](testing/RESULTS_AND_EVIDENCE.md#incomplete-verification)
- <a name="verification-not-performed"></a>[Verification Not Performed](testing/RESULTS_AND_EVIDENCE.md#verification-not-performed)
- <a name="verification-not-applicable"></a>[Verification Not Applicable](testing/RESULTS_AND_EVIDENCE.md#verification-not-applicable)
- <a name="product-outcomes-and-verification-outcomes"></a>[Product Outcomes and Verification Outcomes](testing/RESULTS_AND_EVIDENCE.md#product-outcomes-and-verification-outcomes)
- <a name="failure-identification-and-investigation"></a>[Failure Identification and Investigation](testing/RESULTS_AND_EVIDENCE.md#failure-identification-and-investigation)
- <a name="product-defects-and-verification-deficiencies"></a>[Product Defects and Verification Deficiencies](testing/RESULTS_AND_EVIDENCE.md#product-defects-and-verification-deficiencies)
- <a name="environment-infrastructure-and-operational-failures"></a>[Environment, Infrastructure and Operational Failures](testing/RESULTS_AND_EVIDENCE.md#environment-infrastructure-and-operational-failures)
- <a name="failure-reproduction-information"></a>[Failure Reproduction Information](testing/RESULTS_AND_EVIDENCE.md#failure-reproduction-information)
- <a name="diagnostic-information-and-failure-context"></a>[Diagnostic Information and Failure Context](testing/RESULTS_AND_EVIDENCE.md#diagnostic-information-and-failure-context)
- <a name="intermittent-failures-retries-and-corrective-verification"></a>[Intermittent Failures, Retries and Corrective Verification](testing/RESULTS_AND_EVIDENCE.md#intermittent-failures-retries-and-corrective-verification)
- <a name="verification-evidence-identity-and-traceability"></a>[Verification Evidence Identity and Traceability](testing/RESULTS_AND_EVIDENCE.md#verification-evidence-identity-and-traceability)
- <a name="independent-verification-and-resulting-state"></a>[Independent Verification and Resulting State](testing/RESULTS_AND_EVIDENCE.md#independent-verification-and-resulting-state)
- <a name="participant-confirmation-and-native-evidence"></a>[Participant Confirmation and Native Evidence](testing/RESULTS_AND_EVIDENCE.md#participant-confirmation-and-native-evidence)
- <a name="automated-verification-evidence"></a>[Automated Verification Evidence](testing/RESULTS_AND_EVIDENCE.md#automated-verification-evidence)
- <a name="manual-inspection-and-operational-evidence"></a>[Manual, Inspection and Operational Evidence](testing/RESULTS_AND_EVIDENCE.md#manual-inspection-and-operational-evidence)
- <a name="result-aggregation-and-verification-summaries"></a>[Result Aggregation and Verification Summaries](testing/RESULTS_AND_EVIDENCE.md#result-aggregation-and-verification-summaries)
- <a name="verification-evidence-and-acceptance-criteria"></a>[Verification Evidence and Acceptance Criteria](testing/RESULTS_AND_EVIDENCE.md#verification-evidence-and-acceptance-criteria)
- <a name="limitations-exceptions-and-unresolved-evidence"></a>[Limitations, Exceptions and Unresolved Evidence](testing/RESULTS_AND_EVIDENCE.md#limitations-exceptions-and-unresolved-evidence)
- <a name="verification-reporting-and-development-records"></a>[Verification Reporting and Development Records](testing/RESULTS_AND_EVIDENCE.md#verification-reporting-and-development-records)
- <a name="information-protection-and-evidence-retention"></a>[Information Protection and Evidence Retention](testing/RESULTS_AND_EVIDENCE.md#information-protection-and-evidence-retention)
- <a name="human-and-ai-evidence-integrity"></a>[Human and AI Evidence Integrity](testing/RESULTS_AND_EVIDENCE.md#human-and-ai-evidence-integrity)
- <a name="verification-evidence-review-and-maintenance"></a>[Verification Evidence Review and Maintenance](testing/RESULTS_AND_EVIDENCE.md#verification-evidence-review-and-maintenance)

## Human and AI Testing Accountability

[Read the authoritative human and ai testing accountability requirements](testing/CONTRIBUTOR_ACCOUNTABILITY.md#human-and-ai-testing-accountability).

- <a name="equivalent-substantive-verification-requirements"></a>[Equivalent Substantive Verification Requirements](testing/CONTRIBUTOR_ACCOUNTABILITY.md#equivalent-substantive-verification-requirements)
- <a name="human-accountability-and-oversight"></a>[Human Accountability and Oversight](testing/CONTRIBUTOR_ACCOUNTABILITY.md#human-accountability-and-oversight)
- <a name="authorized-ai-verification-autonomy"></a>[Authorized AI Verification Autonomy](testing/CONTRIBUTOR_ACCOUNTABILITY.md#authorized-ai-verification-autonomy)
- <a name="capability-and-environment-assessment"></a>[Capability and Environment Assessment](testing/CONTRIBUTOR_ACCOUNTABILITY.md#capability-and-environment-assessment)
- <a name="requirements-and-context-integrity"></a>[Requirements and Context Integrity](testing/CONTRIBUTOR_ACCOUNTABILITY.md#requirements-and-context-integrity)
- <a name="ai-assisted-and-ai-generated-test-design"></a>[AI-Assisted and AI-Generated Test Design](testing/CONTRIBUTOR_ACCOUNTABILITY.md#ai-assisted-and-ai-generated-test-design)
- <a name="independent-expectations-and-correlated-errors"></a>[Independent Expectations and Correlated Errors](testing/CONTRIBUTOR_ACCOUNTABILITY.md#independent-expectations-and-correlated-errors)
- <a name="review-of-generated-verification-resources"></a>[Review of Generated Verification Resources](testing/CONTRIBUTOR_ACCOUNTABILITY.md#review-of-generated-verification-resources)
- <a name="execution-responsibility-and-actual-observations"></a>[Execution Responsibility and Actual Observations](testing/CONTRIBUTOR_ACCOUNTABILITY.md#execution-responsibility-and-actual-observations)
- <a name="tool-results-and-evidence-integrity"></a>[Tool Results and Evidence Integrity](testing/CONTRIBUTOR_ACCOUNTABILITY.md#tool-results-and-evidence-integrity)
- <a name="independent-retrieval-and-substantive-verification"></a>[Independent Retrieval and Substantive Verification](testing/CONTRIBUTOR_ACCOUNTABILITY.md#independent-retrieval-and-substantive-verification)
- <a name="ai-assisted-review-and-verification-findings"></a>[AI-Assisted Review and Verification Findings](testing/CONTRIBUTOR_ACCOUNTABILITY.md#ai-assisted-review-and-verification-findings)
- <a name="failure-investigation-and-corrective-responsibilities"></a>[Failure Investigation and Corrective Responsibilities](testing/CONTRIBUTOR_ACCOUNTABILITY.md#failure-investigation-and-corrective-responsibilities)
- <a name="human-assistance-and-verification-handoffs"></a>[Human Assistance and Verification Handoffs](testing/CONTRIBUTOR_ACCOUNTABILITY.md#human-assistance-and-verification-handoffs)
- <a name="information-protection-and-tool-use"></a>[Information Protection and Tool Use](testing/CONTRIBUTOR_ACCOUNTABILITY.md#information-protection-and-tool-use)
- <a name="licensing-provenance-and-generated-material"></a>[Licensing, Provenance and Generated Material](testing/CONTRIBUTOR_ACCOUNTABILITY.md#licensing-provenance-and-generated-material)
- <a name="material-ai-involvement-and-disclosure"></a>[Material AI Involvement and Disclosure](testing/CONTRIBUTOR_ACCOUNTABILITY.md#material-ai-involvement-and-disclosure)
- <a name="verification-acceptance-and-maintainer-authority"></a>[Verification Acceptance and Maintainer Authority](testing/CONTRIBUTOR_ACCOUNTABILITY.md#verification-acceptance-and-maintainer-authority)
- <a name="accountability-review-and-maintenance"></a>[Accountability Review and Maintenance](testing/CONTRIBUTOR_ACCOUNTABILITY.md#accountability-review-and-maintenance)

## Test Maintenance, Review and Exceptions

[Read the authoritative test maintenance, review and exceptions requirements](testing/MAINTENANCE_AND_REVIEW.md#test-maintenance-review-and-exceptions).

- <a name="verification-maintenance-principles"></a>[Verification Maintenance Principles](testing/MAINTENANCE_AND_REVIEW.md#verification-maintenance-principles)
- <a name="maintenance-ownership-and-contributor-responsibilities"></a>[Maintenance Ownership and Contributor Responsibilities](testing/MAINTENANCE_AND_REVIEW.md#maintenance-ownership-and-contributor-responsibilities)
- <a name="maintenance-triggers-and-change-impact-assessment"></a>[Maintenance Triggers and Change-Impact Assessment](testing/MAINTENANCE_AND_REVIEW.md#maintenance-triggers-and-change-impact-assessment)
- <a name="verification-maintenance-during-development"></a>[Verification Maintenance During Development](testing/MAINTENANCE_AND_REVIEW.md#verification-maintenance-during-development)
- <a name="maintenance-of-test-behavior-and-expected-results"></a>[Maintenance of Test Behavior and Expected Results](testing/MAINTENANCE_AND_REVIEW.md#maintenance-of-test-behavior-and-expected-results)
- <a name="test-refactoring-and-behavior-preservation"></a>[Test Refactoring and Behavior Preservation](testing/MAINTENANCE_AND_REVIEW.md#test-refactoring-and-behavior-preservation)
- <a name="regression-protection-and-historical-verification-resources"></a>[Regression Protection and Historical Verification Resources](testing/MAINTENANCE_AND_REVIEW.md#regression-protection-and-historical-verification-resources)
- <a name="test-consolidation-and-retirement"></a>[Test Consolidation and Retirement](testing/MAINTENANCE_AND_REVIEW.md#test-consolidation-and-retirement)
- <a name="fixture-test-double-and-supporting-resource-maintenance"></a>[Fixture, Test Double and Supporting Resource Maintenance](testing/MAINTENANCE_AND_REVIEW.md#fixture-test-double-and-supporting-resource-maintenance)
- <a name="reliability-deficiencies-and-intermittent-verification"></a>[Reliability Deficiencies and Intermittent Verification](testing/MAINTENANCE_AND_REVIEW.md#reliability-deficiencies-and-intermittent-verification)
- <a name="verification-infrastructure-maintenance"></a>[Verification Infrastructure Maintenance](testing/MAINTENANCE_AND_REVIEW.md#verification-infrastructure-maintenance)
- <a name="verification-review-scope-and-responsibilities"></a>[Verification Review Scope and Responsibilities](testing/MAINTENANCE_AND_REVIEW.md#verification-review-scope-and-responsibilities)
- <a name="review-findings-and-corrective-dispositions"></a>[Review Findings and Corrective Dispositions](testing/MAINTENANCE_AND_REVIEW.md#review-findings-and-corrective-dispositions)
- <a name="verification-maintenance-findings-and-technical-debt"></a>[Verification Maintenance Findings and Technical Debt](testing/MAINTENANCE_AND_REVIEW.md#verification-maintenance-findings-and-technical-debt)
- <a name="mandatory-requirements-recommendations-and-permitted-variations"></a>[Mandatory Requirements, Recommendations and Permitted Variations](testing/MAINTENANCE_AND_REVIEW.md#mandatory-requirements-recommendations-and-permitted-variations)
- <a name="requests-for-mandatory-requirement-exceptions"></a>[Requests for Mandatory Requirement Exceptions](testing/MAINTENANCE_AND_REVIEW.md#requests-for-mandatory-requirement-exceptions)
- <a name="exception-scope-and-authority"></a>[Exception Scope and Authority](testing/MAINTENANCE_AND_REVIEW.md#exception-scope-and-authority)
- <a name="verification-limitations-and-exceptions"></a>[Verification Limitations and Exceptions](testing/MAINTENANCE_AND_REVIEW.md#verification-limitations-and-exceptions)
- <a name="temporary-dispositions-and-exception-reconsideration"></a>[Temporary Dispositions and Exception Reconsideration](testing/MAINTENANCE_AND_REVIEW.md#temporary-dispositions-and-exception-reconsideration)
- <a name="testing-standards-maintenance-and-evolution"></a>[Testing Standards Maintenance and Evolution](testing/MAINTENANCE_AND_REVIEW.md#testing-standards-maintenance-and-evolution)
- <a name="coordinated-maintenance-and-retrospective-conformity"></a>[Coordinated Maintenance and Retrospective Conformity](testing/MAINTENANCE_AND_REVIEW.md#coordinated-maintenance-and-retrospective-conformity)
- <a name="maintenance-verification-and-evidence"></a>[Maintenance Verification and Evidence](testing/MAINTENANCE_AND_REVIEW.md#maintenance-verification-and-evidence)
- <a name="maintenance-completion-and-downstream-handoffs"></a>[Maintenance Completion and Downstream Handoffs](testing/MAINTENANCE_AND_REVIEW.md#maintenance-completion-and-downstream-handoffs)

## Illustrative Examples

The following examples are informative and hypothetical.
They illustrate application of the approved Testing
Standards without establishing additional product
requirements, technical contracts, testing technologies
or verification obligations.

The examples do not represent implemented or successfully
verified Asterweave capabilities.

### Specialized Fixture Representations

A deliberately malformed serialized input must retain the characteristic that makes it malformed. Parsing and reserializing the input before verification may remove that characteristic.

Where the verification objective concerns the original serialized representation, provide that representation to the applicable verification subject.

### Controlled Collaborators and Integration

A simplified in-memory storage collaborator may provide useful evidence concerning a consumer's handling of stored values and controlled failures.

It does not independently establish actual browser storage behavior, platform restrictions or persistence across application restarts. Obtain complementary integration evidence where those responsibilities are applicable.

### Verification Results and Exceptions

A required operational verification activity cannot be executed because its target environment is unavailable. Its actual result remains Not performed.

An applicable maintainer-approved exception may establish an authorized completion disposition, but does not establish that the operational behavior has been verified.

### Independent Verification and Contributor Accountability

Retrieving repository content after an authorized mutation can establish the actual persisted result.

Comparing that result with the submitted content establishes content equality, but does not independently establish substantive conformity with the governing requirements.

Apply both applicable verification responsibilities regardless of whether the mutation and verification are performed by human or authorized AI contributors.

## Technical References

The following references provide informative engineering
background. They do not independently establish Asterweave
requirements, supported capabilities, approved testing
technologies or mandatory external methodologies.

Apply the authoritative project requirements when
determining the relevance of external guidance.

| Reference | Purpose |
|---|---|
| [Martin Fowler — Test Double](https://martinfowler.com/bliki/TestDouble.html) | Substitute collaborator terminology |
| [Martin Fowler — Mocks Aren't Stubs](https://www.martinfowler.com/articles/mocksArentStubs.html) | State and interaction verification |
| [RFC 8259](https://www.rfc-editor.org/info/rfc8259/) | JSON representation characteristics |
| [NIST IR 8397](https://csrc.nist.gov/pubs/ir/8397/final) | Complementary security and developer verification |
| [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) | Secure engineering practices |
| [MITRE CWE-20](https://cwe.mitre.org/data/definitions/20) | Input validation risks |
| [MITRE CWE-404](https://cwe.mitre.org/data/definitions/404.html) | Resource lifecycle risks |
| [GitHub — Workflow Run Logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs) | Execution evidence and investigation |
| [Node.js Release Lifecycle](https://nodejs.org/en/about/previous-releases) | Runtime lifecycle and maintenance |

## Related Documentation

- [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md)
- [Testing Standards](TESTING_STANDARDS.md)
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
