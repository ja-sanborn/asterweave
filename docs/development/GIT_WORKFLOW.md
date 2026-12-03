# Git and Pull Request Workflow

This established entry point and the linked authoritative subject pages together constitute the Git and Pull Request Workflow. Use [the local subject index](git-workflow/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Workflow Authority and Responsibilities](#workflow-authority-and-responsibilities)
- [Governance, Review and Maintainer Approval](git-workflow/GOVERNANCE_AND_APPROVAL.md#governance-review-and-maintainer-approval)
- [Branching Strategy and Branch Naming](git-workflow/BRANCHES_AND_PRESERVATION.md#branching-strategy-and-branch-naming)
- [Branch Lifecycle and Historical Preservation](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-lifecycle-and-historical-preservation)
- [Commit Conventions and Organization](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-conventions-and-organization)
- [Development Traceability](git-workflow/COMMITS_AND_TRACEABILITY.md#development-traceability)
- [Pull Request Initiation and Documentation](git-workflow/PULL_REQUESTS.md#pull-request-initiation-and-documentation)
- [Contribution Review](git-workflow/CONTRIBUTION_REVIEW.md#contribution-review)
- [Contribution Approval, Rejection and Revision](git-workflow/CONTRIBUTION_REVIEW.md#contribution-approval-rejection-and-revision)
- [Merge Authority and Integration Strategy](git-workflow/INTEGRATION_AND_CONFLICTS.md#merge-authority-and-integration-strategy)
- [Conflict Resolution and Rejected Changes](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-resolution-and-rejected-changes)
- [Code Ownership and Reviewer Assignment](git-workflow/CONTRIBUTION_REVIEW.md#code-ownership-and-reviewer-assignment)
- [Repository Configuration and Rulesets](git-workflow/REPOSITORY_PROTECTIONS.md#repository-configuration-and-rulesets)
- [Pull Request Template Requirements](git-workflow/PULL_REQUESTS.md#pull-request-template-requirements)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Purpose and Scope

This document establishes the authoritative Git version-control, pull request, review and integration workflow for the Asterweave Interactive Fiction Engine project.

Its purpose is to ensure that project changes are appropriately authorized, cohesive, traceable, reviewable, verified and safely integrated while preserving contributor autonomy, repository integrity and maintainability.

The workflow applies to maintainers, human contributors, AI-assisted contributors and authorized AI contributors according to their applicable responsibilities, authority and development activities.

Apply the workflow to source code, documentation, verification resources, configuration, infrastructure and other applicable version-controlled project resources.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated contributions. Select appropriate procedures and verification activities according to the nature, scope, complexity and material risks of the proposed change.

This workflow governs development and integration into the canonical Asterweave project. It does not restrict independent activities permitted by the project license.

## Workflow Authority and Responsibilities

### Authoritative Responsibilities

This document governs project-specific requirements for:

- Git branching, branch naming and branch lifecycle management.
- Commit organization, commit messages and version-control practices.
- Traceability between approved work and repository changes.
- Pull request creation, documentation and lifecycle management.
- Code, documentation and other applicable contribution review.
- Approval, rejection, revision and integration of proposed changes.
- Merge authority, integration strategies and conflict resolution.
- Repository protections and applicable version-control configuration.
- Preservation of protected historical references.
- Human and AI contributor responsibilities within development and integration workflows.
- Workflow verification, maintenance and approved exceptions.

Follow the applicable requirements established in the [Contributor Policy](../../CONTRIBUTING.md), [Issue Management](ISSUE_MANAGEMENT.md), [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done), [Documentation Standards](DOCUMENTATION_STANDARDS.md), [Coding Standards](CODE_STYLE.md), [Testing Standards](TESTING_STANDARDS.md), [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md), [Security Policy](../../SECURITY.md), [Code of Conduct](../../CODE_OF_CONDUCT.md) and [AI Contributor Instructions](../../AGENTS.md).

Apply the [project license](../../LICENSE), applicable programming language and runtime requirements, approved technical requirements, architectural decisions and other governing project obligations according to their respective authority and scope.

GitHub Issues remain the authoritative backlog and designated record of approved development scope, acceptance criteria, significant decisions and completion evidence.

Git commits, branches, pull requests, review records, repository configuration and verification results provide evidence of development activities and actual repository state. They do not independently establish approval, amend governing requirements or authorize further work.

### Authority and Conflict Resolution

Apply the authority, precedence, approved supersession and conflict resolution requirements established in the Documentation Standards and Issue Management.

Do not infer authorization or governing precedence solely from repository access, technical capabilities, native configuration, document location, timestamps or the identity of a contributor.

Identify and report material discrepancies between approved requirements, documented workflows, native repository configuration and actual development behavior.

Obtain applicable maintainer resolution before proceeding with affected activities where unresolved discrepancies could compromise authorization, correctness, security, traceability or repository integrity.

Reconcile approved resolutions through the applicable documentation, configuration, decision-recording and verification processes.

Preserve historical evidence and distinguish historical practices from current approved workflow requirements.

### Maintainer Authority and Contributor Autonomy

The maintainer retains final authority over significant workflow decisions, repository administration, contribution acceptance, applicable exceptions and integration into the canonical project.

Contributors may independently perform routine development, maintenance, review, verification and reporting activities within explicitly authorized scope.

Contributors should exercise appropriate engineering judgment without unnecessary approval requests for ordinary activities that conform to approved requirements, standards and constraints.

Raise material ambiguities, conflicts, risks, proposed requirements changes and activities outside approved authorization for maintainer resolution.

AI contributors may recommend decisions, perform authorized repository activities and assist with review and verification. AI contributors must not independently grant project authorization, approve significant decisions, determine final contribution acceptance or exercise authority reserved to the maintainer.

### Development Authorization Boundaries

Follow the authorization and activation requirements established in Issue Management and the Contributor Policy.

Maintain distinct authorization boundaries for:

- Significant requirements and workflow decisions.
- Repository and configuration implementation.
- Pull request creation.
- Merging proposed changes.
- Issue closure and subsequent work activation.

Authorization may cover a defined batch of related routine activities within an approved boundary.

A maintainer-approved automated dependency-maintenance arrangement may establish bounded standing authorization for native monitoring and associated update-proposal operations within its explicitly approved scope.

Establish the permitted service, applicable dependency ecosystems, proposal responsibilities and authorization boundaries before activating the arrangement.

This authorization permits applicable native proposal preparation and maintenance. It does not independently authorize dependency adoption, modification of governing requirements, approving reviews, integration, repository protection bypass, development issue creation or closure.

Maintain the approved dependency-maintenance configuration and operational requirements in [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md).

Approval of a requirement, design, workflow or implementation plan does not independently authorize its implementation.

Implementation authorization does not independently authorize pull request creation. Pull request creation or approval does not independently authorize merging. Merging does not independently authorize issue closure or activation of subsequent work.

Repository permissions, issue assignment, native status, completed verification, native approval records and technical capabilities do not independently grant project authorization.

Record applicable authorization and preserve sufficient evidence to establish its scope and relationship to the actual development activities.

### Repository Integrity and Safeguards

Preserve repository integrity, approved branch protections, protected historical references, unrelated work and applicable security safeguards.

Use repository capabilities according to approved requirements and applicable authorization.

Do not circumvent repository protections or use privileged capabilities to avoid applicable authorization, review, verification or integration requirements.

Use of a native administrative or bypass mechanism requires an expressly approved governing procedure or applicable explicitly approved exception. Technical availability of such a mechanism does not independently authorize its use.

This provision does not authorize a particular bypass mechanism, actor, configuration or operational procedure.

Report protection discrepancies, unauthorized changes, integrity concerns and material verification limitations according to the applicable project policies.

### Proportionate Development and Review

Prefer cohesive, focused and independently reviewable changes.

Select development, review and verification activities according to applicable requirements, change impact, complexity, dependencies and material risks.

Avoid unnecessary branching, administrative records, duplicated checklists, speculative workflow mechanisms and approval requests for routine authorized activities.

Proportionality does not permit omission of applicable mandatory requirements, authorization boundaries, security safeguards or required verification.

Reuse applicable evidence where its validity, subject and relevance remain established. Do not represent unavailable, incomplete or unperformed verification as successful.

Maintain sufficient development evidence to support contribution review, integration verification and the applicable Definition of Done.

### Workflow Boundaries

This document does not independently establish or modify:

- Issue taxonomy, development priorities or issue lifecycle requirements.
- Product requirements, engine architecture or technical contracts.
- Programming language, runtime or dependency policies.
- Coding, documentation or testing standards.
- Development tooling or automated testing infrastructure.
- Continuous integration, deployment or release automation.
- CodeQL configuration or other deferred security infrastructure.
- General contributor, community or security policies.

Introduce or amend these responsibilities only through their applicable approved work and authorization processes.

### Requirement Terminology

Apply the requirement terminology established in the Documentation Standards.

Use mandatory requirements, recommendations, permitted choices, prohibitions and approved exceptions consistently.

Distinguish approved workflow requirements from native platform capabilities, illustrative examples, historical practices and proposed future arrangements.

## Governance, Review and Maintainer Approval

[Read the authoritative governance, review and maintainer approval requirements](git-workflow/GOVERNANCE_AND_APPROVAL.md#governance-review-and-maintainer-approval).

- <a name="governance-model"></a>[Governance Model](git-workflow/GOVERNANCE_AND_APPROVAL.md#governance-model)
- <a name="review-and-approval-terminology"></a>[Review and Approval Terminology](git-workflow/GOVERNANCE_AND_APPROVAL.md#review-and-approval-terminology)
- <a name="applicable-review-pathways"></a>[Applicable Review Pathways](git-workflow/GOVERNANCE_AND_APPROVAL.md#applicable-review-pathways)
- <a name="ordinary-contributor-review-pathway"></a>[Ordinary Contributor Review Pathway](git-workflow/GOVERNANCE_AND_APPROVAL.md#ordinary-contributor-review-pathway)
- <a name="sole-maintainer-review-pathway"></a>[Sole-Maintainer Review Pathway](git-workflow/GOVERNANCE_AND_APPROVAL.md#sole-maintainer-review-pathway)
- <a name="independent-verification-and-ai-assisted-review"></a>[Independent Verification and AI-Assisted Review](git-workflow/GOVERNANCE_AND_APPROVAL.md#independent-verification-and-ai-assisted-review)
- <a name="maintainer-review-and-approval-evidence"></a>[Maintainer Review and Approval Evidence](git-workflow/GOVERNANCE_AND_APPROVAL.md#maintainer-review-and-approval-evidence)
- <a name="integration-authorization-and-native-repository-protections"></a>[Integration Authorization and Native Repository Protections](git-workflow/GOVERNANCE_AND_APPROVAL.md#integration-authorization-and-native-repository-protections)
- <a name="review-and-verification-classifications"></a>[Review and Verification Classifications](git-workflow/GOVERNANCE_AND_APPROVAL.md#review-and-verification-classifications)
- <a name="governance-and-reviewer-availability-reassessment"></a>[Governance and Reviewer Availability Reassessment](git-workflow/GOVERNANCE_AND_APPROVAL.md#governance-and-reviewer-availability-reassessment)

## Branching Strategy and Branch Naming

[Read the authoritative branching strategy and branch naming requirements](git-workflow/BRANCHES_AND_PRESERVATION.md#branching-strategy-and-branch-naming).

- <a name="branching-strategy"></a>[Branching Strategy](git-workflow/BRANCHES_AND_PRESERVATION.md#branching-strategy)
- <a name="working-branch-scope"></a>[Working Branch Scope](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-scope)
- <a name="working-branch-categories"></a>[Working Branch Categories](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-categories)
- <a name="working-branch-naming"></a>[Working Branch Naming](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-naming)
- <a name="branch-naming-and-issue-traceability"></a>[Branch Naming and Issue Traceability](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-naming-and-issue-traceability)
- <a name="branching-and-development-dependencies"></a>[Branching and Development Dependencies](git-workflow/BRANCHES_AND_PRESERVATION.md#branching-and-development-dependencies)
- <a name="canonical-working-branches-and-contributor-forks"></a>[Canonical Working Branches and Contributor Forks](git-workflow/BRANCHES_AND_PRESERVATION.md#canonical-working-branches-and-contributor-forks)
- <a name="historical-branches"></a>[Historical Branches](git-workflow/BRANCHES_AND_PRESERVATION.md#historical-branches)
- <a name="branch-naming-maintenance-and-exceptions"></a>[Branch Naming Maintenance and Exceptions](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-naming-maintenance-and-exceptions)
- <a name="temporary-working-branch-principle"></a>[Temporary Working Branch Principle](git-workflow/BRANCHES_AND_PRESERVATION.md#temporary-working-branch-principle)

## Branch Lifecycle and Historical Preservation

[Read the authoritative branch lifecycle and historical preservation requirements](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-lifecycle-and-historical-preservation).

- <a name="working-branch-lifecycle"></a>[Working Branch Lifecycle](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-lifecycle)
- <a name="working-branch-preparation-and-creation"></a>[Working Branch Preparation and Creation](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-preparation-and-creation)
- <a name="working-branch-maintenance"></a>[Working Branch Maintenance](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-maintenance)
- <a name="working-branch-synchronization"></a>[Working Branch Synchronization](git-workflow/BRANCHES_AND_PRESERVATION.md#working-branch-synchronization)
- <a name="history-rewriting-and-destructive-operations"></a>[History Rewriting and Destructive Operations](git-workflow/BRANCHES_AND_PRESERVATION.md#history-rewriting-and-destructive-operations)
- <a name="integration-and-branch-retirement-readiness"></a>[Integration and Branch Retirement Readiness](git-workflow/BRANCHES_AND_PRESERVATION.md#integration-and-branch-retirement-readiness)
- <a name="automatic-retirement-of-successfully-merged-branches"></a>[Automatic Retirement of Successfully Merged Branches](git-workflow/BRANCHES_AND_PRESERVATION.md#automatic-retirement-of-successfully-merged-branches)
- <a name="integration-strategies-and-retirement-evidence"></a>[Integration Strategies and Retirement Evidence](git-workflow/BRANCHES_AND_PRESERVATION.md#integration-strategies-and-retirement-evidence)
- <a name="suspended-rejected-and-unfinished-work"></a>[Suspended, Rejected and Unfinished Work](git-workflow/BRANCHES_AND_PRESERVATION.md#suspended-rejected-and-unfinished-work)
- <a name="local-working-branch-maintenance"></a>[Local Working Branch Maintenance](git-workflow/BRANCHES_AND_PRESERVATION.md#local-working-branch-maintenance)
- <a name="branch-restoration-and-follow-up-development"></a>[Branch Restoration and Follow-Up Development](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-restoration-and-follow-up-development)
- <a name="protected-historical-branches"></a>[Protected Historical Branches](git-workflow/BRANCHES_AND_PRESERVATION.md#protected-historical-branches)
- <a name="branch-lifecycle-verification-and-maintenance"></a>[Branch Lifecycle Verification and Maintenance](git-workflow/BRANCHES_AND_PRESERVATION.md#branch-lifecycle-verification-and-maintenance)

## Commit Conventions and Organization

[Read the authoritative commit conventions and organization requirements](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-conventions-and-organization).

- <a name="commit-principles"></a>[Commit Principles](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-principles)
- <a name="commit-organization"></a>[Commit Organization](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-organization)
- <a name="commit-message-structure"></a>[Commit Message Structure](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-message-structure)
- <a name="commit-types"></a>[Commit Types](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-types)
- <a name="optional-commit-scopes"></a>[Optional Commit Scopes](git-workflow/COMMITS_AND_TRACEABILITY.md#optional-commit-scopes)
- <a name="commit-and-issue-traceability"></a>[Commit and Issue Traceability](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-and-issue-traceability)
- <a name="commit-message-examples"></a>[Commit Message Examples](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-message-examples)
- <a name="commit-authorship-and-attribution"></a>[Commit Authorship and Attribution](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-authorship-and-attribution)
- <a name="commit-sign-off"></a>[Commit Sign-Off](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-sign-off)
- <a name="cryptographic-commit-signing"></a>[Cryptographic Commit Signing](git-workflow/COMMITS_AND_TRACEABILITY.md#cryptographic-commit-signing)
- <a name="commit-creation-and-verification"></a>[Commit Creation and Verification](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-creation-and-verification)
- <a name="commit-corrections-and-history-integrity"></a>[Commit Corrections and History Integrity](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-corrections-and-history-integrity)
- <a name="commit-conventions-and-maintenance"></a>[Commit Conventions and Maintenance](git-workflow/COMMITS_AND_TRACEABILITY.md#commit-conventions-and-maintenance)

## Development Traceability

[Read the authoritative development traceability requirements](git-workflow/COMMITS_AND_TRACEABILITY.md#development-traceability).

- <a name="traceability-principles"></a>[Traceability Principles](git-workflow/COMMITS_AND_TRACEABILITY.md#traceability-principles)
- <a name="authoritative-development-records"></a>[Authoritative Development Records](git-workflow/COMMITS_AND_TRACEABILITY.md#authoritative-development-records)
- <a name="development-issue-associations"></a>[Development Issue Associations](git-workflow/COMMITS_AND_TRACEABILITY.md#development-issue-associations)
- <a name="primary-and-related-development-relationships"></a>[Primary and Related Development Relationships](git-workflow/COMMITS_AND_TRACEABILITY.md#primary-and-related-development-relationships)
- <a name="multiple-development-resources"></a>[Multiple Development Resources](git-workflow/COMMITS_AND_TRACEABILITY.md#multiple-development-resources)
- <a name="native-github-associations-and-issue-closure"></a>[Native GitHub Associations and Issue Closure](git-workflow/COMMITS_AND_TRACEABILITY.md#native-github-associations-and-issue-closure)
- <a name="revision-specific-development-evidence"></a>[Revision-Specific Development Evidence](git-workflow/COMMITS_AND_TRACEABILITY.md#revision-specific-development-evidence)
- <a name="development-evidence-and-progress-reporting"></a>[Development Evidence and Progress Reporting](git-workflow/COMMITS_AND_TRACEABILITY.md#development-evidence-and-progress-reporting)
- <a name="review-approval-and-integration-traceability"></a>[Review, Approval and Integration Traceability](git-workflow/COMMITS_AND_TRACEABILITY.md#review-approval-and-integration-traceability)
- <a name="contributor-attribution-and-ai-assisted-development"></a>[Contributor Attribution and AI-Assisted Development](git-workflow/COMMITS_AND_TRACEABILITY.md#contributor-attribution-and-ai-assisted-development)
- <a name="preservation-following-integration"></a>[Preservation Following Integration](git-workflow/COMMITS_AND_TRACEABILITY.md#preservation-following-integration)
- <a name="traceability-verification-and-maintenance"></a>[Traceability Verification and Maintenance](git-workflow/COMMITS_AND_TRACEABILITY.md#traceability-verification-and-maintenance)

## Pull Request Initiation and Documentation

[Read the authoritative pull request initiation and documentation requirements](git-workflow/PULL_REQUESTS.md#pull-request-initiation-and-documentation).

- <a name="pull-request-purpose-and-scope"></a>[Pull Request Purpose and Scope](git-workflow/PULL_REQUESTS.md#pull-request-purpose-and-scope)
- <a name="pull-request-creation-authorization"></a>[Pull Request Creation Authorization](git-workflow/PULL_REQUESTS.md#pull-request-creation-authorization)
- <a name="pull-request-preparation"></a>[Pull Request Preparation](git-workflow/PULL_REQUESTS.md#pull-request-preparation)
- <a name="pull-request-readiness-and-drafts"></a>[Pull Request Readiness and Drafts](git-workflow/PULL_REQUESTS.md#pull-request-readiness-and-drafts)
- <a name="pull-request-source-and-integration-target"></a>[Pull Request Source and Integration Target](git-workflow/PULL_REQUESTS.md#pull-request-source-and-integration-target)
- <a name="pull-request-titles"></a>[Pull Request Titles](git-workflow/PULL_REQUESTS.md#pull-request-titles)
- <a name="pull-request-template"></a>[Pull Request Template](git-workflow/PULL_REQUESTS.md#pull-request-template)
- <a name="pull-request-description-and-development-associations"></a>[Pull Request Description and Development Associations](git-workflow/PULL_REQUESTS.md#pull-request-description-and-development-associations)
- <a name="pull-request-verification-information"></a>[Pull Request Verification Information](git-workflow/PULL_REQUESTS.md#pull-request-verification-information)
- <a name="documentation-security-and-contributor-accountability"></a>[Documentation, Security and Contributor Accountability](git-workflow/PULL_REQUESTS.md#documentation-security-and-contributor-accountability)
- <a name="progressive-pull-request-documentation"></a>[Progressive Pull Request Documentation](git-workflow/PULL_REQUESTS.md#progressive-pull-request-documentation)
- <a name="external-and-fork-based-pull-requests"></a>[External and Fork-Based Pull Requests](git-workflow/PULL_REQUESTS.md#external-and-fork-based-pull-requests)
- <a name="unsolicited-pull-requests"></a>[Unsolicited Pull Requests](git-workflow/PULL_REQUESTS.md#unsolicited-pull-requests)
- <a name="pull-request-creation-verification"></a>[Pull Request Creation Verification](git-workflow/PULL_REQUESTS.md#pull-request-creation-verification)
- <a name="pull-request-initiation-and-documentation-maintenance"></a>[Pull Request Initiation and Documentation Maintenance](git-workflow/PULL_REQUESTS.md#pull-request-initiation-and-documentation-maintenance)

## Contribution Review

[Read the authoritative contribution review requirements](git-workflow/CONTRIBUTION_REVIEW.md#contribution-review).

- <a name="review-principles"></a>[Review Principles](git-workflow/CONTRIBUTION_REVIEW.md#review-principles)
- <a name="applicable-review-requirements"></a>[Applicable Review Requirements](git-workflow/CONTRIBUTION_REVIEW.md#applicable-review-requirements)
- <a name="review-subject-and-preparation"></a>[Review Subject and Preparation](git-workflow/CONTRIBUTION_REVIEW.md#review-subject-and-preparation)
- <a name="contributor-self-review"></a>[Contributor Self-Review](git-workflow/CONTRIBUTION_REVIEW.md#contributor-self-review)
- <a name="review-responsibilities-and-authority"></a>[Review Responsibilities and Authority](git-workflow/CONTRIBUTION_REVIEW.md#review-responsibilities-and-authority)
- <a name="proportionate-review"></a>[Proportionate Review](git-workflow/CONTRIBUTION_REVIEW.md#proportionate-review)
- <a name="common-contribution-review-considerations"></a>[Common Contribution Review Considerations](git-workflow/CONTRIBUTION_REVIEW.md#common-contribution-review-considerations)
- <a name="implementation-review"></a>[Implementation Review](git-workflow/CONTRIBUTION_REVIEW.md#implementation-review)
- <a name="documentation-review"></a>[Documentation Review](git-workflow/CONTRIBUTION_REVIEW.md#documentation-review)
- <a name="verification-resource-and-evidence-review"></a>[Verification Resource and Evidence Review](git-workflow/CONTRIBUTION_REVIEW.md#verification-resource-and-evidence-review)
- <a name="configuration-and-infrastructure-review"></a>[Configuration and Infrastructure Review](git-workflow/CONTRIBUTION_REVIEW.md#configuration-and-infrastructure-review)
- <a name="review-findings"></a>[Review Findings](git-workflow/CONTRIBUTION_REVIEW.md#review-findings)
- <a name="review-finding-disposition"></a>[Review Finding Disposition](git-workflow/CONTRIBUTION_REVIEW.md#review-finding-disposition)
- <a name="ai-assisted-review"></a>[AI-Assisted Review](git-workflow/CONTRIBUTION_REVIEW.md#ai-assisted-review)
- <a name="review-communication"></a>[Review Communication](git-workflow/CONTRIBUTION_REVIEW.md#review-communication)
- <a name="revision-specific-review-evidence"></a>[Revision-Specific Review Evidence](git-workflow/CONTRIBUTION_REVIEW.md#revision-specific-review-evidence)
- <a name="review-evidence-and-completion"></a>[Review Evidence and Completion](git-workflow/CONTRIBUTION_REVIEW.md#review-evidence-and-completion)
- <a name="review-procedure-maintenance"></a>[Review Procedure Maintenance](git-workflow/CONTRIBUTION_REVIEW.md#review-procedure-maintenance)

## Contribution Approval, Rejection and Revision

[Read the authoritative contribution approval, rejection and revision requirements](git-workflow/CONTRIBUTION_REVIEW.md#contribution-approval-rejection-and-revision).

- <a name="contribution-disposition-principles"></a>[Contribution Disposition Principles](git-workflow/CONTRIBUTION_REVIEW.md#contribution-disposition-principles)
- <a name="maintainer-contribution-approval"></a>[Maintainer Contribution Approval](git-workflow/CONTRIBUTION_REVIEW.md#maintainer-contribution-approval)
- <a name="approval-and-integration-authorization"></a>[Approval and Integration Authorization](git-workflow/CONTRIBUTION_REVIEW.md#approval-and-integration-authorization)
- <a name="requests-for-changes"></a>[Requests for Changes](git-workflow/CONTRIBUTION_REVIEW.md#requests-for-changes)
- <a name="corrective-development-and-revision"></a>[Corrective Development and Revision](git-workflow/CONTRIBUTION_REVIEW.md#corrective-development-and-revision)
- <a name="approval-validity-and-invalidation"></a>[Approval Validity and Invalidation](git-workflow/CONTRIBUTION_REVIEW.md#approval-validity-and-invalidation)
- <a name="re-review-and-reapproval"></a>[Re-Review and Reapproval](git-workflow/CONTRIBUTION_REVIEW.md#re-review-and-reapproval)
- <a name="review-conversation-resolution"></a>[Review Conversation Resolution](git-workflow/CONTRIBUTION_REVIEW.md#review-conversation-resolution)
- <a name="native-review-dismissal"></a>[Native Review Dismissal](git-workflow/CONTRIBUTION_REVIEW.md#native-review-dismissal)
- <a name="deferred-and-suspended-contributions"></a>[Deferred and Suspended Contributions](git-workflow/CONTRIBUTION_REVIEW.md#deferred-and-suspended-contributions)
- <a name="rejection-and-withdrawal"></a>[Rejection and Withdrawal](git-workflow/CONTRIBUTION_REVIEW.md#rejection-and-withdrawal)
- <a name="replacement-contributions-and-reopening"></a>[Replacement Contributions and Reopening](git-workflow/CONTRIBUTION_REVIEW.md#replacement-contributions-and-reopening)
- <a name="disposition-evidence-and-verification"></a>[Disposition Evidence and Verification](git-workflow/CONTRIBUTION_REVIEW.md#disposition-evidence-and-verification)
- <a name="approval-and-revision-procedure-maintenance"></a>[Approval and Revision Procedure Maintenance](git-workflow/CONTRIBUTION_REVIEW.md#approval-and-revision-procedure-maintenance)

## Merge Authority and Integration Strategy

[Read the authoritative merge authority and integration strategy requirements](git-workflow/INTEGRATION_AND_CONFLICTS.md#merge-authority-and-integration-strategy).

- <a name="integration-principles"></a>[Integration Principles](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-principles)
- <a name="approved-integration-strategy"></a>[Approved Integration Strategy](git-workflow/INTEGRATION_AND_CONFLICTS.md#approved-integration-strategy)
- <a name="integration-commit-messages"></a>[Integration Commit Messages](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-commit-messages)
- <a name="integration-authority"></a>[Integration Authority](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-authority)
- <a name="integration-readiness"></a>[Integration Readiness](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-readiness)
- <a name="revision-bound-integration"></a>[Revision-Bound Integration](git-workflow/INTEGRATION_AND_CONFLICTS.md#revision-bound-integration)
- <a name="controlled-privileged-integration"></a>[Controlled Privileged Integration](git-workflow/INTEGRATION_AND_CONFLICTS.md#controlled-privileged-integration)
- <a name="automatic-integration"></a>[Automatic Integration](git-workflow/INTEGRATION_AND_CONFLICTS.md#automatic-integration)
- <a name="integration-execution-and-failure-handling"></a>[Integration Execution and Failure Handling](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-execution-and-failure-handling)
- <a name="post-integration-verification"></a>[Post-Integration Verification](git-workflow/INTEGRATION_AND_CONFLICTS.md#post-integration-verification)
- <a name="integration-evidence-and-issue-completion"></a>[Integration Evidence and Issue Completion](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-evidence-and-issue-completion)
- <a name="integration-procedure-maintenance"></a>[Integration Procedure Maintenance](git-workflow/INTEGRATION_AND_CONFLICTS.md#integration-procedure-maintenance)

## Conflict Resolution and Rejected Changes

[Read the authoritative conflict resolution and rejected changes requirements](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-resolution-and-rejected-changes).

- <a name="conflict-resolution-principles"></a>[Conflict Resolution Principles](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-resolution-principles)
- <a name="conflict-assessment"></a>[Conflict Assessment](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-assessment)
- <a name="requirements-based-conflict-resolution"></a>[Requirements-Based Conflict Resolution](git-workflow/INTEGRATION_AND_CONFLICTS.md#requirements-based-conflict-resolution)
- <a name="technical-conflict-resolution"></a>[Technical Conflict Resolution](git-workflow/INTEGRATION_AND_CONFLICTS.md#technical-conflict-resolution)
- <a name="conflict-resolution-verification"></a>[Conflict Resolution Verification](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-resolution-verification)
- <a name="unsuccessful-or-interrupted-conflict-resolution"></a>[Unsuccessful or Interrupted Conflict Resolution](git-workflow/INTEGRATION_AND_CONFLICTS.md#unsuccessful-or-interrupted-conflict-resolution)
- <a name="corrective-development-before-integration"></a>[Corrective Development Before Integration](git-workflow/INTEGRATION_AND_CONFLICTS.md#corrective-development-before-integration)
- <a name="rejected-contributions"></a>[Rejected Contributions](git-workflow/INTEGRATION_AND_CONFLICTS.md#rejected-contributions)
- <a name="corrective-changes-following-integration"></a>[Corrective Changes Following Integration](git-workflow/INTEGRATION_AND_CONFLICTS.md#corrective-changes-following-integration)
- <a name="revert-requirements"></a>[Revert Requirements](git-workflow/INTEGRATION_AND_CONFLICTS.md#revert-requirements)
- <a name="corrective-development-and-issue-disposition"></a>[Corrective Development and Issue Disposition](git-workflow/INTEGRATION_AND_CONFLICTS.md#corrective-development-and-issue-disposition)
- <a name="security-and-exceptional-repository-recovery"></a>[Security and Exceptional Repository Recovery](git-workflow/INTEGRATION_AND_CONFLICTS.md#security-and-exceptional-repository-recovery)
- <a name="corrective-integration-and-verification"></a>[Corrective Integration and Verification](git-workflow/INTEGRATION_AND_CONFLICTS.md#corrective-integration-and-verification)
- <a name="conflict-and-corrective-development-maintenance"></a>[Conflict and Corrective Development Maintenance](git-workflow/INTEGRATION_AND_CONFLICTS.md#conflict-and-corrective-development-maintenance)

## Code Ownership and Reviewer Assignment

[Read the authoritative code ownership and reviewer assignment requirements](git-workflow/CONTRIBUTION_REVIEW.md#code-ownership-and-reviewer-assignment).

- <a name="ownership-and-review-responsibilities"></a>[Ownership and Review Responsibilities](git-workflow/CONTRIBUTION_REVIEW.md#ownership-and-review-responsibilities)
- <a name="current-code-ownership-arrangement"></a>[Current Code Ownership Arrangement](git-workflow/CONTRIBUTION_REVIEW.md#current-code-ownership-arrangement)
- <a name="reviewer-selection-and-eligibility"></a>[Reviewer Selection and Eligibility](git-workflow/CONTRIBUTION_REVIEW.md#reviewer-selection-and-eligibility)
- <a name="reviewer-requests-and-assignment"></a>[Reviewer Requests and Assignment](git-workflow/CONTRIBUTION_REVIEW.md#reviewer-requests-and-assignment)
- <a name="reviewer-availability-and-changes"></a>[Reviewer Availability and Changes](git-workflow/CONTRIBUTION_REVIEW.md#reviewer-availability-and-changes)
- <a name="specialist-and-community-review"></a>[Specialist and Community Review](git-workflow/CONTRIBUTION_REVIEW.md#specialist-and-community-review)
- <a name="ai-assisted-review-and-reviewer-roles"></a>[AI-Assisted Review and Reviewer Roles](git-workflow/CONTRIBUTION_REVIEW.md#ai-assisted-review-and-reviewer-roles)
- <a name="formal-code-ownership-reassessment"></a>[Formal Code Ownership Reassessment](git-workflow/CONTRIBUTION_REVIEW.md#formal-code-ownership-reassessment)
- <a name="future-code-ownership-requirements"></a>[Future Code Ownership Requirements](git-workflow/CONTRIBUTION_REVIEW.md#future-code-ownership-requirements)
- <a name="code-ownership-and-reviewer-assignment-verification"></a>[Code Ownership and Reviewer Assignment Verification](git-workflow/CONTRIBUTION_REVIEW.md#code-ownership-and-reviewer-assignment-verification)
- <a name="code-ownership-and-reviewer-assignment-maintenance"></a>[Code Ownership and Reviewer Assignment Maintenance](git-workflow/CONTRIBUTION_REVIEW.md#code-ownership-and-reviewer-assignment-maintenance)

## Repository Configuration and Rulesets

[Read the authoritative repository configuration and rulesets requirements](git-workflow/REPOSITORY_PROTECTIONS.md#repository-configuration-and-rulesets).

- <a name="repository-protection-principles"></a>[Repository Protection Principles](git-workflow/REPOSITORY_PROTECTIONS.md#repository-protection-principles)
- <a name="authoritative-integration-branch-configuration"></a>[Authoritative Integration Branch Configuration](git-workflow/REPOSITORY_PROTECTIONS.md#authoritative-integration-branch-configuration)
- <a name="layered-repository-protection"></a>[Layered Repository Protection](git-workflow/REPOSITORY_PROTECTIONS.md#layered-repository-protection)
- <a name="main-integrity-ruleset"></a>[Main Integrity Ruleset](git-workflow/REPOSITORY_PROTECTIONS.md#main-integrity-ruleset)
- <a name="main-integration-ruleset"></a>[Main Integration Ruleset](git-workflow/REPOSITORY_PROTECTIONS.md#main-integration-ruleset)
- <a name="effective-protection-requirements"></a>[Effective Protection Requirements](git-workflow/REPOSITORY_PROTECTIONS.md#effective-protection-requirements)
- <a name="controlled-maintainer-integration"></a>[Controlled Maintainer Integration](git-workflow/REPOSITORY_PROTECTIONS.md#controlled-maintainer-integration)
- <a name="privileged-integration-evidence"></a>[Privileged Integration Evidence](git-workflow/REPOSITORY_PROTECTIONS.md#privileged-integration-evidence)
- <a name="repository-merge-configuration"></a>[Repository Merge Configuration](git-workflow/REPOSITORY_PROTECTIONS.md#repository-merge-configuration)
- <a name="automatic-integration-and-lifecycle-configuration"></a>[Automatic Integration and Lifecycle Configuration](git-workflow/REPOSITORY_PROTECTIONS.md#automatic-integration-and-lifecycle-configuration)
- <a name="code-ownership-and-review-configuration"></a>[Code Ownership and Review Configuration](git-workflow/REPOSITORY_PROTECTIONS.md#code-ownership-and-review-configuration)
- <a name="signing-and-development-infrastructure-configuration"></a>[Signing and Development Infrastructure Configuration](git-workflow/REPOSITORY_PROTECTIONS.md#signing-and-development-infrastructure-configuration)
- <a name="historical-branch-protection"></a>[Historical Branch Protection](git-workflow/REPOSITORY_PROTECTIONS.md#historical-branch-protection)
- <a name="security-and-unrelated-configuration-preservation"></a>[Security and Unrelated Configuration Preservation](git-workflow/REPOSITORY_PROTECTIONS.md#security-and-unrelated-configuration-preservation)
- <a name="repository-configuration-assessment-and-authorization"></a>[Repository Configuration Assessment and Authorization](git-workflow/REPOSITORY_PROTECTIONS.md#repository-configuration-assessment-and-authorization)
- <a name="configuration-change-sequencing"></a>[Configuration Change Sequencing](git-workflow/REPOSITORY_PROTECTIONS.md#configuration-change-sequencing)
- <a name="repository-configuration-verification"></a>[Repository Configuration Verification](git-workflow/REPOSITORY_PROTECTIONS.md#repository-configuration-verification)
- <a name="repository-protection-maintenance"></a>[Repository Protection Maintenance](git-workflow/REPOSITORY_PROTECTIONS.md#repository-protection-maintenance)

## Pull Request Template Requirements

[Read the authoritative pull request template requirements requirements](git-workflow/PULL_REQUESTS.md#pull-request-template-requirements).

- <a name="canonical-template"></a>[Canonical Template](git-workflow/PULL_REQUESTS.md#canonical-template)
- <a name="template-information-requirements"></a>[Template Information Requirements](git-workflow/PULL_REQUESTS.md#template-information-requirements)
- <a name="template-completion"></a>[Template Completion](git-workflow/PULL_REQUESTS.md#template-completion)
- <a name="progressive-template-maintenance"></a>[Progressive Template Maintenance](git-workflow/PULL_REQUESTS.md#progressive-template-maintenance)
- <a name="template-instructions-and-references"></a>[Template Instructions and References](git-workflow/PULL_REQUESTS.md#template-instructions-and-references)
- <a name="template-verification"></a>[Template Verification](git-workflow/PULL_REQUESTS.md#template-verification)
- <a name="template-maintenance-and-authority"></a>[Template Maintenance and Authority](git-workflow/PULL_REQUESTS.md#template-maintenance-and-authority)

## Technical References

The following references provide information about Git and GitHub capabilities relevant to this workflow. Apply Asterweave's approved project requirements when using these capabilities.

| Subject | Reference |
| --- | --- |
| Git branch references | [Git check-ref-format](https://git-scm.com/docs/git-check-ref-format) |
| Git commits | [Git commit](https://git-scm.com/docs/git-commit) |
| Structured commit conventions | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) |
| Git synchronization and conflict resolution | [Git merge](https://git-scm.com/docs/git-merge) |
| History-preserving corrective changes | [Git revert](https://git-scm.com/docs/git-revert) |
| Pull requests | [About pull requests](https://docs.github.com/en/pull-requests/reference/pull-requests) |
| Pull request reviews | [About pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) |
| Integration strategies | [About merge methods on GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github) |
| Revision-bound integration | [REST API endpoints for pull requests](https://docs.github.com/en/rest/pulls/pulls#merge-a-pull-request) |
| Repository protection | [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) |
| Native protection requirements | [Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) |
| Code ownership | [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) |
| Pull request templates | [Creating a pull request template for your repository](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository) |

## Related Documentation

- [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [Development Documentation](README.md)
- [Contributor Policy](../../CONTRIBUTING.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Coding Standards](CODE_STYLE.md)
- [Testing Standards](TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Security Policy](../../SECURITY.md)
- [Code of Conduct](../../CODE_OF_CONDUCT.md)
- [Project License](../../LICENSE)
- [Project Notice](../../NOTICE)
- [Authors and Contributors](../../AUTHORS.md)
- [Pull Request Template](../../.github/pull_request_template.md)
- [Establish Git and Pull Request Workflow — ARCH-00066](https://github.com/ja-sanborn/asterweave/issues/66)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
