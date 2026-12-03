# Git and Pull Request Workflow — Pull Requests

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Pull Request Initiation and Documentation](#pull-request-initiation-and-documentation)
  - [Pull Request Purpose and Scope](#pull-request-purpose-and-scope)
  - [Pull Request Creation Authorization](#pull-request-creation-authorization)
  - [Pull Request Preparation](#pull-request-preparation)
  - [Pull Request Readiness and Drafts](#pull-request-readiness-and-drafts)
  - [Pull Request Source and Integration Target](#pull-request-source-and-integration-target)
  - [Pull Request Titles](#pull-request-titles)
  - [Pull Request Template](#pull-request-template)
  - [Pull Request Description and Development Associations](#pull-request-description-and-development-associations)
  - [Pull Request Verification Information](#pull-request-verification-information)
  - [Documentation, Security and Contributor Accountability](#documentation-security-and-contributor-accountability)
  - [Progressive Pull Request Documentation](#progressive-pull-request-documentation)
  - [External and Fork-Based Pull Requests](#external-and-fork-based-pull-requests)
  - [Unsolicited Pull Requests](#unsolicited-pull-requests)
  - [Pull Request Creation Verification](#pull-request-creation-verification)
  - [Pull Request Initiation and Documentation Maintenance](#pull-request-initiation-and-documentation-maintenance)
- [Pull Request Template Requirements](#pull-request-template-requirements)
  - [Canonical Template](#canonical-template)
  - [Template Information Requirements](#template-information-requirements)
  - [Template Completion](#template-completion)
  - [Progressive Template Maintenance](#progressive-template-maintenance)
  - [Template Instructions and References](#template-instructions-and-references)
  - [Template Verification](#template-verification)
  - [Template Maintenance and Authority](#template-maintenance-and-authority)

## Pull Request Initiation and Documentation

### Pull Request Purpose and Scope

Use pull requests to propose, review and integrate applicable authorized version-controlled changes into the canonical Asterweave project.

Maintain pull request scope, development associations and applicable review and verification evidence according to approved project requirements.

Prefer one cohesive and independently reviewable pull request for an ordinary implementation story or confirmed and accepted defect.

Multiple pull requests or approved shared integration arrangements may be used according to applicable branching, development traceability and authorization requirements.

Do not require pull requests for activities that do not involve applicable version-controlled integration changes.

A pull request does not independently establish development acceptance, implementation authorization, successful verification, contribution approval, integration authorization or issue completion.

### Pull Request Creation Authorization

Obtain explicit maintainer authorization before creating a pull request targeting the canonical project.

Apply this requirement to both draft and ready-for-review pull requests.

Implementation authorization, working branch creation, issue acceptance, assignment, status, successful working-branch verification or available repository permissions do not independently authorize pull request creation.

Native Dependabot update-proposal pull requests may be created and maintained automatically within an explicitly approved and activated dependency-maintenance arrangement.

The approved arrangement constitutes bounded pull request creation authorization for those native proposals. Obtain separate explicit authorization for activities outside the approved arrangement.

A native dependency update proposal does not independently establish an accepted development requirement, authorized dependency adoption, completed verification, contributor approval, maintainer approval or permission to merge.

Establish applicable issue traceability, dependency assessment, contribution review, revision-specific maintainer approval and separate merge authorization before integration.

Identify the applicable development activity, approved scope and intended integration relationship sufficiently to establish the authorized submission.

Within authorized pull request creation, perform applicable routine preparation, documentation, issue association and independent verification without unnecessary additional authorization requests.

Pull request creation authorization does not independently authorize final contribution approval, integration, issue closure or subsequent development activation.

### Pull Request Preparation

Before creating a pull request, verify the intended repository, applicable development authorization, primary development issue, approved scope, source branch and revision, integration target and relevant dependencies.

Assess existing pull requests and related development resources to avoid duplicate or conflicting submissions.

Review the actual proposed changes rather than relying solely on commit summaries, branch names, previously observed revisions or generated descriptions.

Verify that the proposed change set is appropriate to the authorized development scope.

Identify unrelated changes, unresolved material discrepancies, inappropriate sensitive information and other conditions that could compromise the proposed submission.

Resolve material preparation discrepancies or obtain applicable maintainer disposition before proceeding with affected activities.

Perform applicable review and verification activities that can reasonably and meaningfully be completed before pull request creation.

Identify required review or verification activities that depend on the existence of a pull request or other subsequent development conditions.

Do not represent pending, incomplete, unavailable or unperformed activities as successful.

### Pull Request Readiness and Drafts

Prefer creating ordinary pull requests when the proposed changes are sufficiently complete, cohesive, documented and verified for meaningful formal review.

A pull request that is ready for review need not independently satisfy every requirement applicable to final integration.

Identify outstanding review, verification, dependency and development conditions accurately.

Do not use ready-for-review status to misrepresent incomplete work or establish integration readiness.

Draft pull requests may be used where earlier collaboration, preliminary evaluation, progressive development, dependent work or applicable pull-request-specific verification provides a meaningful benefit.

Identify the purpose of an authorized draft pull request, its current development state, outstanding work and applicable limitations.

Do not require draft pull requests for routine development where issue-based collaboration and working-branch development provide sufficient support.

Draft pull requests remain subject to applicable authorization, scope, traceability, information protection and contributor accountability requirements.

Do not integrate a pull request while it remains in draft status.

Assess and establish applicable review readiness before marking a draft pull request ready for review.

A ready-for-review pull request may be returned to draft where outstanding development, material review findings or other applicable conditions warrant further preparation.

Routine pull request stage changes within authorized development and review scope do not independently require a new pull request creation authorization.

Stage changes do not waive applicable authorization, review, verification or integration requirements.

### Pull Request Source and Integration Target

Use the applicable authorized working branch as the source of ordinary implementation pull requests.

Prefer the protected authoritative integration branch, `main`, as the target of ordinary development integration.

Use alternative integration targets only through expressly approved development arrangements.

Verify the actual source and target repositories, branch identities, relevant revisions and proposed change relationships.

Do not target protected historical branches through ordinary pull request development.

Assess the effects of changes to a pull request's source branch, target branch, integration baseline or applicable dependencies on approved scope, review and verification evidence.

Obtain applicable authorization for material departures from established integration arrangements.

Do not change pull request targets or development relationships to circumvent approved prerequisites, repository protections, review requirements or integration authority.

### Pull Request Titles

Use clear, concise and descriptive pull request titles identifying the principal purpose of the proposed integration.

Use the approved structured commit-message subject convention for ordinary implementation pull request titles:

`type[(scope)]: description`

Select the applicable approved type according to the principal purpose of the proposed change set.

An optional scope may identify a meaningful technical or development responsibility.

Prefer concise imperative descriptions.

Do not require repetition of the complete issue title or custom issue identifier in a pull request title where its applicable issue association is sufficiently established in the pull request record.

Do not require a separate pull request type catalog or mandatory scope catalog.

Distinguish contributor-authored pull request titles from platform-generated integration commit subjects and applicable native metadata.

The following is an illustrative conforming pull request title:

`docs: establish Git and pull request workflow`

The example does not independently authorize creation of a pull request or implementation of the identified work.

### Pull Request Template

Maintain the approved canonical GitHub pull request template at:

`.github/pull_request_template.md`

Use the approved template when preparing ordinary development pull requests.

Where the development mechanism does not automatically populate the template, retrieve and use its applicable approved content.

Where approved work establishes or materially amends the template itself, use the applicable approved template content for the associated pull request before the template becomes available through the default branch.

The template must support applicable development issue association, change description, acceptance criteria assessment, Definition of Done assessment, testing and validation evidence, documentation and agent instruction maintenance, contributor accountability, review requirements and disclosure of outstanding limitations.

Include applicable security, licensing, attribution, compatibility, dependency and integration considerations where relevant to the proposed changes.

Reference authoritative requirements rather than unnecessarily duplicate their complete contents.

Design template requirements to accommodate human and AI contributors, different change types, applicable review pathways and proportionate development activities.

Do not use template completion to substitute for actual verification, review, maintainer authorization or satisfaction of applicable governing requirements.

### Pull Request Description and Development Associations

Include sufficient information in the pull request description to identify the applicable approved development work and proposed integration.

Identify the primary development issue using an unambiguous non-closing reference.

Reference additional related issues, applicable decisions and governing requirements where materially relevant.

Summarize the proposed changes and their purpose accurately.

Identify the applicable approved scope, material deliverables and relevant acceptance criteria coverage.

Identify outstanding deliverables, excluded work, approved scope variations and material dependencies where applicable.

Do not represent proposed changes as implementing requirements outside the approved development scope.

Do not use closing keywords or native associations to cause premature issue closure.

Follow the approved development traceability and issue lifecycle requirements.

### Pull Request Verification Information

Report applicable verification activities, actual results, evidence references and material limitations.

Identify the relevant verified revision or other applicable verification subject where material.

Distinguish verification completed before pull request creation from verification pending, dependent on the pull request or performed during subsequent review and integration activities.

Use the authoritative verification classifications established in Issue Management and the Testing Standards.

Do not check a verification or completion statement merely because the activity is planned, expected to succeed or described by the template.

Identify applicable requirements that remain unverified or incomplete.

Distinguish legitimately inapplicable requirements from applicable requirements that have not been satisfied.

Reference detailed test execution, documentation verification, configuration evidence and other existing authoritative records rather than unnecessarily duplicate complete reports.

Reassess applicable verification evidence when the proposed changes or relevant development conditions materially change.

### Documentation, Security and Contributor Accountability

Identify applicable documentation, governing instruction and verification resource maintenance associated with the proposed changes.

Assess material architecture, contract, compatibility, dependency, security, licensing, attribution and other applicable project impacts.

Follow the authoritative project standards and applicable approved requirements.

Disclose material AI involvement according to the Contributor Policy.

Do not require unnecessary duplication of existing applicable contribution disclosures.

Do not introduce credentials, confidential vulnerability information, unauthorized private content, sensitive conduct records or other inappropriate information into public pull request descriptions, comments or associated resources.

Use applicable approved confidential reporting and corrective-development arrangements where required.

Do not treat pull request creation or template completion as establishing sufficient contribution rights or licensing conformity.

### Progressive Pull Request Documentation

Maintain pull request documentation as the proposed changes, review findings, verification results and applicable development conditions evolve.

At creation, establish the actual proposed scope, applicable development associations, available evidence, outstanding work and known limitations.

During review, record material findings, relevant corrective changes, updated verification and applicable review and approval evidence.

Before integration, establish sufficient evidence of applicable review readiness, final approval, required verification, resolution of material findings and separately authorized integration.

After integration, preserve applicable integration references, resulting-state verification and branch retirement evidence through their designated authoritative development records.

Do not require information that can only be established after an activity to be represented as completed before that activity occurs.

Distinguish retrospective or supplementary evidence from contemporaneous review, approval and verification evidence.

Maintain revision-specific applicability and accurate attribution of maintainer decisions.

Cross-reference existing development records rather than unnecessarily duplicate significant evidence.

### External and Fork-Based Pull Requests

Apply equivalent applicable substantive contribution, review, verification and integration requirements to authorized external contributions.

Support contributions originating from contributor-controlled forks where appropriate.

Do not require canonical repository write access solely to enable an external contributor to prepare or submit an authorized contribution.

Assess the actual source repository, proposed changes, applicable permissions, development provenance, licensing and contribution relationships.

Respect contributor ownership, approved repository access and applicable development authorization.

Do not use available fork-editing or privileged collaboration capabilities beyond their authorized scope.

Assess material security and information protection implications of external contribution mechanisms.

Follow the Contributor Policy, Security Policy and applicable approved development infrastructure requirements.

Independent fork development permitted by the project license does not independently establish authorization to integrate resulting changes into the canonical project.

### Unsolicited Pull Requests

An unsolicited pull request does not independently establish accepted development work, implementation authorization or integration authorization.

Evaluate unsolicited submissions according to the applicable Contributor Policy, Issue Management, Security Policy and Code of Conduct.

Preserve constructive participation and appropriate contribution attribution.

Identify applicable existing issues, approved work, duplication, missing information and material scope or security concerns.

Refer material contribution disposition decisions to the maintainer.

Do not automatically accept, integrate or establish approved development work solely because an unsolicited pull request exists.

Do not automatically classify an unsolicited contribution as malicious or inappropriate solely because prior development authorization is absent.

Obtain applicable authorization before undertaking development changes, material issue relationship changes, contribution rejection, closure or other disposition activities.

Do not use ordinary public contribution procedures for confidential vulnerability handling where the Security Policy requires protected arrangements.

### Pull Request Creation Verification

Independently verify the resulting pull request after authorized creation.

Verify its repository identity, native pull request number, title, applicable stage, actual head and base branches, relevant revision, proposed change scope, description and development association.

Verify applicable template content, evidence references, information protection requirements and absence of unintended closing mechanisms.

Do not treat a successful pull request creation response as sufficient independent verification of the resulting pull request.

Report material discrepancies, limitations or unexpected native state changes.

Preserve significant pull request creation and verification evidence in the applicable development issue.

Do not infer approval, successful formal review or merge readiness solely from successful pull request creation.

### Pull Request Initiation and Documentation Maintenance

Maintain the applicable pull request procedures, template, contributor instructions and authoritative documentation through approved amendment and verification processes.

Verify template source conformity and applicable native presentation when the template is established or materially amended.

Distinguish source inspection, manually populated pull request descriptions and actual native template presentation.

Do not represent manual use of approved template content as verification that GitHub automatically presents the template.

Do not create unauthorized test pull requests, branches, integration events or other repository resources solely to demonstrate workflow or template behavior.

Apply additional verification activities proportionately to applicable requirements, change risks and available authorized development mechanisms.

Do not introduce unnecessary pull request creation automation, administrative registers, additional dependencies or competing development workflows without demonstrated need and explicit maintainer approval.

## Pull Request Template Requirements

### Canonical Template

Maintain one canonical GitHub pull request template at `.github/pull_request_template.md`.

Use the approved template for ordinary authorized pull requests targeting the canonical project.

Maintain a common template for human-authored, AI-assisted and authorized AI-generated contributions and for different types of repository changes.

Do not establish separate templates solely to distinguish documentation, implementation, verification, configuration or contributor categories without demonstrated need and explicit maintainer approval.

### Template Information Requirements

Maintain template sections addressing the following responsibilities:

- Related development issue.
- Change summary.
- Acceptance criteria and Definition of Done.
- Testing and validation.
- Documentation and contributor instructions.
- Contribution integrity.
- Review and approval.
- Integration.
- Outstanding work and limitations.

Use concise contributor-facing instructions and references to applicable authoritative requirements.

The template must support both approved contribution review pathways, material AI involvement disclosure, revision-specific evidence, explicit maintainer approval, separate merge authorization and applicable controlled integration evidence.

Do not introduce competing acceptance criteria, verification classifications, approval mechanisms or completion standards through the template.

### Template Completion

Complete template sections according to the actual proposed changes, applicable approved requirements and current contribution stage.

Retain the ordinary template section structure unless an applicable approved variation establishes otherwise.

Replace issue reference placeholders with the actual applicable development issue references.

Use direct non-closing issue references.

Provide sufficient information to establish the applicable contribution scope, requirements, evidence, development conditions and limitations.

Cross-reference existing authoritative development records where they establish the required information.

Do not unnecessarily reproduce complete issue descriptions, approved decisions, acceptance criteria, verification reports, review conversations or governing standards.

Use concise applicability explanations where detailed information is unnecessary.

Distinguish legitimately inapplicable requirements from applicable activities that remain outstanding or unavailable.

Do not leave material applicable requirements unaddressed solely because their supporting information is not yet available.

### Progressive Template Maintenance

Maintain applicable pull request description information as development, review, verification and integration activities progress.

At creation, identify the actual proposed scope, development association, available evidence, applicable review pathway, known outstanding conditions and limitations.

During review, preserve applicable findings, corrective changes, revised evidence, reviewed revision and actual approval records.

Before integration, establish applicable approval, verification, integration readiness and separately authorized merging according to the approved workflow.

Following integration, preserve actual resulting-state evidence through the designated authoritative development records.

Cross-reference issue, review, configuration and verification evidence rather than unnecessarily duplicate it.

Distinguish contemporaneous evidence from retrospective or supplementary records.

Do not represent planned, anticipated or unavailable activities as successfully completed.

### Template Instructions and References

Use readable GitHub Flavored Markdown and appropriate composition guidance.

HTML comments may be used to provide concise template completion instructions without unnecessarily cluttering the rendered pull request description.

Keep essential project requirements in the applicable authoritative documentation.

Do not use hidden template instructions to establish new requirements, grant authorization, circumvent safeguards or introduce misleading contribution behavior.

Maintain accurate governing documentation links that are appropriate to both the template file and pull request description rendering contexts.

Use canonical repository links where necessary to establish reliable navigation across those contexts.

Maintain applicable documentation, licensing, attribution and information protection requirements.

### Template Verification

Verify the complete template against its approved content and applicable governing requirements.

Verify its location, Markdown structure, section organization, composition instructions, placeholders, reference accuracy and applicable rendering.

Assess representative contribution scenarios to establish that the template accommodates different change types, development stages, review pathways and applicable evidence requirements.

Where approved work establishes or materially amends the template itself, use its approved content when preparing the associated pull request.

Independently verify the actual pull request description and its applicable rendered presentation.

Verify native GitHub template availability and automatic presentation after the template has been integrated into the default branch.

Distinguish source verification, manually populated descriptions and actual native template presentation.

Do not create unauthorized branches, pull requests or integration events solely to verify template behavior.

Report unavailable operational verification accurately and follow applicable exception and reconciliation requirements.

### Template Maintenance and Authority

The template supports the approved development workflow but does not independently establish or amend authoritative project requirements.

Template completion does not establish successful verification, contribution approval, merge authorization or issue completion.

Maintain the template consistently with the Git and Pull Request Workflow, Issue Management, Definition of Done, Contributor Policy, applicable standards and repository configuration.

Reassess template requirements when material changes affect the development workflow, governance arrangements, verification responsibilities, contribution mechanisms or applicable repository capabilities.

Obtain applicable maintainer approval before materially amending template requirements or introducing additional template mechanisms.

Preserve historical pull request evidence without unnecessarily rewriting existing descriptions to conform to subsequently established template requirements.

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
