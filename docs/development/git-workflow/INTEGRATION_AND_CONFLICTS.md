# Git and Pull Request Workflow — Integration and Conflicts

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Merge Authority and Integration Strategy](#merge-authority-and-integration-strategy)
  - [Integration Principles](#integration-principles)
  - [Approved Integration Strategy](#approved-integration-strategy)
  - [Integration Commit Messages](#integration-commit-messages)
  - [Integration Authority](#integration-authority)
  - [Integration Readiness](#integration-readiness)
  - [Revision-Bound Integration](#revision-bound-integration)
  - [Controlled Privileged Integration](#controlled-privileged-integration)
  - [Automatic Integration](#automatic-integration)
  - [Integration Execution and Failure Handling](#integration-execution-and-failure-handling)
  - [Post-Integration Verification](#post-integration-verification)
  - [Integration Evidence and Issue Completion](#integration-evidence-and-issue-completion)
  - [Integration Procedure Maintenance](#integration-procedure-maintenance)
- [Conflict Resolution and Rejected Changes](#conflict-resolution-and-rejected-changes)
  - [Conflict Resolution Principles](#conflict-resolution-principles)
  - [Conflict Assessment](#conflict-assessment)
  - [Requirements-Based Conflict Resolution](#requirements-based-conflict-resolution)
  - [Technical Conflict Resolution](#technical-conflict-resolution)
  - [Conflict Resolution Verification](#conflict-resolution-verification)
  - [Unsuccessful or Interrupted Conflict Resolution](#unsuccessful-or-interrupted-conflict-resolution)
  - [Corrective Development Before Integration](#corrective-development-before-integration)
  - [Rejected Contributions](#rejected-contributions)
  - [Corrective Changes Following Integration](#corrective-changes-following-integration)
  - [Revert Requirements](#revert-requirements)
  - [Corrective Development and Issue Disposition](#corrective-development-and-issue-disposition)
  - [Security and Exceptional Repository Recovery](#security-and-exceptional-repository-recovery)
  - [Corrective Integration and Verification](#corrective-integration-and-verification)
  - [Conflict and Corrective Development Maintenance](#conflict-and-corrective-development-maintenance)

## Merge Authority and Integration Strategy

### Integration Principles

Integrate applicable version-controlled development changes through the approved pull request workflow.

Preserve the authoritative integration branch, approved development scope, contribution attribution, review evidence, verification evidence and applicable repository protections.

Apply equivalent substantive integration requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Maintain a linear authoritative integration history.

Do not use ordinary integration procedures to rewrite existing authoritative history, circumvent applicable safeguards or introduce unapproved changes.

Integration does not independently establish issue completion, official release availability or authorization to activate subsequent development.

### Approved Integration Strategy

Use squash merging as the approved ordinary pull request integration strategy.

Consolidate the applicable approved pull request changes into one integration commit on the intended authoritative integration branch.

Preserve meaningful development evidence through the applicable issue, pull request, review, verification and repository records.

Do not require preservation of every original working branch commit in the authoritative integration branch's ancestry.

Do not establish one integration commit per development issue as an absolute requirement where multiple independently reviewable pull requests are justified and authorized.

Do not use ordinary merge commits or rebase merging under the current approved integration strategy.

Introduce alternative integration strategies only through demonstrated need, applicable evaluation and explicit maintainer approval.

Assess the consequences of alternative strategies for repository history, review evidence, attribution, verification, contribution traceability and applicable protections.

Distinguish integration strategy requirements from permitted working branch synchronization techniques.

Maintain applicable native repository merge settings and protections consistently with the approved integration strategy.

### Integration Commit Messages

Use clear and meaningful integration commit messages according to the approved commit conventions and actual integrated changes.

Prefer the approved pull request title as the principal integration commit subject.

Permit applicable native pull request number annotations and platform-generated formatting that preserve the meaning and traceability of the integration message.

Provide a concise explanatory body appropriate to the integrated changes.

Include a direct non-closing reference to the applicable development issue.

Preserve additional materially relevant issue references and applicable contribution attribution.

Do not automatically reproduce complete pull request descriptions, verification reports, administrative checklists or every working branch commit message in the integration commit.

Review the proposed integration message before performing the authorized merge.

Do not represent separate configuration activities, outstanding verification, planned deliverables or issue completion as established solely through the integration commit message.

### Integration Authority

The maintainer retains final authority over integration of contributions into the canonical project.

Obtain explicit maintainer approval of the identified proposed revision and separate explicit merge authorization before integration.

An authorized contributor may execute the approved merge where applicable repository permissions, development authorization, governance requirements and integration prerequisites are satisfied.

AI contributors may recommend integration, prepare applicable evidence, perform authorized merge operations and independently verify resulting repository state.

AI contributors must not independently grant contribution approval, determine final contribution acceptance or authorize integration.

Native merge eligibility, repository permissions, successful automated checks and prior implementation or pull request creation authorization do not independently authorize integration.

Follow the approved revision-specific approval and reapproval requirements.

### Integration Readiness

Before integration, establish the actual repository, pull request identity, current proposed head revision, intended integration target, relevant integration baseline and approved development scope.

Verify that the pull request remains open, is not in draft status and is appropriate for the intended integration.

Verify that the current proposed head is the explicitly approved revision.

Assess current integration conditions and applicable dependencies.

Establish that applicable review, verification, approval and repository protection requirements have been satisfied or formally reconciled.

Verify that material findings, outstanding requirements and applicable limitations have received appropriate dispositions.

Assess the applicable retirement prerequisites for the working branch before performing integration that may automatically delete it.

Verify the intended integration strategy, proposed integration commit message, applicable contribution attribution and non-closing issue references.

Confirm applicable explicit merge authorization.

Do not integrate while unresolved requirements, material discrepancies, invalidated approval, insufficient required evidence or unauthorized conditions prevent integration.

### Revision-Bound Integration

Preserve the relationship between the reviewed and approved contribution and the actual changes submitted for integration.

Independently establish the current pull request head and relevant target state before performing the authorized merge.

Use an expected-head revision condition where the applicable integration mechanism supports it.

Do not omit an available revision-matching safeguard merely for convenience.

Where the applicable integration mechanism does not support an expected-head condition, establish the approved revision immediately before integration and assess the resulting verification limitations and concurrent-change risks.

Do not proceed where the integrity of the approved contribution cannot be sufficiently established.

Stop affected integration activities when the proposed head no longer matches the approved revision.

Assess material changes to the integration baseline, target, dependencies, requirements and applicable verification conditions.

Obtain renewed review, verification, approval and integration authorization according to the approved revision and evidence applicability requirements.

Do not interpret an expected-head revision condition as independently establishing unchanged integration baseline conditions or correctness of the resulting integrated state.

### Controlled Privileged Integration

Use native privileged integration capabilities only according to expressly approved governance, repository protection and integration procedures or applicable explicitly approved exceptions.

Preserve the applicable ordinary contributor and sole-maintainer review requirements.

Do not interpret the sole-maintainer review pathway as unrestricted authority to bypass repository protections.

Verify applicable eligibility, authorized actors, rule scope, review evidence, verification results and integration authorization before performing an approved privileged operation.

Do not use privileged integration capabilities to circumvent unrelated safeguards, integrate unapproved changes or avoid applicable review and verification requirements.

Do not directly update protected integration branches through an alternative privileged mechanism merely because an ordinary pull request cannot currently be merged.

Record the applicable privileged integration procedure and actual operation where used.

Independently verify applicable native evidence and disclose unavailable evidence accurately.

Do not infer use of a privileged mechanism solely from the existence of a successful native merge event.

Follow the specifically approved repository configuration and safeguard requirements.

### Automatic Integration

Do not enable automatic pull request merging or establish automatic contribution integration procedures without demonstrated need and explicit maintainer approval.

Do not establish merge queues or alternative queued integration arrangements without applicable evaluation and approval.

Preserve distinct responsibilities for automated verification, contributor review, maintainer approval and integration authorization.

Successful automated verification does not independently authorize integration.

Assess revision-specific approval, concurrent development, applicable repository protections and verification conditions before introducing alternative integration mechanisms.

Automatic retirement of eligible successfully merged working branches remains governed by the approved branch lifecycle requirements.

### Integration Execution and Failure Handling

Perform authorized integration through the approved pull request mechanism using the approved integration strategy.

Use the applicable authorized development identity and repository access.

Preserve approved repository safeguards, development scope and contribution attribution.

Identify and report failed, rejected, interrupted or uncertain integration operations.

Do not repeatedly attempt an unsuccessful integration without assessing the actual failure, current repository state and applicable authorization.

Where an integration outcome is uncertain, independently retrieve the actual pull request and repository state before considering another operation.

Do not infer successful integration solely from a requested operation, generated response or anticipated outcome.

Do not remove or weaken repository protections, rewrite history, modify unrelated work or change the approved integration strategy to force successful integration.

Follow the applicable conflict resolution, corrective development, approval and exception requirements.

### Post-Integration Verification

Independently verify the actual resulting repository state following integration.

Establish the actual merged pull request, integration target, resulting integrated revision and applicable integration history.

Verify that the approved proposed changes were incorporated into the intended authoritative integration state.

Assess the resulting integration commit, applicable parent history, change scope, contribution attribution and development references.

Verify preservation of applicable unrelated changes, repository resources, protected references and governing safeguards.

Select verification methods appropriate to the actual integration strategy and integration baseline.

Use exact tree comparisons where equivalent complete repository trees are an applicable expected property.

Where legitimate integration conditions produce different complete trees, verify the approved change set and preservation of unrelated authorized changes through appropriate evidence.

Do not rely exclusively on original working branch commit ancestry where squash integration does not preserve that ancestry.

Assess the applicability of prior review and verification evidence to the integrated state.

Repeat or supplement applicable verification where necessary to establish required properties.

Verify applicable working branch retirement and relevant issue state according to the approved branch lifecycle and issue management requirements.

Distinguish verification of integrated version-controlled changes from verification of separate native configuration changes.

### Integration Evidence and Issue Completion

Preserve significant integration results, resulting revision references, applicable privileged operation evidence, verification results and material limitations through designated authoritative development records.

Use existing pull request, issue and repository evidence rather than unnecessarily duplicate complete records.

Distinguish approved, merged, verified and completed development states.

Report unexpected changes, unresolved verification, integration discrepancies and applicable corrective requirements.

Preserve the authoritative verification classifications and approved exception requirements.

Do not use closing keywords, native associations or automatic integration consequences to circumvent separate issue closure authorization.

Reassess applicable acceptance criteria and the Definition of Done following integration.

Obtain explicit maintainer authorization before closing the associated development issue.

Do not activate subsequent development solely because integration or issue closure has occurred.

### Integration Procedure Maintenance

Maintain approved integration procedures, repository settings, applicable protections, contributor instructions and operational templates through authorized amendment and verification processes.

Reassess integration requirements when material changes affect contributor arrangements, development topology, repository protections, verification capabilities, release responsibilities or integration risks.

Preserve the approved historical references and unrelated repository settings.

Do not introduce additional merge automation, release automation, development dependencies or competing integration mechanisms without demonstrated need and explicit maintainer approval.

## Conflict Resolution and Rejected Changes

### Conflict Resolution Principles

Resolve development conflicts according to applicable approved requirements, actual proposed changes, development authorization, repository integrity and preservation responsibilities.

Apply equivalent substantive conflict resolution requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Distinguish textual and structural repository conflicts from semantic, architectural, requirements, verification, scope, dependency and configuration conflicts.

Do not interpret the absence of native Git merge conflicts as establishing correctness, requirements conformity or sufficient integration readiness.

Preserve valid approved changes, applicable contribution attribution, unrelated work, governing requirements and development evidence.

Follow the approved branch lifecycle, contribution review, revision, integration and maintainer authorization requirements.

### Conflict Assessment

Before resolving a material development conflict, establish the affected repository resources, actual revisions, development relationships and relevant approved requirements.

Assess the purposes and consequences of the conflicting changes.

Inspect the relevant common baseline, affected versions, applicable requirements and surrounding responsibilities where necessary to establish the intended resolution.

Identify unfinished work, unrelated changes, dependencies, previously established verification evidence and other applicable preservation responsibilities.

Distinguish conflicts that can be resolved within existing development authorization from conflicts requiring significant maintainer decisions.

Do not assume that a conflict can be correctly resolved solely by selecting one of the conflicting versions.

### Requirements-Based Conflict Resolution

Resolve conflicts according to applicable authoritative requirements, approved decisions, explicit supersession and the actual intended development responsibilities.

Do not infer governing precedence solely from branch identity, commit recency, contributor identity, implementation mechanism or the origin of generated content.

Preserve the approved meaning and behavior of affected resources.

Do not silently discard valid approved changes, unrelated work, applicable verification resources or governing requirements to obtain a conflict-free repository state.

Where the applicable authoritative requirements establish a clear resolution, perform routine corrective work within authorized development scope.

Where a conflict reveals material ambiguity, inconsistent authority, incompatible requirements, significant technical trade-offs or the need to change approved scope, obtain applicable maintainer resolution before proceeding with affected activities.

Follow the approved decision-recording and scope amendment requirements.

### Technical Conflict Resolution

Use appropriate Git or repository collaboration mechanisms to resolve applicable technical conflicts within authorized development arrangements.

Prefer working branch synchronization and corrective techniques that preserve established published commit identities and unrelated work.

Assess the actual effects of conflict resolution mechanisms before applying them.

Use whole-file replacement, conflict-side selection, automated resolution or other potentially destructive techniques only where their effects are understood and the resulting changes conform to applicable approved requirements.

Do not apply indiscriminate conflict resolution policies that favor one branch or contributor regardless of applicable requirements.

Preserve relevant uncommitted changes, unpushed commits, existing branches and other development resources before performing operations that could overwrite or discard them.

Resolve ordinary integration conflicts through the applicable working branch or another expressly approved development arrangement.

Do not directly modify protected integration branches, rewrite established history, force-update references or weaken repository protections merely to resolve ordinary development conflicts.

Follow the approved history-rewriting and destructive-operation requirements.

Where a conflict cannot be safely resolved within available authorization, capabilities or evidence, stop the affected operation and report the limitation.

### Conflict Resolution Verification

Independently verify the actual resulting state following applicable conflict resolution.

Establish that the intended resolution has been incorporated into the correct development resource and revision.

Verify that unresolved conflict state, unintended conflict markers and other applicable incomplete-operation conditions do not remain.

Assess preservation of approved requirements, valid conflicting changes, unrelated work, contribution attribution, dependencies and verification resources.

Review semantic and behavioral consequences rather than assess resolution solely through native Git status or merge eligibility.

Perform applicable implementation, documentation, configuration and verification checks according to the affected requirements.

Reassess previously established review, approval and verification evidence.

Repeat or supplement affected verification where required.

Obtain renewed approval and integration authorization when applicable under the approved revision and reapproval requirements.

Preserve significant conflict findings, resolutions, verification results and outstanding limitations in the applicable development records.

### Unsuccessful or Interrupted Conflict Resolution

Identify and report unsuccessful, interrupted or uncertain conflict resolution operations.

Establish the actual repository and working environment state before attempting further corrective operations.

Do not repeatedly apply conflicting changes or destructive recovery operations without understanding the actual resulting conditions.

Where an operation must be abandoned, use an appropriate authorized recovery procedure that preserves relevant existing work and repository integrity.

Do not assume that aborting, resetting, restoring or repeating an operation will automatically preserve all previous local or remote changes.

Independently verify applicable recovery outcomes.

Obtain additional authorization where recovery requires destructive operations, history rewriting, material scope changes or protected repository modifications.

### Corrective Development Before Integration

Correct unsuitable or incomplete proposed changes within applicable authorized development scope.

Assess whether correction should preserve the existing implementation, replace affected resources, establish a replacement working branch or use another approved development arrangement.

Prefer retaining valid work, meaningful review history, contribution attribution and applicable traceability.

Do not discard a complete proposed contribution solely because a limited correction is required.

Do not retain unsuitable changes solely to preserve previous implementation effort.

Obtain applicable approval before materially changing approved requirements, architecture, scope, dependencies or development arrangements.

Follow the approved commit, branch maintenance, contribution revision and review requirements.

Review corrective changes and independently establish applicable verification evidence.

Do not transfer previous approval automatically to materially revised or replacement contributions.

### Rejected Contributions

The maintainer retains authority over rejection and applicable disposition of proposed contributions.

Distinguish rejection of an implementation or pull request from rejection or cancellation of its underlying development objective.

Preserve appropriate contribution attribution, material review findings, rejection rationale, approved decisions and applicable verification evidence.

Close a rejected pull request without integration only through the applicable authorized disposition procedure.

Do not automatically delete unintegrated working branches or discard unfinished work solely because a contribution has been rejected.

Assess applicable preservation requirements, dependent work, recovery needs and branch retirement authorization.

Follow the approved branch lifecycle and contribution disposition requirements.

Where the underlying development work remains accepted, assess applicable corrective development or replacement arrangements.

Obtain applicable implementation, pull request creation and integration authorization for subsequent development activities.

Do not establish automatic issue closure, cancellation or rejection as a consequence of closing an unmerged pull request.

### Corrective Changes Following Integration

Correct unsuitable, incomplete or defective integrated changes through the applicable authorized development and integration workflow.

Assess the actual integrated revision, identified concern, applicable requirements, material risks, affected dependencies and subsequent development changes.

Distinguish corrective development of existing accepted work, investigation of newly reported defects, reopening of invalid prior completion and separately authorized requirements changes.

Prefer forward corrective changes where they appropriately resolve the identified problem while preserving valid integrated functionality.

Use a revert where reversing identified earlier changes is the safer or more proportionate authorized corrective approach.

Select the corrective approach according to actual requirements, risk, feasibility, preservation responsibilities and maintainer authorization.

Do not modify established authoritative history merely to remove evidence of an earlier unsuitable contribution.

### Revert Requirements

Use reverts to record authorized corrective changes that reverse the applicable effects of identified earlier changes while preserving established repository history.

Establish the actual integration commit or other applicable change being reverted.

Assess whether complete reversal, partial corrective reversal or another development approach is appropriate.

Identify applicable subsequent changes, dependent functionality, governing requirements, compatibility consequences, verification resources and documentation responsibilities.

Do not assume that reverting an earlier commit automatically restores a previously valid repository state or resolves every resulting defect.

Preserve unrelated authorized changes and applicable subsequent development responsibilities.

Use the approved working branch, commit, development traceability, contribution review and integration conventions.

Use the applicable `revert` commit type for an ordinary commit principally reversing an identified earlier change.

Identify the reverted change, applicable corrective rationale and development issue association.

Native revert functionality may be used where it conforms to the applicable approved workflow and authorization requirements.

Do not use native revert functionality to circumvent working branch requirements, separate pull request creation authorization, review, verification or integration authority.

Do not use repository reset, force-update or established history rewriting as the ordinary method of reversing integrated changes.

Independently verify the actual corrective changes and applicable resulting behavior before representing the corrective work as complete.

### Corrective Development and Issue Disposition

Assess the development issue associated with corrective or reverted changes according to the actual circumstances and approved Issue Management requirements.

Where the original development issue remains open, assess whether the applicable correction remains within its approved scope or requires formal reconciliation.

Where prior completion is determined to have been invalid, evaluate applicable reopening requirements.

Prefer a new Bug Report for a later regression according to Issue Management.

Establish separately authorized development work where the corrective objective represents a new requirement, independent improvement or other materially different scope.

Do not automatically reopen, close, cancel or reclassify an issue solely because an associated contribution has been rejected, corrected or reverted.

Assess affected prerequisites, dependent work, parent objectives, acceptance criteria and previously established verification evidence.

Obtain applicable maintainer authorization before modifying development dispositions, requirements, relationships or completion tracking.

Preserve historical development evidence and identify material invalidation or supersession accurately.

### Security and Exceptional Repository Recovery

Follow the Security Policy for suspected vulnerabilities, credential exposure, unauthorized disclosure, repository compromise and other applicable security incidents.

Use applicable confidential reporting, investigation, corrective development and evidence arrangements.

Do not disclose confidential vulnerability details, exposed credentials or other sensitive information through ordinary public conflict resolution or corrective development records.

Do not represent removal or reversal of sensitive content from the current repository state as independently establishing containment or remediation of historical disclosure.

Apply the applicable credential invalidation, exposure assessment, containment and recovery requirements.

Exceptional repository recovery operations, history rewriting and protected reference modifications require separate explicit maintainer authorization and applicable safeguards.

Do not infer emergency or recovery authority solely from the urgency or severity of an identified problem.

Preserve applicable repository integrity, unrelated legitimate work, confidential evidence and verification requirements.

### Corrective Integration and Verification

Apply the approved contribution review, revision-specific approval, integration readiness and merge authorization requirements to corrective and revert contributions.

Do not treat a corrective purpose or revert operation as independently authorizing integration.

Assess the actual corrective changes and their effects on approved requirements, retained functionality, affected dependencies and relevant verification evidence.

Perform applicable negative-path, regression, compatibility, documentation, security and other verification according to the actual corrective responsibilities.

Independently verify the resulting integrated state and preservation of applicable unrelated changes.

Reassess affected development evidence and completion requirements.

Report material unresolved consequences, limitations and approved exceptions accurately.

Preserve separate issue closure and subsequent development activation authorization.

### Conflict and Corrective Development Maintenance

Maintain applicable conflict resolution, rejected-change and corrective integration requirements through approved documentation and configuration amendment procedures.

Use existing development records to preserve significant decisions, material findings, actual corrective actions and verification results.

Avoid unnecessary duplicate conflict registers, corrective development inventories and separate administrative records.

Reassess these procedures when material changes affect repository topology, integration mechanisms, development responsibilities, security requirements or recovery capabilities.

Do not introduce additional automated conflict resolution, revert, rollback or repository recovery mechanisms without demonstrated need, applicable evaluation and explicit maintainer approval.

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
