# Testing Standards — Maintenance and Review

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Maintenance, Review and Exceptions](#test-maintenance-review-and-exceptions)
  - [Verification Maintenance Principles](#verification-maintenance-principles)
  - [Maintenance Ownership and Contributor Responsibilities](#maintenance-ownership-and-contributor-responsibilities)
  - [Maintenance Triggers and Change-Impact Assessment](#maintenance-triggers-and-change-impact-assessment)
  - [Verification Maintenance During Development](#verification-maintenance-during-development)
  - [Maintenance of Test Behavior and Expected Results](#maintenance-of-test-behavior-and-expected-results)
  - [Test Refactoring and Behavior Preservation](#test-refactoring-and-behavior-preservation)
  - [Regression Protection and Historical Verification Resources](#regression-protection-and-historical-verification-resources)
  - [Test Consolidation and Retirement](#test-consolidation-and-retirement)
  - [Fixture, Test Double and Supporting Resource Maintenance](#fixture-test-double-and-supporting-resource-maintenance)
  - [Reliability Deficiencies and Intermittent Verification](#reliability-deficiencies-and-intermittent-verification)
  - [Verification Infrastructure Maintenance](#verification-infrastructure-maintenance)
  - [Verification Review Scope and Responsibilities](#verification-review-scope-and-responsibilities)
  - [Review Findings and Corrective Dispositions](#review-findings-and-corrective-dispositions)
  - [Verification Maintenance Findings and Technical Debt](#verification-maintenance-findings-and-technical-debt)
  - [Mandatory Requirements, Recommendations and Permitted Variations](#mandatory-requirements-recommendations-and-permitted-variations)
  - [Requests for Mandatory Requirement Exceptions](#requests-for-mandatory-requirement-exceptions)
  - [Exception Scope and Authority](#exception-scope-and-authority)
  - [Verification Limitations and Exceptions](#verification-limitations-and-exceptions)
  - [Temporary Dispositions and Exception Reconsideration](#temporary-dispositions-and-exception-reconsideration)
  - [Testing Standards Maintenance and Evolution](#testing-standards-maintenance-and-evolution)
  - [Coordinated Maintenance and Retrospective Conformity](#coordinated-maintenance-and-retrospective-conformity)
  - [Maintenance Verification and Evidence](#maintenance-verification-and-evidence)
  - [Maintenance Completion and Downstream Handoffs](#maintenance-completion-and-downstream-handoffs)

## Test Maintenance, Review and Exceptions

### Verification Maintenance Principles

Maintain verification resources as engineering assets throughout their applicable lifecycle.

Apply the approved testing requirements to maintained tests, fixtures, test doubles, reference representations, verification procedures, supporting resources and applicable execution arrangements.

Maintain verification resources according to their actual responsibilities, governing requirements, material risks and maintenance consequences.

Preserve meaningful verification coverage, independent expected results, reliability, readability and diagnostic usefulness as the implementation evolves.

Do not treat verification resources as disposable development scaffolding where their responsibilities remain applicable.

Do not preserve obsolete or incorrect verification behavior solely because it was previously established.

Distinguish maintenance of current verification resources from preservation of historical verification evidence.

Integrate applicable verification maintenance into ordinary authorized development activities.

Apply equivalent substantive maintenance and review requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow the authoritative Issue Management, Coding Standards, Documentation Standards, Contributor Policy, Security Policy and applicable technical requirements.

### Maintenance Ownership and Contributor Responsibilities

Contributors are responsible for assessing and maintaining verification resources affected by their authorized development activities.

Identify applicable verification responsibilities and material maintenance impacts before representing a development increment as complete.

Maintain affected verification resources together with applicable implementation, technical contract, configuration and documentation changes.

Do not assume that verification maintenance is exclusively the responsibility of a separate testing contributor or subsequent development activity.

Establish appropriate shared maintenance responsibilities where verification resources support multiple components, contributors or execution environments.

Preserve applicable human accountability, AI contributor autonomy and maintainer oversight requirements.

The maintainer retains authority over significant testing requirements, standards amendments, applicable exceptions and final contribution acceptance.

Do not establish mandatory dedicated test ownership roles, separate quality assurance organizations or additional governance structures through these standards.

### Maintenance Triggers and Change-Impact Assessment

Assess verification maintenance requirements when changes or findings may materially affect existing verification resources or evidence.

Applicable maintenance triggers may include:

- Approved requirement or acceptance criteria changes.
- Changes to production behavior or implementation responsibilities.
- Public and internal interface changes.
- Changes to data formats, representations and technical contracts.
- Defect corrections and newly identified regression risks.
- Changes to validation, security, authority or state integrity responsibilities.
- Changes to dependencies, runtime versions and execution environments.
- Changes to test discovery, execution configuration or verification infrastructure.
- Identified test reliability or evidence integrity deficiencies.
- Changes to applicable project standards.
- Supersession or retirement of previously supported capabilities.
- Other material changes affecting verification responsibilities.

Assess direct and indirect effects on existing verification resources.

Identify affected tests, shared fixtures, test doubles, reference expectations, supporting logic, execution arrangements and relevant evidence.

Do not restrict maintenance assessment solely to verification files corresponding directly to modified production files.

Consider whether previously established verification remains applicable under the changed requirements and conditions.

Select maintenance activities according to actual impacts rather than requiring comprehensive modification of unrelated verification resources.

Apply the approved change-impact, regression, compatibility and risk-based coverage requirements.

### Verification Maintenance During Development

Maintain affected verification resources as part of applicable authorized implementation and corrective development.

Introduce or extend verification where new or changed approved responsibilities require additional evidence.

Correct affected verification deficiencies where they prevent meaningful verification of the authorized deliverable.

Preserve applicable regression protection when changing implementation or verification resources.

Do not defer necessary verification maintenance solely to obtain earlier implementation completion.

Where maintenance cannot be completed within the applicable authorized scope, identify the affected requirements, risks and necessary disposition.

Obtain applicable approval for material deferrals, separate maintenance activities or changes to verification obligations.

Distinguish focused maintenance necessary for the current deliverable from unrelated retrospective conformity work.

Do not introduce unrelated restructuring, extensive test reorganization or speculative verification infrastructure solely because existing resources could be improved.

Apply the approved development authorization and completion requirements.

### Maintenance of Test Behavior and Expected Results

Maintain test behavior and expected results according to applicable approved requirements.

Distinguish an incorrect production implementation from an incorrect verification expectation.

Assess the governing requirement before changing an established expected result.

Do not modify a correct expectation solely because the current implementation does not satisfy it.

Correct inaccurate expectations where sufficient evidence establishes that the verification resource is incorrect.

Where an approved requirement changes, reconcile affected test conditions, expected results, supporting resources and relevant documentation.

Preserve the distinction between a test correction and a change to the underlying approved product behavior.

Obtain applicable approval before changing verification resources in ways that materially alter established requirements or mandatory verification obligations.

Do not automatically regenerate maintained reference outputs or accept changed observations as new expectations.

Review material differences and independently justify revised expectations.

Preserve relevant historical expectations and verification results through appropriate development records where their continued retention is necessary.

Apply the approved expected-result independence, fixture and regression verification requirements.

### Test Refactoring and Behavior Preservation

Refactor verification resources where doing so provides meaningful improvements to clarity, reliability, maintainability, organization or execution efficiency.

Preserve applicable verification objectives and meaningful detection of incorrect behavior during behavior-preserving test refactoring.

Assess whether changed setup, assertions, helper abstractions, test grouping or execution arrangements alter the verification conditions or evidence obtained.

Do not assume that a test refactoring is behavior-preserving solely because the revised verification resources execute successfully.

Preserve material boundary conditions, adverse scenarios, state observations, diagnostic usefulness and relevant reproduction information.

Assess the implications of consolidating assertions or combining verification scenarios.

Do not remove meaningful verification merely to reduce duplication, test count, execution time or source length.

Use proportionate verification of refactored tests and their supporting behavior.

Where a change intentionally alters the verification objective or applicable coverage, establish its requirements basis and appropriate authorization.

Apply the approved Coding Standards, test design and meaningful coverage requirements.

### Regression Protection and Historical Verification Resources

Maintain meaningful regression protection for corrected defects and other applicable established behavior.

Preserve verification conditions that continue to address relevant historical defects, compatibility commitments or material integrity risks.

Do not remove a regression scenario solely because the associated defect has been corrected for an extended period.

Assess whether the scenario's underlying failure condition remains relevant to the current requirements and implementation.

Where an existing regression test depends unnecessarily on obsolete implementation details, prefer updating the verification approach while preserving the relevant behavioral protection.

Where approved changes eliminate the applicable responsibility or failure condition, establish an appropriate disposition for the affected verification resource.

Distinguish maintaining an executable regression test from preserving historical defect information and previously obtained verification evidence.

Preserve applicable historical fixtures, representation characteristics, provenance and licensing requirements.

Do not automatically restore archived tests, product contracts or historical verification inventories.

Apply the approved regression, compatibility, fixture and historical preservation requirements.

### Test Consolidation and Retirement

Consolidate or retire verification resources where their applicable responsibilities no longer justify separate maintenance.

Establish the verification purposes, requirements and material risks addressed by affected resources before removing or materially reducing them.

Consolidation may be appropriate where multiple resources provide genuinely equivalent verification and their combined responsibilities can be preserved more effectively.

Retirement may be appropriate where an approved requirement has been superseded, a supported capability has been legitimately retired or an obsolete verification mechanism no longer applies.

Do not infer redundancy solely from similar source text, shared input data or overlapping execution paths.

Assess differences in observable behavior, assertions, verification boundaries, environments, failure conditions and regression responsibilities.

Do not remove a test solely because it fails, is inconvenient to maintain or increases the time required for verification.

Do not remove security-sensitive, integrity-sensitive or boundary verification solely because its execution is difficult.

Preserve applicable replacement verification where the underlying requirement remains in effect.

Obtain applicable approval before materially reducing approved verification obligations or altering acceptance requirements.

Preserve relevant historical evidence and required attribution when verification resources are removed, replaced or consolidated.

Verify affected discovery, references and remaining coverage following applicable changes.

### Fixture, Test Double and Supporting Resource Maintenance

Maintain test data, fixtures, test doubles, reference representations and supporting verification logic according to their actual verification responsibilities.

Review shared resources when changes could affect the conditions or expectations of multiple verification activities.

Assess whether fixture changes preserve applicable validity, intended invalidity, representation characteristics and ownership requirements.

Assess whether test double changes preserve relevant collaborator contract characteristics and applicable fidelity limitations.

Verify material supporting calculations, reusable helpers and reference construction logic where their correctness affects associated evidence.

Preserve applicable expected-result independence when changing shared resources.

Do not repair deliberately invalid fixture conditions solely to achieve ordinary formatting or validation conformity.

Do not simplify substitute behavior in ways that conceal relevant production constraints or failure conditions.

Do not remove material verification conditions unintentionally through changes to shared defaults, factories or preparation mechanisms.

Reassess affected verification evidence after material changes to supporting resources.

Apply the approved fixture, test double, resource ownership, provenance, licensing and information protection requirements.

### Reliability Deficiencies and Intermittent Verification

Investigate material verification reliability deficiencies according to their actual observations, affected scope and risks.

Distinguish intermittent product defects from unreliable verification logic, shared-state interference, uncontrolled environmental conditions and execution infrastructure failures.

Preserve material unsuccessful execution attempts and reproduction information.

Assess whether a reliability deficiency compromises other verification results or shared execution responsibilities.

Correct unreliable verification conditions within applicable authorized scope.

Do not treat a successful rerun as sufficient resolution of an unexplained material failure.

Do not automatically remove, disable or repeatedly retry unreliable tests solely to obtain favorable execution results.

Where temporary isolation, restricted execution or another controlled disposition is necessary, establish its rationale, affected requirements, limitations and applicable authorization.

Preserve the distinction between temporary containment of an unreliable verification activity and correction of its underlying deficiency.

Do not introduce mandatory automated retry, quarantine or test suppression mechanisms through these maintenance requirements.

Apply the approved isolation, repeatability, determinism, execution and verification evidence requirements.

### Verification Infrastructure Maintenance

Assess the effects of changes to verification infrastructure on execution integrity, reproducibility and evidence sufficiency.

Applicable changes may concern test discovery, filtering, runtime configuration, dependencies, resource handling, execution concurrency, diagnostics and automated reporting.

Verify material changes to the mechanisms used to establish verification results.

Do not assume that unchanged production implementation establishes continued validity of verification evidence following material infrastructure changes.

Assess whether verification infrastructure changes omit required activities, alter scenario conditions or misrepresent execution results.

Maintain applicable environment preparation, execution and reproduction information.

Preserve approved runtime, dependency, platform independence, security and repository configuration requirements.

Obtain applicable approval before introducing or materially changing verification technologies, development dependencies or automated enforcement mechanisms.

Establish specific infrastructure maintenance procedures through their applicable separately approved decisions.

### Verification Review Scope and Responsibilities

Review verification resources according to their actual responsibilities, applicable requirements, change impacts and material risks.

Assess applicable:

- Requirements traceability and verification objectives.
- Expected-result independence.
- Meaningful behavioral assertions and relevant prohibited effects.
- Success, rejection, failure and boundary scenarios.
- Coverage of applicable contracts and material risks.
- Test isolation, repeatability and execution reliability.
- Fixture integrity, provenance and representation preservation.
- Test double suitability, fidelity and limitations.
- Integration, compatibility and target environment responsibilities.
- Security, state integrity and resource protection.
- Test readability, organization and maintenance costs.
- Actual execution evidence and unresolved limitations.
- Coding, documentation, licensing and contributor conformity.

Select review depth according to the verification resource's complexity, shared responsibilities and potential consequences of incorrect evidence.

Do not rely solely on successful execution, test counts or favorable coverage measurements when reviewing verification effectiveness.

Apply equivalent substantive review requirements regardless of contributor or tool origin.

Preserve applicable human review and maintainer acceptance requirements.

Do not introduce mandatory reviewer counts, separate verification approval roles or review automation through these standards.

Establish specific development review sequencing and applicable approval procedures through the authoritative development workflow requirements.

### Review Findings and Corrective Dispositions

Assess verification review findings against applicable approved requirements and available evidence.

Distinguish mandatory requirement violations, material departures from recommended practices, expressly permitted variations, improvement opportunities and unresolved questions.

Identify the affected verification responsibility, observed condition and applicable consequences.

Correct material conformity or verification deficiencies within applicable authorized scope.

Where a finding concerns an underlying product defect, follow the authoritative defect investigation and corrective development requirements.

Where a finding concerns a possible security vulnerability, follow the authoritative private security reporting requirements.

Do not treat every suggested improvement as an established mandatory corrective requirement.

Do not introduce material corrective work outside approved scope solely because it was identified during verification review.

Obtain applicable approval for significant changes to requirements, standards, architecture, dependencies, scope or verification obligations.

Preserve actual findings and their applicable dispositions in appropriate development records.

Reassess affected evidence where a correction materially changes verification conditions or expected results.

### Verification Maintenance Findings and Technical Debt

Identify material verification maintenance concerns that affect reliability, coverage, clarity, execution cost or future development responsibilities.

Assess the actual engineering consequences and applicable risks of identified concerns.

Distinguish existing verification deficiencies from optional opportunities to improve otherwise sufficient verification.

Correct findings necessary to satisfy current approved requirements or obtain their applicable authorized disposition.

Where a finding can legitimately be addressed through separate future work, identify the rationale, affected responsibilities and relevant downstream implications.

Do not use a technical debt designation to waive an existing mandatory requirement or conceal incomplete verification.

Do not create speculative maintenance work solely because additional abstractions, test infrastructure or verification techniques could be introduced.

Follow the authoritative Issue Management requirements for development issue creation, defect classification, prioritization and acceptance.

Maintain significant deferred work in the authoritative development backlog when its creation and disposition are approved.

Do not establish a separate test maintenance backlog, technical debt scoring system or independent work prioritization authority.

### Mandatory Requirements, Recommendations and Permitted Variations

Apply the approved normative terminology and applicable authority requirements established in these standards.

Distinguish mandatory requirements from recommended practices and expressly permitted variations.

An expressly permitted variation does not require individual exception approval when its applicable conditions are satisfied.

Material departures from recommended practices require appropriate engineering justification.

A justified departure from a recommendation is not independently an exception to a mandatory requirement.

Do not interpret a recommended practice as universally mandatory solely because it represents the ordinary preferred approach.

Do not interpret a recommendation as permission to disregard its engineering rationale without assessment.

Departures from mandatory requirements that are not covered by an applicable approved variation require an authorized exception or amendment.

Preserve the applicable scope and conditions of existing permitted variations.

Do not use testing variations or exceptions to introduce unapproved product behavior, architecture, dependencies, technologies or authorization mechanisms.

Apply the approved testing, coding, documentation and development governance requirements.

### Requests for Mandatory Requirement Exceptions

Identify the specific mandatory requirement affected when requesting an exception.

Establish why ordinary conformity is unavailable, inappropriate or otherwise requires an authorized departure.

Assess the implications of the proposed exception for verification effectiveness, applicable product requirements, material risks and related development responsibilities.

Identify:

- The affected authoritative requirement.
- The applicable deliverable, resource or verification scope.
- The rationale for the requested departure.
- Material consequences and remaining risks.
- Applicable alternatives or compensating verification.
- Proposed conditions and restrictions.
- Any necessary follow-up or reconsideration requirements.

Obtain explicit maintainer approval for exceptions within the maintainer's authority.

Record the approved exception in the applicable authoritative development record.

Independently retrieve and verify the resulting approved exception record.

Formally reconcile affected standards, requirements, scope, criteria and documentation where applicable.

Do not treat a proposed exception, disclosed limitation or contributor recommendation as an approved departure.

Do not proceed beyond the applicable authorization boundaries while a necessary exception remains unresolved.

### Exception Scope and Authority

Apply approved exceptions only within their established requirements, scope, conditions and authority.

Preserve the distinction between an exception for a particular development activity and a substantive amendment to a governing standard.

Do not establish a generally applicable variation through repeated use of individual exceptions.

Do not extend an exception to unrelated verification activities, later deliverables, different environments or subsequent development work without applicable approval.

Do not interpret an approved exception as transferring maintainer authority or permitting unrelated repository operations.

Exceptions cannot waive licensing obligations, contribution rights or other responsibilities outside the applicable maintainer authority.

Do not use testing exceptions to authorize bypassing repository safeguards, unauthorized security-sensitive activity or prohibited information disclosure.

Resolve conflicts between proposed exceptions and applicable governing requirements before relying on their approval.

Preserve the authority of the applicable Security Policy, Contributor Policy, Issue Management and other governing requirements.

### Verification Limitations and Exceptions

Distinguish a limitation affecting verification capability or available evidence from an approved exception disposition.

Identify the applicable verification obligation, actual result, material evidence gap and consequences when verification cannot be completed.

Assess alternative verification methods where they may establish sufficient applicable evidence.

Do not assume that an alternative method satisfies the original requirement merely because it produces a favorable result.

Where an alternative method sufficiently establishes the same applicable verification objective and is permitted by governing requirements, record the actual method and evidence.

Obtain applicable approval where the alternative would change an established verification requirement or where an exception remains necessary.

Required Failed, Incomplete and Not performed verification prevents successful completion unless an applicable exception is explicitly approved and formally reconciled according to authoritative Issue Management requirements.

Preserve the actual verification result when an exception is approved.

Do not classify an applicable unperformed activity as Not applicable solely because an exception permits its completion disposition.

Do not represent an approved exception as successful verification or proof of an unestablished product, security or compatibility guarantee.

Identify any remaining requirements, conditions or follow-up associated with the approved disposition.

Apply the approved verification evidence, result classification and development completion requirements.

### Temporary Dispositions and Exception Reconsideration

Establish applicable conditions for temporary exceptions, verification restrictions and deferred maintenance.

Identify the circumstances under which an approved temporary disposition must be reconsidered, resolved or replaced.

Reassess applicable exceptions when their underlying requirements, implementation responsibilities, execution conditions, risks or supporting evidence materially change.

Follow explicitly approved expiration dates or reconsideration conditions where they have been established.

Do not assume that a temporary exception becomes permanent through continued use or passage of time.

Do not silently extend a temporary exception beyond its applicable conditions.

Where an exception is no longer necessary, establish the appropriate verified resolution and reconcile affected records.

Where circumstances require a materially different disposition, obtain applicable renewed approval.

Preserve the historical exception and its actual verification results when recording subsequent resolution or supersession.

Do not require universal calendar-based exception expiration, a separate exception registry or an additional review workflow without a demonstrated and approved requirement.

### Testing Standards Maintenance and Evolution

Review the Testing Standards when approved requirements, engineering practices, architecture, runtime capabilities, verification infrastructure or material project needs justify reassessment.

Consider recurring verification deficiencies, justified departures and approved exceptions as possible indications that existing standards require clarification or substantive reconsideration.

Do not automatically amend a standard solely because an existing requirement is inconvenient or has been subject to an approved exception.

Assess whether proposed changes affect mandatory obligations, recommendations, permitted variations, applicability, terminology, verification evidence or downstream responsibilities.

Evaluate applicable impacts on existing verification resources, current implementation, approved technical contracts, contributor instructions and development completion requirements.

Preserve authoritative subject boundaries and consistency with related governing documents.

Obtain explicit maintainer approval for substantive Testing Standards amendments.

Distinguish substantive amendments from routine editorial maintenance that does not change the governing requirements.

Maintain applicable decision records and documentation according to the authoritative Issue Management and Documentation Standards requirements.

Do not automatically adopt new testing technologies, external methodologies or runtime features solely because they have become available.

### Coordinated Maintenance and Retrospective Conformity

Coordinate applicable maintenance of verification resources, production implementation, authoritative documentation and supporting infrastructure.

Assess material conformity differences when approved standards or requirements evolve.

Preserve valid historical decisions, protected archived resources, previously established evidence and completed development outcomes.

Do not automatically reopen completed issues or invalidate historical acceptance solely because a later standard establishes different requirements.

Assess the continuing applicability of historical evidence to current requirements and implementation.

Distinguish historical completion validity from present-day conformity.

Obtain applicable separate authorization for retrospective corrective work, historical resource modifications, reopening completed work or materially changing prior dispositions.

Address current maintenance requirements within authorized scope without introducing unrelated retrospective changes.

Preserve applicable historical verification exceptions and do not treat them as general authorization for future deviations.

Establish appropriate downstream handoffs where standards changes affect planned or dependent development activities.

### Maintenance Verification and Evidence

Verify maintenance changes according to their applicable responsibilities, affected requirements and material risks.

Establish that the intended maintenance outcome has been achieved.

Verify applicable behavior preservation, corrected expectations, restored reliability, maintained regression protection and remaining coverage.

Assess relevant test discovery, execution, supporting resource integrity and documentation references where maintenance changes affect them.

Verify material consolidation or retirement decisions against applicable remaining verification responsibilities.

Preserve actual verification results, relevant historical evidence and limitations.

Do not represent successful execution of revised tests as sufficient evidence of maintenance correctness where the revision may have weakened their verification objectives.

Record significant maintenance findings, corrective work, verification results and approved dispositions in the applicable authoritative development records.

Apply proportionate evidence requirements without requiring a separate maintenance report for every routine test modification.

Follow the approved execution, reporting, independent verification and completion requirements.

### Maintenance Completion and Downstream Handoffs

Assess applicable verification maintenance obligations before recommending development completion.

Establish whether affected verification resources remain appropriate, effective, reliable and maintainable.

Resolve required maintenance findings and verification deficiencies or obtain their applicable authorized disposition.

Preserve sufficient information concerning material deferred work, approved exceptions, invalidated evidence and downstream responsibilities.

Communicate applicable unresolved risks and follow-up conditions to receiving development activities.

Inspect relevant predecessor decisions, maintenance findings, exceptions and handoffs when undertaking dependent work.

Do not treat a handoff as independent authorization to implement, activate or complete subsequent development work.

Do not claim that verification maintenance or development completion has been established solely because proposed corrective actions have been documented.

Apply the authoritative Definition of Done, maintainer approval and issue closure requirements.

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
