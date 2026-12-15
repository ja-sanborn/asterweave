# Development and Testing Infrastructure — Dependency Maintenance

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Dependency Maintenance and Dependabot](#dependency-maintenance-and-dependabot)
  - [Dependency Maintenance Authority](#dependency-maintenance-authority)
  - [Existing Dependency-security Capabilities](#existing-dependency-security-capabilities)
  - [Initial Dependabot Version-update Configuration](#initial-dependabot-version-update-configuration)
  - [Update Scheduling and Proposal Volume](#update-scheduling-and-proposal-volume)
  - [Automated Proposal Authorization](#automated-proposal-authorization)
  - [Dependency Update Assessment](#dependency-update-assessment)
  - [Dependency Update Integration](#dependency-update-integration)
  - [Runtime and Package-manager Maintenance](#runtime-and-package-manager-maintenance)
  - [Dependency Inventory and Security Assessment](#dependency-inventory-and-security-assessment)
  - [Workflow Dependency Maintenance](#workflow-dependency-maintenance)
  - [Maintenance Safeguards](#maintenance-safeguards)
  - [Configuration and Operational Verification](#configuration-and-operational-verification)

## Dependency Maintenance and Dependabot

### Dependency Maintenance Authority

Maintain approved dependency-monitoring and maintenance arrangements according to the authoritative Language and Runtime Standards, Security Policy, Git Workflow and applicable development requirements.

Distinguish dependency detection, security findings, available updates, automated change proposals and authorized dependency adoption.

Do not treat automated maintenance capabilities as independent authority to adopt dependencies, amend project requirements or integrate proposed changes.

### Existing Dependency-security Capabilities

Preserve the existing approved dependency graph, automatic dependency submission, Dependabot alerting, malware alerting, security-update, grouped security-update and applicable auto-triage arrangements.

Establish applicable current configuration evidence through appropriately authorized read-only inspection and maintainer-assisted verification where necessary.

Identify and reconcile material discrepancies before modifying affected configuration.

Do not introduce unrelated security configuration changes or disable applicable security capabilities through dependency-maintenance establishment.

### Initial Dependabot Version-update Configuration

Establish the repository resource `.github/dependabot.yml` using the approved initial Dependabot configuration format version 2.

Configure the `npm` package ecosystem for the repository-root manifest and lockfile through the directory value `/`.

Preserve applicable YAML formatting, configuration integrity and repository resource requirements.

Do not introduce additional ecosystem configurations without demonstrated requirements and applicable explicit approval.

### Update Scheduling and Proposal Volume

Establish the initial npm version-update schedule using the weekly interval.

Establish an initial open version-update pull-request limit of one for the npm ecosystem.

Preserve the distinction between ordinary version-update scheduling, version-update proposal limits and applicable security-update responsibilities.

Do not introduce arbitrary maintenance scheduling restrictions, custom grouping or additional proposal management configuration without demonstrated requirements.

### Automated Proposal Authorization

Permit native Dependabot monitoring and associated automated update proposals within the explicitly approved maintenance scope following authorized configuration establishment.

Permit applicable native service-generated branches, proposal commits, pull requests and maintenance of those proposals as a narrowly scoped specialized development arrangement.

Preserve ordinary contributor authorization, branch naming, issue traceability, review and integration requirements outside that arrangement.

Do not interpret this authorization as permission for automated dependency adoption, approving reviews, repository protection bypass, automatic backlog issue creation or merging.

### Dependency Update Assessment

Assess proposed dependency changes according to their necessity, approved scope, identity, version requirements, trusted source, resolved dependency effects, compatibility, security, licensing and maintenance consequences.

Review applicable manifest, lockfile, workflow and other resulting configuration changes.

Establish appropriate development issue traceability, authorization and verification before accepting applicable dependency changes.

Do not accept an update solely because it was generated by an approved maintenance service.

### Dependency Update Integration

Preserve applicable contributor review, maintainer review, contribution approval, explicit merge authorization and integration verification for dependency changes.

Apply the approved governance pathway according to the actual proposal, responsible authorship, reviewer availability and applicable repository configuration.

Reassess relevant approval and verification evidence following material proposal revision or automated rebase.

Do not introduce automated approval or automatic merging of dependency-maintenance proposals without applicable approved amendments to governing requirements.

### Runtime and Package-manager Maintenance

Preserve the approved Node.js and npm compatibility, provisioning, maintenance and execution-readiness requirements.

Distinguish externally provisioned development runtime and package-manager maintenance from project dependency version maintenance.

Do not rely on Dependabot project dependency monitoring as independent evidence of current runtime or package-manager security maintenance.

Obtain applicable explicit approval for material runtime, package-manager or compatibility policy changes.

### Dependency Inventory and Security Assessment

Maintain an accurate understanding of approved direct and transitive project dependencies and applicable externally provisioned development technologies.

Preserve the initially dependency-free project configuration and zero-third-party engine runtime dependency requirement.

Distinguish an empty dependency inventory, absence of reported alerts, successful maintenance processing and actual security assessment.

Do not introduce unapproved dependencies, deliberately vulnerable packages or misleading security claims solely to verify automated dependency-maintenance capabilities.

### Workflow Dependency Maintenance

Apply approved workflow dependency selection, security and full-commit-SHA pinning requirements where applicable.

Obtain applicable maintainer approval before introducing permanent workflow dependencies or modifying workflow dependency maintenance requirements.

Evaluate actual workflow dependencies, update behavior, compatibility and applicable execution security before adopting workflow dependency maintenance configuration.

Maintain the `github-actions` ecosystem in the repository-root Dependabot configuration with weekly version-update checks and an open version-update pull-request limit of one. Apply the existing bounded automated proposal authorization to this ecosystem. Review full-SHA references, release identities, security, compatibility and actual verification before accepting any proposed update. Follow [Automated Verification](AUTOMATED_VERIFICATION.md) for workflow dependencies and runtime provisioning.

Do not introduce permanent workflow implementation, elevated credentials or additional security privileges solely to support future dependency-update proposals.

### Maintenance Safeguards

Preserve the approved dependency generation, installation, lifecycle, network, credential, integrity and reproducibility safeguards.

Do not introduce unauthorized registry configuration, private registry credentials, dependency acquisition mechanisms, automatic corrective installation or security and compatibility bypasses.

Preserve applicable confidential vulnerability reporting and protected-information handling requirements.

Do not automatically dismiss security findings or weaken existing security capabilities to obtain favorable maintenance or verification results.

### Configuration and Operational Verification

Verify the exact approved Dependabot configuration, applicable ecosystem scope, configuration semantics and consistency with approved project dependency resources.

Distinguish working-branch configuration inspection from default-branch activation, native configuration recognition and actual maintenance-job execution.

Verify applicable actual update-job results, dependency inventory, diagnostic findings and material execution limitations.

Permit deliberately authorized native update checks where required to establish initial operational evidence.

Do not infer successful maintenance processing solely from configuration presence or absence of update pull requests.

The [.github/dependabot.yml](../../../.github/dependabot.yml) configuration establishes npm and GitHub Actions monitoring. Verify actual default-branch recognition and applicable maintenance-job processing, not solely file presence or absence of proposals. See [GitHub Dependabot configuration](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference). The bounded native proposal authorization is established in the [Git and Pull Request Workflow](../GIT_WORKFLOW.md).

## Related Documentation

- [Authoritative entry point](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
