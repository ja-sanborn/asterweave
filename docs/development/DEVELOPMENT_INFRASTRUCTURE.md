# Development and Testing Infrastructure

This established entry point and the linked authoritative subject pages together constitute the Development and Testing Infrastructure. Use [the local subject index](infrastructure/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Purpose and Scope

This document establishes the approved operational development and testing infrastructure for Asterweave. It applies to human and AI contributors and maintainers. It does not establish product architecture, an engine runtime dependency or permanent continuous integration. The approved development record is [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68).

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Authority and Responsibilities](#authority-and-responsibilities)
- [Development Environment](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-environment)
- [Runtime Provisioning and Version Management](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-provisioning-and-version-management)
- [Project and Package Configuration](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#project-and-package-configuration)
- [Dependency Installation and Reproducibility](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-installation-and-reproducibility)
- [Testing Technology](infrastructure/TESTING_FACILITIES.md#testing-technology)
- [Test Organization, Discovery and Selection](infrastructure/TESTING_FACILITIES.md#test-organization-discovery-and-selection)
- [Execution Isolation and Test Resources](infrastructure/TESTING_FACILITIES.md#execution-isolation-and-test-resources)
- [Coverage, Diagnostics and Execution Evidence](infrastructure/TESTING_FACILITIES.md#coverage-diagnostics-and-execution-evidence)
- [Canonical Development and Verification Commands](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#canonical-development-and-verification-commands)
- [Infrastructure Smoke Tests](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#infrastructure-smoke-tests)
- [Coding, Formatting and Quality Verification](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#coding-formatting-and-quality-verification)
- [Dependency Maintenance and Dependabot](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-maintenance-and-dependabot)
- [Troubleshooting and Verification Limitations](#troubleshooting-and-verification-limitations)
- [Maintenance and Evolution](#maintenance-and-evolution)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Authority and Responsibilities

This document is authoritative for approved infrastructure and operational procedures. The related governing standards retain their substantive authority. Actual configuration resources establish the machine-readable configuration; resolve material conflicts through the applicable authorization process. Use the central documentation index and directory README files for navigation. The approved design, temporary verification procedures, dispositions and actual evidence remain in the development issue.

Apply equivalent substantive requirements to human and AI contributors. Do not confuse source inspection, actual direct or remote execution, retrieved native evidence, maintainer-provided observations, assumptions and predictions. Writing JavaScript does not itself require a local Node.js runtime; official executable verification requires a suitable approved environment. Detailed AI-specific policies remain separate.

Obtain applicable authorization under the [Git and Pull Request Workflow](GIT_WORKFLOW.md) and [Issue Management](ISSUE_MANAGEMENT.md). Technical permissions, automated proposals and successful verification do not independently grant integration authority.

## Development Environment

[Read the authoritative development environment requirements](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-environment).

- <a name="development-environment-scope"></a>[Development Environment Scope](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-environment-scope)
- <a name="development-platforms"></a>[Development Platforms](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-platforms)
- <a name="development-prerequisites"></a>[Development Prerequisites](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-prerequisites)
- <a name="environment-readiness-and-capability-limitations"></a>[Environment Readiness and Capability Limitations](infrastructure/ENVIRONMENT_AND_RUNTIME.md#environment-readiness-and-capability-limitations)
- <a name="development-infrastructure-portability"></a>[Development Infrastructure Portability](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-infrastructure-portability)
- <a name="shared-development-runtime"></a>[Shared Development Runtime](infrastructure/ENVIRONMENT_AND_RUNTIME.md#shared-development-runtime)
- <a name="development-utilities-organization"></a>[Development Utilities Organization](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-utilities-organization)
- <a name="development-tooling-boundaries"></a>[Development Tooling Boundaries](infrastructure/ENVIRONMENT_AND_RUNTIME.md#development-tooling-boundaries)
- <a name="provisioning-and-security"></a>[Provisioning and Security](infrastructure/ENVIRONMENT_AND_RUNTIME.md#provisioning-and-security)
- <a name="environment-evidence-and-responsibility"></a>[Environment Evidence and Responsibility](infrastructure/ENVIRONMENT_AND_RUNTIME.md#environment-evidence-and-responsibility)

## Runtime Provisioning and Version Management

[Read the authoritative runtime provisioning and version management requirements](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-provisioning-and-version-management).

- <a name="approved-runtime"></a>[Approved Runtime](infrastructure/ENVIRONMENT_AND_RUNTIME.md#approved-runtime)
- <a name="runtime-compatibility-range"></a>[Runtime Compatibility Range](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-compatibility-range)
- <a name="machine-readable-version-selection"></a>[Machine-readable Version Selection](infrastructure/ENVIRONMENT_AND_RUNTIME.md#machine-readable-version-selection)
- <a name="runtime-compatibility-declarations"></a>[Runtime Compatibility Declarations](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-compatibility-declarations)
- <a name="runtime-provisioning"></a>[Runtime Provisioning](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-provisioning)
- <a name="maintenance-release-management"></a>[Maintenance-release Management](infrastructure/ENVIRONMENT_AND_RUNTIME.md#maintenance-release-management)
- <a name="runtime-currency-assessment"></a>[Runtime Currency Assessment](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-currency-assessment)
- <a name="runtime-readiness-verification"></a>[Runtime Readiness Verification](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-readiness-verification)
- <a name="incompatible-or-unavailable-runtimes"></a>[Incompatible or Unavailable Runtimes](infrastructure/ENVIRONMENT_AND_RUNTIME.md#incompatible-or-unavailable-runtimes)
- <a name="reproducibility-and-execution-evidence"></a>[Reproducibility and Execution Evidence](infrastructure/ENVIRONMENT_AND_RUNTIME.md#reproducibility-and-execution-evidence)
- <a name="runtime-lifecycle-and-compatibility-changes"></a>[Runtime Lifecycle and Compatibility Changes](infrastructure/ENVIRONMENT_AND_RUNTIME.md#runtime-lifecycle-and-compatibility-changes)
- <a name="infrastructure-boundaries-and-preservation"></a>[Infrastructure Boundaries and Preservation](infrastructure/ENVIRONMENT_AND_RUNTIME.md#infrastructure-boundaries-and-preservation)

## Project and Package Configuration

[Read the authoritative project and package configuration requirements](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#project-and-package-configuration).

- <a name="shared-project-manifest"></a>[Shared Project Manifest](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#shared-project-manifest)
- <a name="package-manager-selection"></a>[Package Manager Selection](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#package-manager-selection)
- <a name="package-manager-compatibility"></a>[Package Manager Compatibility](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#package-manager-compatibility)
- <a name="package-manager-provisioning"></a>[Package Manager Provisioning](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#package-manager-provisioning)
- <a name="project-identity-and-version-metadata"></a>[Project Identity and Version Metadata](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#project-identity-and-version-metadata)
- <a name="native-module-configuration"></a>[Native Module Configuration](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#native-module-configuration)
- <a name="licensing-attribution-and-repository-identity"></a>[Licensing, Attribution and Repository Identity](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#licensing-attribution-and-repository-identity)
- <a name="publication-prevention"></a>[Publication Prevention](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#publication-prevention)
- <a name="compatibility-declarations"></a>[Compatibility Declarations](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#compatibility-declarations)
- <a name="development-compatibility-enforcement"></a>[Development Compatibility Enforcement](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#development-compatibility-enforcement)
- <a name="dependency-declarations"></a>[Dependency Declarations](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-declarations)
- <a name="development-command-configuration"></a>[Development Command Configuration](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#development-command-configuration)
- <a name="manifest-maintenance-and-integrity"></a>[Manifest Maintenance and Integrity](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#manifest-maintenance-and-integrity)

## Dependency Installation and Reproducibility

[Read the authoritative dependency installation and reproducibility requirements](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-installation-and-reproducibility).

- <a name="dependency-approval"></a>[Dependency Approval](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-approval)
- <a name="version-controlled-dependency-configuration"></a>[Version-controlled Dependency Configuration](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#version-controlled-dependency-configuration)
- <a name="lockfile-generation-and-maintenance"></a>[Lockfile Generation and Maintenance](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#lockfile-generation-and-maintenance)
- <a name="initial-lockfile-generation"></a>[Initial Lockfile Generation](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#initial-lockfile-generation)
- <a name="reproducible-clean-installation"></a>[Reproducible Clean Installation](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#reproducible-clean-installation)
- <a name="installation-resource-ownership"></a>[Installation Resource Ownership](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#installation-resource-ownership)
- <a name="dependency-inventory-and-integrity"></a>[Dependency Inventory and Integrity](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-inventory-and-integrity)
- <a name="installation-lifecycle-safeguards"></a>[Installation Lifecycle Safeguards](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#installation-lifecycle-safeguards)
- <a name="network-and-audit-behavior"></a>[Network and Audit Behavior](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#network-and-audit-behavior)
- <a name="configuration-and-credential-protection"></a>[Configuration and Credential Protection](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#configuration-and-credential-protection)
- <a name="dependency-maintenance-and-failure-handling"></a>[Dependency Maintenance and Failure Handling](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#dependency-maintenance-and-failure-handling)
- <a name="generated-installation-resources"></a>[Generated Installation Resources](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#generated-installation-resources)
- <a name="installation-verification-and-evidence"></a>[Installation Verification and Evidence](infrastructure/PROJECT_CONFIGURATION_AND_DEPENDENCIES.md#installation-verification-and-evidence)

## Testing Technology

[Read the authoritative testing technology requirements](infrastructure/TESTING_FACILITIES.md#testing-technology).

- <a name="official-automated-testing-technology"></a>[Official Automated Testing Technology](infrastructure/TESTING_FACILITIES.md#official-automated-testing-technology)
- <a name="official-assertion-library"></a>[Official Assertion Library](infrastructure/TESTING_FACILITIES.md#official-assertion-library)
- <a name="native-module-configuration-1"></a>[Native Module Configuration](infrastructure/TESTING_FACILITIES.md#native-module-configuration)
- <a name="test-authoring-interfaces"></a>[Test Authoring Interfaces](infrastructure/TESTING_FACILITIES.md#test-authoring-interfaces)
- <a name="synchronous-and-asynchronous-verification"></a>[Synchronous and Asynchronous Verification](infrastructure/TESTING_FACILITIES.md#synchronous-and-asynchronous-verification)
- <a name="test-preparation-and-lifecycle"></a>[Test Preparation and Lifecycle](infrastructure/TESTING_FACILITIES.md#test-preparation-and-lifecycle)
- <a name="test-doubles-and-controlled-dependencies"></a>[Test Doubles and Controlled Dependencies](infrastructure/TESTING_FACILITIES.md#test-doubles-and-controlled-dependencies)
- <a name="mocking-and-architectural-boundaries"></a>[Mocking and Architectural Boundaries](infrastructure/TESTING_FACILITIES.md#mocking-and-architectural-boundaries)
- <a name="testing-capability-stability"></a>[Testing Capability Stability](infrastructure/TESTING_FACILITIES.md#testing-capability-stability)
- <a name="expected-result-independence"></a>[Expected-result Independence](infrastructure/TESTING_FACILITIES.md#expected-result-independence)
- <a name="supplementary-verification-facilities"></a>[Supplementary Verification Facilities](infrastructure/TESTING_FACILITIES.md#supplementary-verification-facilities)
- <a name="specialized-application-verification"></a>[Specialized Application Verification](infrastructure/TESTING_FACILITIES.md#specialized-application-verification)
- <a name="testing-dependencies-and-maintenance"></a>[Testing Dependencies and Maintenance](infrastructure/TESTING_FACILITIES.md#testing-dependencies-and-maintenance)

## Test Organization, Discovery and Selection

[Read the authoritative test organization, discovery and selection requirements](infrastructure/TESTING_FACILITIES.md#test-organization-discovery-and-selection).

- <a name="principal-test-organization"></a>[Principal Test Organization](infrastructure/TESTING_FACILITIES.md#principal-test-organization)
- <a name="responsibility-oriented-organization"></a>[Responsibility-oriented Organization](infrastructure/TESTING_FACILITIES.md#responsibility-oriented-organization)
- <a name="initial-infrastructure-verification-area"></a>[Initial Infrastructure Verification Area](infrastructure/TESTING_FACILITIES.md#initial-infrastructure-verification-area)
- <a name="test-implementation-naming"></a>[Test Implementation Naming](infrastructure/TESTING_FACILITIES.md#test-implementation-naming)
- <a name="supporting-resource-organization"></a>[Supporting Resource Organization](infrastructure/TESTING_FACILITIES.md#supporting-resource-organization)
- <a name="explicit-test-discovery-boundary"></a>[Explicit Test Discovery Boundary](infrastructure/TESTING_FACILITIES.md#explicit-test-discovery-boundary)
- <a name="discovery-boundary-preservation"></a>[Discovery Boundary Preservation](infrastructure/TESTING_FACILITIES.md#discovery-boundary-preservation)
- <a name="test-identification"></a>[Test Identification](infrastructure/TESTING_FACILITIES.md#test-identification)
- <a name="full-suite-execution"></a>[Full-suite Execution](infrastructure/TESTING_FACILITIES.md#full-suite-execution)
- <a name="focused-execution"></a>[Focused Execution](infrastructure/TESTING_FACILITIES.md#focused-execution)
- <a name="discovery-and-execution-integrity"></a>[Discovery and Execution Integrity](infrastructure/TESTING_FACILITIES.md#discovery-and-execution-integrity)
- <a name="exclusive-and-incomplete-verification-controls"></a>[Exclusive and Incomplete Verification Controls](infrastructure/TESTING_FACILITIES.md#exclusive-and-incomplete-verification-controls)
- <a name="verification-resource-and-architectural-preservation"></a>[Verification Resource and Architectural Preservation](infrastructure/TESTING_FACILITIES.md#verification-resource-and-architectural-preservation)

## Execution Isolation and Test Resources

[Read the authoritative execution isolation and test resources requirements](infrastructure/TESTING_FACILITIES.md#execution-isolation-and-test-resources).

- <a name="process-isolation"></a>[Process Isolation](infrastructure/TESTING_FACILITIES.md#process-isolation)
- <a name="file-level-concurrency"></a>[File-level Concurrency](infrastructure/TESTING_FACILITIES.md#file-level-concurrency)
- <a name="test-case-concurrency"></a>[Test-case Concurrency](infrastructure/TESTING_FACILITIES.md#test-case-concurrency)
- <a name="test-state-and-fixture-independence"></a>[Test State and Fixture Independence](infrastructure/TESTING_FACILITIES.md#test-state-and-fixture-independence)
- <a name="resource-ownership"></a>[Resource Ownership](infrastructure/TESTING_FACILITIES.md#resource-ownership)
- <a name="native-lifecycle-mechanisms"></a>[Native Lifecycle Mechanisms](infrastructure/TESTING_FACILITIES.md#native-lifecycle-mechanisms)
- <a name="cleanup-and-restoration-integrity"></a>[Cleanup and Restoration Integrity](infrastructure/TESTING_FACILITIES.md#cleanup-and-restoration-integrity)
- <a name="asynchronous-completion-and-cancellation"></a>[Asynchronous Completion and Cancellation](infrastructure/TESTING_FACILITIES.md#asynchronous-completion-and-cancellation)
- <a name="temporal-verification"></a>[Temporal Verification](infrastructure/TESTING_FACILITIES.md#temporal-verification)
- <a name="randomness-and-controlled-variability"></a>[Randomness and Controlled Variability](infrastructure/TESTING_FACILITIES.md#randomness-and-controlled-variability)
- <a name="temporary-and-environmental-resources"></a>[Temporary and Environmental Resources](infrastructure/TESTING_FACILITIES.md#temporary-and-environmental-resources)
- <a name="controlled-subprocess-execution"></a>[Controlled Subprocess Execution](infrastructure/TESTING_FACILITIES.md#controlled-subprocess-execution)
- <a name="operational-safeguards"></a>[Operational Safeguards](infrastructure/TESTING_FACILITIES.md#operational-safeguards)

## Coverage, Diagnostics and Execution Evidence

[Read the authoritative coverage, diagnostics and execution evidence requirements](infrastructure/TESTING_FACILITIES.md#coverage-diagnostics-and-execution-evidence).

- <a name="meaningful-verification-coverage"></a>[Meaningful Verification Coverage](infrastructure/TESTING_FACILITIES.md#meaningful-verification-coverage)
- <a name="native-coverage-technology"></a>[Native Coverage Technology](infrastructure/TESTING_FACILITIES.md#native-coverage-technology)
- <a name="production-coverage-scope"></a>[Production Coverage Scope](infrastructure/TESTING_FACILITIES.md#production-coverage-scope)
- <a name="coverage-interpretation-and-targets"></a>[Coverage Interpretation and Targets](infrastructure/TESTING_FACILITIES.md#coverage-interpretation-and-targets)
- <a name="coverage-exclusions-and-applicability"></a>[Coverage Exclusions and Applicability](infrastructure/TESTING_FACILITIES.md#coverage-exclusions-and-applicability)
- <a name="native-test-reporting"></a>[Native Test Reporting](infrastructure/TESTING_FACILITIES.md#native-test-reporting)
- <a name="supplementary-coverage-reports"></a>[Supplementary Coverage Reports](infrastructure/TESTING_FACILITIES.md#supplementary-coverage-reports)
- <a name="diagnostic-integrity"></a>[Diagnostic Integrity](infrastructure/TESTING_FACILITIES.md#diagnostic-integrity)
- <a name="execution-evidence-identity"></a>[Execution Evidence Identity](infrastructure/TESTING_FACILITIES.md#execution-evidence-identity)
- <a name="remote-execution-evidence"></a>[Remote Execution Evidence](infrastructure/TESTING_FACILITIES.md#remote-execution-evidence)
- <a name="verification-inventory-and-result-assessment"></a>[Verification Inventory and Result Assessment](infrastructure/TESTING_FACILITIES.md#verification-inventory-and-result-assessment)
- <a name="retries-and-subsequent-verification"></a>[Retries and Subsequent Verification](infrastructure/TESTING_FACILITIES.md#retries-and-subsequent-verification)
- <a name="evidence-preservation-and-retrieval"></a>[Evidence Preservation and Retrieval](infrastructure/TESTING_FACILITIES.md#evidence-preservation-and-retrieval)

## Canonical Development and Verification Commands

[Read the authoritative canonical development and verification commands requirements](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#canonical-development-and-verification-commands).

- <a name="canonical-command-interface"></a>[Canonical Command Interface](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#canonical-command-interface)
- <a name="command-execution-prerequisites"></a>[Command Execution Prerequisites](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#command-execution-prerequisites)
- <a name="environment-preparation-and-inspection"></a>[Environment Preparation and Inspection](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#environment-preparation-and-inspection)
- <a name="dependency-preparation-commands"></a>[Dependency Preparation Commands](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#dependency-preparation-commands)
- <a name="canonical-full-suite-command"></a>[Canonical Full-suite Command](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#canonical-full-suite-command)
- <a name="supplementary-production-coverage-command"></a>[Supplementary Production Coverage Command](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#supplementary-production-coverage-command)
- <a name="manifest-command-configuration"></a>[Manifest Command Configuration](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#manifest-command-configuration)
- <a name="focused-execution-1"></a>[Focused Execution](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#focused-execution)
- <a name="argument-handling-and-command-portability"></a>[Argument Handling and Command Portability](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#argument-handling-and-command-portability)
- <a name="diagnostic-and-supplementary-commands"></a>[Diagnostic and Supplementary Commands](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#diagnostic-and-supplementary-commands)
- <a name="compatibility-and-execution-integrity"></a>[Compatibility and Execution Integrity](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#compatibility-and-execution-integrity)
- <a name="deferred-command-capabilities"></a>[Deferred Command Capabilities](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#deferred-command-capabilities)
- <a name="command-documentation-and-evidence"></a>[Command Documentation and Evidence](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#command-documentation-and-evidence)
- <a name="contributor-onboarding"></a>[Contributor Onboarding](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#contributor-onboarding)
- <a name="operational-command-examples"></a>[Operational Command Examples](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#operational-command-examples)
- <a name="runtime-and-repository-inspection"></a>[Runtime and Repository Inspection](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#runtime-and-repository-inspection)
- <a name="conditional-provisioning-using-an-existing-authorized-nvm-installation"></a>[Conditional Provisioning Using an Existing Authorized nvm Installation](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#conditional-provisioning-using-an-existing-authorized-nvm-installation)
- <a name="authorized-lockfile-generation"></a>[Authorized Lockfile Generation](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#authorized-lockfile-generation)
- <a name="ordinary-clean-preparation"></a>[Ordinary Clean Preparation](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#ordinary-clean-preparation)
- <a name="ordinary-complete-suite"></a>[Ordinary Complete Suite](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#ordinary-complete-suite)
- <a name="supplementary-production-coverage"></a>[Supplementary Production Coverage](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#supplementary-production-coverage)
- <a name="focused-file-directory-multiple-files-and-name-selection"></a>[Focused File, Directory, Multiple Files and Name Selection](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#focused-file-directory-multiple-files-and-name-selection)
- <a name="sequential-diagnostic-and-tap-reporting"></a>[Sequential Diagnostic and TAP Reporting](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#sequential-diagnostic-and-tap-reporting)
- <a name="supplementary-lcov-export"></a>[Supplementary LCOV Export](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#supplementary-lcov-export)
- <a name="applicable-native-syntax-and-git-diagnostics"></a>[Applicable Native Syntax and Git Diagnostics](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#applicable-native-syntax-and-git-diagnostics)

## Infrastructure Smoke Tests

[Read the authoritative infrastructure smoke tests requirements](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#infrastructure-smoke-tests).

- <a name="infrastructure-smoke-test-scope"></a>[Infrastructure Smoke-test Scope](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#infrastructure-smoke-test-scope)
- <a name="maintained-smoke-test-resources"></a>[Maintained Smoke-test Resources](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#maintained-smoke-test-resources)
- <a name="configuration-verification"></a>[Configuration Verification](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#configuration-verification)
- <a name="native-tooling-verification"></a>[Native Tooling Verification](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#native-tooling-verification)
- <a name="synthetic-supporting-resources"></a>[Synthetic Supporting Resources](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#synthetic-supporting-resources)
- <a name="intended-test-inventory"></a>[Intended Test Inventory](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#intended-test-inventory)

## Coding, Formatting and Quality Verification

[Read the authoritative coding, formatting and quality verification requirements](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#coding-formatting-and-quality-verification).

- <a name="authoritative-coding-requirements"></a>[Authoritative Coding Requirements](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#authoritative-coding-requirements)
- <a name="shared-formatting-configuration"></a>[Shared Formatting Configuration](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#shared-formatting-configuration)
- <a name="meaningful-content-preservation"></a>[Meaningful Content Preservation](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#meaningful-content-preservation)
- <a name="native-syntax-verification"></a>[Native Syntax Verification](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#native-syntax-verification)
- <a name="initial-syntax-verification-inventory"></a>[Initial Syntax Verification Inventory](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#initial-syntax-verification-inventory)
- <a name="git-source-change-diagnostics"></a>[Git Source-change Diagnostics](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#git-source-change-diagnostics)
- <a name="coding-conformity-review"></a>[Coding Conformity Review](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#coding-conformity-review)
- <a name="supporting-format-verification"></a>[Supporting-format Verification](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#supporting-format-verification)
- <a name="external-quality-tooling"></a>[External Quality Tooling](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#external-quality-tooling)
- <a name="command-and-dependency-preservation"></a>[Command and Dependency Preservation](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#command-and-dependency-preservation)
- <a name="verification-evidence-and-limitations"></a>[Verification Evidence and Limitations](infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#verification-evidence-and-limitations)

## Dependency Maintenance and Dependabot

[Read the authoritative dependency maintenance and dependabot requirements](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-maintenance-and-dependabot).

- <a name="dependency-maintenance-authority"></a>[Dependency Maintenance Authority](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-maintenance-authority)
- <a name="existing-dependency-security-capabilities"></a>[Existing Dependency-security Capabilities](infrastructure/DEPENDENCY_MAINTENANCE.md#existing-dependency-security-capabilities)
- <a name="initial-dependabot-version-update-configuration"></a>[Initial Dependabot Version-update Configuration](infrastructure/DEPENDENCY_MAINTENANCE.md#initial-dependabot-version-update-configuration)
- <a name="update-scheduling-and-proposal-volume"></a>[Update Scheduling and Proposal Volume](infrastructure/DEPENDENCY_MAINTENANCE.md#update-scheduling-and-proposal-volume)
- <a name="automated-proposal-authorization"></a>[Automated Proposal Authorization](infrastructure/DEPENDENCY_MAINTENANCE.md#automated-proposal-authorization)
- <a name="dependency-update-assessment"></a>[Dependency Update Assessment](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-update-assessment)
- <a name="dependency-update-integration"></a>[Dependency Update Integration](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-update-integration)
- <a name="runtime-and-package-manager-maintenance"></a>[Runtime and Package-manager Maintenance](infrastructure/DEPENDENCY_MAINTENANCE.md#runtime-and-package-manager-maintenance)
- <a name="dependency-inventory-and-security-assessment"></a>[Dependency Inventory and Security Assessment](infrastructure/DEPENDENCY_MAINTENANCE.md#dependency-inventory-and-security-assessment)
- <a name="workflow-dependency-maintenance"></a>[Workflow Dependency Maintenance](infrastructure/DEPENDENCY_MAINTENANCE.md#workflow-dependency-maintenance)
- <a name="maintenance-safeguards"></a>[Maintenance Safeguards](infrastructure/DEPENDENCY_MAINTENANCE.md#maintenance-safeguards)
- <a name="configuration-and-operational-verification"></a>[Configuration and Operational Verification](infrastructure/DEPENDENCY_MAINTENANCE.md#configuration-and-operational-verification)

## Troubleshooting and Verification Limitations

| Observed Problem | Applicable Response |
| --- | --- |
| Incompatible Node.js or npm | Inspect actual versions and select a suitable approved environment. Do not bypass enforcement. |
| Missing or inconsistent lockfile | Investigate integrity and actual approved generation provenance. Do not use unrestricted installation as automatic repair. |
| No tests discovered or omitted cases | Reconcile intended discovery, actual selected cases and completed execution. |
| Assertion failure | Preserve actual diagnostics, assess behavior and perform applicable authorized correction and renewed verification. |
| Hanging or interrupted verification | Assess unfinished asynchronous operations, resource ownership, cancellation and containment; account for incomplete execution. |
| Coverage failure or absent production source | Distinguish supplementary measurement failure from ordinary test outcomes; do not report misleading product coverage. |
| Git diagnostic finding | Assess actual changes and permitted meaningful whitespace; preserve actual command results. |
| Dependabot processing failure | Inspect configuration recognition, actual update-job processing and diagnostic information. |
| Unavailable evidence | Record the actual limitation and obtain authorized evidence retrieval or explicit disposition. |

Do not weaken security, compatibility, dependency integrity or repository protections to obtain favorable verification. Apply the authoritative result and exception requirements in Issue Management and both Testing Standards documents.

## Maintenance and Evolution

### Future Quality-tooling Assessment

Reassess the suitability of approved quality mechanisms where demonstrated implementation growth, recurring defects, maintenance requirements or material verification limitations justify additional capabilities.

Evaluate proposed tools, native alternatives, rule semantics, resource scope, false-positive behavior, configuration, security, licensing, portability, dependency effects and maintenance responsibilities.

Obtain explicit approval before adoption or material modification of automated enforcement requirements.

Do not introduce arbitrary project-size thresholds or mandatory adoption schedules without demonstrated requirements.

Maintain the selected infrastructure, documentation, configuration and tests together. Assess current release maintenance and justified tool changes, obtain applicable approval and verify actual resulting behavior. Preserve separate responsibilities for AI-specific contribution policies and product implementation. Canceled continuous integration work is not a required foundation outcome. Maintain actual design authorization, bootstrap procedures, verification outcomes and dispositions in the applicable issue. Apply the [Documentation Standards](DOCUMENTATION_STANDARDS.md) to all affected resources.

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Development Documentation](README.md)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](CODE_STYLE.md)
- [Testing Standards](TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Git and Pull Request Workflow](GIT_WORKFLOW.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Contributor Policy](../../CONTRIBUTING.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Security Policy](../../SECURITY.md)
- [Test Resources](../../tests/README.md)
- [Project License](../../LICENSE)
- [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
