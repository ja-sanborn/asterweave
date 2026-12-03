# Git and Pull Request Workflow — Contribution Review and Approval

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Contribution Review](#contribution-review)
  - [Review Principles](#review-principles)
  - [Applicable Review Requirements](#applicable-review-requirements)
  - [Review Subject and Preparation](#review-subject-and-preparation)
  - [Contributor Self-Review](#contributor-self-review)
  - [Review Responsibilities and Authority](#review-responsibilities-and-authority)
  - [Proportionate Review](#proportionate-review)
  - [Common Contribution Review Considerations](#common-contribution-review-considerations)
  - [Implementation Review](#implementation-review)
  - [Documentation Review](#documentation-review)
  - [Verification Resource and Evidence Review](#verification-resource-and-evidence-review)
  - [Configuration and Infrastructure Review](#configuration-and-infrastructure-review)
  - [Review Findings](#review-findings)
  - [Review Finding Disposition](#review-finding-disposition)
  - [AI-Assisted Review](#ai-assisted-review)
  - [Review Communication](#review-communication)
  - [Revision-Specific Review Evidence](#revision-specific-review-evidence)
  - [Review Evidence and Completion](#review-evidence-and-completion)
  - [Review Procedure Maintenance](#review-procedure-maintenance)
- [Contribution Approval, Rejection and Revision](#contribution-approval-rejection-and-revision)
  - [Contribution Disposition Principles](#contribution-disposition-principles)
  - [Maintainer Contribution Approval](#maintainer-contribution-approval)
  - [Approval and Integration Authorization](#approval-and-integration-authorization)
  - [Requests for Changes](#requests-for-changes)
  - [Corrective Development and Revision](#corrective-development-and-revision)
  - [Approval Validity and Invalidation](#approval-validity-and-invalidation)
  - [Re-Review and Reapproval](#re-review-and-reapproval)
  - [Review Conversation Resolution](#review-conversation-resolution)
  - [Native Review Dismissal](#native-review-dismissal)
  - [Deferred and Suspended Contributions](#deferred-and-suspended-contributions)
  - [Rejection and Withdrawal](#rejection-and-withdrawal)
  - [Replacement Contributions and Reopening](#replacement-contributions-and-reopening)
  - [Disposition Evidence and Verification](#disposition-evidence-and-verification)
  - [Approval and Revision Procedure Maintenance](#approval-and-revision-procedure-maintenance)
- [Code Ownership and Reviewer Assignment](#code-ownership-and-reviewer-assignment)
  - [Ownership and Review Responsibilities](#ownership-and-review-responsibilities)
  - [Current Code Ownership Arrangement](#current-code-ownership-arrangement)
  - [Reviewer Selection and Eligibility](#reviewer-selection-and-eligibility)
  - [Reviewer Requests and Assignment](#reviewer-requests-and-assignment)
  - [Reviewer Availability and Changes](#reviewer-availability-and-changes)
  - [Specialist and Community Review](#specialist-and-community-review)
  - [AI-Assisted Review and Reviewer Roles](#ai-assisted-review-and-reviewer-roles)
  - [Formal Code Ownership Reassessment](#formal-code-ownership-reassessment)
  - [Future Code Ownership Requirements](#future-code-ownership-requirements)
  - [Code Ownership and Reviewer Assignment Verification](#code-ownership-and-reviewer-assignment-verification)
  - [Code Ownership and Reviewer Assignment Maintenance](#code-ownership-and-reviewer-assignment-maintenance)

## Contribution Review

### Review Principles

Perform meaningful contribution review for applicable proposed repository changes before integration.

Apply equivalent substantive review requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Evaluate actual proposed changes, applicable approved requirements, governing standards, material development consequences and available verification evidence.

Apply the approved ordinary contributor or sole-maintainer review pathway according to the applicable governance requirements.

Preserve actual maintainer review, applicable independent verification, contribution acceptance authority and separate integration authorization.

Do not represent successful implementation, template completion, automated checks, contributor identity, native review state or AI-generated assessments as independently establishing sufficient contribution review.

### Applicable Review Requirements

Apply the authoritative project standards and applicable approved requirements according to their respective responsibilities and scope.

Apply the Coding Standards to applicable implementation review.

Apply the Documentation Standards to applicable documentation review, authority, accuracy, presentation, reference integrity and maintenance responsibilities.

Apply the Testing Standards and Testing Standards — Test Resources, Execution and Accountability to applicable verification resources, methods, execution, evidence and contributor accountability.

Apply Issue Management and the Definition of Done to applicable development scope, acceptance criteria, verification, reporting, exception and completion responsibilities.

Apply the Contributor Policy, Security Policy, Code of Conduct, applicable licensing obligations and other governing project requirements.

Do not establish competing interpretations of authoritative requirements through ordinary contribution review.

Resolve material conflicts, ambiguities and proposed requirements changes through the applicable maintainer authorization and decision-recording procedures.

### Review Subject and Preparation

Establish the actual subject of contribution review.

Identify the applicable pull request, proposed head revision, integration target, relevant integration baseline, approved development scope and applicable governing requirements.

Review the actual proposed changes rather than rely solely on contributor summaries, generated explanations, filenames, commit messages or previously observed repository state.

Assess relevant surrounding implementation, documentation, dependencies, interfaces and other affected resources where necessary to understand the proposed changes.

Identify applicable verification evidence and its relationship to the reviewed changes.

Assess whether the contribution is sufficiently prepared for meaningful review.

Identify missing information, incomplete development, unresolved discrepancies and applicable review limitations.

Do not interpret readiness for review as establishing contribution acceptance or integration readiness.

### Contributor Self-Review

Contributors must perform meaningful self-review of their proposed changes.

Review the actual change set for approved scope, applicable requirements, correctness, maintainability, verification sufficiency, documentation impacts, licensing, attribution, security and preservation of unrelated resources.

Identify material deficiencies, unresolved findings and limitations before requesting formal contribution review.

Correct applicable problems within authorized scope.

Report outstanding conditions accurately.

Contributor self-review does not independently establish independent human review, maintainer acceptance or satisfaction of applicable independent verification requirements.

### Review Responsibilities and Authority

Perform review activities according to applicable contributor responsibilities, qualifications, authorization and the approved governance pathway.

Designated reviewers may evaluate proposed changes, identify findings, request applicable clarification and recommend corrective dispositions within their authorized responsibilities.

The maintainer retains final authority over contribution acceptance, significant requirements and scope decisions, applicable exceptions and integration authorization.

AI contributors may perform authorized review, assess evidence, identify findings and recommend dispositions.

AI contributors must not independently grant maintainer approval, determine final contribution acceptance or authorize integration.

Distinguish contributor self-review, independent verification, independent human review, maintainer review, native approving reviews and contribution approval.

Do not infer personnel independence solely from the use of separate tools, AI agents, conversations or review records.

### Proportionate Review

Match review depth and supporting evidence to the nature, scope, complexity, dependencies, consequences and material risks of the proposed contribution.

Apply all mandatory requirements relevant to the proposed changes.

Do not impose unnecessary universal detailed review checklists, repeated administrative records or separate review workflows where the authoritative standards and existing contribution mechanisms provide sufficient accountability.

Assess additional review requirements where changes affect material security, integrity, architecture, compatibility, verification, repository protection or governance responsibilities.

Obtain applicable maintainer resolution where additional independent human, specialist or risk-specific review requirements are necessary.

Do not waive applicable review requirements solely because qualified reviewers, verification resources or convenient execution mechanisms are unavailable.

Apply the approved governance, exception and reconciliation requirements.

### Common Contribution Review Considerations

Evaluate the following matters according to their applicability:

- Approved development scope, authorization and applicable requirements.
- Completeness and coherence of the proposed changes.
- Correctness, maintainability and material engineering consequences.
- Applicable architectural, contract, interface and compatibility requirements.
- Meaningful verification and sufficiency of supporting evidence.
- Documentation, contributor instructions and verification resource maintenance.
- Repository integrity, unrelated work and applicable dependencies.
- Security, information protection and relevant trust boundaries.
- Licensing, attribution, provenance and contribution accountability.
- Material limitations, unresolved findings and approved exceptions.

Select additional review considerations according to the applicable authoritative requirements and actual change responsibilities.

Do not treat these common considerations as a substitute for the detailed applicable standards.

### Implementation Review

Review source code and other implementation resources according to the Coding Standards and applicable approved technical requirements.

Evaluate actual behavior, architectural conformity, module responsibilities, interface contracts, state ownership, dependency direction, mutation, failure behavior, resource use, defensive coding, documentation and maintainability where applicable.

Assess meaningful implementation consequences rather than evaluate conformity solely through source appearance, numerical metrics or superficial stylistic preferences.

Review relevant callers, collaborators and affected responsibilities where necessary to understand the proposed changes.

Assess applicable verification resources and evidence against the actual approved behavior and requirements.

Do not impose unapproved architectural changes, implementation mechanisms or additional technical requirements through ordinary review findings.

### Documentation Review

Review documentation changes according to the Documentation Standards and applicable approved requirements.

Assess preservation and completeness of approved requirements, factual and technical accuracy, authority, consistency, organization, requirement terminology, readability, audience suitability, reference integrity and maintainability.

Review applicable rendered presentation, navigation, technical examples and operational instructions.

Distinguish ordinary editorial changes from material amendments to approved requirements.

Identify unauthorized substantive changes, missing approved requirements, conflicting authority, unsupported claims and other material documentation findings.

Do not treat documentation-only changes as exempt from applicable review, verification, authorization or integration requirements.

Do not impose executable product verification requirements where they are genuinely inapplicable to the documentation change.

### Verification Resource and Evidence Review

Review applicable tests, supporting verification resources, execution arrangements and evidence according to the Testing Standards.

Assess whether the verification objectives correspond to applicable approved requirements and whether the actual methods, expected results and supporting evidence meaningfully establish those objectives.

Review applicable coverage, negative conditions, boundary conditions, regression protection, determinism, isolation, reliability, security, resource ownership and execution integrity.

Distinguish verification of the implementation from evaluation of the verification resources themselves.

Do not infer meaningful verification solely from successful test execution, favorable coverage measurements or generated test descriptions.

Identify material gaps, ineffective assertions, unsupported expected results, unavailable execution and misleading verification claims.

Preserve the authoritative verification classifications and applicable exception requirements.

### Configuration and Infrastructure Review

Review applicable configuration, infrastructure and supporting operational resources according to their approved responsibilities and governing requirements.

Assess intended and actual configuration behavior, authorization, effective protections, compatibility, dependencies, security, execution conditions and preservation of unrelated settings.

Distinguish configuration source inspection, native configuration evidence and actual operational verification.

Do not represent a successful configuration mutation or saved setting as independently establishing the required effective behavior.

Evaluate applicable privileged capabilities, automation, permissions and trust boundaries.

Do not introduce unapproved tooling, infrastructure, dependencies, configuration changes or security exceptions through ordinary review activities.

### Review Findings

Identify contribution review findings accurately according to applicable requirements and actual consequences.

Distinguish mandatory requirement failures, confirmed defects, material risks, unsupported claims, material ambiguities, recommended-practice deviations, permitted variations and optional improvements.

Assess potential findings against actual changes, applicable governing requirements and sufficient supporting evidence.

Identify relevant affected resources, revision or other applicable review subject, the governing requirement or engineering concern, available evidence and material consequences.

Provide sufficient context to support meaningful investigation, correction or disposition.

Do not represent an unsupported hypothesis as a confirmed defect.

Do not establish additional mandatory requirements solely through reviewer preferences.

Do not characterize a mandatory requirement failure, confirmed material defect or unresolved significant risk as an optional suggestion merely to permit integration or completion.

Do not require unrelated improvements or normalization of permitted variations as a condition of accepting otherwise conforming authorized work.

### Review Finding Disposition

Assess review findings according to their actual effects on applicable requirements, approved scope, correctness, verification sufficiency, security, integrity and integration readiness.

Resolve findings that prevent satisfaction of applicable requirements or leave unacceptable material risks unresolved.

Correct applicable findings within authorized development scope.

Obtain maintainer resolution for material ambiguities, requirement conflicts, significant scope changes, proposed exceptions and other dispositions requiring approval.

Distinguish findings that prevent integration from recommendations and optional improvements that do not independently prevent integration.

Preserve justified deviations from applicable recommended practices according to the governing standards.

Raise unrelated defects, independent improvements, missing prerequisites and proposed scope expansion through the applicable Issue Management and authorization procedures.

Do not silently defer mandatory corrections or weaken requirements to achieve contribution acceptance.

Preserve significant findings, their approved dispositions, applicable evidence and unresolved limitations.

Follow the approved contribution approval, rejection and revision procedures.

### AI-Assisted Review

Use AI-assisted review where it provides meaningful assistance with understanding changes, identifying potential defects, evaluating applicable requirements, assessing verification evidence or identifying material risks and inconsistencies.

Assess generated findings and recommendations against actual implementation, documentation, approved requirements and supporting evidence.

Distinguish potential findings, confirmed findings and unresolved uncertainty.

Do not represent AI-generated findings as confirmed defects without appropriate supporting evidence.

Do not treat the absence of AI-generated findings, agreement between AI reviewers or generation of favorable assessments as proof of correctness or sufficient verification.

Assess proposed corrective changes for applicable scope, authorization, correctness, maintainability and material consequences.

Apply the existing Testing Standards, Contributor Policy and applicable human oversight requirements.

Preserve actual maintainer review and approval authority.

Disclose material AI involvement and review limitations through applicable development records.

Do not establish additional mandatory AI reviewer roles, automated approving-review mechanisms or AI-specific review infrastructure without demonstrated need and explicit approval.

### Review Communication

Conduct contribution review constructively and respectfully.

Focus review communication on the proposed changes, applicable requirements, actual evidence, material consequences and appropriate corrective considerations.

Distinguish mandatory findings from recommendations, permitted alternatives and reviewer preferences.

Provide sufficient explanation for material requested changes.

Preserve legitimate contributor autonomy within approved requirements and constraints.

Follow the Contributor Policy and Code of Conduct.

Protect confidential security, conduct, contributor and other sensitive information through applicable approved arrangements.

Do not disclose protected information in public review comments merely to explain a finding or provide supporting evidence.

### Revision-Specific Review Evidence

Preserve the applicable reviewed revision, relevant integration conditions and supporting review and verification evidence.

Assess changes to the proposed head, integration baseline, affected requirements, dependencies and verification conditions for their effects on previous review and approval evidence.

Review corrected or materially changed resources.

Repeat or supplement applicable verification where previous evidence no longer establishes the required properties.

Do not require unnecessary repetition of unaffected review or verification where its continuing applicability is established.

Do not treat native approval retention as sufficient evidence that previous review remains applicable.

Follow the approved approval invalidation, reapproval and integration requirements.

Preserve historical review and verification evidence without misrepresenting its applicability to subsequent revisions.

### Review Evidence and Completion

Maintain sufficient evidence of applicable contribution review, significant findings, dispositions, actual verification, material limitations and maintainer decisions.

Use existing pull request, issue, review and verification records according to their authoritative responsibilities.

Cross-reference relevant evidence rather than unnecessarily duplicate complete review reports or checklists.

Distinguish actual human review, AI-assisted assessment, independent verification, recorded participant confirmations, native review records and inferred conclusions.

Do not represent a completed review checklist as independently establishing successful review or contribution acceptance.

Independently verify applicable recorded review evidence.

Obtain applicable maintainer approval after required review and verification requirements have been satisfied or formally reconciled.

Contribution review completion does not independently authorize integration or issue closure.

### Review Procedure Maintenance

Maintain contribution review procedures, applicable templates and contributor instructions through approved amendment and verification processes.

Reassess review requirements when material changes affect contributor arrangements, technical responsibilities, repository protections, verification capabilities, integration strategies or applicable risks.

Preserve the authoritative responsibilities of the Coding Standards, Documentation Standards, Testing Standards and other governing project requirements.

Do not introduce competing technical review standards, universal finding severity systems, additional review tooling or mandatory automated review mechanisms without demonstrated need and explicit maintainer approval.

## Contribution Approval, Rejection and Revision

### Contribution Disposition Principles

Establish contribution dispositions according to the applicable approved development requirements, contribution review, verification evidence and maintainer authority.

Distinguish proposed changes, active review, requested changes, contribution approval, approval invalidation, deferral, rejection, withdrawal and actual integration.

Apply equivalent substantive disposition requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Use existing pull request, issue and review records to establish applicable contribution dispositions.

Do not establish additional issue statuses, labels, tracking mechanisms or competing development lifecycle requirements solely to represent contribution review dispositions.

Native pull request and review states provide evidence of platform activities. They do not independently establish project authorization, final contribution acceptance or development issue completion.

### Maintainer Contribution Approval

Obtain explicit maintainer approval of applicable proposed changes before integration.

Establish the actual reviewed pull request, approved head revision, applicable review pathway, supporting review and verification evidence, material finding dispositions and relevant limitations.

Obtain the applicable native approving reviews required by the approved governance pathway and repository configuration.

Preserve actual maintainer review and acceptance under both ordinary contributor and sole-maintainer review pathways.

Do not infer maintainer approval solely from native review state, successful automated checks, contributor identity, available repository permissions, prior implementation authorization or the absence of unresolved review comments.

Record maintainer approval directly or through accurate attribution of explicit maintainer statements according to the approved governance and development traceability requirements.

Independently verify the applicable recorded approval evidence.

Do not require unnecessary duplicate approval records where existing authoritative evidence establishes the applicable decision and approved revision.

### Approval and Integration Authorization

Distinguish contribution approval from authorization to integrate the approved changes.

Contribution approval establishes maintainer acceptance of the identified proposed changes.

Merge authorization establishes explicit permission to integrate those changes through the applicable approved integration procedure.

Obtain both applicable approval and separate explicit merge authorization before integration.

The maintainer may express these distinct decisions in the same communication where the applicable review, verification and integration prerequisites have been established.

Do not interpret contribution approval alone as merge authorization.

Do not interpret integration authorization as resolving missing applicable approval or review evidence.

Preserve the applicable approved revision and integration conditions when establishing authorization.

### Requests for Changes

Identify requested changes according to applicable contribution review findings, approved requirements and actual development consequences.

Distinguish mandatory corrections, material concerns, requests for clarification, recommendations, permitted variations and optional improvements.

Provide sufficient context and evidence to support appropriate contributor action.

Do not use requests for changes to independently establish unapproved requirements, architectural decisions, development scope or mandatory implementation mechanisms.

Resolve material ambiguities and disagreements through the applicable authoritative requirements and maintainer decision procedures.

A request for changes does not independently establish rejection of the proposed contribution or cancellation of its associated development issue.

### Corrective Development and Revision

Contributors may perform routine corrective changes within applicable authorized development scope.

Assess proposed corrections for conformity with approved requirements, material consequences, affected dependencies, verification responsibilities and existing development authorization.

Obtain explicit maintainer approval before materially changing approved requirements, architecture, scope, dependencies, verification obligations or other reserved decisions.

Prefer cohesive corrective commits that preserve established repository history and applicable development evidence.

Follow the approved branch lifecycle, commit organization and history integrity requirements.

Update applicable documentation, verification resources, pull request descriptions and development evidence when corrective changes affect their accuracy or applicability.

Independently verify the actual resulting revision and applicable corrective changes.

Reassess affected review and verification evidence and repeat or supplement required activities.

Do not represent correction of a reported finding as established solely because a corrective change was attempted.

### Approval Validity and Invalidation

Maintain contribution approval against the actual identified reviewed head revision and applicable integration conditions.

A change to the approved pull request head revision invalidates the previous project-level maintainer approval for subsequent integration of the changed revision.

Obtain renewed explicit maintainer approval of the current proposed revision before integration.

Do not allow contributors to independently extend previous approval to a different head revision solely because they consider the changes minor, corrective or behavior-preserving.

Assess changes to the integration baseline, pull request target, applicable requirements, development dependencies, verification conditions and other material integration circumstances.

Invalidate previous approval where such changes materially affect the reviewed contribution, its approved integration conditions or the sufficiency of its supporting evidence.

Obtain renewed approval where applicable native requirements invalidate an approving review or where the maintainer withdraws or materially amends an approval.

Distinguish changes to the proposed repository content and integration conditions from routine editorial maintenance of pull request descriptions and supplementary evidence records.

Routine metadata or documentation changes outside the proposed repository revision do not independently invalidate approval unless they materially affect its basis, scope or supporting evidence.

Do not treat native approval retention as establishing continued applicability of project-level maintainer approval.

Preserve historical approval evidence and identify where it no longer applies.

Do not reuse integration authorization for a different approved head revision or materially changed integration conditions without renewed applicable maintainer authorization.

### Re-Review and Reapproval

Assess the actual differences between the previously reviewed contribution and the current proposed revision or integration conditions.

Review changed resources and affected responsibilities according to the applicable contribution review requirements.

Repeat or supplement affected verification where previous evidence no longer establishes applicable requirements.

Reuse unaffected review and verification evidence where its continued applicability is established.

Do not require complete repetition of every prior review and verification activity solely because a new revision exists.

Resolve applicable material findings and limitations before renewed approval.

Obtain applicable renewed native approving-review evidence according to the approved governance pathway and repository configuration.

Obtain renewed explicit maintainer approval of the identified current revision.

Maintain sufficient evidence to establish the revised contribution, affected verification, applicable approval and renewed integration authorization.

### Review Conversation Resolution

Resolve applicable review conversations when their underlying concerns have been appropriately addressed or dispositioned.

Distinguish actual finding resolution from the native resolved state of a review conversation.

Preserve evidence of applicable corrections, clarifications, justified deviations, permitted variations, declined optional improvements and approved exceptions.

Do not mark a conversation resolved solely to satisfy a native integration requirement while its applicable material concern remains unresolved.

Contributors may perform routine conversation resolution within authorized review activities where the applicable disposition has been established.

Refer material disputes, requirement conflicts, unresolved risks and proposed exceptions for maintainer resolution.

Preserve significant review findings and dispositions through applicable authoritative development records.

Reopen or reassess review conversations where subsequent changes materially invalidate their established resolution.

Follow applicable native conversation resolution requirements before integration.

### Native Review Dismissal

Distinguish automatic stale approval dismissal under approved repository configuration from discretionary administrative dismissal of a native review.

Discretionary dismissal of a native review requires explicit maintainer authorization.

Identify the applicable review, reason for dismissal, material findings, their actual dispositions and applicable replacement review or verification evidence.

Use native review dismissal only where justified by the applicable contribution circumstances and approved requirements.

Do not dismiss a review merely to eliminate an integration blocker, conceal unresolved findings or circumvent applicable review requirements.

A dismissed review does not independently establish correction of its underlying findings or sufficient contribution approval.

Preserve the applicable dismissal rationale and independently verify the resulting native review state.

Obtain replacement review or approval evidence where required.

Automatic stale approval dismissal under approved configuration does not independently require separate maintainer authorization for each occurrence.

### Deferred and Suspended Contributions

Assess whether a contribution should remain under review, return to draft, be deferred or be closed without integration when further work or a significant decision remains outstanding.

Preserve applicable approved work, unfinished changes, review findings, verification evidence and material development relationships.

Follow the approved Issue Management suspension and resumption requirements where the associated development work is suspended.

Do not infer authorization to delete unfinished work or cancel an associated issue solely from contribution deferral.

Reassess relevant requirements, repository state, prior review evidence and development authorization before resuming deferred contributions.

### Rejection and Withdrawal

The maintainer retains authority over rejection and applicable disposition of proposed contributions to the canonical project.

Assess proposed rejection according to project alignment, approved requirements, actual changes, applicable findings, feasibility, contributor accountability and material development consequences.

Communicate appropriate reasons constructively and preserve applicable contribution attribution and significant disposition evidence.

Distinguish rejection of a proposed implementation from rejection or cancellation of the underlying development objective.

A contributor may communicate withdrawal of a proposed contribution.

Assess the resulting pull request disposition, applicable unfinished work, development relationships and preservation responsibilities.

Do not treat contributor withdrawal as independent authorization to cancel an associated development issue, discard unrelated work or alter protected repository references.

Obtain applicable maintainer authorization for project-side rejection, closure, reopening or other reserved contribution dispositions.

Respect independent development activities and rights permitted by the project license.

Do not automatically close or cancel an associated development issue because its pull request has been rejected, withdrawn, superseded or closed without integration.

Follow applicable Issue Management requirements for the associated development disposition.

### Replacement Contributions and Reopening

Assess whether corrective development should continue through the existing pull request, an authorized replacement pull request or another approved development arrangement.

Prefer retaining useful review history and established traceability where the existing pull request remains appropriate.

Use replacement pull requests where materially different implementation scope, supersession, development arrangements or other justified considerations warrant replacement.

Obtain applicable authorization before creating a replacement pull request or reopening a previously closed contribution.

Identify the relationship between the original and replacement contributions.

Preserve applicable significant findings, decisions, attribution, verification evidence and unresolved limitations.

Do not transfer prior approval automatically to a replacement or reopened contribution.

Establish applicable current review, verification, maintainer approval and integration authorization.

Follow the approved branch preservation, retirement and rejected-change handling requirements.

### Disposition Evidence and Verification

Maintain sufficient evidence of contribution approval, requested changes, corrections, invalidated approvals, review resolution, dismissal, deferral, rejection, withdrawal and replacement where applicable.

Use existing pull request, issue and verification records according to their authoritative responsibilities.

Distinguish actual native review states, project-level maintainer dispositions, contributor statements, AI-assisted assessments and independently established evidence.

Preserve applicable verification classifications and approved exception scopes.

Independently verify material disposition records and resulting native repository state.

Do not represent a closed, approved, resolved or merged native pull request as independently establishing satisfaction of all applicable project requirements.

Preserve distinct authorization boundaries for integration, issue closure and subsequent work activation.

### Approval and Revision Procedure Maintenance

Maintain applicable contribution disposition procedures, repository configuration, contributor instructions and pull request templates through approved amendment and verification processes.

Reassess approval and revision requirements when material changes affect contributor governance, native review capabilities, repository protection, development arrangements or applicable risks.

Do not introduce automated contribution approval, automated review dismissal, unauthorized rejection mechanisms or competing development disposition systems without demonstrated need and explicit maintainer approval.

## Code Ownership and Reviewer Assignment

### Ownership and Review Responsibilities

Distinguish project ownership, architectural and technical responsibilities, contribution review responsibilities and native GitHub code ownership.

The maintainer retains final authority over project governance, contribution acceptance, applicable repository administration and integration authorization.

Architectural ownership, module responsibilities and technical contracts remain governed by applicable approved technical requirements and architectural decisions.

Native code ownership and reviewer assignment mechanisms support contribution review. They do not independently establish project governance authority, architectural requirements, implementation authorization, contribution acceptance or integration authorization.

Apply the approved ordinary contributor and sole-maintainer review pathways according to their applicable requirements.

### Current Code Ownership Arrangement

Asterweave currently uses maintainer-led contribution review without formal path-specific GitHub code ownership assignments.

Do not introduce a CODEOWNERS file solely to restate existing maintainer responsibilities, establish nominal ownership or satisfy an otherwise unsupported native code owner review requirement.

Do not establish speculative path-specific ownership assignments before meaningful contributor responsibilities, repository structure and reviewer availability have been established.

Maintain applicable native repository protection and review configuration consistently with the approved governance and code ownership arrangements.

Preserve applicable ordinary contributor review and native approving-review requirements independently of whether formal code ownership is established.

The absence of formal code ownership does not waive contribution review, actual maintainer review, independent verification, applicable approval or integration requirements.

### Reviewer Selection and Eligibility

Select reviewers according to the nature, scope, complexity, technical responsibilities and material risks of the proposed contribution.

Assess reviewer qualifications, applicable requirements knowledge, independence, availability, authorization and repository permissions.

Distinguish the ability to provide useful technical feedback from eligibility to satisfy mandatory human review or native approving-review requirements.

Do not infer reviewer qualifications, independence or approval authority solely from repository ownership, technical permissions, contributor identity or previous development involvement.

Do not grant unnecessary repository permissions solely to enable informal technical consultation, community participation or recognition of contribution expertise.

Establish applicable additional reviewer requirements where justified by approved development requirements, governing standards or expressly approved risk-specific review decisions.

Do not waive applicable mandatory review requirements solely because a reviewer is unavailable.

Follow the approved governance, review, exception and reconciliation requirements.

### Reviewer Requests and Assignment

Use applicable native review requests and existing collaboration mechanisms to obtain meaningful contribution review.

Prefer direct reviewer selection according to established responsibilities and the actual needs of the proposed contribution.

Routine requests for review and renewed review may proceed within applicable authorized contribution review arrangements.

Do not require additional maintainer approval for every routine review request where reviewer eligibility, responsibilities and authorization are already established.

Obtain explicit maintainer approval before establishing material new reviewer roles, mandatory review responsibilities, privileged repository access or permanent reviewer assignment arrangements.

Do not request reviews from inappropriate or unauthorized participants or disclose confidential information through public reviewer assignment activities.

Do not represent a review request or reviewer assignment as evidence that the requested review has occurred.

Assess the actual resulting review evidence according to the approved contribution review and acceptance requirements.

### Reviewer Availability and Changes

Assess reviewer availability and continuing eligibility throughout applicable contribution review activities.

Where a requested reviewer becomes unavailable, assess the applicable review requirements, outstanding findings, supporting evidence and available alternative reviewers.

Use qualified alternative reviewers where consistent with the applicable approved review arrangements.

Obtain maintainer resolution where replacement or unavailable review requirements materially affect governance, review sufficiency, required native approval or integration readiness.

Routine removal or replacement of an optional pending review request may proceed within authorized review arrangements where the applicable review responsibilities remain satisfied.

Do not remove a required reviewer, alter mandatory review requirements or manipulate reviewer assignments merely to avoid outstanding review obligations.

Distinguish removal of pending reviewer requests from dismissal of submitted native reviews.

Follow the approved native review dismissal and contribution disposition requirements.

Preserve significant reviewer changes, applicable limitations and approved dispositions where material to contribution acceptance.

### Specialist and Community Review

Support meaningful technical, documentation, verification and other applicable specialist review where it benefits the proposed contribution.

Qualified community contributors may provide relevant feedback without independently becoming maintainers, formal code owners or authorized integration actors.

Assess specialist and community review according to actual qualifications, applicable requirements, review scope, evidence and contribution responsibilities.

Preserve applicable contributor attribution, constructive communication and community participation requirements.

Specialist recommendations do not independently establish new mandatory requirements, architectural decisions, scope changes or maintainer acceptance.

Obtain applicable approval before materially expanding review requirements or development scope.

Use approved confidential review and collaboration arrangements for sensitive security, conduct or other protected information.

### AI-Assisted Review and Reviewer Roles

Use AI-assisted review according to the approved governance, contribution review, Testing Standards and Contributor Policy requirements.

AI contributors may assist with review analysis, requirements assessment, independent verification, potential finding identification and applicable evidence evaluation.

Do not represent AI-assisted review as independent human review.

Do not establish artificial reviewer identities, AI code owner assignments, automated approving-review mechanisms or nominal reviewer separation to satisfy native approval requirements.

Do not establish mandatory AI reviewer assignments or additional automated review services without demonstrated need, applicable evaluation and explicit maintainer approval.

AI-generated assessments and recommendations remain subject to actual evidence, applicable human oversight and maintainer approval authority.

### Formal Code Ownership Reassessment

Reassess formal code ownership and reviewer assignment arrangements when material changes affect maintainer participation, contributor expertise, qualified reviewer availability, repository ownership, development responsibilities, repository structure, review workload or applicable risks.

Consider formal code ownership where meaningful and sustainable path-specific review responsibilities have been established.

Assess the benefits, maintenance responsibilities, review capacity, permission requirements, native platform behavior and applicable governance consequences before introducing formal code ownership.

Do not introduce ownership assignments solely because additional contributors, new directories or new technical components exist.

Obtain explicit maintainer approval before establishing or materially amending formal code ownership or mandatory path-specific reviewer arrangements.

### Future Code Ownership Requirements

Where formal GitHub code ownership is subsequently approved, establish meaningful ownership assignments according to actual repository responsibilities and eligible reviewers.

Use valid applicable CODEOWNERS syntax and supported repository locations.

Establish the actual users or teams, their appropriate permissions, qualifications, independence, responsibilities and availability.

Assess applicable path coverage, overlapping patterns, native assignment behavior, required code owner approvals and interaction with other repository protections.

Protect the integrity of ownership configuration and prevent unauthorized changes to applicable mandatory review responsibilities.

Do not use formal code ownership to establish unauthorized architectural boundaries, transfer project authority or circumvent approved development responsibilities.

Preserve applicable review arrangements for changes affecting multiple responsibilities.

Establish appropriate procedures for unavailable code owners, changes in ownership, review conflicts and maintenance of ownership configuration.

Independently verify the actual ownership configuration and applicable native review behavior before representing the formal ownership arrangement as operational.

### Code Ownership and Reviewer Assignment Verification

Independently verify applicable reviewer assignments, review evidence, reviewer eligibility and resulting repository configuration according to approved requirements.

Distinguish documented review responsibilities, requested reviewers, submitted review records, native approval eligibility and actual project-level contribution acceptance.

Verify that applicable repository protection settings correspond to established code ownership and reviewer arrangements.

Do not represent an enabled code owner review setting as establishing meaningful path-specific ownership where no applicable ownership assignments exist.

Identify and report material ownership, permission, reviewer assignment and effective protection discrepancies.

Preserve applicable verification classifications, limitations and approved exception requirements.

### Code Ownership and Reviewer Assignment Maintenance

Maintain applicable ownership, reviewer assignment, governance and repository protection requirements through approved amendment and verification procedures.

Preserve the authority of applicable contribution review, contributor accountability, security and development lifecycle requirements.

Do not introduce additional ownership catalogs, reviewer tracking systems, automatic assignment services, mandatory reviewer roles or access-management infrastructure without demonstrated need and explicit maintainer approval.

Preserve unrelated repository permissions, historical references, applicable protections and existing development responsibilities.

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
