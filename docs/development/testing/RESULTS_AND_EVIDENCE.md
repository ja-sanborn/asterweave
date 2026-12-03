# Testing Standards — Results and Evidence

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Results, Failure Reporting and Verification Evidence](#results-failure-reporting-and-verification-evidence)
  - [Verification Result and Evidence Principles](#verification-result-and-evidence-principles)
  - [Authoritative Verification Classifications](#authoritative-verification-classifications)
  - [Passed Verification](#passed-verification)
  - [Failed Verification](#failed-verification)
  - [Incomplete Verification](#incomplete-verification)
  - [Verification Not Performed](#verification-not-performed)
  - [Verification Not Applicable](#verification-not-applicable)
  - [Product Outcomes and Verification Outcomes](#product-outcomes-and-verification-outcomes)
  - [Failure Identification and Investigation](#failure-identification-and-investigation)
  - [Product Defects and Verification Deficiencies](#product-defects-and-verification-deficiencies)
  - [Environment, Infrastructure and Operational Failures](#environment-infrastructure-and-operational-failures)
  - [Failure Reproduction Information](#failure-reproduction-information)
  - [Diagnostic Information and Failure Context](#diagnostic-information-and-failure-context)
  - [Intermittent Failures, Retries and Corrective Verification](#intermittent-failures-retries-and-corrective-verification)
  - [Verification Evidence Identity and Traceability](#verification-evidence-identity-and-traceability)
  - [Independent Verification and Resulting State](#independent-verification-and-resulting-state)
  - [Participant Confirmation and Native Evidence](#participant-confirmation-and-native-evidence)
  - [Automated Verification Evidence](#automated-verification-evidence)
  - [Manual, Inspection and Operational Evidence](#manual-inspection-and-operational-evidence)
  - [Result Aggregation and Verification Summaries](#result-aggregation-and-verification-summaries)
  - [Verification Evidence and Acceptance Criteria](#verification-evidence-and-acceptance-criteria)
  - [Limitations, Exceptions and Unresolved Evidence](#limitations-exceptions-and-unresolved-evidence)
  - [Verification Reporting and Development Records](#verification-reporting-and-development-records)
  - [Information Protection and Evidence Retention](#information-protection-and-evidence-retention)
  - [Human and AI Evidence Integrity](#human-and-ai-evidence-integrity)
  - [Verification Evidence Review and Maintenance](#verification-evidence-review-and-maintenance)

## Results, Failure Reporting and Verification Evidence

### Verification Result and Evidence Principles

Establish verification results from actual observations and sufficient evidence concerning applicable approved requirements.

Distinguish intended verification objectives, selected verification activities, actual execution, observed behavior, supporting evidence, verification results and applicable development dispositions.

Establish independently justified expectations before relying on observations as evidence of successful verification.

Assess the actual verification subject, relevant conditions, required properties and limitations when determining the meaning and sufficiency of evidence.

Do not represent anticipated behavior, generated predictions, implementation intentions or unsupported contributor assertions as established verification results.

Do not infer overall correctness solely from successful execution of individual verification activities.

Preserve the distinction between verification of product behavior and verification of documentation, configuration, architecture, repository state and other development requirements.

Apply evidence requirements according to the actual deliverable and intended verification objectives.

Apply equivalent substantive evidence and reporting requirements to human-authored, AI-assisted and authorized AI-generated verification activities.

Follow the authoritative Issue Management, Coding Standards, Documentation Standards, Security Policy and applicable technical requirements.

### Authoritative Verification Classifications

Apply the verification result classifications established by the authoritative Issue Management standard.

Use the following existing classifications according to their authoritative meanings.

| Result | Meaning |
|---|---|
| Passed | Sufficient evidence shows successful verification. |
| Failed | The check or requirement did not succeed. |
| Incomplete | Partial evidence is insufficient. |
| Not performed | An applicable check was not executed. |
| Not applicable | The requirement genuinely falls outside the deliverable or scope. |

Determine the applicable classification according to the specific verification objective and available evidence.

Identify the scope to which each reported classification applies.

Distinguish results of individual checks from assessments of broader verification responsibilities.

Preserve the authoritative meanings of these classifications when reporting test execution, conformity assessment, operational verification or other verification activities.

Do not establish competing verification result classifications through testing terminology, runner output, automated workflow conclusions or reporting conventions.

Execution mechanisms may produce their own operational status information.

Preserve relevant native status information and interpret its implications according to the authoritative verification classifications.

Do not assume that an execution mechanism's reported status has the same meaning as an Asterweave verification classification.

### Passed Verification

Classify verification as Passed where sufficient evidence establishes successful verification of the applicable objective.

Establish that the intended verification activity was performed under appropriate conditions.

Establish that the applicable observations and assertions evaluate the required properties.

Confirm that observed behavior or other verified properties satisfy the independently justified expectations.

Assess applicable completion, isolation, cleanup and evidence integrity requirements.

Do not classify verification as Passed solely because:

- An execution command returned successfully.
- An automated workflow reported a successful conclusion.
- A source file or configuration declaration exists.
- A requested operation was initiated.
- An implementation appears consistent with the intended requirements.
- No failure was observed during an incomplete activity.
- A participant anticipated a successful result.
- An exception was approved.

Preserve the verified scope of successful results.

Do not extend a Passed classification to additional requirements, revisions, environments or conditions without sufficient applicable evidence.

### Failed Verification

Classify verification as Failed where the applicable check or requirement did not succeed.

Identify the relevant verification objective and observed unsuccessful result.

Distinguish an established requirement violation from an unsuccessful attempt to perform a verification activity.

A verification activity may fail because of incorrect production behavior, incorrect verification behavior, an execution-environment failure or another condition.

Failure of a verification activity does not independently establish that its underlying cause is a product defect.

Where the available evidence establishes incorrect product behavior, identify the applicable violated requirement and relevant observations.

Where the cause or implications of a failure remain uncertain, disclose that uncertainty.

Do not replace an actual Failed result with a favorable classification solely because its cause is believed to be unrelated to the production implementation.

Preserve material failed execution attempts and their applicable dispositions.

Apply the approved defect investigation, reliability, corrective verification and development authorization requirements.

### Incomplete Verification

Classify verification as Incomplete where partial evidence is insufficient to establish the applicable objective.

Identify which portions of the intended verification have been performed and which remain unestablished.

Applicable incomplete conditions may include:

- Only part of the required verification scope was exercised.
- Required observations or assertions remain missing.
- The available evidence does not sufficiently identify the verified implementation.
- Relevant execution results cannot be fully inspected.
- Required operational behavior has not been established by available configuration evidence.
- Required independent verification remains unavailable.
- Interrupted execution leaves insufficient evidence concerning the intended objective.
- Other material evidence limitations prevent a supported determination.

Preserve reliable evidence from independently completed verification activities where its continued applicability can be established.

Do not treat partial evidence as sufficient solely because the observed portion was successful.

Do not automatically invalidate independently established successful evidence because another verification responsibility remains incomplete.

Identify the additional evidence or applicable disposition necessary to resolve the incomplete verification.

Where available evidence independently establishes a requirement violation, preserve that Failed finding rather than concealing it within a broader description of incomplete verification.

### Verification Not Performed

Classify an applicable verification activity as Not performed where it was not executed.

Identify the applicable verification objective and the reason that execution did not occur.

Relevant reasons may include unavailable prerequisites, restricted capabilities, unavailable execution environments, intentional deferral, skipped activities or other applicable limitations.

Do not represent preparation, scheduling, configuration or initiation alone as actual performance of the intended verification activity.

Where preparation or attempted execution fails before the intended product behavior is exercised, distinguish the failed preparation or execution attempt from the product verification that was not performed.

Preserve the actual results of any independently completed prerequisite checks.

Do not classify an applicable verification activity as Not applicable solely because execution is unavailable, difficult, expensive or unsuccessful.

Obtain applicable authorization and disposition for required verification that cannot be performed.

### Verification Not Applicable

Classify a verification requirement as Not applicable only where it genuinely falls outside the applicable deliverable or authorized scope.

Establish the basis for determining that the requirement does not apply.

Consider the deliverable's actual responsibilities, approved requirements, change impacts, relevant environments and development obligations.

Do not determine applicability solely from the presence or absence of executable source changes.

A documentation deliverable may require substantive, presentation, reference, repository or configuration verification without requiring executable product tests.

An environment-specific test may be inapplicable within one execution environment while the underlying verification requirement remains applicable in another.

Preserve that distinction when reporting environment-specific verification scope.

Do not use Not applicable to represent missing evidence, unavailable tooling, unresolved failures, omitted verification or approved exceptions.

Obtain applicable approval where a material determination of inapplicability would alter approved acceptance criteria, deliverable scope or mandatory verification obligations.

### Product Outcomes and Verification Outcomes

Distinguish the outcome of a product operation from the outcome of the activity verifying that operation.

Establish expected product behavior according to applicable approved requirements and technical contracts.

A product operation may complete successfully, complete with an expected unsuccessful outcome, be rejected or experience an unexpected execution failure according to its governing responsibilities.

Verification evaluates whether the observed product outcome and relevant effects satisfy the applicable expectations.

An expected unsuccessful product outcome may result in Passed verification.

A successful product operation may result in Failed verification where required effects, invariants or other applicable properties are incorrect.

Do not classify verification solely according to the success indicator, return value or exception produced by the product operation.

Verify applicable required behavior, prohibited effects, state preservation, resource responsibilities and output properties.

Do not establish a universal product result vocabulary, exception hierarchy, status enumeration or diagnostic representation through verification reporting conventions.

Apply the actual approved product contracts and outcome verification requirements.

### Failure Identification and Investigation

Investigate material verification failures according to their actual observations, affected requirements, development scope and relevant risks.

Establish the verification activity that did not succeed and the conditions under which the unsuccessful result occurred.

Distinguish:

- Observed behavior.
- Independently justified expected behavior.
- Applicable requirement violations.
- Suspected causes.
- Confirmed causes.
- Affected verification evidence.
- Remaining uncertainty.

Preserve sufficient information to support appropriate reproduction and investigation.

Do not infer the underlying cause of a failure solely from an assertion message, exception type, execution status or apparent location of the failure.

Assess relevant production behavior, test implementation, fixture preparation, collaborator fidelity, execution configuration, environment conditions and supporting resources.

Prefer focused investigation that preserves the original verification objective.

Do not modify expectations, suppress failures or alter unrelated implementation solely to make an unsuccessful verification activity pass.

Follow the authoritative defect investigation and corrective-development approval requirements.

Investigation does not independently authorize product correction, infrastructure modification or changes to approved requirements.

### Product Defects and Verification Deficiencies

Distinguish defects in production behavior from deficiencies in verification resources and procedures.

A verification deficiency may concern incorrect expectations, invalid preparation, unsuitable fixtures, misleading test doubles, inadequate assertions, incorrect execution selection or other problems affecting evidence integrity.

Establish the applicable approved requirement when assessing whether observed production behavior constitutes a defect.

Do not treat an incorrect test expectation as authoritative merely because it is expressed in an existing test.

Do not weaken a correct test expectation solely because the production implementation does not satisfy it.

Where a verification deficiency invalidates previously obtained evidence, identify the affected evidence and reassess its implications.

Assess whether other verification activities depend on the same incorrect assumptions, helpers, fixtures, collaborators or execution arrangements.

Correct verification deficiencies within applicable authorized scope.

Obtain applicable authorization before changing underlying requirements or undertaking corrective work outside the approved development scope.

Follow the authoritative Issue Management requirements when determining whether a finding requires defect reporting, a new development activity or another disposition.

Do not establish a competing defect classification or issue-management process through these Testing Standards.

### Environment, Infrastructure and Operational Failures

Distinguish failures originating from execution prerequisites, infrastructure and external environments from established incorrect product behavior.

Identify the affected execution mechanism, environment, dependency, resource or operational condition where the available evidence supports that identification.

Assess whether the intended verification subject was actually exercised.

Preserve independently established results from completed activities where their validity remains demonstrable.

Do not assume that all failures involving external resources are unrelated to production behavior.

An external failure may itself constitute an intended verification condition where the applicable product requirement concerns handling of that failure.

Do not assume that all unsuccessful execution is caused by production implementation defects.

Where infrastructure or environment limitations prevent applicable verification, disclose the resulting evidence gaps.

Establish appropriate recovery, alternative verification or exception dispositions according to applicable authorization.

Do not represent a successful subsequent infrastructure operation as proof that previously omitted product verification has been performed.

Apply the approved execution, environment, security and resource ownership requirements.

### Failure Reproduction Information

Preserve sufficient information to support meaningful reproduction of material verification failures where safe and appropriate.

Applicable reproduction information may include:

- The affected requirement or verification objective.
- The relevant implementation and verification resource revisions.
- The applicable test, scenario or verification procedure.
- Relevant inputs, fixtures and initial conditions.
- Material operation sequences and configuration.
- Controlled collaborator behavior and failure conditions.
- Actual runtime and environmental characteristics.
- Applicable randomization or scheduling conditions.
- Independently justified expected behavior.
- Actual observations and relevant diagnostics.
- Known limitations and attempted reproduction conditions.

Record reproduction information proportionately according to the nature, significance and reproducibility of the failure.

Prefer concrete reproduction conditions where they provide more reliable evidence than general descriptions.

Preserve relevant evidence of intermittent, environment-dependent and otherwise difficult-to-reproduce behavior.

Do not claim successful reproduction where the attempted scenario fails for an unrelated reason.

Do not claim that a reported defect has been disproved solely because one reproduction attempt does not exhibit the behavior.

Preserve confidentiality, authorized access, licensing and resource containment requirements when collecting or sharing reproduction information.

Do not require publication of sensitive vulnerability reproduction material or unauthorized private information.

### Diagnostic Information and Failure Context

Provide meaningful diagnostic information appropriate to the verification activity, intended audience and applicable confidentiality requirements.

Identify the relevant verification scenario and material difference between expected and observed behavior.

Preserve relevant assertion information, exception causes, execution conditions and supporting observations where they contribute to understanding the failure.

Apply the approved Coding Standards requirements concerning preservation of primary failures and applicable cleanup failures.

Distinguish diagnostics produced by the verification mechanism from diagnostics produced by the product implementation.

Do not require product-specific diagnostic formats, error codes or exception types solely to standardize test failure reporting.

Do not require unrestricted exposure of private state, internal implementation details or protected information to improve verification diagnostics.

Preserve the actual observed diagnostic characteristics where those characteristics are themselves part of the applicable verification objective.

Use concise summaries and appropriately scoped supporting evidence where complete raw output would be unnecessarily large, repetitive or sensitive.

Do not alter diagnostic information in a way that misrepresents the observed result.

Identify material sanitization, omission or summarization where it affects interpretation.

Apply the authoritative information protection and confidential reporting requirements.

### Intermittent Failures, Retries and Corrective Verification

Preserve material execution outcomes across reproduction attempts, retries and corrective verification.

Apply the approved repeatability, determinism, reliability and regression requirements.

Distinguish subsequent execution under equivalent conditions from execution following changes to implementation, verification resources, configuration or environment.

Record material changes that affect comparison of verification results.

Do not erase, conceal or retrospectively relabel earlier failures solely because a subsequent execution succeeds.

Do not use repeated execution until success as an independent mechanism for establishing verification reliability.

Assess the implications of intermittent or unexplained failures for the affected verification objectives and related evidence.

Where a correction has been implemented, establish meaningful confirmation of the corrected behavior and applicable regression evidence.

Where an earlier failure no longer affects current completion, establish its applicable disposition without altering its historical result.

Preserve the distinction between resolved findings, unresolved findings and approved limitations.

Do not introduce mandatory repetition counts, automated retry policies or failure-quarantine mechanisms through these reporting requirements.

### Verification Evidence Identity and Traceability

Maintain sufficient evidence to associate reported verification results with their actual subjects and applicable requirements.

Identify the relevant deliverable, implementation revision, verification resource revision, configuration or operational state according to the intended verification objective.

Preserve material execution conditions and relevant verification scope.

Establish meaningful relationships between requirements, acceptance criteria, verification activities, observations and resulting evidence.

Use existing issue records, commit references, pull request records, native configuration information, automated execution records and other appropriate approved evidence sources.

Prefer references to authoritative existing evidence rather than unnecessary duplication.

Do not assume that evidence remains applicable solely because the associated file, issue, branch or test retains the same name.

Distinguish verification of committed implementation from verification of uncommitted working-tree state.

Distinguish verification of a proposed change from verification of the resulting integrated state.

Assess continued applicability of reused evidence according to material changes and governing requirements.

Do not attribute a verification result to a different revision or execution subject without sufficient justification.

Apply the approved revision identity, change-impact and requirements traceability requirements.

### Independent Verification and Resulting State

Perform independent verification according to the authoritative Issue Management standard and applicable additional requirements.

Independently retrieve resulting state following applicable authorized mutations and compare it with approved requirements.

Use separate observations or evidence rather than relying solely on the response that reported successful initiation or completion of the mutation.

Assess the actual persisted result, relevant identity, intended scope and applicable preservation requirements.

Where applicable verification concerns a repository comment, issue, file, configuration or other persisted resource, verify the resulting resource through an appropriate independent retrieval.

Do not treat repetition of an earlier success statement as independent verification.

Do not represent a generated summary, proposed change description or intended content as evidence of the resulting persisted state.

Distinguish verification of submitted-to-retrieved equality from verification that the submitted content accurately satisfies the governing requirements.

Obtain additional substantive verification where exact content equality does not establish correctness, completeness or conformity.

Independence of evidence does not universally require a different human contributor or a separate external organization.

Apply separately established human review, maintainer approval, separation-of-responsibility and native platform requirements where they are applicable.

Do not infer that independently retrieved evidence establishes authorization, approval or completion where those responsibilities require additional evidence.

### Participant Confirmation and Native Evidence

Distinguish direct observations, independently retrieved native evidence, participant-confirmed observations and unsupported assertions.

Identify the source and scope of participant-provided verification information.

An authorized participant may perform applicable manual, operational or rendered-output verification and provide meaningful evidence of the observations made.

Assess participant-confirmed evidence according to the intended verification objective and applicable independence requirements.

Do not misrepresent participant confirmation as an independently retrieved native record.

Where approved requirements call for native platform evidence, obtain that evidence where available.

Do not infer the existence of a native approving review, configuration state, operational event or other platform record solely from a participant's confirmation.

Where native evidence is unavailable, distinguish the confirmed participant action from the independently unestablished platform record.

Record the applicable limitation accurately.

Obtain applicable approval for alternative evidence or an exception where the established evidence requirement cannot otherwise be satisfied.

Do not establish a universal preference for native platform records over other appropriate evidence where no native evidence requirement applies.

Preserve the authority of actual maintainer approval and applicable repository protections.

### Automated Verification Evidence

Assess automated verification evidence according to the actual execution mechanism, implementation subject, configured responsibilities and available results.

Identify the relevant execution or workflow instance and material attempt information.

Verify applicable job, step, test or check results where they are necessary to establish successful completion of the intended verification.

Preserve actual execution counts, measurements and outcome information where they are available and materially relevant.

Do not fabricate test counts or infer unobserved results from an aggregate successful conclusion.

Assess applicable skipped activities, conditional execution, retries, ignored failures and incomplete results.

Do not treat missing, pending, cancelled or inaccessible execution records as proof of successful verification.

Distinguish a successful automated infrastructure operation from successful performance of applicable product or development verification.

Assess the scope and limitations of generated reports and automated analysis mechanisms.

Use automated evidence together with applicable independent retrieval, manual review, operational observations and other required verification.

Do not treat an automated result as independent authority to approve implementation, merge changes, release software or close an issue.

Establish specific reporting technologies, execution record formats and automated evidence collection mechanisms through their applicable separately approved decisions.

### Manual, Inspection and Operational Evidence

Establish evidence appropriate to manual verification, source inspection, documentation review, configuration assessment and operational verification.

Identify the actual subject reviewed, relevant expected properties, observations and applicable limitations.

Distinguish inspection of a configuration or source declaration from observation of resulting operational behavior.

Distinguish verification of documentation source from verification of its rendered presentation where the latter is required.

Distinguish verification of reference syntax from verification of actual navigation or interaction behavior where those properties are applicable.

Do not represent static inspection as executable verification.

Do not represent an available operational mechanism as evidence that its intended behavior has been exercised.

Record material findings from manual verification with sufficient specificity to support assessment of the applicable requirements.

Use screenshots, retrieved records, concise observations or other appropriate supporting evidence where they provide meaningful verification value.

Do not require screenshots, complete recordings or separate manual verification documents for every ordinary verification activity.

Preserve applicable confidentiality, information protection and accessibility requirements.

Follow the authoritative Documentation Standards and applicable operational verification requirements.

### Result Aggregation and Verification Summaries

Summarize verification results according to their actual scope, relevant requirements and material findings.

Distinguish individual test outcomes, execution-mechanism results, verification objectives, acceptance criteria and overall completion assessment.

Preserve material Failed, Incomplete, Not performed and Not applicable classifications when consolidating verification evidence.

Identify applicable required verification that remains unresolved.

Do not conceal an established requirement violation within an otherwise favorable aggregate result.

Do not represent an entire required verification scope as Passed where required activities remain unsuccessful or insufficiently established.

Where multiple deficiencies affect an overall assessment, communicate the relevant distinctions rather than relying exclusively on a single summary classification.

Identify the denominator and scope of reported test counts, check counts and coverage measurements where they are material.

Do not treat test counts as interchangeable with verified requirements or completed acceptance criteria.

Do not require arbitrary aggregate scoring, percentage-based completion indicators or universal automated result-conversion rules.

Preserve meaningful successful evidence without overstating overall verification sufficiency.

Apply the approved coverage, execution and acceptance assessment requirements.

### Verification Evidence and Acceptance Criteria

Assess acceptance criteria according to their actual approved requirements and sufficient independent verification evidence.

Identify the verification activities and observations that establish each applicable criterion.

A criterion may require multiple complementary verification activities.

Do not mark a criterion as satisfied solely because one associated test or verification activity passed.

Do not mark a criterion as verified solely because its implementation or documentation has been completed.

Preserve the distinction between completed implementation, successful verification, applicable acceptance and development completion.

Leave insufficiently verified criteria unchecked unless an applicable authorized reconciliation establishes a revised or otherwise approved acceptance disposition.

Preserve the actual verification classifications associated with any authorized reconciliation.

Do not represent a requirement as successfully verified solely because an exception permits its applicable completion disposition.

Reassess affected acceptance criteria when previously relied-upon evidence becomes invalid, incomplete or inapplicable.

Correct affected completion tracking with applicable authorization.

Apply the authoritative Issue Management and Definition of Done requirements.

### Limitations, Exceptions and Unresolved Evidence

Disclose material verification limitations, unresolved failures, unavailable evidence and applicable deviations.

Identify the affected requirement, verification activity, actual result and implications for the intended development outcome.

Distinguish a limitation from an authorized exception.

A limitation identifies a restriction, uncertainty or missing capability affecting verification or evidence.

An exception establishes an explicitly approved disposition for an applicable requirement or verification obligation within the relevant approval authority.

Approval of an exception does not change the actual verification classification.

Approval of an exception does not independently establish the behavior or property that remains unverified.

Preserve the applicable scope, rationale, consequences, alternative evidence or conditions and required follow-up of approved exceptions.

Do not extend an approved exception to unrelated activities, subsequent deliverables or different requirements without applicable authorization.

Do not use an exception to waive licensing obligations or other responsibilities outside the applicable approval authority.

Follow the authoritative Issue Management exception and reconciliation requirements.

Apply the detailed test maintenance, review and exception provisions established in these standards.

### Verification Reporting and Development Records

Record significant verification results and applicable dispositions in the relevant authoritative development records.

Use GitHub Issues for significant progress, approved decisions, verification evidence, material limitations and final outcomes according to the authoritative Issue Management standard.

Use applicable native repository records, commits, pull requests, execution records and other approved sources for their respective evidentiary responsibilities.

Link to existing supporting evidence where practical.

Include information sufficient to identify:

- The relevant deliverable or development activity.
- The applicable requirements and verification scope.
- The actual verification subject and relevant conditions.
- The verification activities performed.
- Actual results and material findings.
- Relevant supporting evidence.
- Material failures, omissions and limitations.
- Applicable approved dispositions and required follow-up.

Consolidate related verification information where doing so improves clarity and traceability.

Do not require a separate issue comment, formal test report or complete raw transcript for every routine successful test execution.

Do not omit significant verification failures, deviations or unresolved limitations solely to reduce reporting volume.

Distinguish informative summaries from authoritative underlying evidence.

Do not establish a mandatory test-reporting framework, dashboard, external test-management service or machine-readable reporting schema through these standards.

### Information Protection and Evidence Retention

Protect verification results, diagnostic information, reproduction resources and supporting evidence according to applicable security, conduct, licensing and information protection requirements.

Review material evidence before publication, external transmission or inclusion in shared development records.

Do not expose credentials, unauthorized private content, confidential conduct information or sensitive vulnerability reproduction details.

Follow the authoritative Security Policy for actual or suspected vulnerabilities and applicable confidential security evidence.

Follow the authoritative Code of Conduct for confidential conduct information and associated records.

Use appropriately sanitized summaries in public development records where public reporting is authorized and appropriate.

Preserve sufficient confidential supporting evidence through the applicable authorized channels.

Do not assume that ordinary development traceability requirements authorize publication of protected information.

Do not commit generated reports, local verification artifacts or other excluded resources.

Preserve material decisions, results, limitations and dispositions through approved durable development records.

Assess the implications of temporary, expiring or inaccessible supporting evidence where continued evidence availability is important.

Do not introduce a universal requirement to retain every execution log, diagnostic trace, screenshot or intermediate verification artifact.

Establish specific retention periods, storage mechanisms, automated artifact collection and access controls through their applicable separately approved decisions.

### Human and AI Evidence Integrity

Apply equivalent substantive evidence requirements regardless of whether verification activities are performed by a human contributor, an AI-assisted contributor, an authorized AI agent or an approved automated mechanism.

Distinguish actual execution and observations from generated explanations, predicted behavior and inferred outcomes.

Identify material AI involvement and applicable capabilities or limitations according to the Contributor Policy.

Do not fabricate verification commands, execution results, runtime information, repository state, native records, test counts, coverage measurements or approval evidence.

Do not represent a tool's ability to inspect source resources as an ability to execute or operationally verify those resources.

Where required verification exceeds available capabilities or authorization, disclose the limitation and obtain its applicable disposition.

Do not represent a contributor as having performed, reviewed or approved verification where that activity has not been established.

Preserve applicable independent verification and human oversight requirements.

Apply the detailed human and AI testing accountability requirements established in these standards.

### Verification Evidence Review and Maintenance

Review verification evidence according to the applicable requirements, deliverable, material risks and development stage.

Assess whether:

- The intended verification objective is identifiable.
- Expected properties are independently justified.
- The actual verification subject and conditions are established.
- Applicable verification activities were performed.
- Observations and supporting evidence are sufficient.
- Actual verification classifications are accurately applied.
- Product, test, infrastructure and environment findings remain distinguishable.
- Relevant failures and reproduction conditions are preserved.
- Applicable independent verification is established.
- Material limitations and exceptions are accurately recorded.
- Acceptance assessments remain supported by applicable evidence.
- Confidential and unauthorized information remains protected.

Review affected evidence when implementation, requirements, verification resources, execution environments or applicable dispositions materially change.

Correct inaccurate or misleading verification records through authorized development procedures.

Preserve valid historical verification results and identify evidence that has become obsolete or invalidated.

Do not rewrite historical results to conceal unsuccessful verification or make earlier evidence appear consistent with subsequently changed requirements.

Do not claim successful development completion while required verification remains unresolved except where an applicable authorized exception and formal reconciliation establish the permitted disposition.

Preserve the authoritative completion, maintainer approval and issue closure requirements.

Follow applicable verification, reporting, maintenance, security and development authorization requirements.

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
