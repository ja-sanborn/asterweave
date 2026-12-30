# Git and Pull Request Workflow — Branches and Preservation

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Branching Strategy and Branch Naming](#branching-strategy-and-branch-naming)
  - [Branching Strategy](#branching-strategy)
  - [Working Branch Scope](#working-branch-scope)
  - [Working Branch Categories](#working-branch-categories)
  - [Working Branch Naming](#working-branch-naming)
  - [Branch Naming and Issue Traceability](#branch-naming-and-issue-traceability)
  - [Branching and Development Dependencies](#branching-and-development-dependencies)
  - [Canonical Working Branches and Contributor Forks](#canonical-working-branches-and-contributor-forks)
  - [Historical Branches](#historical-branches)
  - [Branch Naming Maintenance and Exceptions](#branch-naming-maintenance-and-exceptions)
  - [Temporary Working Branch Principle](#temporary-working-branch-principle)
- [Branch Lifecycle and Historical Preservation](#branch-lifecycle-and-historical-preservation)
  - [Working Branch Lifecycle](#working-branch-lifecycle)
  - [Working Branch Preparation and Creation](#working-branch-preparation-and-creation)
  - [Working Branch Maintenance](#working-branch-maintenance)
  - [Working Branch Synchronization](#working-branch-synchronization)
  - [History Rewriting and Destructive Operations](#history-rewriting-and-destructive-operations)
  - [Integration and Branch Retirement Readiness](#integration-and-branch-retirement-readiness)
  - [Automatic Retirement of Successfully Merged Branches](#automatic-retirement-of-successfully-merged-branches)
  - [Integration Strategies and Retirement Evidence](#integration-strategies-and-retirement-evidence)
  - [Suspended, Rejected and Unfinished Work](#suspended-rejected-and-unfinished-work)
  - [Local Working Branch Maintenance](#local-working-branch-maintenance)
  - [Branch Restoration and Follow-Up Development](#branch-restoration-and-follow-up-development)
  - [Protected Historical Branches](#protected-historical-branches)
  - [Branch Lifecycle Verification and Maintenance](#branch-lifecycle-verification-and-maintenance)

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

Illustrative naming templates (replace NNNNN with the approved five-digit identifier) include:

- `docs/doc-NNNNN`
- `docs/doc-NNNNN-contract-update`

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

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
