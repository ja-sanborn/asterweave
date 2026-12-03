# Development and Testing Infrastructure — Project Configuration and Dependencies

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Project and Package Configuration](#project-and-package-configuration)
  - [Shared Project Manifest](#shared-project-manifest)
  - [Package Manager Selection](#package-manager-selection)
  - [Package Manager Compatibility](#package-manager-compatibility)
  - [Package Manager Provisioning](#package-manager-provisioning)
  - [Project Identity and Version Metadata](#project-identity-and-version-metadata)
  - [Native Module Configuration](#native-module-configuration)
  - [Licensing, Attribution and Repository Identity](#licensing-attribution-and-repository-identity)
  - [Publication Prevention](#publication-prevention)
  - [Compatibility Declarations](#compatibility-declarations)
  - [Development Compatibility Enforcement](#development-compatibility-enforcement)
  - [Dependency Declarations](#dependency-declarations)
  - [Development Command Configuration](#development-command-configuration)
  - [Manifest Maintenance and Integrity](#manifest-maintenance-and-integrity)
- [Dependency Installation and Reproducibility](#dependency-installation-and-reproducibility)
  - [Dependency Approval](#dependency-approval)
  - [Version-controlled Dependency Configuration](#version-controlled-dependency-configuration)
  - [Lockfile Generation and Maintenance](#lockfile-generation-and-maintenance)
  - [Initial Lockfile Generation](#initial-lockfile-generation)
  - [Reproducible Clean Installation](#reproducible-clean-installation)
  - [Installation Resource Ownership](#installation-resource-ownership)
  - [Dependency Inventory and Integrity](#dependency-inventory-and-integrity)
  - [Installation Lifecycle Safeguards](#installation-lifecycle-safeguards)
  - [Network and Audit Behavior](#network-and-audit-behavior)
  - [Configuration and Credential Protection](#configuration-and-credential-protection)
  - [Dependency Maintenance and Failure Handling](#dependency-maintenance-and-failure-handling)
  - [Generated Installation Resources](#generated-installation-resources)
  - [Installation Verification and Evidence](#installation-verification-and-evidence)

## Project and Package Configuration

### Shared Project Manifest

Maintain a single repository-root package.json manifest for approved shared project identity, native module configuration, development compatibility declarations, development commands and applicable dependency-management configuration.

Do not establish separate package manifests, workspace configurations or independently managed package hierarchies without demonstrated requirements and explicit maintainer approval.

### Package Manager Selection

Use npm as the official Asterweave development package manager.

Prefer the compatible npm distribution supplied with the approved Node.js development runtime.

Do not require separate package-manager installation or introduce an alternative package manager without demonstrated justification and applicable approval.

### Package Manager Compatibility

Establish the initial supported npm compatibility range as stable releases from version 11.20.0 inclusive to version 12.0.0 exclusive.

Maintain applicable supported security and maintenance releases within the approved compatibility range.

Obtain explicit maintainer approval before adopting a different package-manager major version or materially changing the approved compatibility requirements.

### Package Manager Provisioning

Obtain npm through appropriate trusted provisioning mechanisms consistent with the approved development environment and runtime requirements.

Do not establish mandatory Corepack installation, independent global package-manager installation or additional package-manager version-management tooling without applicable justification and approval.

Verify the actual selected npm version before relying on applicable official development or verification activities.

### Project Identity and Version Metadata

Establish the development manifest name as asterweave, its initial metadata version as 0.0.0 and its description as Asterweave Interactive Fiction Engine.

Treat the initial manifest version as development-package metadata rather than evidence of an implemented or published engine release.

Do not establish relationships between development-package, engine, game definition, save data or distribution versions without applicable approved versioning requirements.

### Native Module Configuration

Establish the shared project manifest's module type as module.

Use native ECMAScript modules for applicable JavaScript resources in accordance with the approved Language and Runtime Standards.

Do not introduce alternative module systems, transpilation requirements or product runtime dependencies through project manifest configuration.

### Licensing, Attribution and Repository Identity

Establish the development manifest license identifier as MPL-2.0 and author metadata as JA Sanborn.

Identify the canonical repository using the Git repository metadata URL git+https://github.com/ja-sanborn/asterweave.git.

Preserve applicable project license, notice, creator and contributor attribution requirements.

Do not treat manifest metadata as replacing authoritative licensing resources or applicable source-license notices.

### Publication Prevention

Establish the shared development manifest as private using the Boolean value true for the private property.

Do not publish the development package or introduce package publication credentials, publication commands, publication configuration or release automation under the approved development infrastructure scope.

Private package metadata does not alter the public repository's visibility or the project's governing open-source license.

### Compatibility Declarations

Maintain machine-readable Node.js and npm compatibility declarations through the manifest's engines property.

Establish the initial Node.js declaration as >=26.13.0 <27.0.0 and the initial npm declaration as >=11.20.0 <12.0.0.

Preserve consistency with approved runtime and package-manager compatibility requirements.

Do not represent advisory compatibility declarations as independently establishing runtime readiness or comprehensive compatibility enforcement.

### Development Compatibility Enforcement

Establish native npm development compatibility enforcement through the manifest's devEngines property.

Declare the runtime name as node, the package manager name as npm, their applicable approved compatibility ranges and error failure behavior for both declarations.

Verify the operational effectiveness and applicable limitations of native compatibility enforcement.

Preserve independent environment readiness requirements for activities that do not pass through applicable npm enforcement mechanisms.

Do not introduce custom or third-party compatibility utilities unless native mechanisms prove insufficient for an approved requirement.

### Dependency Declarations

Preserve zero third-party engine runtime dependencies and the initially dependency-free project development configuration.

Do not introduce runtime, development, peer, optional or bundled dependency declarations without applicable justification, evaluation and explicit approval.

Omit unnecessary empty dependency declarations and speculative dependency configuration.

Distinguish externally provisioned tool implementation dependencies from dependencies declared or incorporated by Asterweave.

### Development Command Configuration

Maintain approved shared development commands within the project manifest where appropriate.

Establish exact command declarations, execution procedures, argument handling and verification responsibilities through their applicable approved infrastructure decisions.

Do not introduce speculative development commands, automatic installation lifecycle behavior, product entry points, build commands or distribution mechanisms solely to anticipate future requirements.

### Manifest Maintenance and Integrity

Maintain the project manifest in valid JSON conforming to applicable approved formatting and resource conventions.

Preserve unique property names, appropriate field values, approved configuration semantics and consistency with applicable dependency-management resources.

Review material manifest changes for compatibility, dependency, security, licensing, reproducibility and documentation consequences.

Do not automatically modify manifest configuration, package versions or repository state through unapproved package-management operations.

The [project manifest](../../../package.json) is the authoritative machine-readable declaration. npm is provisioned with the approved Node.js distribution where appropriate; see [npm package.json documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-json).

## Dependency Installation and Reproducibility

### Dependency Approval

Preserve zero third-party engine runtime dependencies and the initially dependency-free project development configuration.

Obtain applicable explicit maintainer approval before introducing, removing or materially changing third-party project dependencies in accordance with the approved Language and Runtime Standards.

Do not treat dependency installation, package resolution, lockfile generation or automated dependency maintenance as independent authorization to adopt a dependency.

### Version-controlled Dependency Configuration

Maintain a repository-root package-lock.json file alongside the approved project manifest.

Maintain the initial lockfile using npm lockfile format version 3.

Commit the lockfile as an authoritative representation of the approved resolved project dependency inventory.

Preserve consistency between applicable manifest declarations and lockfile metadata and resolved package information.

### Lockfile Generation and Maintenance

Generate and maintain the lockfile using an approved npm release through appropriately authorized dependency-management operations.

Use controlled lockfile generation rather than manually constructing or editing generated dependency-resolution information during ordinary maintenance.

Review and verify actual generated lockfile changes before integrating them into the repository.

Do not represent predicted or manually assembled lockfile contents as observed package-manager output.

### Initial Lockfile Generation

Use the following initial lockfile generation command for the approved dependency-free project configuration:

`npm install --package-lock-only --lockfile-version=3 --offline --ignore-scripts --no-audit --no-fund`

Execute the command within the intended project environment using the approved Node.js runtime and npm package manager.

Verify actual command completion, generated lockfile contents, applicable manifest consistency and the absence of unauthorized package entries.

### Reproducible Clean Installation

Use the following ordinary clean installation command for the approved dependency-free project configuration:

`npm ci --offline --ignore-scripts --no-audit --no-fund`

Execute the command from the intended repository root after establishing applicable environment readiness and dependency configuration.

Preserve the approved manifest and lockfile during ordinary clean installation.

Do not use an unrestricted installation operation as a substitute for failed clean installation.

### Installation Resource Ownership

Perform dependency installation within appropriately authorized environments and project resource boundaries.

Account for the clean installation mechanism's effects on existing installation resources, including replacement or removal of the project dependency installation directory.

Do not execute installation operations against unrelated repositories, uncontrolled shared resources or environments whose applicable contents must be preserved.

Do not require an existing or nonempty dependency installation directory for a project configuration that contains no installable dependencies.

### Dependency Inventory and Integrity

Verify the applicable manifest declarations, lockfile metadata, resolved dependency identities, installation conditions and actual project dependency inventory.

Maintain an initial lockfile containing the root project representation without third-party package entries.

Where dependencies are subsequently approved, verify applicable resolved versions, trusted sources, integrity information, direct and transitive dependencies, licensing and security requirements.

Do not infer complete dependency authorization or configuration integrity solely from successful package-manager execution.

### Installation Lifecycle Safeguards

Prevent automatic installation lifecycle-script execution during initial dependency-free lockfile generation and clean installation.

Do not introduce installation hooks, package scripts or additional executable provisioning behavior without an applicable approved requirement.

Evaluate the necessity, provenance, permissions and security implications of any subsequently proposed dependency installation scripts before approving their execution.

Preserve explicit approved development command execution independently from automatic installation lifecycle behavior.

### Network and Audit Behavior

Maintain initial dependency-free lockfile generation and clean installation without npm network requests.

Suppress registry audit requests and funding messages during the approved initial dependency-free setup operations.

Do not interpret suppression of an installation-time audit request as authorization to disable repository security capabilities or applicable dependency security assessment.

Reassess network access, package retrieval and security audit requirements before adopting dependencies that require different installation conditions.

### Configuration and Credential Protection

Maintain explicit approved installation command arguments rather than introducing an unnecessary project-specific npm configuration file.

Introduce additional package-manager configuration only where an applicable demonstrated requirement and explicit approval establish its necessity.

Protect registry credentials, access tokens, local configuration and other sensitive environment information.

Do not weaken applicable transport security, integrity verification, compatibility enforcement or approved dependency-resolution requirements to obtain successful installation.

### Dependency Maintenance and Failure Handling

Perform dependency additions, removals, updates and lockfile maintenance only through appropriately authorized development or maintenance operations.

Review applicable manifest and lockfile changes, dependency-resolution effects, compatibility, licensing, security and verification consequences before integration.

Investigate installation failures without silently rewriting approved dependency configuration, bypassing safeguards or introducing unapproved packages.

Establish automated dependency-maintenance requirements through their applicable approved decisions.

### Generated Installation Resources

Maintain generated dependency installations, hidden installation lockfiles, downloaded package archives, local caches, local configuration and installation logs outside tracked project content.

Use applicable environment-owned temporary resources for isolated installation verification.

Apply appropriate resource ownership, cleanup, confidentiality and repository exclusion requirements.

Preserve existing repository organization and exclusions unless a separately justified and approved requirement establishes a necessary amendment.

### Installation Verification and Evidence

Verify actual lockfile generation, clean installation, applicable offline operation, manifest and lockfile consistency, dependency inventory and appropriate installation failure behavior.

Record the applicable repository revision, exact Node.js and npm versions, relevant configuration, executed commands, actual completion results and material environmental conditions.

Distinguish source inspection, expected results, actual execution evidence and outstanding verification requirements.

Do not represent successful installation as successful test execution or implemented product capability.

The [generated lockfile](../../../package-lock.json) initially represents only the root package. Preserve actual generated bytes and integrity, not predicted output. See [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci).

## Related Documentation

- [Authoritative entry point](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
