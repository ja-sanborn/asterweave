# Git and Pull Request Workflow

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Workflow Authority and Responsibilities](#workflow-authority-and-responsibilities)
- [Governance, Review and Maintainer Approval](#governance-review-and-maintainer-approval)
- [Branching Strategy and Branch Naming](#branching-strategy-and-branch-naming)
- [Branch Lifecycle and Historical Preservation](#branch-lifecycle-and-historical-preservation)
- [Commit Conventions and Organization](#commit-conventions-and-organization)
- [Development Traceability](#development-traceability)
- [Pull Request Initiation and Documentation](#pull-request-initiation-and-documentation)
- [Contribution Review](#contribution-review)
- [Contribution Approval, Rejection and Revision](#contribution-approval-rejection-and-revision)
- [Merge Authority and Integration Strategy](#merge-authority-and-integration-strategy)
- [Conflict Resolution and Rejected Changes](#conflict-resolution-and-rejected-changes)
- [Code Ownership and Reviewer Assignment](#code-ownership-and-reviewer-assignment)
- [Repository Configuration and Rulesets](#repository-configuration-and-rulesets)
- [Pull Request Template Requirements](#pull-request-template-requirements)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)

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
- CI execution, provisioning and maintenance, governed by [Continuous Integration](CONTINUOUS_INTEGRATION.md).
- Deployment and release automation.
- CodeQL configuration or other deferred security infrastructure.
- General contributor, community or security policies.

Introduce or amend these responsibilities only through their applicable approved work and authorization processes.

### Requirement Terminology

Apply the requirement terminology established in the Documentation Standards.

Use mandatory requirements, recommendations, permitted choices, prohibitions and approved exceptions consistently.

Distinguish approved workflow requirements from native platform capabilities, illustrative examples, historical practices and proposed future arrangements.

## Governance, Review and Maintainer Approval

### Governance Model

Asterweave currently operates under a sole-maintainer governance model.

The maintainer retains final authority over contribution acceptance, applicable review dispositions, repository administration, approved exceptions and integration into the canonical project.

Human and AI contributors must follow equivalent applicable substantive development, review and verification requirements according to their responsibilities, authority and capabilities.

The project does not establish artificial reviewer identities, automated approving-review mechanisms or nominal separation of responsibilities merely to satisfy native platform approval requirements.

### Review and Approval Terminology

Distinguish contributor self-review, independent verification, independent AI-assisted verification, independent human review, maintainer review, maintainer approval, native approving reviews, merge authorization and integration verification.

Contributor self-review is the evaluation of proposed changes by their responsible author or contributor.

Independent verification establishes actual evidence separately from the implementation activity or unverified success claims and evaluates that evidence against applicable requirements.

Independent AI-assisted verification may satisfy applicable independent verification objectives where the methods, evidence and resulting assessment are sufficient. It does not independently constitute independent human review.

Independent human review requires a suitably qualified human reviewer with appropriate independence from the responsible authorship of the proposed contribution.

Maintainer review is the maintainer's actual evaluation of proposed changes and applicable review and verification evidence.

Maintainer approval is the maintainer's explicit acceptance of identified proposed changes.

A native approving review is an approving review recorded through GitHub's applicable pull request review mechanism.

Merge authorization is explicit maintainer permission to integrate identified proposed changes.

Integration verification independently establishes the actual resulting repository state following integration.

Do not represent one activity as establishing another unless the applicable requirements and actual evidence support that conclusion.

### Applicable Review Pathways

Apply the ordinary contributor review pathway or the sole-maintainer review pathway according to the actual authorship, contributor responsibilities, reviewer availability, applicable requirements and approved repository configuration.

Both pathways require applicable contributor review, maintainer review and acceptance, independent verification, resolution of material review findings, explicit merge authorization and integration verification.

The applicable review pathway must not be selected solely to avoid a review, approval, verification or security requirement.

### Ordinary Contributor Review Pathway

Apply the ordinary contributor review pathway when an eligible independent reviewer is available and the applicable review requirements can legitimately be satisfied.

Obtain applicable human review and valid native approving-review evidence in accordance with approved repository protection requirements.

The maintainer may perform the applicable human review and submit a native approving review where the maintainer is eligible to review the proposed contribution and sufficient independence exists.

Additional reviewers may participate according to their qualifications, applicable responsibilities, availability and authorized repository permissions.

Native approving reviews do not independently establish final maintainer acceptance, merge authorization or satisfaction of applicable verification requirements.

Resolve material review findings and obtain applicable maintainer acceptance and separate integration authorization before merging.

Do not use the sole-maintainer review pathway to avoid legitimately available and applicable independent review or native approval requirements.

### Sole-Maintainer Review Pathway

The sole-maintainer review pathway accommodates legitimate development where the maintainer is the pull request author or bears responsible authorship and oversight of authorized AI-assisted or AI-generated contributions, and an eligible independent approving reviewer is unavailable.

Use this pathway only while the applicable sole-maintainer governance conditions remain established and the approved repository configuration supports the pathway.

The maintainer must actually review the identified proposed changes and the applicable verification evidence.

Perform applicable independent verification in accordance with Issue Management and the Testing Standards.

Resolve material review findings, verification failures, outstanding requirements and applicable limitations before integration, subject to authorized exception and reconciliation procedures.

Obtain explicit maintainer approval of the identified proposed changes.

Record the applicable review pathway, the reviewed revision, maintainer review and approval evidence, material review dispositions and the relevant verification evidence.

Independent human review and native approving-review evidence are not mandatory solely by virtue of the ordinary contributor review pathway when the expressly approved sole-maintainer pathway legitimately applies.

This provision does not waive an independent human review requirement established by another applicable governing requirement, an approved issue or an explicitly approved risk-specific review decision.

Where such an additional requirement applies and cannot be satisfied, obtain an authorized resolution before proceeding.

The sole-maintainer pathway does not establish independent human review of maintainer-authored changes.

Do not represent maintainer self-approval, an AI-generated assessment or a native merge event as a native approving review.

### Independent Verification and AI-Assisted Review

Perform independent verification using methods and evidence appropriate to the applicable verification objectives.

Independently establish the actual verification subject, relevant requirements, resulting state and available evidence.

Do not treat successful mutation responses, implementation summaries, repeated success claims, generated predictions or the existence of a separate review context as sufficient independent verification.

AI contributors may assist with source inspection, requirements comparison, review analysis, applicable test execution, repository inspection, evidence retrieval, discrepancy identification and other authorized verification activities.

AI contributors must disclose material verification limitations and distinguish actual observations from predictions, participant confirmations and inferred conclusions.

A separate AI agent, session or tool may be used where beneficial. Its involvement does not independently establish the accuracy or independence of the resulting verification.

Select additional review and verification measures according to applicable requirements, complexity, material risks and the nature of the proposed changes.

AI contributors must not independently grant maintainer approval, determine final contribution acceptance or authorize integration.

### Maintainer Review and Approval Evidence

Maintain sufficient evidence to establish the maintainer's actual review confirmation and explicit approval of identified proposed changes.

Identify the applicable pull request and reviewed revision.

Record applicable material findings, their dispositions, verification results, outstanding limitations and approved exceptions.

The maintainer may record approval directly or explicitly provide approval through an authorized collaboration mechanism for accurate recording in the applicable development record.

An authorized contributor may record the maintainer's explicit statements with accurate attribution.

Do not infer maintainer approval solely from issue assignment, implementation authorization, successful verification, pull request creation, native review state or merge completion.

Maintain review and approval evidence in the applicable pull request or development issue. Cross-reference existing authoritative evidence rather than unnecessarily duplicate records.

Independently retrieve and verify the applicable recorded evidence.

Distinguish verification of a recorded maintainer statement from direct observation of the human review activity.

Reassess review, approval and verification applicability when the proposed changes or relevant integration conditions materially change.

### Integration Authorization and Native Repository Protections

The sole-maintainer review pathway does not independently authorize merging or use of privileged repository capabilities.

Obtain explicit merge authorization after applicable review, approval and verification requirements have been satisfied or formally reconciled.

Use only approved integration mechanisms and applicable repository configurations.

Where the approved sole-maintainer integration procedure requires a native administrative or pull-request-only bypass mechanism, its use must remain within the expressly approved procedure, actor restrictions, applicable ruleset scope and identified integration authorization.

Do not use native bypass capabilities to avoid unrelated repository safeguards, resolve unavailable verification through unsupported assertions, integrate unapproved changes or circumvent applicable project requirements.

Do not use the sole-maintainer pathway to authorize direct changes to protected branches, unauthorized history modification or changes to protected historical references.

Record the applicable integration procedure and actual privileged operation when one is used. Preserve sufficient evidence to identify the affected pull request, approved revision, actor, resulting state and applicable authorization.

A native merge event alone does not establish that a privileged bypass operation occurred.

Verify applicable native bypass evidence where required and disclose unavailable evidence accurately.

The exact permitted mechanisms, configuration and integration requirements are established by the applicable approved repository protection and merge provisions.

### Review and Verification Classifications

Apply the authoritative verification classifications established in Issue Management and the Testing Standards.

Assess review, approval, native review evidence, independent verification and integration verification as distinct objectives where applicable.

Classify a review or verification requirement as Not applicable only when the governing requirements legitimately exclude that requirement from the applicable development activity.

Where the expressly approved sole-maintainer review pathway applies, independent human review and native approving-review evidence may be Not applicable unless separately required.

Do not use Not applicable to represent unavailable required evidence, omitted verification, unresolved failures or approved exceptions.

Where a required review or verification objective cannot be satisfied, preserve its actual classification and follow the applicable exception and reconciliation requirements.

Do not convert an unavailable native approval record into successful native approval verification.

Preserve historical verification classifications and previously approved exception scopes. The introduction of the sole-maintainer review pathway does not retroactively amend prior requirements, verification results or approved exceptions.

### Governance and Reviewer Availability Reassessment

Reassess the applicability of the sole-maintainer governance model when material changes affect maintainer participation, qualified reviewer availability, repository ownership, repository permissions, contributor responsibilities, native platform capabilities or applicable development risks.

Additional contributors do not independently establish independent reviewer availability. Evaluate actual qualifications, independence, authority and availability.

Where legitimate independent human review and native approval become sustainably available, assess whether the ordinary contributor review pathway should become the applicable default for affected work.

Review the associated repository protections, bypass permissions, code ownership, reviewer assignment, evidence requirements and contributor instructions.

Obtain explicit maintainer approval for material governance, policy or configuration changes before implementation.

Do not automatically retain sole-maintainer privileges or alternative procedures after their governing conditions cease to apply.

Preserve applicable historical evidence and avoid unnecessary retrospective conformity work.

## Branching Strategy and Branch Naming

### Branching Strategy

Asterweave uses a protected authoritative integration branch and focused working branches for applicable authorized development.

The `main` branch is the canonical active integration branch for current project development.

Integrate ordinary version-controlled development changes into `main` through the applicable approved pull request, review, verification and integration procedures.

Do not perform ordinary development through direct changes to `main`.

The presence of an integrated change in `main` does not independently establish official release availability, completion of its associated development issue or satisfaction of applicable verification requirements.

Use focused working branches to isolate proposed changes, preserve unrelated work and support meaningful development, review and integration.

Prefer a simple branching topology appropriate to the current project scope, contributor arrangements and development requirements.

Do not establish permanent development, staging, release, production or other specialized integration branches without demonstrated need and explicit maintainer approval.

Additional branching arrangements may be established through applicable approved requirements when justified by development, release management, maintenance or integration needs.

### Working Branch Scope

Create working branches for applicable authorized development activities.

Prefer one cohesive working branch supporting one independently reviewable pull request for an accepted implementation story or confirmed and accepted defect.

A cohesive working branch may include implementation, verification resources, documentation, configuration and other supporting changes required by its approved scope.

Do not separate related resource changes into distinct working branches solely because their file types, directory locations or technical responsibilities differ.

Multiple working branches or pull requests may be used for an individual development issue when justified by independently reviewable increments, distinct deliverables or applicable integration requirements and authorized in accordance with Issue Management.

Use distinct working branches for unrelated development work.

Do not combine unrelated stories, defects or improvements into a working branch merely to reduce branch or pull request administration.

Research, discussion, requirements design, review and other activities that do not require version-controlled repository changes do not independently require a working branch.

Configuration-only work does not independently require a Git branch unless applicable version-controlled changes form part of its approved deliverables.

Working branch creation, naming, availability or association with an issue does not independently establish development acceptance, implementation authorization or integration authorization.

### Working Branch Categories

Use the following working branch categories according to the principal purpose of the proposed repository changes.

| Category | Responsibility |
| --- | --- |
| `feature` | New capabilities, technical enablers, infrastructure and other substantive additions. |
| `fix` | Correction of defects or established incorrect behavior. |
| `refactor` | Internal restructuring intended to preserve applicable external behavior and requirements. |
| `docs` | Documentation, explanatory guidance, governance and documentation-oriented standards. |

Select the category according to the principal purpose of the complete proposed change rather than every individual affected resource.

Include applicable supporting implementation, tests, documentation, configuration and other resources within the cohesive approved change.

Branch categories do not establish issue classifications, issue types, development priorities, acceptance criteria or authorization.

Do not introduce additional branch categories solely to distinguish routine supporting changes, contributors, development tools or implementation environments.

Obtain explicit maintainer approval before introducing additional working branch categories.

### Working Branch Naming

Name ordinary issue-associated working branches using the following structure:

`category/issue-id[-description]`

Use an approved lowercase working branch category followed by a single forward slash.

Use the applicable approved development issue identifier in lowercase without surrounding brackets.

Preserve the identifier's approved numeric representation, including required leading zeroes.

Follow the applicable Issue Management identifier requirements. Do not introduce separate branch-specific issue numbering, truncate identifiers or assign unapproved issue classifications.

Prefer the concise category and issue identifier form for ordinary development.

A descriptive suffix may be included where it improves branch identification, communicates meaningful distinctions or differentiates multiple working branches associated with the same development issue.

Where a description is included, separate it from the issue identifier with a hyphen. Use concise, descriptive English words. Do not require reproduction of the complete issue title.

Use lowercase ASCII letters, decimal digits and hyphens within the branch name components.

Use hyphens to separate descriptive words. Do not use spaces, underscores, additional slash-separated hierarchies or unnecessary punctuation in ordinary working branch names.

Ensure the complete branch name satisfies applicable Git branch-reference validity requirements.

Avoid unnecessary branch-name length, redundant terminology and transient information.

Do not encode contributor identity, AI tool identity, development status, issue priority, conversation identity or implementation dates in ordinary working branch names unless an expressly approved specialized requirement establishes otherwise.

Illustrative conforming branch names include:

- `docs/arch-00066`
- `docs/arch-00066-git-workflow`

These examples establish the naming structure and do not independently authorize creation of the identified branches.

### Branch Naming and Issue Traceability

Associate ordinary implementation working branches with their applicable approved development issues.

Verify the actual issue identifier and applicable authorization before creating an issue-associated working branch.

Do not use retired historical issue identifiers as identifiers for new development.

Where an approved development issue requires multiple working branches, preserve its applicable identifier in each branch name.

Use distinct descriptive suffixes where necessary to distinguish branches that would otherwise have identical names or where additional identification materially improves traceability.

Do not introduce mandatory branch sequence numbers where descriptive names provide sufficient differentiation.

Assess branch naming and traceability when an authorized issue reclassification, scope amendment, split or other material development change affects an active working branch.

Preserve existing repository history, pull request associations, development evidence and historical references.

Obtain applicable authorization before renaming branches or materially changing their established relationships.

Do not retrospectively rename historical branches or modify historical development records solely to achieve conformity with subsequently established naming conventions.

Follow the applicable development traceability requirements when recording branch, commit and pull request relationships.

### Branching and Development Dependencies

Prefer independently reviewable working branches based on the applicable current authoritative integration state.

Assess approved prerequisites, existing working branches and relevant repository changes before creating dependent development branches.

Do not establish speculative stacked branches, long-lived development hierarchies or parallel integration paths without demonstrated need.

Where development requires changes that depend on another unmerged working branch, identify the dependency, expected integration order, review boundaries and applicable verification conditions.

Obtain explicit maintainer approval for material departures from the ordinary main-based branching strategy.

Do not use branch topology to circumvent issue prerequisites, established development sequencing, applicable review requirements or separate authorization boundaries.

### Canonical Working Branches and Contributor Forks

Use canonical repository working branches only through applicable authorized access and approved development activities.

Human and AI contributors must respect applicable repository permissions, maintainer authorization and project safeguards.

Contributors may develop independently in forks and other repositories in accordance with the project license.

Contributors preparing authorized changes for integration into the canonical project should follow the applicable working branch naming, scope, traceability and review requirements.

Fork ownership or access does not independently establish authority to modify the canonical repository or submit changes for project integration contrary to applicable contribution requirements.

Do not require canonical repository write permissions solely to enable an external contribution.

Follow the Contributor Policy and applicable pull request procedures when preparing contributions from forks or other authorized development arrangements.

Do not introduce confidential vulnerability information, credentials, sensitive personal information or unauthorized private content into public branch names, public working branches or public development records.

Follow the Security Policy and applicable approved confidential corrective-development procedures.

### Historical Branches

Protected historical branches are reference resources and are not ordinary active development or integration branches.

Preserve the designated historical branches and their applicable protections.

Do not rename, update, delete, merge into or otherwise modify protected historical branches through ordinary development activities.

Historical branch names are exempt from prospective ordinary working branch naming conventions.

The presence of a historical branch name resembling an ordinary working branch category does not establish that the historical branch is eligible for development, synchronization, integration or retirement.

Treat historical content as reference material unless applicable requirements or explicitly approved decisions establish otherwise.

Do not infer current architectural, technical, testing or workflow requirements solely from historical branch content.

### Branch Naming Maintenance and Exceptions

Apply the approved naming conventions prospectively.

Review working branch names and classifications for conformity during applicable branch creation, development and pull request verification.

Resolve material naming or traceability discrepancies through authorized corrective procedures.

Obtain explicit approval for material departures from mandatory working branch requirements.

Permit the native service-generated branch naming, proposal commit conventions and applicable proposal maintenance behavior of Dependabot within an explicitly approved automated dependency-maintenance arrangement.

Do not require these native proposal resources to reproduce ordinary issue-associated contributor branch names or contributor-authored commit conventions where the approved service controls their generation.

Establish applicable development issue traceability and review evidence before accepting or integrating the proposed dependency changes.

Do not extend this specialized arrangement to ordinary contributor-created branches, unrelated automation, protected integration branches or protected historical references.

Do not automatically rewrite repository history, rename protected references or invalidate legitimate historical development records to enforce prospective naming conventions.

Maintain applicable workflow documentation and contributor guidance when branch categories, naming conventions or branching responsibilities are materially amended.

### Temporary Working Branch Principle

Working branches are temporary development resources.

Retire ordinary working branches when their approved development and integration responsibilities have been fulfilled and no applicable dependency or preservation requirement requires their continued existence.

Prefer automatic deletion of ordinary working branches following successful authorized pull request integration.

Routine automatic deletion under the approved branch lifecycle and repository configuration is an expected consequence of authorized integration and does not independently require additional maintainer authorization.

Preserve applicable development history, pull request records, significant decisions and verification evidence through their designated authoritative records.

Do not retain merged working branches solely as redundant historical references.

Do not apply ordinary working branch retirement procedures to protected historical branches or other protected integration references.

Follow the applicable branch lifecycle, dependency preservation and repository protection requirements.

## Branch Lifecycle and Historical Preservation

### Working Branch Lifecycle

Treat ordinary working branches as temporary development resources supporting approved development, review, verification and integration activities.

Maintain working branches while their approved responsibilities, unfinished work, applicable dependencies or preservation requirements justify their continued existence.

Retire ordinary working branches when their responsibilities have been fulfilled and applicable preservation conditions have been satisfied.

Do not retain merged working branches solely as redundant historical references.

Apply the approved branch naming, authorization, traceability, security and repository protection requirements throughout the branch lifecycle.

### Working Branch Preparation and Creation

Create a working branch only for an authorized activity requiring an applicable version-controlled development resource.

Before creating a working branch, verify the intended repository, applicable development authorization, approved scope, issue identifier, prerequisite conditions, relevant existing branches and intended integration baseline.

Prefer creating ordinary working branches from the applicable current authoritative integration revision.

Establish the actual starting revision rather than relying solely on a potentially outdated local reference, previous observation or assumed repository state.

Select a branch name conforming to the approved branching and naming requirements.

Assess existing branches and pull requests associated with the applicable development issue before creating another branch.

Do not overwrite, reset, replace or delete an existing branch solely because its name conflicts with the intended working branch name.

Where an existing branch may support the authorized work, assess its actual contents, ownership, scope, revision, dependencies and associated development records before reuse.

Routine working branch creation within explicitly authorized branch-based implementation does not independently require an additional maintainer approval.

Working branch creation does not authorize pull request creation, integration, issue closure or subsequent development activation.

Independently verify the resulting branch identity, repository, initial revision and applicable development association.

### Working Branch Maintenance

Maintain working branches according to their approved scope and applicable development responsibilities.

Preserve unrelated work, applicable dependencies, contribution attribution and significant development evidence.

Verify relevant branch state before performing material changes, especially where multiple contributors, tools or development environments may affect the same branch.

Do not assume that a previously observed branch revision remains current.

Identify unexpected changes, conflicting updates, unrelated modifications and other material discrepancies before proceeding with affected development activities.

Do not overwrite or discard another contributor's changes or unverified work to resolve a branch-state discrepancy.

Maintain applicable verification resources, documentation and development evidence as the working branch evolves.

Follow the approved commit, review, verification and reporting requirements.

Do not introduce unrelated changes into an existing working branch merely because the branch is available.

### Working Branch Synchronization

Assess working branch synchronization requirements according to changes in the applicable integration baseline, dependencies, repository protections, integration readiness and verification relevance.

Synchronize working branches when required by applicable approved requirements or when material development, verification or integration considerations justify synchronization.

Do not require synchronization solely because unrelated changes have been integrated into the authoritative branch.

Identify the intended synchronization source and target, their actual revisions and the applicable development relationships before performing synchronization.

Prefer synchronization methods that preserve existing published commit identities and do not rewrite shared repository history.

Merge applicable base-branch changes into a working branch where appropriate and consistent with the approved integration strategy and development constraints.

Use alternative synchronization methods only where their effects, applicable authorization and preservation requirements have been established.

Assess synchronization conflicts and resulting changes against applicable approved requirements.

Do not resolve material conflicts by silently discarding approved behavior, unrelated changes, verification resources or governing requirements.

Follow the approved conflict resolution and review procedures.

Independently verify the resulting working branch state.

Reassess previously established review, approval and verification evidence when synchronization changes the reviewed revision, relevant content, dependencies or applicable integration conditions.

Repeat or supplement affected verification where required.

### History Rewriting and Destructive Operations

Preserve established Git history and applicable repository references.

Do not rewrite or destructively modify existing repository history without explicit applicable maintainer authorization.

Operations that replace established commits, rewrite published history, force-update branches or reset published references require explicit authorization and applicable preservation safeguards.

Do not infer authorization for history-rewriting operations from ordinary implementation, synchronization, pull request creation or merge authorization.

Before performing an approved history-rewriting operation, establish its scope, affected references, existing work, contributor dependencies, expected remote state, preservation requirements and consequences for review and verification evidence.

Use appropriate safeguards to prevent unintended overwriting of intervening changes or unrelated work.

Preserve significant applicable development evidence and independently verify the resulting repository state.

Do not use history rewriting or destructive operations to conceal mistakes, remove material development evidence, circumvent review requirements or integrate unapproved changes.

Ordinary development does not authorize rewriting protected integration branches or historical references.

### Integration and Branch Retirement Readiness

Assess ordinary working branch retirement readiness before integrating its associated pull request.

Identify the actual working branch, applicable approved revision, integration target, associated pull requests and dependent development activities.

Verify that retirement will not discard unfinished or unrelated work, invalidate necessary development arrangements or violate applicable preservation requirements.

Identify and reconcile dependent pull requests, stacked branches and other development resources that rely on continued availability of the working branch.

Preserve significant approved decisions, implementation references, review and approval evidence, verification results, material limitations and other applicable development evidence through their designated authoritative records.

Do not rely solely on continued availability of an ordinary working branch to preserve required development evidence.

Where retirement prerequisites are not satisfied, resolve the applicable dependency or preservation concern before proceeding with an integration operation that would automatically delete the branch.

Follow the approved integration and maintainer authorization requirements.

### Automatic Retirement of Successfully Merged Branches

Prefer automatic deletion of ordinary working branches following successful authorized pull request integration.

Maintain the applicable repository configuration supporting automatic retirement of ordinary merged working branches.

Routine automatic deletion of an eligible working branch is an expected consequence of authorized integration and does not independently require additional maintainer authorization.

Independently verify the actual integration result and applicable remote branch retirement.

Do not represent a merge, closed pull request or successful deletion response as sufficient evidence of successful integration and branch retirement without verifying the applicable resulting state.

Where automatic retirement does not occur, assess the actual reason and verify the branch's integration, eligibility and preservation conditions.

Routine manual retirement of an eligible, successfully integrated ordinary working branch may proceed as part of the authorized integration lifecycle where its retirement prerequisites have been satisfied and no additional privileged or destructive operation requires separate approval.

Do not remove or weaken repository protections, bypass applicable safeguards or delete an ineligible branch merely to achieve routine branch cleanup.

Report material retirement limitations and unresolved discrepancies.

Preserve applicable pull request records, issue records and integration evidence independently of the retired working branch.

### Integration Strategies and Retirement Evidence

Assess branch retirement eligibility according to the actual approved integration strategy and resulting repository state.

Do not assume that every original working branch commit must appear in the authoritative integration branch's ancestry following successful integration.

Squash integration, rebase integration and other approved integration methods may affect the relationship between original working branch commits and integrated commit identities.

Establish sufficient evidence of the actual integrated changes, approved revision and resulting state before retiring a working branch.

Do not rely exclusively on commit ancestry checks where the applicable integration strategy does not preserve original working branch commit ancestry.

Do not assume indefinite availability of unreachable Git objects, deleted branch references or platform restoration mechanisms.

Maintain applicable development traceability and preservation evidence in accordance with the approved workflow.

### Suspended, Rejected and Unfinished Work

Preserve working branches containing unfinished, suspended, rejected, canceled, superseded or otherwise unintegrated development while their applicable preservation responsibilities remain unresolved.

Assess the actual branch state, associated issues and pull requests, development disposition, outstanding work, dependencies, recovery needs and significant evidence before retiring such branches.

Follow the applicable Issue Management, contributor participation, rejection, suspension and cancellation requirements.

Obtain explicit maintainer approval for retirement of unintegrated working branches where deletion would discard unfinished work or materially affect established development or preservation responsibilities.

Do not infer deletion authorization solely from issue closure, contribution rejection, inactivity, an apparent lack of ownership or the age of a branch.

Resolve outstanding development and preservation requirements before deletion.

Do not establish automatic branch cleanup based solely on arbitrary inactivity or age thresholds.

Independently verify authorized branch retirement and preserve applicable disposition evidence.

### Local Working Branch Maintenance

Where development uses a local Git environment, maintain applicable local working branches and remote-tracking information according to actual development needs.

Assess unfinished local changes, unpushed commits, applicable worktrees and dependent work before removing local branch references.

Do not discard uncommitted work, unintegrated changes or unrelated local development resources through routine branch cleanup.

Retire unnecessary local branches following verified integration where applicable preservation conditions have been satisfied.

Synchronize relevant local reference information using appropriate non-destructive mechanisms.

Do not represent remote branch retirement as establishing local branch retirement.

Local cleanup requirements do not require contributors using remote repository mechanisms to establish unnecessary local Git environments.

### Branch Restoration and Follow-Up Development

Prefer creating a new working branch from the applicable current authoritative integration revision for separately authorized follow-up development.

Do not routinely restore or reuse retired working branches merely because their former development state is available.

Restore a deleted working branch only where a justified recovery, investigation or authorized continuation requirement establishes a need for its previous development state.

Assess the applicable repository, branch identity, available revision, existing references, associated development records, permissions and preservation requirements before restoration.

Obtain applicable maintainer authorization for restoration affecting canonical repository references or established development dispositions.

Independently verify the resulting branch state and reconcile relevant development evidence.

Do not assume that a deleted branch or its original commits remain recoverable.

### Protected Historical Branches

Preserve the following designated historical branches as reference resources:

- `legacy-nov-2026`
- `refactor/fnd-26-modular-architecture`

Maintain their approved historical commit references and applicable repository protections.

The designated historical branches are excluded from ordinary working branch creation, synchronization, integration, restoration, naming maintenance and retirement procedures.

Do not rename, update, delete, rebase, reset, force-update, merge into or otherwise modify the designated historical branches through ordinary development activities.

Do not remove, weaken or bypass their applicable protections to facilitate ordinary development or branch cleanup.

Do not infer retirement eligibility solely from a historical branch's name, age, activity, development category or apparent relationship to current work.

The historical branch `refactor/fnd-26-modular-architecture` remains a protected historical reference despite its resemblance to an ordinary working branch name.

Use historical content as reference material according to applicable approved requirements.

Do not automatically reintegrate historical implementation, documentation, technical decisions or workflow arrangements into current development.

Verify the protected historical references and applicable protections when repository changes or configuration activities could materially affect their preservation.

### Branch Lifecycle Verification and Maintenance

Perform independent branch lifecycle verification according to applicable development scope, authorization, risks and governing verification requirements.

Verify actual branch creation, relevant revision changes, synchronization, integration, retirement, restoration and preservation outcomes where applicable.

Record significant branch references, material lifecycle decisions, exceptional operations, discrepancies and limitations in the applicable development records.

Avoid separate administrative records for routine operations where existing repository, pull request and issue evidence establishes sufficient traceability.

Preserve the actual verification classifications and approved exception requirements.

Do not introduce automatic branch management scripts, cleanup services, Git hooks or additional development dependencies without applicable evaluation and approval.

Reassess branch lifecycle requirements when material changes affect development topology, contributor arrangements, integration strategies, repository protections or preservation responsibilities.

Maintain applicable authoritative documentation, contributor instructions and repository configuration through their approved amendment and verification procedures.

## Commit Conventions and Organization

### Commit Principles

Use Git commits to record cohesive, meaningful and traceable version-controlled development changes.

Organize commits to support understanding, review, verification, maintenance and applicable development evidence.

Apply equivalent substantive commit requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Create commits within applicable authorized development scope and approved working branch arrangements.

A commit does not independently establish development acceptance, successful verification, contribution approval, integration authorization or completion of an associated development issue.

### Commit Organization

Prefer cohesive commits that represent meaningful development changes or independently understandable implementation increments.

Select commit boundaries according to approved scope, change dependencies, reviewability, verification relevance and material development risks.

Include applicable implementation, verification resources, documentation and supporting changes together where they form a cohesive development increment.

Do not require separate commits solely because affected resources have different file types, directory locations or technical responsibilities.

Separate unrelated changes rather than combining them solely to reduce commit count or administrative effort.

Avoid arbitrary commit-size requirements, mandatory commit counts or commit boundaries based solely on the number of affected files or lines.

A development issue may be implemented through one or multiple cohesive commits according to its approved scope and applicable development needs.

Intermediate commits need not independently constitute complete development stories or releasable product versions.

Represent incomplete changes, outstanding verification and material limitations accurately.

Follow applicable requirements for incremental verification, development reporting and correction of identified problems.

### Commit Message Structure

Use clear, concise and descriptive commit messages that identify the actual changes recorded by the commit.

Use the following ordinary commit subject structure:

`type[(scope)]: description`

Use an approved lowercase commit type followed by a colon and a space.

An optional scope may appear in parentheses immediately after the commit type.

Use a concise descriptive subject identifying the principal change.

Prefer imperative English wording for commit subjects.

Avoid unnecessary ending punctuation, redundant terminology, vague descriptions and transient development information.

Keep commit subjects reasonably concise and readable.

Do not impose arbitrary mandatory subject or body length limits without demonstrated requirements.

Include an explanatory commit body where additional context materially improves understanding of the change, its purpose, relevant decisions, compatibility consequences or applicable development considerations.

Separate the subject from the body and applicable reference or trailer information using blank lines.

Prefer readable body paragraphs and appropriate line wrapping without compromising meaningful content.

Do not duplicate complete issue descriptions, acceptance criteria, technical decisions or verification reports in ordinary commit messages.

Preserve significant development decisions and applicable verification evidence through their designated authoritative records.

### Commit Types

Use the following commit types according to the principal purpose of the recorded change.

| Type | Responsibility |
| --- | --- |
| `feat` | Introduce or extend capabilities and substantive technical enablers. |
| `fix` | Correct defects or established incorrect behavior. |
| `refactor` | Restructure implementation while preserving applicable behavior and requirements. |
| `docs` | Create, amend or correct documentation and governing instructions. |
| `test` | Introduce, extend or correct verification resources. |
| `style` | Formatting-only changes that preserve meaning and behavior. |
| `build` | Development tooling, build configuration and applicable dependency maintenance. |
| `ci` | Continuous integration workflows and supporting configuration. |
| `chore` | Routine repository maintenance not better represented by another approved type. |
| `revert` | Deliberately reverse an identified earlier change. |

Select the commit type according to the principal purpose of the complete recorded change.

Supporting verification, documentation and configuration changes may accompany other applicable commit types.

Do not classify a substantive behavioral or normative change as formatting-only maintenance.

Use `chore` for meaningful routine maintenance rather than as a substitute for identifying an applicable more specific commit type.

Commit types do not establish issue taxonomy, branch classifications, development authorization, release availability or semantic-version changes.

Obtain explicit maintainer approval before introducing additional commit types.

### Optional Commit Scopes

A commit scope may identify an affected subsystem, resource group, technical responsibility or other meaningful change boundary.

Use concise and understandable scope names.

Prefer lowercase descriptive scope identifiers and hyphen-separated words where appropriate.

Preserve established technical terminology where required for accurate identification.

Use scopes only where they materially improve identification or understanding of the change.

Do not require a scope for every commit or introduce a comprehensive scope catalog without demonstrated need.

A commit scope does not establish a new architectural boundary or technical requirement.

### Commit and Issue Traceability

Associate ordinary issue-related development commits with their applicable approved development issues.

Use a direct, non-closing issue reference in the commit message.

Prefer the following reference form for issues in the canonical repository:

`Refs #number`

Use the actual GitHub issue number.

Do not require repetition of the full issue title or custom issue identifier in every commit subject.

Reference additional materially related issues where appropriate.

Do not use multiple issue references to justify combining unrelated or unauthorized development scope.

Use sufficiently explicit repository-qualified references where necessary to avoid ambiguous cross-repository associations.

Follow applicable development traceability, issue closure authorization and closing-keyword requirements.

Do not use commit messages to circumvent separate maintainer authorization for issue closure.

Preserve applicable relationships between the development issue, working branch, commits, pull request and integrated changes.

### Commit Message Examples

The following illustrates an ordinary concise commit message:

```text
docs: correct contributor workflow references

Refs #66
```

The following illustrates a commit requiring additional explanatory context:

```text
docs: establish Git and pull request workflow

Document the approved branching, commit, review and
integration conventions.

Establish the sole-maintainer review pathway and
integrate applicable contributor responsibilities.

Refs #66
```

The following illustrates an optional technical scope:

```text
fix(parser): preserve ambiguous vocabulary resolution

Refs #125
```

Examples are illustrative and do not independently establish development requirements or authorize the identified work.

### Commit Authorship and Attribution

Maintain accurate applicable Git authorship, committer identity and contribution attribution information.

Use authorized development identities and repository access mechanisms.

Do not impersonate another contributor, fabricate authorship or misrepresent contribution provenance.

Preserve applicable contributor attribution and licensing requirements when creating, combining or integrating changes.

Use co-author attribution or other applicable contribution metadata only where accurate and appropriate.

Follow the Contributor Policy requirements for material AI involvement disclosure, human oversight, accountability and contribution rights.

Material AI involvement may be recorded through applicable development issues, pull requests or other approved contribution records.

Do not require repetitive AI attribution in every commit where sufficient applicable disclosure is already maintained through designated development records.

Git authorship, committer identity and attribution metadata do not independently establish maintainer authorization, independent human review or contribution acceptance.

### Commit Sign-Off

Distinguish textual commit sign-off from cryptographic commit signing.

Follow applicable existing repository and platform sign-off requirements.

Preserve the approved web commit sign-off configuration.

Do not represent the configured web commit sign-off policy as a universal sign-off requirement for commits created through other development mechanisms.

Do not introduce a repository-wide Developer Certificate of Origin requirement, Contributor License Agreement, mandatory copyright assignment or additional contributor certification requirement through ordinary commit conventions.

Do not add another person's sign-off or certification without applicable authority.

Do not fabricate sign-off records or represent unsupported declarations as established contribution-rights evidence.

Raise material contribution rights, sign-off or licensing concerns for maintainer resolution according to the Contributor Policy.

### Cryptographic Commit Signing

Cryptographic commit signing may be used where supported by applicable authorized development mechanisms.

Contributors should use appropriately managed signing capabilities where practical and beneficial.

Do not establish mandatory cryptographic commit signing or corresponding repository protection requirements without demonstrated need, compatibility assessment and explicit maintainer approval.

Do not misrepresent an unsigned, unavailable or unverified signature as successfully verified.

A verified cryptographic signature does not independently establish correctness, development authorization, licensing conformity, successful verification, independent review or contribution acceptance.

Protect signing keys, credentials and other sensitive authentication information in accordance with the Security Policy.

### Commit Creation and Verification

Before creating a commit, verify the intended repository, working branch, applicable development scope and relevant existing changes.

Review the proposed commit contents for applicable requirements, unrelated modifications, sensitive information, licensing and attribution obligations.

Include only changes appropriate to the authorized commit scope.

Verify that excluded local resources, credentials, unauthorized private content and inappropriate generated artifacts are not introduced.

Use an appropriate commit message and applicable development references.

Perform applicable pre-commit review and verification according to the approved development scope and governing standards.

Independently verify the resulting commit identity, intended branch, relevant parent revision, actual committed changes and applicable development association.

Do not treat a successful commit or repository mutation response as sufficient independent verification of the resulting state.

Establish applicable verification evidence for the actual committed revision.

Where verification is performed before committing, establish that the committed content remains consistent with the verified subject and conditions.

Where verification depends on an authorized remote execution environment, preserve the actual execution subject, results and limitations.

Do not represent pending, unavailable, unsuccessful or unperformed verification as successful.

### Commit Corrections and History Integrity

Prefer additional cohesive corrective commits when resolving identified problems in established published development history.

Do not rewrite established commits, amend published history, force-update branch references or discard material development evidence without applicable explicit maintainer authorization.

Follow the approved branch lifecycle, history preservation and destructive-operation requirements.

Where a corrective change reverses an earlier contribution, identify the relevant change and preserve applicable rationale and development traceability.

Follow the approved conflict resolution, rejected-change and integration requirements.

Do not use commit rewriting or history manipulation to conceal errors, remove material review findings or circumvent applicable authorization and verification requirements.

### Commit Conventions and Maintenance

Apply approved commit conventions prospectively.

Do not rewrite historical commits solely to achieve conformity with newly established conventions.

Platform-generated commit messages, synchronization commits and integration commits may use applicable alternative formats where authorized by the approved workflow.

Assess applicable commit conventions when reviewing and verifying development changes.

Do not introduce commit-message linters, Git hooks, automated release mechanisms, changelog generators or other additional tooling without applicable evaluation and explicit approval.

The approved commit conventions are informed by established structured commit practices but do not independently establish formal adoption of the complete Conventional Commits specification or automated semantic-versioning requirements.

Maintain applicable commit conventions, contributor instructions and integration requirements through approved documentation and configuration amendment procedures.

## Development Traceability

### Traceability Principles

Maintain meaningful and verifiable relationships between approved development work, applicable repository changes, review activities, verification evidence, integration outcomes and development disposition.

Establish sufficient traceability for human and AI contributors to understand applicable approved requirements, identify relevant development resources and assess the resulting project state without relying on undocumented assumptions or inaccessible collaboration history.

Apply development traceability requirements proportionately to the nature, scope, complexity and material risks of the applicable activity.

Preserve the authoritative responsibilities established in Issue Management, the Documentation Standards, the Contributor Policy and other applicable governing requirements.

Use existing project and repository records rather than introduce unnecessary parallel traceability registers, duplicated development inventories or competing sources of authority.

A recorded relationship between development resources does not independently establish approval, implementation authorization, integration authorization, successful verification or completion.

### Authoritative Development Records

GitHub Issues remain the authoritative backlog and designated record of approved development scope, acceptance criteria, significant decisions, applicable development evidence and final disposition.

Use native issue metadata to establish actual issue identity, classification, state, status and applicable issue relationships.

Use working branches to isolate applicable development changes.

Use Git commits to record actual version-controlled changes and their applicable development associations.

Use pull requests to identify proposed integration changes, applicable review activities, approval evidence, integration decisions and resulting native integration records.

Use applicable test execution records, repository inspection, configuration evidence and other appropriate verification resources to establish actual verification results.

Preserve significant progress, applicable implementation references, material verification results, limitations and final acceptance evidence in the designated development issue.

Cross-reference existing authoritative evidence where sufficient rather than unnecessarily duplicate complete records.

Do not treat a generated summary, inferred relationship, successful mutation response or unsupported participant statement as establishing evidence beyond what the actual record supports.

### Development Issue Associations

Associate ordinary implementation branches, commits and pull requests with their applicable approved development issues.

Verify the actual development issue identity, approved scope and applicable authorization before establishing or materially changing these associations.

Use the approved issue identifier in ordinary working branch names according to the applicable branching conventions.

Use direct non-closing issue references in ordinary issue-associated commit messages.

Include a direct reference to the applicable primary development issue in ordinary implementation pull requests.

Prefer the following reference form for issues within the canonical repository:

`Refs #number`

Use the actual GitHub issue number.

Use repository-qualified references or direct resource links where necessary to establish an unambiguous relationship.

Do not require reproduction of the complete issue title, custom identifier or URL in every related development resource where sufficient identification is already established.

Distinguish references to current approved work from references to historical issues, historical classifications and superseded development activities.

Do not use retired historical identifiers to establish new development authorization.

### Primary and Related Development Relationships

Prefer one primary development issue for an ordinary implementation pull request.

The primary development issue establishes the applicable approved implementation scope and acceptance criteria.

Additional issue references may identify materially relevant requirements, prerequisites, decisions, historical information, affected work or downstream handoffs.

Distinguish primary implementation relationships from related issue references, parent epic relationships, development prerequisites and other contextual relationships.

Use applicable native issue relationships for authoritative development dependencies and parent-child relationships according to Issue Management.

Do not represent an ordinary issue reference as establishing a native dependency, approved prerequisite or implementation relationship.

Do not use additional issue references to expand approved scope or imply completion of unrelated work.

Do not combine unrelated development issues into a shared working branch or pull request solely to reduce administrative effort.

Where an explicitly approved integration arrangement covers multiple development issues, preserve the applicable scope, criteria, authorization, verification responsibilities and completion disposition of each issue.

### Multiple Development Resources

Preserve traceability where approved development requires multiple working branches, commits, pull requests or independently reviewable integration increments.

Identify the applicable development issue and the purpose of each material development resource.

Preserve applicable integration order, dependency relationships, review boundaries and verification conditions.

Do not represent integration of one increment as completion of the entire development issue unless all applicable completion requirements have been satisfied and independently verified.

Research, configuration-only work, investigations and other activities without applicable version-controlled changes do not independently require a working branch, Git commit or pull request.

Maintain evidence appropriate to the actual approved deliverable.

### Native GitHub Associations and Issue Closure

Distinguish ordinary issue references from native development associations and mechanisms that may automatically change issue state or status.

Prefer direct non-closing issue references for ordinary development traceability.

Native GitHub branch and pull request associations may be used where their behavior is consistent with the approved development lifecycle and applicable repository configuration.

Do not require duplicate native associations where existing references provide sufficient traceability and no additional approved requirement applies.

Assess the effects of native development associations on issue status, issue closure, development visibility and applicable workflow requirements.

Do not use closing keywords, native associations or automated mechanisms to close ordinary development issues as an incidental consequence of integrating repository changes.

The applicable Issue Management completion, verification, maintainer authorization and closure requirements remain authoritative.

Do not infer issue closure authorization from successful verification, pull request approval, merge authorization, native merge completion or an automatic state transition.

Verify relevant native issue state and status where repository operations may materially affect development lifecycle information.

Report and reconcile unintended state or status changes through applicable authorized procedures.

### Revision-Specific Development Evidence

Establish the actual repository revision or other applicable subject of material development review, approval and verification activities.

Identify relevant starting revisions, working branch revisions, reviewed pull request heads, integration baselines and resulting integrated revisions where necessary to establish applicable evidence.

Use complete commit identifiers or unambiguous permanent resource references where exact revision identity is material.

Do not require redundant manual recording of revision information already sufficiently established through native development records.

Preserve applicable relationships between reviewed changes, approval evidence, verification subjects and resulting integrated changes.

Do not assume that review or verification evidence remains applicable after material changes to its subject, dependencies, integration baseline or execution conditions.

Reassess affected evidence and repeat or supplement applicable review and verification according to the governing requirements.

Do not infer successful integration from the existence of a reviewed revision or native merge record alone.

Independently establish the resulting repository state and its relationship to the approved development changes.

### Development Evidence and Progress Reporting

Record significant development milestones, approved decisions, implementation references, material review findings, verification results, integration outcomes and outstanding limitations according to Issue Management.

Use concise references to relevant development resources and existing evidence.

Preserve sufficient information to identify the verification subject, applicable requirements, actual results, evidence source and material limitations.

Distinguish proposed, approved, implemented, verified, reviewed, integrated and completed development states.

Do not represent an unverified reference, generated report or expected outcome as established actual evidence.

Preserve the authoritative verification classifications and applicable approved exception requirements.

Do not require separate records for every routine commit, branch operation or development activity where existing evidence provides sufficient traceability.

Record material discrepancies, invalidated evidence and approved reconciliation decisions in the applicable authoritative development record.

### Review, Approval and Integration Traceability

Preserve the applicable review pathway, reviewed revision, actual review evidence, maintainer approval, merge authorization and integration result according to the approved workflow.

Distinguish contributor self-review, independent verification, independent human review, native approving reviews and maintainer approval.

Maintain material review findings and their dispositions in the applicable pull request or development issue.

Cross-reference applicable review and verification evidence rather than reproduce complete reports unnecessarily.

Do not infer maintainer approval or merge authorization solely from the identity of a contributor, native repository permissions or a previous authorization relating to another development activity.

Record significant maintainer decisions and applicable authorization received through approved collaboration mechanisms in the designated development records.

Accurately attribute maintainer statements and distinguish recorded participant confirmations from directly observed activities.

Preserve applicable evidence timing.

Identify evidence added after the relevant review, approval or integration activity as retrospective or supplementary where that distinction is material.

Do not present retrospective documentation as contemporaneous review, approval or verification evidence.

### Contributor Attribution and AI-Assisted Development

Preserve accurate contribution attribution, applicable provenance information and material AI involvement disclosures according to the Contributor Policy.

Record material AI involvement through applicable development issues, pull requests or other approved contribution records.

Do not require unnecessary duplication of AI disclosures, private collaboration transcripts or individual prompts where sufficient applicable evidence is already maintained.

Preserve significant approved decisions and authorization independently of the availability of a particular conversation, development environment or AI service.

Do not represent AI-generated review or verification assessments as independent human review or maintainer approval.

Protect credentials, confidential vulnerability information, unauthorized private content and other sensitive information.

Development traceability requirements do not authorize inappropriate publication of confidential collaboration, conduct, security or contributor information.

Follow the applicable Security Policy, Code of Conduct, licensing and contributor accountability requirements.

### Preservation Following Integration

Preserve applicable development traceability after integration and retirement of ordinary working branches.

Maintain issue and pull request records, applicable reviewed revision references, integration references, significant decisions, verification evidence and final dispositions.

Do not rely solely on continued availability of a temporary branch, unreachable Git objects or deleted development references.

Assess the actual integration strategy when establishing relationships between original commits and integrated changes.

Do not assume original working branch commit identities remain part of the authoritative integration branch's ancestry following squash or rebase integration.

Preserve sufficient evidence to establish the relationship between approved proposed changes and the actual resulting integrated state.

Do not retain unnecessary merged working branches solely to duplicate evidence appropriately preserved through designated authoritative records.

### Traceability Verification and Maintenance

Independently verify material development associations and resulting repository state according to applicable governing requirements.

Verify relevant issue references, branch identities, commit associations, pull request scope, reviewed revisions, integration references and final development evidence.

Identify missing, incorrect, misleading or ambiguous material relationships.

Resolve material traceability discrepancies before relying on the affected records for review, integration or development completion.

Preserve historical evidence when approved issue classifications, development relationships, branch arrangements or traceability conventions change.

Do not rewrite historical commits, protected references or historical development records solely to achieve conformity with subsequently established traceability conventions.

Maintain applicable authoritative documentation, contributor instructions and operational templates through their approved amendment procedures.

Do not introduce additional traceability databases, custom reference numbering, automated issue closure mechanisms or external tracking dependencies without demonstrated need and explicit maintainer approval.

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

Apply the [Continuous Integration](CONTINUOUS_INTEGRATION.md) verification requirements to applicable integrations, including separately authorized controlled establishment. Establish the actual tested prospective merge revision, base freshness, head approval and native check evidence before integration. The CI requirement remains binding under the sole-maintainer route and the administrator PR-only integration privilege. Apply the approved protection restoration and verification procedure when evidence or enforcement becomes unavailable.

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

Reconcile the actual squash revision and its separate `main` push execution under [Continuous Integration](CONTINUOUS_INTEGRATION.md). Preserve the run, attempt, job, check identity, triggering SHA and checkout evidence. If post-integration verification fails, preserve the result, stop affected reliance and obtain applicable authorization for recovery.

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

## Repository Configuration and Rulesets

### Repository Protection Principles

Maintain native repository settings, branch protections and applicable rulesets consistently with approved project governance, development workflow, contribution review and integration requirements.

Use native repository protections to establish meaningful safeguards for authoritative development history, protected references, authorized contribution review and controlled integration.

Distinguish native repository permissions and enforcement capabilities from project-level authorization and applicable contributor responsibilities.

Do not interpret native repository permissions, merge eligibility or administrative privileges as independent authority to undertake development, grant contribution approval, integrate changes or close development issues.

Preserve applicable security safeguards, historical references, unrelated repository configuration and legitimate development resources.

Obtain explicit maintainer approval before materially changing repository settings, protection requirements, privileged access arrangements or applicable enforcement mechanisms.

### Authoritative Integration Branch Configuration

Maintain `main` as the canonical authoritative integration branch and repository default branch.

Require pull-request-based integration of ordinary version-controlled development changes.

Preserve linear authoritative integration history and the approved squash-only integration strategy.

Protect the authoritative integration branch against unauthorized creation, updates, deletion, force pushes and other applicable destructive modifications.

Maintain applicable branch protections throughout repository configuration changes and ordinary development operations.

Do not establish unprotected alternative integration paths or change the repository default branch merely to circumvent applicable safeguards.

Obtain explicit maintainer approval before materially changing the authoritative integration branch or its protection responsibilities.

### Layered Repository Protection

Use separate native rulesets to distinguish fundamental integration branch integrity requirements from controlled integration and applicable native review requirements.

Maintain an active main integrity ruleset without bypass actors.

Maintain an active main integration ruleset supporting applicable native approving reviews, controlled update restrictions and approved pull-request-only maintainer integration privileges.

Apply both rulesets to the authoritative default branch.

Maintain their combined effective requirements consistently with the approved repository configuration.

Do not place fundamental branch preservation, linear history, ordinary pull request requirements or approved integration method restrictions exclusively within a ruleset whose requirements are subject to routine privileged integration bypass.

Preserve applicable conversation resolution requirements independently of controlled integration bypass.

Do not introduce unnecessary duplicate protection mechanisms where existing layered requirements provide sufficient accountability and enforcement.

### Main Integrity Ruleset

Maintain the active `main-integrity` branch ruleset targeting the repository default branch.

Do not configure bypass actors for this ruleset.

Require applicable branch creation restrictions, deletion restrictions, non-fast-forward protection, linear history, pull request integration, squash-only merging and review conversation resolution.

Do not configure an independent update restriction that would prevent legitimate authorized pull request integration without an applicable approved integration mechanism.

Do not require native approving reviews within the integrity ruleset solely to duplicate the approving-review requirement established by the main integration ruleset.

Do not introduce code owner review requirements, mandatory signing requirements, required status checks, merge queues, required deployments or required code scanning through this ruleset without separately approved requirements.

Maintain applicable detailed pull request rule parameters consistently with the approved repository configuration.

Once separately authorized and activated, require the single approved CI check under [Continuous Integration](CONTINUOUS_INTEGRATION.md) in `main-integrity` (ID `28519469`). Verify the exact native context `CI Verification`, its approved GitHub Actions source and eligibility before configuration. Apply strict freshness with no creation exemption and keep the integrity bypass list empty. Preserve the otherwise applicable rules, and obtain explicit approval for changes.

### Main Integration Ruleset

Maintain the active `main-integration` branch ruleset targeting the repository default branch.

Preserve the existing main ruleset identity when reconciling its approved responsibilities.

Restrict updates to the authoritative integration branch.

Require pull-request-based integration and the approved squash-only merge method.

Require one eligible native approving review for ordinary contribution integration, subject to the applicable approved governance pathway.

Maintain automatic stale approval dismissal and applicable review conversation resolution.

Do not require formal code owner review or path-specific reviewer assignments while those arrangements remain deferred.

Preserve the approved configuration concerning approval of the most recent reviewable push and additional approval requirements for unattributed Copilot pull requests.

Maintain the existing repository administrator bypass role in pull-request-only mode.

Do not establish additional bypass actors, unconditional bypass privileges or alternative direct-update mechanisms without explicit maintainer approval.

### Effective Protection Requirements

Assess native repository settings, rulesets, classic branch protection rules and other applicable protections according to their combined effective behavior.

Do not infer effective protection solely from the existence of an active ruleset or an individual enabled setting.

Assess overlapping targets, enforcement states, applicable rule parameters, bypass permissions and interactions between protection mechanisms.

Where native configuration differs materially from approved requirements, report the discrepancy and obtain applicable maintainer resolution before affected integration activities proceed.

Do not weaken applicable protection requirements to accommodate an unavailable reviewer, failed verification activity, unsuccessful integration or inconvenient development mechanism without an expressly approved disposition.

Do not treat the absence of an individually configured native enforcement mechanism as a waiver of applicable project-level requirements.

### Controlled Maintainer Integration

Use the approved administrator pull-request-only integration privilege only within the applicable authorized contribution and integration workflow.

Establish the applicable ordinary contributor or sole-maintainer review pathway before performing a privileged integration operation.

Preserve actual maintainer review, explicit revision-specific contribution approval, applicable independent verification, resolution of material findings and separate explicit merge authorization.

Where the ordinary contributor review pathway applies, obtain the required eligible native approving review notwithstanding the technical availability of administrator bypass.

Where the approved sole-maintainer review pathway legitimately applies, use its alternative review and approval evidence according to the established governance requirements.

Do not use the sole-maintainer pathway to avoid legitimately available and applicable independent review.

Do not use privileged integration to circumvent unresolved material findings, applicable conversation resolution requirements, required verification, unapproved development scope or unrelated repository safeguards.

Use the approved squash integration mechanism and applicable expected-head revision safeguards.

Do not directly update protected branches through privileged mechanisms merely because ordinary integration requirements cannot currently be satisfied.

### Privileged Integration Evidence

Record the applicable privileged integration procedure and actual operation where used.

Preserve sufficient evidence to identify the pull request, approved revision, applicable governance pathway, maintainer review and approval, integration authorization, integration actor and resulting repository state.

Retrieve applicable native ruleset evaluation, bypass and integration evidence where available.

Distinguish bypass of an update restriction from bypass of an approving-review requirement where the native evidence establishes that distinction.

Do not infer which rules were bypassed solely from a successful integration, administrator identity or availability of a privileged merge capability.

Report unavailable or incomplete native evidence accurately.

Preserve applicable verification classifications and approved exception requirements.

Do not represent a controlled privileged integration operation as establishing independent human review or a native approving review that did not occur.

### Repository Merge Configuration

Enable squash merging as the only approved ordinary pull request integration method.

Disable ordinary merge commits and rebase merging.

Maintain the applicable ruleset merge-method restrictions consistently with repository merge settings.

Use the pull request title as the default squash integration commit title.

Use a blank default squash integration commit body and supply an appropriate concise integration message according to the approved commit conventions.

Include applicable non-closing issue references and preserve required contribution attribution.

Do not automatically reproduce complete pull request descriptions, administrative checklists or working branch commit histories in integration messages.

Preserve existing unrelated merge configuration where it does not affect the approved integration strategy.

### Automatic Integration and Lifecycle Configuration

Maintain automatic pull request merging disabled.

Do not introduce merge queues, automatic approval, automated integration or alternative queued development mechanisms without separately approved requirements.

Maintain automatic deletion of eligible successfully merged ordinary working branches.

Preserve the approved working branch update capability.

Disable automatic issue closure associated with merged linked pull requests.

Use ordinary non-closing development references and assess applicable native issue associations according to Issue Management.

Do not interpret branch retirement, automatic issue state changes or native merge completion as establishing development issue completion or authorization to activate subsequent work.

### Code Ownership and Review Configuration

Maintain native reviewer and code ownership configuration consistently with the approved maintainer-led review model.

Do not establish a CODEOWNERS file or mandatory path-specific reviewer assignments while formal code ownership remains deferred.

Preserve the applicable ordinary native approving-review requirement.

Maintain stale approval dismissal and review conversation resolution.

Do not establish an additional latest-push approval requirement without applicable evaluation and explicit maintainer approval.

Preserve the applicable existing additional approval configuration for unattributed Copilot pull requests.

Do not establish artificial reviewer identities, automated approving-review mechanisms or additional privileged access solely to satisfy review configuration.

Follow the approved reviewer eligibility, governance and review dismissal requirements.

### Signing and Development Infrastructure Configuration

Preserve the approved web commit sign-off configuration.

Do not introduce repository-wide mandatory sign-off, additional contributor certification or mandatory cryptographic commit signing through repository protection configuration.

Do not introduce unapproved commit-message restrictions, branch-name enforcement, development dependencies, Git hooks or additional workflow automation.

Do not introduce required automated checks whose applicable execution and evidence capabilities have not been established.

Maintain the approved separation between automated verification, contribution review, maintainer approval and integration authorization.

Introduce applicable additional verification or infrastructure requirements through separately approved development work.

### Historical Branch Protection

Preserve the designated historical branches:

- `legacy-nov-2026`
- `refactor/fnd-26-modular-architecture`

Maintain their approved historical commit references.

Preserve the complete active `Legacy branches` ruleset and its exact applicable branch targets, update restrictions, deletion restrictions, non-fast-forward protection and absence of bypass actors.

Do not relocate historical branches into ordinary working branch protection, synchronization, integration or retirement arrangements.

Do not rename, modify, delete or rewrite protected historical references through ordinary repository administration or development activities.

Do not perform destructive operational tests against protected historical references solely to demonstrate their protections.

Independently verify historical reference and protection preservation during applicable repository configuration and integration activities.

### Security and Unrelated Configuration Preservation

Preserve applicable approved security configuration, information protection, confidential reporting and repository access requirements.

Maintain applicable secret scanning, repository push protection, private vulnerability reporting, security alert monitoring and existing dependency security configuration.

Preserve the approved CodeQL deferral.

Do not introduce required code scanning, advanced CodeQL setup or unrelated security automation through ordinary Git workflow configuration.

Preserve unrelated repository settings, permissions, collaborator arrangements, Actions configuration, project relationships, issue configuration and other applicable repository resources.

Do not expose credentials, private security reports, confidential alert details or sensitive contributor information when establishing configuration verification evidence.

Obtain applicable approval before modifying unrelated or materially expanded repository configuration.

### Repository Configuration Assessment and Authorization

Independently establish the actual relevant repository configuration before performing authorized configuration changes.

Assess repository identity, current settings, complete applicable rulesets, classic branch protection requirements, effective target coverage, privileged actors, relevant collaborator permissions and applicable security preservation requirements.

Distinguish actual configuration observations, historical configuration evidence, maintainer-provided confirmations and inferred conclusions.

Use owner-side inspection where the applicable development mechanism does not expose required configuration or effective protection evidence.

Report material configuration discrepancies and unavailable capabilities.

Obtain applicable maintainer resolution before implementing a materially different arrangement.

Approval of a proposed repository configuration does not independently authorize its implementation.

### Configuration Change Sequencing

Perform approved repository configuration changes through authorized administration mechanisms.

Establish and independently verify replacement safeguards before removing or relocating existing applicable protections.

Do not intentionally create an unprotected authoritative integration branch during ordinary configuration migration.

Maintain applicable historical branch protections throughout configuration changes.

Assess current repository state after material configuration operations.

Where a configuration operation fails, is interrupted or produces uncertain results, independently establish the resulting state before proceeding.

Do not repeatedly attempt unsuccessful operations, remove unrelated protections or introduce unapproved alternative configurations to force successful implementation.

Obtain applicable maintainer authorization for material deviations, exceptional recovery and configuration amendments.

### Repository Configuration Verification

Independently verify the actual resulting repository settings, applicable rulesets, enforcement states, target coverage, bypass actors and relevant effective protection behavior.

Compare approved configuration changes with the established baseline.

Verify preservation of unrelated settings, repository access, historical references and applicable security protections.

Distinguish documentation inspection, native configuration read-back and actual operational verification.

Do not represent a successful settings mutation, saved configuration or source inspection as independently establishing every expected operational property.

Use actual authorized development activities to establish applicable operational evidence.

Do not deliberately attempt unauthorized merges, force pushes, protected branch deletion, artificial review bypass, confidential disclosure or other destructive operations solely to demonstrate repository protections.

Preserve actual verification classifications, material limitations and applicable approved exceptions.

### Repository Protection Maintenance

Reassess repository configuration and protection requirements when material changes affect project governance, maintainer participation, reviewer availability, repository ownership, development infrastructure, native platform capabilities, integration arrangements or applicable risks.

Maintain the approved separation between integrity protections, controlled integration privileges and applicable verification requirements.

Assess opportunities to reduce or remove privileged bypass arrangements when legitimate independent review and alternative authorized integration mechanisms become sustainably available.

Do not automatically retain privileged arrangements after their governing conditions cease to apply.

Maintain authoritative workflow documentation, contributor instructions and applicable operational configuration records through approved amendment and verification procedures.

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

## Technical References

The following references provide information about Git and GitHub capabilities relevant to this workflow. Apply Asterweave's approved project requirements when using these capabilities.

| Subject | Reference |
| --- | --- |
| Git branch references | [Git check-ref-format](https://git-scm.com/docs/git-check-ref-format) |
| Git commits | [Git commit](https://git-scm.com/docs/git-commit) |
| Structured commit conventions | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) |
| Git synchronization and conflict resolution | [Git merge](https://git-scm.com/docs/git-merge) |
| History-preserving corrective changes | [Git revert](https://git-scm.com/docs/git-revert) |
| Pull requests | [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) |
| Pull request reviews | [About pull request reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews) |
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
- [Continuous Integration](CONTINUOUS_INTEGRATION.md)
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
