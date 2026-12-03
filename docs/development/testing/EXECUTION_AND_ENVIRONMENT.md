# Testing Standards — Execution and Environment

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Execution and Environment Responsibilities](#test-execution-and-environment-responsibilities)
  - [Verification Execution Principles](#verification-execution-principles)
  - [Execution Authorization and Scope](#execution-authorization-and-scope)
  - [Approved Development Runtime](#approved-development-runtime)
  - [Local and Remote Verification Environments](#local-and-remote-verification-environments)
  - [Verification Subject and Revision Identity](#verification-subject-and-revision-identity)
  - [Execution Prerequisites and Environment Readiness](#execution-prerequisites-and-environment-readiness)
  - [Execution Scope and Verification Selection](#execution-scope-and-verification-selection)
  - [Test Discovery and Selection Integrity](#test-discovery-and-selection-integrity)
  - [Execution Completion and Result Integrity](#execution-completion-and-result-integrity)
  - [Setup, Cleanup and Environment Integrity](#setup-cleanup-and-environment-integrity)
  - [Asynchronous and Concurrent Execution](#asynchronous-and-concurrent-execution)
  - [Resource Safeguards, Timeouts and Interrupted Execution](#resource-safeguards-timeouts-and-interrupted-execution)
  - [Skipped, Disabled and Inapplicable Verification](#skipped-disabled-and-inapplicable-verification)
  - [Reruns, Retries and Execution Recovery](#reruns-retries-and-execution-recovery)
  - [Automated and Continuous Verification](#automated-and-continuous-verification)
  - [Product and Target Environment Verification](#product-and-target-environment-verification)
  - [Manual and Non-Executable Verification](#manual-and-non-executable-verification)
  - [Execution Evidence and Reproducibility](#execution-evidence-and-reproducibility)
  - [Execution Artifacts and Environment Protection](#execution-artifacts-and-environment-protection)
  - [Execution Review and Maintenance](#execution-review-and-maintenance)

## Test Execution and Environment Responsibilities

Follow [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md) for approved runtime preparation, discovery, execution configuration and operational evidence procedures.

### Verification Execution Principles

Conduct verification according to applicable approved requirements, intended verification objectives, development scope, execution conditions and material risks.

Establish appropriate execution conditions before relying on verification results.

Use approved verification mechanisms and appropriately authorized execution environments.

Distinguish verification preparation, selection, initiation, execution, completion and assessment of resulting evidence.

Do not represent planned, requested or initiated verification as successfully completed verification.

Establish that the intended verification subject and applicable verification resources were actually exercised.

Assess the resulting evidence according to its actual scope, conditions, observations and limitations.

Apply equivalent substantive execution requirements to human-authored, AI-assisted and authorized AI-generated verification activities.

Apply the approved requirements traceability, test design, isolation, reliability, regression, coverage, security and information protection requirements.

These Testing Standards do not independently establish a test runner, execution command, package management procedure, development workflow or automated verification infrastructure.

### Execution Authorization and Scope

Perform verification within applicable approved development authorization.

Establish the resources, implementation responsibilities, environments and verification activities included in the authorized scope.

Ordinary applicable verification may proceed within authorized implementation work where its conditions and effects remain within that authorization.

Obtain separate applicable authorization where verification requires material environment modifications, additional privileges, protected information, external interactions, destructive operations or other activities outside the established scope.

Do not infer authorization to modify production implementation, repository configuration, dependencies, security safeguards or external resources solely from a verification requirement.

Preserve applicable repository protections, branch restrictions and development approval boundaries.

Do not create commits, push branches, open pull requests, merge changes or close issues solely to obtain verification evidence without applicable authorization.

Where approved remote verification depends on repository changes or another development operation, perform that operation only within its applicable authorization.

Stop affected verification where authorization, resource ownership or containment cannot be established reliably.

Apply the authoritative Issue Management and Security Policy requirements.

### Approved Development Runtime

Use the official development and verification runtime established by the authoritative Programming Language and Runtime Standards.

Apply the approved runtime major version and applicable security and maintenance requirements.

Establish the actual runtime version used for official executable verification.

Do not infer the runtime version solely from repository configuration, an installation declaration, an environment name or an expected platform configuration.

Verify the actual execution environment where its characteristics materially affect the verification result.

Do not represent execution using an unsupported or unapproved alternative runtime as official development verification.

Experimental or comparative execution may provide supplementary information where appropriately authorized.

Distinguish supplementary execution from verification required in the approved development runtime.

Obtain applicable approval before changing official runtime requirements or introducing additional official development runtime targets.

Do not require contributors to install the development runtime locally where approved remote verification provides sufficient applicable evidence.

Preserve the distinction between the development runtime and actual product execution environments.

### Local and Remote Verification Environments

Conduct verification locally or in appropriately approved remote environments according to the applicable requirements.

Select execution environments according to their suitability, accessibility, authorization, reproducibility and ability to provide meaningful evidence.

Do not establish local execution as a universal prerequisite for contributing to the project.

Do not establish remote execution as a universal substitute for actual local, platform-specific or operational verification.

Apply equivalent substantive verification requirements regardless of execution location.

Establish sufficient access to actual execution results and relevant supporting evidence before relying on remote verification.

Where remote execution is performed through a repository-connected service, verify the relevant repository, implementation revision, execution identity and applicable results.

Do not infer successful execution solely from the availability of an execution service, submission of an execution request or creation of a workflow run.

Preserve applicable credential, confidentiality, dependency, resource ownership and information protection requirements.

Assess limitations associated with unavailable tools, restricted execution permissions, inaccessible results and remote environment constraints.

Establish specific remote execution services, provisioning mechanisms and associated development procedures through their applicable approved decisions.

### Verification Subject and Revision Identity

Establish the identity of the implementation and supporting verification resources being evaluated.

Identify the applicable repository, working branch, commit, working-tree state, distribution, configuration or other relevant verification subject.

Use revision identifiers where they provide meaningful traceability to the actual verified implementation.

Distinguish committed implementation from uncommitted working-tree changes.

Verification of authorized uncommitted changes may provide valid incremental development evidence.

Do not attribute verification of an uncommitted working-tree state to a commit that does not contain the verified changes.

Where verification concerns a proposed integration result, assembled distribution or generated resource, identify the actual subject exercised rather than assuming equivalence with its source revision.

Establish whether the verification resources correspond to the intended implementation revision and applicable approved requirements.

Do not rely on stale source files, outdated fixtures, cached generated resources or previously built distributions where their differences could invalidate the intended verification.

Reassess previously obtained evidence when the verification subject materially changes.

Repeat applicable verification where the evidence no longer establishes the required behavior or properties.

Preserve meaningful distinctions between working-branch verification, proposed integration verification and verification of the resulting repository state.

### Execution Prerequisites and Environment Readiness

Establish the prerequisites necessary for meaningful verification execution.

Applicable prerequisites may include:

- The intended implementation and supporting verification resources.
- An appropriate approved runtime and execution mechanism.
- Required approved dependencies and configuration.
- Relevant fixture data and reference representations.
- Appropriate permissions and resource ownership.
- Applicable platform capabilities and external integration conditions.
- Required isolation, containment and information protection.
- Suitable resource availability and operational safeguards.

Verify material prerequisites where their absence or incorrect configuration could prevent the intended behavior from being exercised.

Do not assume that successful environment preparation establishes successful execution of the intended verification activity.

Distinguish failure of a prerequisite from failure of the product behavior intended to be verified.

Do not silently substitute an unrelated environment, dependency, fixture or execution mechanism where a required prerequisite is unavailable.

Identify material environmental assumptions and limitations.

Preserve applicable licensing, dependency approval and security requirements when preparing verification environments.

Do not introduce unauthorized packages, installation procedures, execution services or environment modifications solely to obtain a passing result.

Establish actual environment preparation and provisioning procedures through their applicable approved infrastructure decisions.

### Execution Scope and Verification Selection

Select verification activities according to applicable approved requirements, development stage, change impacts, existing evidence and material risks.

Distinguish focused incremental verification from broader verification required for integration, acceptance, distribution or final completion.

Use focused verification where it provides sufficient evidence for the intended development increment.

Extend verification to materially affected dependencies, integration boundaries, regression responsibilities and other relevant conditions.

Apply all applicable approved workflow, review, integration and completion verification requirements.

Do not require exhaustive execution of every available verification activity for every intermediate development operation.

Do not restrict verification solely to directly modified files where material indirect impacts require broader assessment.

Where executable verification is not relevant to a deliverable, use the appropriate documentation, configuration, repository, architectural or other verification methods.

Do not create meaningless executable tests solely to satisfy an assumed universal test execution requirement.

Establish the intended verification scope before relying on the results of selected execution.

Record material scope decisions, restrictions and applicable limitations.

### Test Discovery and Selection Integrity

Establish that the applicable intended test implementations and verification procedures are available to the selected execution mechanism.

Verify relevant test discovery, selection, filtering and configuration behavior where errors could cause required verification activities to be omitted.

Distinguish tests present in the repository from tests discovered, selected, executed and completed.

Do not infer successful execution of an intended test solely because its source file exists or the overall execution command completed successfully.

Assess unexpectedly absent tests, unexpected empty selections and unexplained differences in execution inventories.

An execution selecting no applicable tests does not establish successful behavioral verification.

Do not establish a fixed minimum number of tests solely to detect execution selection errors.

Assess actual discovery and selection results according to the intended verification scope and available implementation resources.

Do not silently restrict execution through filters, conditional configuration, focused execution markers or exclusions in ways that conceal required verification.

Verify applicable discovery and selection behavior when test organization, naming, execution configuration or infrastructure materially changes.

Establish specific discovery rules, selection commands, configuration and execution mechanisms through their applicable approved infrastructure decisions.

### Execution Completion and Result Integrity

Establish actual completion of applicable verification activities before representing them as successfully performed.

Observe relevant execution outcomes, completed checks, failures, skipped activities and material execution limitations.

Distinguish successful invocation of an execution mechanism from successful completion of the intended verification.

Do not rely exclusively on an overall process result, execution summary or automated status indicator where it does not establish that the applicable checks were performed.

Verify relevant individual execution results where aggregate indicators may conceal skipped, incomplete or unsuccessful verification activities.

Ensure that asynchronous verification activities, applicable assertions, setup and cleanup responsibilities are completed or appropriately managed.

Do not represent verification as complete while relevant operations or required observations remain outstanding.

Do not treat unavailable, inaccessible, interrupted, pending or cancelled execution as successful verification.

Preserve actual execution results and relevant failure information.

Assess execution failures according to the available evidence and affected verification responsibilities.

Apply the authoritative Issue Management verification classifications and applicable completion requirements.

### Setup, Cleanup and Environment Integrity

Establish applicable setup, resource acquisition, ownership, cleanup and restoration responsibilities for verification execution.

Prepare verification resources according to the applicable scenario and isolation requirements.

Preserve independence between verification activities and unrelated execution environments.

Release or restore verification-owned resources when their applicable lifecycle requires completion.

Account for resources acquired before preparation or execution fails.

Verify material cleanup and restoration behavior where unsuccessful cleanup could compromise subsequent verification or unrelated resources.

Do not assume that termination of a verification process independently establishes release of every external resource, outstanding operation or retained responsibility.

Do not treat successful behavioral assertions as sufficient evidence of complete verification where required setup or cleanup obligations remain unsatisfied.

Preserve the primary failure and material cleanup failures according to the applicable Coding Standards.

Stop or restrict affected verification where contamination or uncertain environment integrity prevents reliable continuation.

Re-establish suitable execution conditions before relying on subsequent affected verification.

Apply the approved isolation, asynchronous activity, fixture ownership, resource management and security requirements.

### Asynchronous and Concurrent Execution

Use asynchronous and concurrent execution only according to applicable verification responsibilities and approved execution mechanisms.

Establish appropriate completion observations, resource ownership and coordination responsibilities.

Preserve independent verification conditions where test cases execute concurrently.

Do not assume that individually successful tests can execute concurrently without interference.

Assess shared resources, mutable environment characteristics, scheduling assumptions and applicable isolation requirements.

Where sequential execution is necessary to preserve a legitimate verification condition, establish and communicate that requirement.

Do not use sequential execution solely to conceal unintended interference or inadequate test independence.

Distinguish concurrent execution of independent tests from verification of concurrent product behavior.

Do not infer product concurrency safety solely from successful concurrent execution of unrelated tests.

Where an approved requirement concerns ordering or concurrent behavior, exercise meaningful controlled conditions appropriate to that requirement.

Ensure applicable asynchronous operations and retained resources receive their required completion, cancellation or cleanup disposition.

Establish specific execution concurrency mechanisms, scheduling configuration and coordination facilities through their applicable approved infrastructure decisions.

### Resource Safeguards, Timeouts and Interrupted Execution

Establish appropriate operational safeguards for verification activities that may consume significant resources, execute for extended periods or encounter potentially nonterminating behavior.

Assess relevant processing, memory, storage, external resource and execution-environment constraints.

Use appropriately bounded verification workloads and controlled execution conditions.

Do not intentionally exhaust shared, production, personal or unauthorized resources.

Distinguish operational execution safeguards from product behavior limits and contractual timing requirements.

An execution timeout does not independently establish a product performance defect unless the applicable requirement and evidence support that conclusion.

Do not use arbitrary execution delays as substitutes for meaningful observation of required completion.

Where execution is interrupted, cancelled or terminated, assess the actual completed verification scope and applicable cleanup responsibilities.

Preserve reliable evidence from independently completed checks where its applicability can be established.

Do not represent unfinished verification as complete merely because some checks succeeded before interruption.

Establish specific timeout values, resource budgets, cancellation mechanisms and execution-limit policies through applicable separately approved decisions.

Do not introduce arbitrary product limits or unapproved execution infrastructure through general verification standards.

### Skipped, Disabled and Inapplicable Verification

Distinguish verification activities that are genuinely inapplicable from activities that are applicable but not executed.

Establish the reason and applicable scope of intentionally skipped or conditionally excluded verification.

Do not classify a required verification activity as not applicable solely because its prerequisites are unavailable, execution is difficult or the activity is known to fail.

Do not silently disable, suppress, quarantine or exclude required verification activities to obtain favorable execution results.

Assess environment-dependent exclusions according to the actual approved environment and verification responsibilities.

A test may be inapplicable within a particular execution environment while the associated requirement remains applicable elsewhere.

Preserve the requirement for verification in an appropriate environment where the governing requirements establish that responsibility.

Obtain applicable approval for temporary restrictions, deferrals or exceptions affecting required verification.

Preserve actual verification classifications and disclose material limitations.

Do not introduce a separate successful outcome for a skipped verification activity.

Apply the authoritative Issue Management, verification coverage and exception requirements.

### Reruns, Retries and Execution Recovery

Use reruns and retries for legitimate reproduction, investigation, recovery and verification of authorized corrections.

Apply the approved repeatability, determinism and reliability requirements.

Preserve the actual outcomes of material execution attempts.

Distinguish repeating verification under equivalent conditions from executing verification after an implementation, dependency, configuration or environment change.

Do not repeat unsuccessful verification solely until a favorable result can be reported.

Assess whether an identified execution failure affects the reliability of other verification evidence.

Correct or re-establish affected execution conditions where necessary and authorized.

Do not assume that successful subsequent execution independently resolves the cause or implications of an earlier failure.

Identify material changes made to recover verification execution.

Do not alter production behavior, test expectations or environment restrictions without applicable authorization solely to recover a successful execution result.

Establish specific automated retry and execution recovery policies through their applicable approved infrastructure and workflow decisions.

### Automated and Continuous Verification

Use approved automated verification mechanisms where they provide meaningful, repeatable and proportionate verification evidence.

Establish the relationship between the actual automated execution, applicable implementation revision, selected verification activities and required execution conditions.

Distinguish automated workflow availability from actual successful execution of applicable verification jobs and checks.

Inspect relevant execution results and supporting evidence where an aggregate workflow conclusion does not sufficiently establish the intended verification.

Account for applicable skipped jobs, conditional execution, unsuccessful steps, incomplete attempts and other conditions affecting evidence sufficiency.

Do not assume that an automated verification result applies to a later commit, changed configuration or different proposed integration subject.

Do not treat an automated status indicator as independent authorization to merge, release, close an issue or advance subsequent work.

Preserve applicable repository safeguards and human approval requirements.

Use automated verification evidence together with other required documentation, configuration, architectural, operational and maintainer verification.

Do not introduce mandatory workflow triggers, job names, runner platforms, execution commands, quality gates or automated reporting infrastructure through these Testing Standards.

Establish any future automated enforcement responsibilities only through separately approved workflow and infrastructure decisions. Canceled continuous integration work is not a required foundation outcome.

### Product and Target Environment Verification

Verify applicable product behavior in the execution environments required by approved product, architecture, compatibility and distribution requirements.

Distinguish official development-runtime verification from application, host, browser, device, platform and assembled-distribution verification.

Verify actual target environment behavior where required by applicable support commitments.

Do not infer target environment compatibility solely from successful development-runtime execution.

Preserve relevant differences in module loading, resource access, platform facilities, environmental configuration and application integration.

Where offline operation is required, establish and verify appropriate offline conditions.

Where assembled-distribution behavior is required, exercise the relevant assembled distribution rather than only its individual source resources.

Verify applicable external integration behavior using appropriate actual facilities where the governing requirements require such evidence.

Use controlled substitutes as complementary evidence without representing simulated behavior as actual target environment verification.

Preserve the approved capability-based compatibility approach and authoritative support classifications.

Do not establish concrete browser, operating-system, device, runtime or distribution support matrices through general execution conventions.

### Manual and Non-Executable Verification

Use manual verification, inspection, analysis and other non-executable verification methods where they provide appropriate evidence for applicable requirements.

Establish the verification objective, subject, relevant conditions and expected properties.

Perform the actual applicable verification activities rather than relying solely on descriptions of intended checks.

Distinguish source inspection from runtime execution and configuration inspection from operational verification.

Where rendered presentation, operational interaction or platform behavior must be observed, use the appropriate actual verification method.

Do not substitute static inspection for required operational verification.

Where an authorized participant performs a verification activity, identify the actual observed evidence and applicable limitations.

Do not represent participant confirmation as independently retrieved evidence where independent retrieval has not occurred.

Preserve applicable independent verification and completion requirements.

Use proportionate manual procedures and record sufficient information to establish their actual execution and results.

Do not require a particular manual test management system or verification form through these standards.

### Execution Evidence and Reproducibility

Preserve sufficient information to establish the actual verification subject, execution mechanism, relevant conditions and observed results.

Relevant execution information may include:

- The applicable repository and implementation revision.
- Material working-tree differences.
- The actual runtime and execution environment.
- The verification activities selected and performed.
- Relevant execution commands or manual procedures.
- Applicable configuration and dependency conditions.
- Automated execution and attempt identifiers.
- Actual completion, failure and omission information.
- Material reproduction conditions and limitations.

Record information proportionately according to the intended verification objective, actual execution conditions and applicable evidence requirements.

Do not require collection of every environmental characteristic or complete raw execution output for every ordinary verification activity.

Preserve additional reproduction information where failures, environmental variability or material risks justify it.

Distinguish directly observed execution evidence from anticipated results, generated summaries and participant-reported observations.

Do not fabricate execution commands, runtime information, test counts, completion results or supporting evidence.

Preserve applicable confidentiality, licensing and repository exclusion requirements.

Apply the detailed verification evidence and failure reporting requirements established in these standards.

### Execution Artifacts and Environment Protection

Maintain appropriate ownership, storage, access and cleanup responsibilities for execution artifacts.

Distinguish maintained verification resources from generated logs, temporary files, reports, measurements and other local or remote execution output.

Do not commit generated test reports, local verification artifacts or other excluded resources.

Preserve necessary evidence through approved development records and appropriately authorized storage mechanisms.

Do not retain unnecessarily large, sensitive or unrelated execution artifacts solely because they were produced during verification.

Review material logs, diagnostics, reports and attachments for protected information before publication or external transmission.

Do not expose credentials, private content, confidential conduct information or sensitive vulnerability reproduction details through verification artifacts.

Preserve relevant confidential evidence according to the governing reporting and protection requirements.

Do not modify shared environment configuration or unrelated repository resources solely for artifact collection or verification convenience.

Establish specific artifact formats, retention periods, storage mechanisms and automated reporting responsibilities through applicable separately approved decisions.

### Execution Review and Maintenance

Review applicable verification execution arrangements according to approved requirements, material risks and available evidence.

Assess whether:

- The intended implementation and verification resources are correctly identified.
- Applicable authorization and environment requirements are satisfied.
- Material prerequisites are established.
- Verification selection and discovery address the intended scope.
- Required activities actually execute and complete.
- Relevant failures, skipped activities and interrupted execution receive appropriate disposition.
- Applicable isolation, cleanup and resource safeguards remain effective.
- Automated and remote execution evidence corresponds to the intended verification subject.
- Product and target environment evidence remains appropriate.
- Reproduction information and execution limitations are accurately maintained.
- Sensitive execution resources and artifacts remain protected.

Review affected execution arrangements when applicable requirements, runtimes, dependencies, test organization, infrastructure, environments or verification responsibilities materially change.

Reassess the applicability of previously obtained execution evidence.

Correct inaccurate, unreliable, misleading or obsolete execution procedures within authorized scope.

Do not weaken execution requirements or suppress relevant failures solely to obtain favorable verification results.

Obtain applicable approval before materially changing execution technologies, mandatory verification obligations, official environments or established exception dispositions.

Apply the authoritative development authorization, verification evidence, maintenance, security, exception and completion requirements.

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
