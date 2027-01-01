# Development and Testing Infrastructure — Testing Facilities

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Testing Technology](#testing-technology)
  - [Official Automated Testing Technology](#official-automated-testing-technology)
  - [Official Assertion Library](#official-assertion-library)
  - [Native Module Configuration](#native-module-configuration)
  - [Test Authoring Interfaces](#test-authoring-interfaces)
  - [Synchronous and Asynchronous Verification](#synchronous-and-asynchronous-verification)
  - [Test Preparation and Lifecycle](#test-preparation-and-lifecycle)
  - [Test Doubles and Controlled Dependencies](#test-doubles-and-controlled-dependencies)
  - [Mocking and Architectural Boundaries](#mocking-and-architectural-boundaries)
  - [Testing Capability Stability](#testing-capability-stability)
  - [Expected-result Independence](#expected-result-independence)
  - [Supplementary Verification Facilities](#supplementary-verification-facilities)
  - [Specialized Application Verification](#specialized-application-verification)
  - [Testing Dependencies and Maintenance](#testing-dependencies-and-maintenance)
- [Test Organization, Discovery and Selection](#test-organization-discovery-and-selection)
  - [Principal Test Organization](#principal-test-organization)
  - [Responsibility-oriented Organization](#responsibility-oriented-organization)
  - [Initial Infrastructure Verification Area](#initial-infrastructure-verification-area)
  - [Test Implementation Naming](#test-implementation-naming)
  - [Supporting Resource Organization](#supporting-resource-organization)
  - [Explicit Test Discovery Boundary](#explicit-test-discovery-boundary)
  - [Discovery Boundary Preservation](#discovery-boundary-preservation)
  - [Test Identification](#test-identification)
  - [Full-suite Execution](#full-suite-execution)
  - [Focused Execution](#focused-execution)
  - [Discovery and Execution Integrity](#discovery-and-execution-integrity)
  - [Exclusive and Incomplete Verification Controls](#exclusive-and-incomplete-verification-controls)
  - [Verification Resource and Architectural Preservation](#verification-resource-and-architectural-preservation)
- [Execution Isolation and Test Resources](#execution-isolation-and-test-resources)
  - [Process Isolation](#process-isolation)
  - [File-level Concurrency](#file-level-concurrency)
  - [Test-case Concurrency](#test-case-concurrency)
  - [Test State and Fixture Independence](#test-state-and-fixture-independence)
  - [Resource Ownership](#resource-ownership)
  - [Native Lifecycle Mechanisms](#native-lifecycle-mechanisms)
  - [Cleanup and Restoration Integrity](#cleanup-and-restoration-integrity)
  - [Asynchronous Completion and Cancellation](#asynchronous-completion-and-cancellation)
  - [Temporal Verification](#temporal-verification)
  - [Randomness and Controlled Variability](#randomness-and-controlled-variability)
  - [Temporary and Environmental Resources](#temporary-and-environmental-resources)
  - [Controlled Subprocess Execution](#controlled-subprocess-execution)
  - [Operational Safeguards](#operational-safeguards)
- [Coverage, Diagnostics and Execution Evidence](#coverage-diagnostics-and-execution-evidence)
  - [Meaningful Verification Coverage](#meaningful-verification-coverage)
  - [Native Coverage Technology](#native-coverage-technology)
  - [Production Coverage Scope](#production-coverage-scope)
  - [Coverage Interpretation and Targets](#coverage-interpretation-and-targets)
  - [Coverage Exclusions and Applicability](#coverage-exclusions-and-applicability)
  - [Native Test Reporting](#native-test-reporting)
  - [Supplementary Coverage Reports](#supplementary-coverage-reports)
  - [Diagnostic Integrity](#diagnostic-integrity)
  - [Execution Evidence Identity](#execution-evidence-identity)
  - [Remote Execution Evidence](#remote-execution-evidence)
  - [Verification Inventory and Result Assessment](#verification-inventory-and-result-assessment)
  - [Retries and Subsequent Verification](#retries-and-subsequent-verification)
  - [Evidence Preservation and Retrieval](#evidence-preservation-and-retrieval)

## Testing Technology

### Official Automated Testing Technology

Use the native Node.js test runner provided through `node:test` as the official automated JavaScript testing technology for applicable Asterweave development and verification activities.

Execute official automated verification using the approved Node.js development runtime and applicable approved execution procedures.

Establish additional testing technologies only where demonstrated requirements and explicit maintainer approval justify their adoption.

### Official Assertion Library

Use `node:assert/strict` as the official assertion library for applicable automated JavaScript verification.

Select assertions according to the independently established expected behavior, relevant observable outcomes and applicable technical contracts.

Prefer precise assertions that distinguish expected behavior from relevant incorrect behavior.

Do not introduce alternative assertion libraries or generalized assertion frameworks without demonstrated justification and explicit approval.

### Native Module Configuration

Implement automated JavaScript tests and applicable supporting verification resources using native ECMAScript modules.

Import approved Node.js testing facilities through their explicit `node:` module specifiers.

Preserve consistency with the approved repository-root module configuration.

Do not introduce alternative module systems, transpilation, framework transformations or product runtime dependencies solely to support automated testing.

### Test Authoring Interfaces

Prefer the native `test()` interface for straightforward focused test cases.

Permit native test grouping, `describe()` and `it()` interfaces, and context-owned subtests where their use provides meaningful organizational or verification benefits.

Select test structures according to the applicable verification responsibilities and approved Testing Standards.

Do not introduce custom global testing interfaces, speculative test abstractions or unnecessary framework conventions.

### Synchronous and Asynchronous Verification

Use approved native testing facilities to verify applicable synchronous and asynchronous behavior.

Establish actual operation completion, required results, expected failures, rejected promises and relevant resource effects according to the governing requirements.

Do not treat unfinished asynchronous activity, unobserved rejections or unrelated exceptions as successful verification.

Establish detailed lifecycle, resource and asynchronous execution requirements through the applicable approved infrastructure decisions and Testing Standards.

### Test Preparation and Lifecycle

Use appropriate native test preparation, lifecycle and cleanup facilities where the intended verification responsibilities justify their use.

Preserve applicable independence, resource ownership, restoration and cleanup requirements.

Do not introduce global or shared preparation mechanisms solely to avoid explicit test conditions or to anticipate future test infrastructure.

Establish detailed execution isolation, concurrency and resource-management procedures through their applicable approved decisions.

### Test Doubles and Controlled Dependencies

Prefer straightforward native ECMAScript functions, objects, classes, closures and other approved language facilities when implementing test doubles and controlled dependencies.

Permit appropriate native function and method mocking facilities provided by the official test runner.

Prefer test-context-owned mocking resources where their ownership and restoration behavior satisfy the intended verification requirements.

Select test doubles according to their actual verification responsibilities and applicable collaborator contracts rather than according to a mandatory mocking framework.

### Mocking and Architectural Boundaries

Preserve approved production interfaces, native encapsulation, dependency boundaries and implementation responsibilities when designing tests and test doubles.

Do not expose private implementation state, introduce test-only production interfaces or alter approved component responsibilities solely to accommodate a testing technology.

Do not establish module interception, loader modification, module mocking or third-party mocking facilities without demonstrated requirements and applicable explicit approval.

Establish specific timer, clock and other controlled execution mechanisms through their applicable approved decisions.

### Testing Capability Stability

Assess the availability, maturity, compatibility and stability classification of individual testing facilities before relying on them.

Prefer stable native testing capabilities for mandatory development and verification infrastructure.

Do not infer that every facility supplied by a stable test runner is independently stable or appropriate for mandatory use.

Establish experimental, early-development or otherwise qualified testing facilities only through applicable documented assessment and explicit approval.

### Expected-result Independence

Maintain independently justified expected results, applicable reference representations and meaningful verification assertions according to the approved Testing Standards.

Permit explicit comparison of structured data, independently authored expected fixtures and applicable state snapshots through approved strict assertions.

Do not adopt automatic snapshot baseline generation, automatic acceptance of changed expected results or a snapshot testing framework without demonstrated justification and explicit approval.

Do not modify correct expected results solely to accommodate incorrect implementation behavior.

### Supplementary Verification Facilities

Evaluate applicable test discovery, test selection, execution isolation, concurrency, reporting, coverage, watch mode and diagnostic facilities according to their actual verification responsibilities.

Establish their exact approved configuration, execution procedures and evidence requirements through the corresponding infrastructure decisions.

Do not introduce supplementary third-party or first-party testing frameworks solely to provide capabilities already adequately supported by approved native facilities.

### Specialized Application Verification

Distinguish verification of platform-independent engine behavior from verification of application-specific, host-specific, platform-specific and operational requirements.

Select additional verification technologies only where the applicable requirements cannot be adequately satisfied through the approved testing arrangements.

Evaluate proposed specialized technologies against the authoritative dependency, security, licensing, portability, maintenance and verification requirements.

Do not infer verified browser, host, distribution or multiplayer compatibility solely from successful native Node.js test execution.

### Testing Dependencies and Maintenance

Preserve the approved initial dependency-free development configuration.

Do not introduce third-party test runners, assertion libraries, mocking libraries, coverage packages, fixture frameworks or related testing dependencies without applicable evaluation and explicit maintainer approval.

Assess continued suitability and compatibility of approved testing facilities when material development runtime or verification requirements change.

Maintain testing resources according to approved coding, documentation, licensing and maintenance requirements.

Consult the applicable [native Node.js test runner documentation](https://nodejs.org/download/release/latest-v26.x/docs/api/test.html) and [strict assertions](https://nodejs.org/api/assert.html).

## Test Organization, Discovery and Selection

### Principal Test Organization

Maintain automated test implementations and test-specific supporting resources within the approved repository-root tests/ directory unless a separately approved requirement establishes another location.

Organize verification resources according to actual verification responsibilities, applicable product and implementation relationships, and meaningful maintenance requirements.

Preserve established production, documentation, sample and development infrastructure boundaries.

### Responsibility-oriented Organization

Establish internal test organization incrementally as approved implementation resources and verification responsibilities are introduced.

Prefer broad correspondence with applicable approved product and source organization without requiring exact directory mirroring or artificial one-to-one relationships between implementation and test files.

Do not introduce speculative directories, placeholder test implementations, mandatory testing-category hierarchies or unnecessary organizational subdivisions.

### Initial Infrastructure Verification Area

Maintain development configuration verification alongside the other test files in tests/.

Maintain its applicable directory documentation and navigation in accordance with the Documentation Standards.

Establish exact executable tests, supporting resources and verification procedures through their applicable approved infrastructure decisions.

Do not establish unrelated product verification areas solely to anticipate subsequent development.

### Test Implementation Naming

Apply the approved Testing Standards and Coding Standards to test implementation filenames, directory names, suite names and test case identification.

Use the lowercase .test.js suffix for ordinary first-party executable JavaScript test implementations.

Apply the appropriate PascalCase or camelCase filename convention according to the principal verification subject.

Do not introduce alternative test implementation extensions, naming conventions or additional programming languages without applicable justification and approval.

### Supporting Resource Organization

Maintain test-specific fixtures, test doubles, supporting modules and other verification resources within their smallest appropriate cohesive organizational scope.

Prefer local supporting resources where they satisfy the applicable verification responsibilities.

Establish shared fixture or support locations only where demonstrated reuse, ownership or maintenance requirements justify them.

Do not use the .test.js suffix for resources whose principal responsibility is test support rather than execution of test cases.

### Explicit Test Discovery Boundary

Use the native Node.js test runner's explicit glob selection mechanism for ordinary full-suite automated JavaScript test discovery.

Establish the initial discovery expression as tests/**/*.test.js.

Preserve the expression as an argument to the approved execution mechanism without relying on shell-specific wildcard expansion.

Establish the complete canonical execution command through the applicable approved development command decision.

### Discovery Boundary Preservation

Maintain ordinary automated JavaScript test discovery within the approved test directory and executable test filename convention.

Do not automatically discover supporting modules, test fixtures, documentation, generated resources, product source, demonstration resources or alternative-language files as executable test implementations.

Evaluate and explicitly approve any necessary specialized resource placement or discovery exception before adoption.

Maintain separately approved game-local verification resources outside ordinary automated test discovery in accordance with the applicable Testing Standards. Do not extend canonical test discovery or supplementary production coverage configuration solely to include such demonstration verification resources.

Verify applicable discovery behavior following material changes to test organization, naming or execution configuration.

### Test Identification

Maintain descriptive and distinguishable test identities through applicable file paths, suite contexts, case names and scenario identification.

Preserve sufficient information to identify intended verification responsibilities, actual execution results and material reproduction conditions.

Do not establish a mandatory globally unique test naming scheme, identifier registry or universal naming template without demonstrated justification and approval.

### Full-suite Execution

Establish full-suite execution using all applicable maintained automated JavaScript test implementations within the approved discovery boundary.

Do not silently restrict full-suite execution through name filters, skip filters, exclusive execution modes, conditional registration, failure-rerun selections or other exclusions.

Identify any separately approved verification exclusions and preserve their applicable scope, justification and completion implications.

Do not represent full native JavaScript suite execution as verification of unrelated manual, platform-specific or operational requirements.

### Focused Execution

Permit appropriately scoped focused execution using explicit test files, approved native glob selection and native test-name filtering.

Establish the intended verification scope before relying on focused execution results.

Identify applicable selection arguments, restrictions, relevant dependencies and material omissions.

Execute separately approved game-local automated verification through an explicit, documented procedure using applicable approved native verification facilities.

Distinguish game-local verification execution and evidence from canonical full-suite and supplementary production coverage execution. Successful execution of either verification scope does not independently establish successful execution or satisfaction of the other.

Do not treat focused verification as a substitute for broader verification required by applicable integration, regression, review or completion obligations.

### Discovery and Execution Integrity

Verify that intended test implementations and applicable test cases are available, discovered, selected, executed and completed as required by the intended verification scope.

Assess actual execution inventories and investigate unexpected omissions, empty selections, incomplete execution and unexplained result differences.

Do not infer successful behavioral verification solely from the presence of test source, successful file loading, successful command completion or aggregate passing results.

Do not establish arbitrary fixed minimum test counts as substitutes for meaningful inventory reconciliation.

### Exclusive and Incomplete Verification Controls

Prefer command-level focused execution rather than modifying maintained test implementations to establish exclusive execution.

Do not introduce exclusive-test markers or context-level exclusive execution controls into maintained test resources without a separately justified and explicitly approved verification requirement.

Establish justified and documented treatment of skipped tests, TODO tests, expected failures, conditional registration and other incomplete verification conditions.

Do not represent required verification that has not executed successfully as completed behavioral verification.

Evaluate automated exclusive-test safeguards according to their availability throughout the approved runtime compatibility range and applicable capability stability requirements.

### Verification Resource and Architectural Preservation

Preserve applicable fixture representation, expected-result independence, resource ownership, licensing, attribution, security and test maintenance requirements.

Do not establish production dependencies on test-only resources or alter approved production interfaces, encapsulation or component responsibilities solely to accommodate test organization.

Maintain generated verification resources outside tracked project content.

Maintain applicable directory documentation, imports, paths and resource references consistently with their approved responsibilities.

The actual initial area is [tests](../../../tests/README.md).

## Execution Isolation and Test Resources

### Process Isolation

Use native Node.js process-level isolation for ordinary official automated JavaScript test execution.

Establish the explicit runner argument `--test-isolation=process`.

Preserve applicable test file isolation and distinguish process isolation from verification of product instance isolation.

Do not establish shared-process test execution as the ordinary official verification mechanism without demonstrated justification and explicit approval.

### File-level Concurrency

Use the native test runner's adaptive file-level concurrency behavior for ordinary automated verification.

Do not establish an arbitrary fixed project-wide concurrency limit without demonstrated execution requirements.

Permit explicit concurrency restrictions where applicable resource capacity, diagnostic investigation or verification conditions justify them.

Record material execution restrictions and do not use restricted execution solely to conceal unintended test interference.

### Test-case Concurrency

Maintain ordinary independent test cases sequentially within their applicable file or suite execution context unless explicitly justified concurrent execution is appropriate.

Establish suitable independence, ownership and coordination conditions before enabling concurrent test cases.

Distinguish concurrent execution of verification activities from verification of concurrent product behavior.

Do not introduce unnecessary concurrency or sequential restrictions solely to satisfy uniform execution conventions.

### Test State and Fixture Independence

Establish independently controlled mutable test subjects, fixture state, collaborators and supporting resources for independent verification scenarios.

Permit appropriate reuse of reference data and shared resources where ownership, state characteristics and verification independence remain adequately controlled.

Do not assume that a new outer object, constant binding, shallow copy, shallow freeze or serialized representation independently establishes the required isolation.

Do not establish a universal fixture construction, cloning, reset or state-management mechanism without demonstrated requirements and explicit approval.

### Resource Ownership

Establish clear ownership and lifecycle responsibilities for acquired, created, borrowed, modified, shared and retained verification resources.

Prefer the smallest appropriate ownership scope according to the actual verification responsibilities.

Identify applicable initialization, access, mutation, release, restoration and disposal responsibilities.

Do not modify or release externally owned resources without applicable authority and verification requirements.

### Native Lifecycle Mechanisms

Use appropriate native language facilities and approved test-runner lifecycle mechanisms for test preparation, resource acquisition, cleanup and restoration.

Permit appropriately scoped preparation and cleanup hooks, context-owned cleanup and explicit language-level cleanup arrangements.

Establish applicable cleanup responsibilities when resources are acquired rather than relying on successful completion of later preparation or verification activities.

Do not introduce mandatory global setup mechanisms, shared resource managers or generalized test lifecycle frameworks without demonstrated justification and explicit approval.

### Cleanup and Restoration Integrity

Perform applicable cleanup and restoration after successful execution, assertion failure, operation failure, partial preparation failure and other relevant execution outcomes.

Preserve meaningful information concerning original verification failures and material cleanup failures.

Do not suppress required cleanup findings, rely solely on garbage collection or treat process termination as independently establishing all resource release obligations.

Stop or restrict affected verification where contamination, ownership uncertainty or incomplete restoration prevents reliable continuation.

Re-establish suitable execution conditions before relying on subsequent affected verification.

### Asynchronous Completion and Cancellation

Establish actual completion and applicable failure handling for asynchronous operations, assertions, subtests, preparation, cleanup and supporting verification activities.

Prefer native promises and appropriate asynchronous language facilities.

Observe, complete, cancel or otherwise appropriately manage outstanding operations according to their actual ownership and lifecycle responsibilities.

Permit appropriate native cooperative cancellation mechanisms where applicable.

Do not assume that a rejected promise, cancelled test, failed assertion, timeout or completed parent operation independently terminates underlying asynchronous activity.

### Temporal Verification

Prefer explicit controlled temporal conditions and existing approved dependency boundaries where they adequately establish intended verification scenarios.

Permit appropriately scoped native test-context-owned timer and `Date` mocking where applicable verification requirements justify their use.

Preserve applicable temporal isolation, restoration and outstanding activity management.

Distinguish logical progression, calendar time, elapsed duration and scheduling behavior.

Do not introduce production clock abstractions, external timer libraries or arbitrary execution delays solely to accommodate testing.

### Randomness and Controlled Variability

Establish sufficiently controlled inputs, generation conditions and independently justified expectations for verification involving randomness or other material variability.

Preserve sufficient scenario identification and reproduction information.

Prefer explicit controlled values, appropriate native mechanisms and existing approved dependency boundaries.

Do not establish native randomized test-order execution, third-party generation frameworks or additional production randomization abstractions without applicable assessment and approval.

### Temporary and Environmental Resources

Use appropriate approved native development-runtime facilities to acquire and manage test-owned temporary filesystem, storage, subprocess and environmental resources.

Establish unique or otherwise appropriately isolated resource identities and locations where shared environmental access could cause interference.

Preserve maintained source resources, fixtures, unrelated repository content, contributor configuration and externally owned data.

Restore intentionally modified environment state and restrict destructive operations to authorized owned resources.

Maintain generated verification resources outside tracked project content and preserve applicable security and information protection requirements.

### Controlled Subprocess Execution

Permit native Node.js subprocess facilities for applicable verification responsibilities that require independent process execution.

Establish the intended executable, arguments, working directory, relevant environment, output observation, completion conditions and resource ownership.

Prefer explicit executable and argument handling without unnecessary shell interpretation.

Establish appropriate bounded execution, cancellation and cleanup safeguards according to the subprocess responsibilities.

Do not infer successful verification or complete resource release solely from subprocess initiation, termination or an observed exit status.

### Operational Safeguards

Establish proportionate execution time, resource and interruption safeguards according to applicable verification responsibilities and environment constraints.

Use appropriate explicit timeout and containment mechanisms for potentially nonterminating scenarios and controlled subprocess execution.

Establish applicable infrastructure-level execution limits through the approved verification and workflow decisions.

Do not establish arbitrary universal test durations, product behavior limits or performance requirements through operational execution safeguards.

Do not use forced runner exit to conceal unfinished activity, retained resources or incomplete verification.

Assess actual completed verification scope and resource responsibilities following interruption or termination.

## Coverage, Diagnostics and Execution Evidence

### Meaningful Verification Coverage

Assess verification coverage according to applicable approved requirements, observable behavior, technical contracts, material risks and acceptance criteria.

Preserve the distinction between planned verification, implemented verification resources, actual execution and successfully established evidence.

Use quantitative coverage as supplementary information rather than a substitute for meaningful requirements, behavioral and risk-oriented verification.

### Native Coverage Technology

Permit the native Node.js code coverage facility enabled through `--experimental-test-coverage` as an explicitly qualified supplementary development verification capability.

Recognize its applicable experimental stability classification and assess its suitability, measurement semantics and limitations.

Do not establish mandatory coverage instrumentation for ordinary automated test execution.

Do not interpret this approval as general approval of other experimental development-runtime facilities.

### Production Coverage Scope

Establish the initial production JavaScript coverage inclusion expression as `src/**/*.js`.

Use the native `--test-coverage-include` and `--test-coverage-include-all` facilities to establish the applicable production measurement scope and include applicable source files that were not loaded during execution.

Distinguish production implementation coverage from measurements of test implementations, fixtures, supporting verification resources, demonstrations and external implementation.

Establish separate measurement scopes where justified by applicable verification requirements.

### Coverage Interpretation and Targets

Interpret actual line, function and branch coverage measurements according to their respective measurement semantics, scope, execution conditions and material limitations.

Assess material unexercised implementation responsibilities in conjunction with applicable requirements, assertions and risks.

Do not establish universal mandatory numerical coverage thresholds, automated coverage gates or arbitrary percentage-based completion requirements without demonstrated justification and explicit maintainer approval.

Do not infer implementation correctness solely from quantitative measurements.

### Coverage Exclusions and Applicability

Establish meaningful and appropriately justified coverage inclusion and exclusion boundaries.

Do not introduce exclusions, source-level coverage suppression or implementation changes solely to improve quantitative measurements.

Obtain applicable approval for material changes to coverage scope or measurement exclusions.

Distinguish absence of applicable production implementation from unavailable or unperformed coverage measurement.

Do not fabricate coverage percentages or remove applicable verification obligations merely because a resource is excluded from quantitative measurement.

### Native Test Reporting

Use the native Node.js `spec` reporter as the standard human-readable automated JavaScript test reporting mechanism.

Establish the explicit runner argument `--test-reporter=spec` and retain ordinary output on standard output.

Permit appropriate native alternative reporters for justified supplementary diagnostic purposes.

Do not introduce custom reporters, mandatory external reporting formats or reporting dependencies without demonstrated requirements and applicable approval.

### Supplementary Coverage Reports

Permit native LCOV reporting where detailed quantitative coverage output provides meaningful diagnostic or verification value.

Maintain generated coverage files and other transient reporting artifacts outside tracked project content.

Do not establish mandatory XML, HTML, dashboard, external reporting-service or artifact-storage infrastructure solely to anticipate future requirements.

Establish additional reporting and artifact requirements through applicable separately approved decisions.

### Diagnostic Integrity

Preserve meaningful test identities, failed expectations, observed outcomes, applicable error information, cleanup findings and material reproduction conditions in verification diagnostics.

Distinguish diagnostics produced by test infrastructure from product diagnostics and externally observable product behavior.

Protect credentials, unauthorized private content, sensitive security information and other protected material.

Do not introduce production logging or weaken approved production information-disclosure boundaries solely to improve verification reporting.

### Execution Evidence Identity

Associate verification evidence with the actual repository, implementation revision, verification resources, configuration, execution environment and intended verification scope.

Record applicable exact runtime and package-manager versions, executed commands, dependency conditions, execution configuration, actual results and material reproduction information.

Preserve revision-specific evidence and distinguish tested implementation from subsequent implementation or integrated state.

Do not represent generated predictions, planned execution or unobserved results as actual verification evidence.

### Remote Execution Evidence

Use applicable native GitHub Actions workflow, attempt, job, step and log records to establish evidence of remote executable verification.

Independently retrieve and assess sufficient native records to verify the applicable execution identities, required activities, actual completion and results.

Account for trigger differences, attempt selection, pagination, unavailable records, truncated output and other material retrieval limitations.

Do not infer successful verification solely from an aggregate workflow or job conclusion.

### Verification Inventory and Result Assessment

Reconcile intended verification objectives and selected execution scope with applicable actual discovery, execution, completion, failure, skip and omission information.

Preserve the authoritative verification result classifications established by Issue Management.

Distinguish infrastructure failures, execution failures, insufficient evidence and unsuccessful product verification according to the actual observations.

Do not treat missing, cancelled, incomplete or unperformed required verification as successfully completed.

### Retries and Subsequent Verification

Do not establish automatic verification retries for ordinary initial development infrastructure.

Permit deliberate reruns for legitimate reproduction, investigation, authorized correction or documented environmental recovery purposes.

Preserve the actual results and material conditions of each relevant execution attempt.

Do not conceal earlier failures, silently suppress verification activities or repeatedly rerun unsuccessful verification solely to obtain a favorable result.

### Evidence Preservation and Retrieval

Maintain significant verification decisions, actual results, evidence references, limitations and applicable dispositions in authorized project records.

Prefer references to existing native repository and execution evidence rather than unnecessary duplication.

Preserve sufficient additional sanitized evidence where retention, retrieval limitations or material reproduction requirements justify it.

Distinguish independently retrieved evidence from participant-reported observations and generated summaries.

Maintain generated reports, temporary artifacts and sensitive resources according to applicable repository exclusion, security and resource ownership requirements.

The initial infrastructure does not contain production JavaScript. Production coverage is not applicable in that state. Assess actual supplementary command behavior without assigning a synthetic measurement to product code.

## Related Documentation

- [Authoritative entry point](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
