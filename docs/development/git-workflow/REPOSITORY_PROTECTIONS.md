# Git and Pull Request Workflow — Repository Protections

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Repository Configuration and Rulesets](#repository-configuration-and-rulesets)
  - [Repository Protection Principles](#repository-protection-principles)
  - [Authoritative Integration Branch Configuration](#authoritative-integration-branch-configuration)
  - [Layered Repository Protection](#layered-repository-protection)
  - [Main Integrity Ruleset](#main-integrity-ruleset)
  - [Main Integration Ruleset](#main-integration-ruleset)
  - [Effective Protection Requirements](#effective-protection-requirements)
  - [Controlled Maintainer Integration](#controlled-maintainer-integration)
  - [Privileged Integration Evidence](#privileged-integration-evidence)
  - [Repository Merge Configuration](#repository-merge-configuration)
  - [Automatic Integration and Lifecycle Configuration](#automatic-integration-and-lifecycle-configuration)
  - [Code Ownership and Review Configuration](#code-ownership-and-review-configuration)
  - [Signing and Development Infrastructure Configuration](#signing-and-development-infrastructure-configuration)
  - [Historical Branch Protection](#historical-branch-protection)
  - [Security and Unrelated Configuration Preservation](#security-and-unrelated-configuration-preservation)
  - [Repository Configuration Assessment and Authorization](#repository-configuration-assessment-and-authorization)
  - [Configuration Change Sequencing](#configuration-change-sequencing)
  - [Repository Configuration Verification](#repository-configuration-verification)
  - [Repository Protection Maintenance](#repository-protection-maintenance)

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

Do not introduce required automated checks whose applicable execution and evidence capabilities have not been established. Maintain the approved non-bypassable automated verification and native CodeQL requirements in main-integrity as established by [Automated Verification](../infrastructure/AUTOMATED_VERIFICATION.md). Preserve the existing main-integration review pathway and historical branch protections; independently verify actual configuration and applicable check behavior.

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

Obtain explicit maintainer approval before establishing or modifying CodeQL configuration, required code scanning or other repository security automation.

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

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
