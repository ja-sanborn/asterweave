# Development and Testing Infrastructure

## Purpose and Scope

This document establishes the approved operational development and testing infrastructure for Asterweave. It applies to human and AI contributors and maintainers. It does not establish product architecture, an engine runtime dependency or permanent continuous integration. The approved development record is [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68).

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Authority and Responsibilities](#authority-and-responsibilities)
- [Development Environment](#development-environment)
- [Runtime Provisioning and Version Management](#runtime-provisioning-and-version-management)
- [Project and Package Configuration](#project-and-package-configuration)
- [Dependency Installation and Reproducibility](#dependency-installation-and-reproducibility)
- [Testing Technology](#testing-technology)
- [Test Organization, Discovery and Selection](#test-organization-discovery-and-selection)
- [Execution Isolation and Test Resources](#execution-isolation-and-test-resources)
- [Coverage, Diagnostics and Execution Evidence](#coverage-diagnostics-and-execution-evidence)
- [Canonical Development and Verification Commands](#canonical-development-and-verification-commands)
- [Infrastructure Smoke Tests](#infrastructure-smoke-tests)
- [Coding, Formatting and Quality Verification](#coding-formatting-and-quality-verification)
- [Dependency Maintenance and Dependabot](#dependency-maintenance-and-dependabot)
- [Troubleshooting and Verification Limitations](#troubleshooting-and-verification-limitations)
- [Maintenance and Evolution](#maintenance-and-evolution)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Authority and Responsibilities

This document is authoritative for approved infrastructure and operational procedures. The related governing standards retain their substantive authority. Actual configuration resources establish the machine-readable configuration; resolve material conflicts through the applicable authorization process. Use the central documentation index and directory README files for navigation. The approved design, temporary verification procedures, dispositions and actual evidence remain in the development issue.

Apply equivalent substantive requirements to human and AI contributors. Do not confuse source inspection, actual direct or remote execution, retrieved native evidence, maintainer-provided observations, assumptions and predictions. Writing JavaScript does not itself require a local Node.js runtime; official executable verification requires a suitable approved environment. Detailed AI-specific policies remain separate.

Obtain applicable authorization under the [Git and Pull Request Workflow](GIT_WORKFLOW.md) and [Issue Management](ISSUE_MANAGEMENT.md). Technical permissions, automated proposals and successful verification do not independently grant integration authority.

## Development Environment

### Development Environment Scope

Asterweave supports development and verification in suitable local and approved remote environments. Apply equivalent substantive development and verification requirements regardless of execution location.

Select environments according to actual capabilities, authorization, accessibility, security, reproducibility and applicable verification requirements.

Do not require a particular editor, integrated development environment, development service, operating-system distribution, virtual machine, container platform or contributor-specific product unless a demonstrated requirement and explicit approval establish its necessity.

### Development Platforms

Windows, Linux and macOS remain development-platform candidates under the approved Language and Runtime Standards.

Use execution environments compatible with the approved development runtime and applicable tools. Consult authoritative runtime and tooling documentation for supported operating systems, architectures and installation requirements.

Distinguish platform candidacy, observed execution compatibility and independently verified support commitments.

Do not represent successful verification in one environment as establishing successful verification in another environment.

### Development Prerequisites

Establish applicable repository access, requirements access, resource editing capabilities, authorized repository operations, runtime availability, dependency availability, execution capabilities, permissions and verification evidence access before performing the corresponding development activities.

Match prerequisites to the authorized activities. Do not require executable development tooling for contributions that do not require its use.

Use Node.js 26.x LTS for official executable development verification according to the approved Language and Runtime Standards.

Establish specific runtime provisioning, package management and execution procedures through their applicable approved infrastructure decisions.

### Environment Readiness and Capability Limitations

Verify the material capabilities and prerequisites of the actual execution environment before relying on it for official verification.

Establish the actual repository or verification subject, applicable implementation revision, runtime version, execution mechanism, configuration, required dependencies and material environmental conditions.

Where a required prerequisite is unavailable or incompatible, identify the affected activities and obtain an appropriately authorized alternative execution arrangement.

Do not silently substitute an unapproved runtime, dependency, execution mechanism or verification subject.

Distinguish environment readiness, actual verification execution and successful verification results.

### Development Infrastructure Portability

Prefer development commands, configuration and first-party development utilities that operate consistently across applicable development-platform candidates.

Avoid unnecessary operating-system-specific paths, shell-specific commands, filesystem assumptions and platform-dependent execution behavior.

Document necessary platform-specific prerequisites, procedures and limitations.

Verify applicable portability requirements through appropriate execution evidence rather than assuming portability solely from the selected programming language or development runtime.

### Shared Development Runtime

Treat the approved Node.js installation as a shared development and verification runtime rather than a product component or repository-owned implementation resource.

Use the approved runtime to execute applicable development and verification activities and to verify compatible product source.

Preserve engine platform independence. Development runtime selection does not establish an engine runtime dependency or application compatibility commitment.

Maintain approved project-wide runtime and tooling configuration at the repository root where appropriate to its scope and applicable tool discovery requirements. Preserve platform-required or otherwise specifically approved configuration locations.

Establish individual configuration mechanisms through their applicable approved infrastructure decisions.

### Development Utilities Organization

Preserve the existing principal repository directories and their approved organizational responsibilities.

Do not establish a separate development utilities directory, designate a new principal directory responsibility or introduce a runtime-specific tooling hierarchy without an actual justified requirement and explicit maintainer approval.

Prefer approved native commands and project-wide configuration where they adequately satisfy development infrastructure requirements.

Where subsequent development decisions identify a justified requirement for first-party development utilities, evaluate their appropriate placement, responsibilities, maintenance requirements, verification requirements and documentation before obtaining applicable approval.

Do not introduce placeholder utilities, empty organizational structures or speculative development tooling.

The selection of Node.js as the shared development runtime does not independently justify establishing a development utilities directory.

### Development Tooling Boundaries

Maintain externally provisioned development runtime installations, package manager installations, downloaded third-party tooling, generated caches and other local environment artifacts outside tracked project content.

Maintain project-wide configuration according to applicable approved configuration and tool discovery requirements.

Maintain test-specific fixtures, test doubles, utilities and other verification resources within the approved test organization.

Maintain first-party product applications and associated implementation resources within src/, regardless of whether those applications provide authoring, integration or other tooling capabilities.

Do not place shared development utilities within product source or test-specific directories merely because a dedicated development utilities location has not been established.

Do not establish product dependencies on development-only utilities or include development-only resources in product distributions unless an applicable approved requirement explicitly establishes their inclusion.

### Provisioning and Security

Obtain development runtimes and approved tools through appropriate trusted distribution or provisioning mechanisms.

Preserve applicable security, licensing, dependency evaluation, version management and information protection requirements.

Do not introduce unapproved installation mechanisms, external development services or third-party dependencies solely to overcome an environment limitation.

Preserve the ability to develop and verify locally or through approved remote arrangements without introducing mandatory external service dependencies into engine or standalone game operation.

### Environment Evidence and Responsibility

Record sufficient actual environment and execution information to support the applicable verification objectives and meaningful reproduction of results.

Distinguish independently observed evidence, contributor-provided observations, environment assumptions and outstanding verification requirements.

Where execution or evidence capabilities are insufficient, disclose the material limitation and arrange appropriate authorized verification assistance.

Apply the existing Testing Standards, contribution responsibilities and verification classifications without establishing separate AI-specific development policies.

## Runtime Provisioning and Version Management

### Approved Runtime

Use Node.js 26.x LTS as the official development and executable verification runtime in accordance with the approved Language and Runtime Standards.

Preserve the distinction between the development runtime and applicable product execution environments.

Do not introduce a mandatory Node.js dependency into the engine or standalone game distributions through development infrastructure configuration.

### Runtime Compatibility Range

Establish the initial supported development runtime compatibility range as stable Node.js releases from version 26.13.0 inclusive to version 27.0.0 exclusive, subject to the approved LTS designation, maintenance and security requirements.

Do not treat pre-LTS releases, prereleases, unsupported releases or releases outside the approved major version as compatible official development runtimes.

The compatibility range does not independently establish current security maintenance, actual environment readiness or support for every runtime capability.

### Machine-readable Version Selection

Maintain a repository-root .nvmrc file containing the approved Node.js major version selector 26, followed by a single LF newline.

Maintain the file as UTF-8 without a byte order mark.

Use the file as a shared runtime selection resource where supported by the applicable provisioning and execution mechanisms.

Do not use a selector that automatically permits migration to an unapproved major runtime version.

The selection file does not independently enforce runtime compatibility or establish successful runtime provisioning.

### Runtime Compatibility Declarations

Maintain applicable machine-readable runtime compatibility declarations consistent with the approved runtime selection and compatibility range.

Establish the initial Node.js compatibility declaration as >=26.13.0 <27.0.0.

Establish the applicable project manifest, compatibility enforcement mechanisms and package-management configuration through their approved infrastructure decisions.

Preserve consistency among runtime selection resources, compatibility declarations, authoritative documentation and actual verification requirements.

### Runtime Provisioning

Obtain the approved development runtime through appropriate trusted distribution or provisioning mechanisms.

Permit suitable direct installation, existing authorized version-management mechanisms and appropriately provisioned remote environments.

Do not establish a mandatory third-party runtime manager, container platform, hosted development service or other additional provisioning dependency without demonstrated justification and explicit maintainer approval.

Follow applicable runtime distribution instructions, platform prerequisites, integrity verification and security requirements.

### Maintenance-release Management

Maintain the approved Node.js LTS major version at an appropriate current security and maintenance release level.

Prefer the latest available stable maintained release within the approved major version when provisioning or updating development environments.

Assess applicable security updates and material compatibility changes before relying on affected verification activities.

Do not require a repository configuration amendment solely because a newer compatible maintenance release becomes available, unless an applicable approved configuration or compatibility requirement requires amendment.

### Runtime Currency Assessment

Assess runtime release support, applicable security maintenance and relevant compatibility requirements during environment preparation and applicable maintenance activities.

Use authoritative runtime release information when establishing material maintenance and compatibility decisions.

Do not infer current security maintenance solely from a matching runtime major version, LTS designation or successful compatibility check.

Do not require external network access for every ordinary development or test execution solely to check whether a newer runtime release exists.

### Runtime Readiness Verification

Establish the actual development runtime identity, complete version, LTS designation and applicable platform characteristics before relying on official executable verification.

Use approved native runtime capabilities and applicable approved compatibility enforcement mechanisms.

Verify that the selected runtime satisfies the approved compatibility and maintenance requirements.

Distinguish runtime presence, runtime selection, compatibility, maintenance currency, environment readiness and successful verification execution.

### Incompatible or Unavailable Runtimes

Where the approved runtime is unavailable, incompatible or insufficiently verified, do not proceed on the assumption that the environment is suitable for official executable verification.

Identify the affected verification requirements and actual capability limitations.

Resolve the limitation through appropriately authorized runtime provisioning, alternative execution environments or maintainer-assisted verification.

Do not silently substitute another runtime major version, prerelease, unapproved runtime product or unverifiable execution mechanism.

### Reproducibility and Execution Evidence

Record the exact executed Node.js version and applicable material environment characteristics with official executable verification evidence.

Record the relevant implementation revision, selected verification activities, applicable configuration and actual execution results in accordance with the Testing Standards.

Where reproduction requires a particular compatible maintenance release, use an appropriately authorized environment and trusted provisioning mechanism to establish that release.

Distinguish reproduction of historical results from verification satisfying current project security, maintenance and compatibility requirements.

### Runtime Lifecycle and Compatibility Changes

Review proposed major-version upgrades, runtime succession, changes to supported compatibility ranges and newly established mandatory provisioning mechanisms before adoption.

Obtain applicable explicit maintainer approval for material runtime policy or infrastructure changes.

Assess applicable compatibility, security, dependency, portability, verification and documentation consequences.

Do not continue official verification using an unsupported or end-of-life runtime solely because existing repository configuration still identifies that runtime.

### Infrastructure Boundaries and Preservation

Maintain externally installed runtimes, runtime manager installations, downloaded binary distributions and generated provisioning artifacts outside tracked project content.

Preserve the existing approved repository organization and the development tooling boundaries established by Decision 68.01.

Do not introduce a development utilities directory, custom provisioning utility, runtime-specific repository hierarchy or third-party development dependency solely to establish the approved runtime configuration.

Preserve applicable licensing, attribution, security, contribution, repository protection and verification requirements.

Use [official Node.js releases](https://nodejs.org/en/about/previous-releases) and applicable trusted distribution documentation to establish maintenance currency. The [.nvmrc](../../.nvmrc) selector and actual runtime readiness are distinct.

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

The [project manifest](../../package.json) is the authoritative machine-readable declaration. npm is provisioned with the approved Node.js distribution where appropriate; see [npm package.json documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-json).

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

The [generated lockfile](../../package-lock.json) initially represents only the root package. Preserve actual generated bytes and integrity, not predicted output. See [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci).

## Testing Technology

### Official Automated Testing Technology

Use the native Node.js test runner provided through `node:test` as the official automated JavaScript testing technology for applicable Asterweave development and verification activities.

Execute official automated verification using the approved Node.js development runtime and applicable approved execution procedures.

Establish additional testing technologies only where demonstrated requirements and explicit maintainer approval justify their adoption.

### Official Assertion Library

Use `node:assert/strict` as the official assertion library for applicable automated JavaScript verification.

Select assertions according to the independently established expected behavior, relevant observable outcomes and applicable technical contracts.

Prefer precise assertions that distinguish expected behavior from relevant incorrect behavior.

Do not introduce alternative assertion libraries or generalized assertion frameworks without demonstrated justification and explicit approval.

### Native Module Configuration

Implement automated JavaScript tests and applicable supporting verification resources using native ECMAScript modules.

Import approved Node.js testing facilities through their explicit `node:` module specifiers.

Preserve consistency with the approved repository-root module configuration.

Do not introduce alternative module systems, transpilation, framework transformations or product runtime dependencies solely to support automated testing.

### Test Authoring Interfaces

Prefer the native `test()` interface for straightforward focused test cases.

Permit native test grouping, `describe()` and `it()` interfaces, and context-owned subtests where their use provides meaningful organizational or verification benefits.

Select test structures according to the applicable verification responsibilities and approved Testing Standards.

Do not introduce custom global testing interfaces, speculative test abstractions or unnecessary framework conventions.

### Synchronous and Asynchronous Verification

Use approved native testing facilities to verify applicable synchronous and asynchronous behavior.

Establish actual operation completion, required results, expected failures, rejected promises and relevant resource effects according to the governing requirements.

Do not treat unfinished asynchronous activity, unobserved rejections or unrelated exceptions as successful verification.

Establish detailed lifecycle, resource and asynchronous execution requirements through the applicable approved infrastructure decisions and Testing Standards.

### Test Preparation and Lifecycle

Use appropriate native test preparation, lifecycle and cleanup facilities where the intended verification responsibilities justify their use.

Preserve applicable independence, resource ownership, restoration and cleanup requirements.

Do not introduce global or shared preparation mechanisms solely to avoid explicit test conditions or to anticipate future test infrastructure.

Establish detailed execution isolation, concurrency and resource-management procedures through their applicable approved decisions.

### Test Doubles and Controlled Dependencies

Prefer straightforward native ECMAScript functions, objects, classes, closures and other approved language facilities when implementing test doubles and controlled dependencies.

Permit appropriate native function and method mocking facilities provided by the official test runner.

Prefer test-context-owned mocking resources where their ownership and restoration behavior satisfy the intended verification requirements.

Select test doubles according to their actual verification responsibilities and applicable collaborator contracts rather than according to a mandatory mocking framework.

### Mocking and Architectural Boundaries

Preserve approved production interfaces, native encapsulation, dependency boundaries and implementation responsibilities when designing tests and test doubles.

Do not expose private implementation state, introduce test-only production interfaces or alter approved component responsibilities solely to accommodate a testing technology.

Do not establish module interception, loader modification, module mocking or third-party mocking facilities without demonstrated requirements and applicable explicit approval.

Establish specific timer, clock and other controlled execution mechanisms through their applicable approved decisions.

### Testing Capability Stability

Assess the availability, maturity, compatibility and stability classification of individual testing facilities before relying on them.

Prefer stable native testing capabilities for mandatory development and verification infrastructure.

Do not infer that every facility supplied by a stable test runner is independently stable or appropriate for mandatory use.

Establish experimental, early-development or otherwise qualified testing facilities only through applicable documented assessment and explicit approval.

### Expected-result Independence

Maintain independently justified expected results, applicable reference representations and meaningful verification assertions according to the approved Testing Standards.

Permit explicit comparison of structured data, independently authored expected fixtures and applicable state snapshots through approved strict assertions.

Do not adopt automatic snapshot baseline generation, automatic acceptance of changed expected results or a snapshot testing framework without demonstrated justification and explicit approval.

Do not modify correct expected results solely to accommodate incorrect implementation behavior.

### Supplementary Verification Facilities

Evaluate applicable test discovery, test selection, execution isolation, concurrency, reporting, coverage, watch mode and diagnostic facilities according to their actual verification responsibilities.

Establish their exact approved configuration, execution procedures and evidence requirements through the corresponding infrastructure decisions.

Do not introduce supplementary third-party or first-party testing frameworks solely to provide capabilities already adequately supported by approved native facilities.

### Specialized Application Verification

Distinguish verification of platform-independent engine behavior from verification of application-specific, host-specific, platform-specific and operational requirements.

Select additional verification technologies only where the applicable requirements cannot be adequately satisfied through the approved testing arrangements.

Evaluate proposed specialized technologies against the authoritative dependency, security, licensing, portability, maintenance and verification requirements.

Do not infer verified browser, host, distribution or multiplayer compatibility solely from successful native Node.js test execution.

### Testing Dependencies and Maintenance

Preserve the approved initial dependency-free development configuration.

Do not introduce third-party test runners, assertion libraries, mocking libraries, coverage packages, fixture frameworks or related testing dependencies without applicable evaluation and explicit maintainer approval.

Assess continued suitability and compatibility of approved testing facilities when material development runtime or verification requirements change.

Maintain testing resources according to approved coding, documentation, licensing and maintenance requirements.

Consult the applicable [native Node.js test runner documentation](https://nodejs.org/download/release/latest-v26.x/docs/api/test.html) and [strict assertions](https://nodejs.org/api/assert.html).

## Test Organization, Discovery and Selection

### Principal Test Organization

Maintain automated test implementations and test-specific supporting resources within the approved repository-root tests/ directory unless a separately approved requirement establishes another location.

Organize verification resources according to actual verification responsibilities, applicable product and implementation relationships, and meaningful maintenance requirements.

Preserve established production, documentation, sample and development infrastructure boundaries.

### Responsibility-oriented Organization

Establish internal test organization incrementally as approved implementation resources and verification responsibilities are introduced.

Prefer broad correspondence with applicable approved product and source organization without requiring exact directory mirroring or artificial one-to-one relationships between implementation and test files.

Do not introduce speculative directories, placeholder test implementations, mandatory testing-category hierarchies or unnecessary organizational subdivisions.

### Initial Infrastructure Verification Area

Establish tests/infrastructure/ as the specialized verification area for applicable development and testing infrastructure verification.

Maintain its applicable directory documentation and navigation in accordance with the Documentation Standards.

Establish exact executable tests, supporting resources and verification procedures through their applicable approved infrastructure decisions.

Do not establish unrelated product verification areas solely to anticipate subsequent development.

### Test Implementation Naming

Apply the approved Testing Standards and Coding Standards to test implementation filenames, directory names, suite names and test case identification.

Use the lowercase .test.js suffix for ordinary first-party executable JavaScript test implementations.

Apply the appropriate PascalCase or camelCase filename convention according to the principal verification subject.

Do not introduce alternative test implementation extensions, naming conventions or additional programming languages without applicable justification and approval.

### Supporting Resource Organization

Maintain test-specific fixtures, test doubles, supporting modules and other verification resources within their smallest appropriate cohesive organizational scope.

Prefer local supporting resources where they satisfy the applicable verification responsibilities.

Establish shared fixture or support locations only where demonstrated reuse, ownership or maintenance requirements justify them.

Do not use the .test.js suffix for resources whose principal responsibility is test support rather than execution of test cases.

### Explicit Test Discovery Boundary

Use the native Node.js test runner's explicit glob selection mechanism for ordinary full-suite automated JavaScript test discovery.

Establish the initial discovery expression as tests/**/*.test.js.

Preserve the expression as an argument to the approved execution mechanism without relying on shell-specific wildcard expansion.

Establish the complete canonical execution command through the applicable approved development command decision.

### Discovery Boundary Preservation

Maintain ordinary automated JavaScript test discovery within the approved test directory and executable test filename convention.

Do not automatically discover supporting modules, test fixtures, documentation, generated resources, product source, demonstration resources or alternative-language files as executable test implementations.

Evaluate and explicitly approve any necessary specialized resource placement or discovery exception before adoption.

Verify applicable discovery behavior following material changes to test organization, naming or execution configuration.

### Test Identification

Maintain descriptive and distinguishable test identities through applicable file paths, suite contexts, case names and scenario identification.

Preserve sufficient information to identify intended verification responsibilities, actual execution results and material reproduction conditions.

Do not establish a mandatory globally unique test naming scheme, identifier registry or universal naming template without demonstrated justification and approval.

### Full-suite Execution

Establish full-suite execution using all applicable maintained automated JavaScript test implementations within the approved discovery boundary.

Do not silently restrict full-suite execution through name filters, skip filters, exclusive execution modes, conditional registration, failure-rerun selections or other exclusions.

Identify any separately approved verification exclusions and preserve their applicable scope, justification and completion implications.

Do not represent full native JavaScript suite execution as verification of unrelated manual, platform-specific or operational requirements.

### Focused Execution

Permit appropriately scoped focused execution using explicit test files, approved native glob selection and native test-name filtering.

Establish the intended verification scope before relying on focused execution results.

Identify applicable selection arguments, restrictions, relevant dependencies and material omissions.

Do not treat focused verification as a substitute for broader verification required by applicable integration, regression, review or completion obligations.

### Discovery and Execution Integrity

Verify that intended test implementations and applicable test cases are available, discovered, selected, executed and completed as required by the intended verification scope.

Assess actual execution inventories and investigate unexpected omissions, empty selections, incomplete execution and unexplained result differences.

Do not infer successful behavioral verification solely from the presence of test source, successful file loading, successful command completion or aggregate passing results.

Do not establish arbitrary fixed minimum test counts as substitutes for meaningful inventory reconciliation.

### Exclusive and Incomplete Verification Controls

Prefer command-level focused execution rather than modifying maintained test implementations to establish exclusive execution.

Do not introduce exclusive-test markers or context-level exclusive execution controls into maintained test resources without a separately justified and explicitly approved verification requirement.

Establish justified and documented treatment of skipped tests, TODO tests, expected failures, conditional registration and other incomplete verification conditions.

Do not represent required verification that has not executed successfully as completed behavioral verification.

Evaluate automated exclusive-test safeguards according to their availability throughout the approved runtime compatibility range and applicable capability stability requirements.

### Verification Resource and Architectural Preservation

Preserve applicable fixture representation, expected-result independence, resource ownership, licensing, attribution, security and test maintenance requirements.

Do not establish production dependencies on test-only resources or alter approved production interfaces, encapsulation or component responsibilities solely to accommodate test organization.

Maintain generated verification resources outside tracked project content.

Maintain applicable directory documentation, imports, paths and resource references consistently with their approved responsibilities.

The actual initial area is [tests/infrastructure](../../tests/infrastructure/README.md).

## Execution Isolation and Test Resources

### Process Isolation

Use native Node.js process-level isolation for ordinary official automated JavaScript test execution.

Establish the explicit runner argument `--test-isolation=process`.

Preserve applicable test file isolation and distinguish process isolation from verification of product instance isolation.

Do not establish shared-process test execution as the ordinary official verification mechanism without demonstrated justification and explicit approval.

### File-level Concurrency

Use the native test runner's adaptive file-level concurrency behavior for ordinary automated verification.

Do not establish an arbitrary fixed project-wide concurrency limit without demonstrated execution requirements.

Permit explicit concurrency restrictions where applicable resource capacity, diagnostic investigation or verification conditions justify them.

Record material execution restrictions and do not use restricted execution solely to conceal unintended test interference.

### Test-case Concurrency

Maintain ordinary independent test cases sequentially within their applicable file or suite execution context unless explicitly justified concurrent execution is appropriate.

Establish suitable independence, ownership and coordination conditions before enabling concurrent test cases.

Distinguish concurrent execution of verification activities from verification of concurrent product behavior.

Do not introduce unnecessary concurrency or sequential restrictions solely to satisfy uniform execution conventions.

### Test State and Fixture Independence

Establish independently controlled mutable test subjects, fixture state, collaborators and supporting resources for independent verification scenarios.

Permit appropriate reuse of reference data and shared resources where ownership, state characteristics and verification independence remain adequately controlled.

Do not assume that a new outer object, constant binding, shallow copy, shallow freeze or serialized representation independently establishes the required isolation.

Do not establish a universal fixture construction, cloning, reset or state-management mechanism without demonstrated requirements and explicit approval.

### Resource Ownership

Establish clear ownership and lifecycle responsibilities for acquired, created, borrowed, modified, shared and retained verification resources.

Prefer the smallest appropriate ownership scope according to the actual verification responsibilities.

Identify applicable initialization, access, mutation, release, restoration and disposal responsibilities.

Do not modify or release externally owned resources without applicable authority and verification requirements.

### Native Lifecycle Mechanisms

Use appropriate native language facilities and approved test-runner lifecycle mechanisms for test preparation, resource acquisition, cleanup and restoration.

Permit appropriately scoped preparation and cleanup hooks, context-owned cleanup and explicit language-level cleanup arrangements.

Establish applicable cleanup responsibilities when resources are acquired rather than relying on successful completion of later preparation or verification activities.

Do not introduce mandatory global setup mechanisms, shared resource managers or generalized test lifecycle frameworks without demonstrated justification and explicit approval.

### Cleanup and Restoration Integrity

Perform applicable cleanup and restoration after successful execution, assertion failure, operation failure, partial preparation failure and other relevant execution outcomes.

Preserve meaningful information concerning original verification failures and material cleanup failures.

Do not suppress required cleanup findings, rely solely on garbage collection or treat process termination as independently establishing all resource release obligations.

Stop or restrict affected verification where contamination, ownership uncertainty or incomplete restoration prevents reliable continuation.

Re-establish suitable execution conditions before relying on subsequent affected verification.

### Asynchronous Completion and Cancellation

Establish actual completion and applicable failure handling for asynchronous operations, assertions, subtests, preparation, cleanup and supporting verification activities.

Prefer native promises and appropriate asynchronous language facilities.

Observe, complete, cancel or otherwise appropriately manage outstanding operations according to their actual ownership and lifecycle responsibilities.

Permit appropriate native cooperative cancellation mechanisms where applicable.

Do not assume that a rejected promise, cancelled test, failed assertion, timeout or completed parent operation independently terminates underlying asynchronous activity.

### Temporal Verification

Prefer explicit controlled temporal conditions and existing approved dependency boundaries where they adequately establish intended verification scenarios.

Permit appropriately scoped native test-context-owned timer and `Date` mocking where applicable verification requirements justify their use.

Preserve applicable temporal isolation, restoration and outstanding activity management.

Distinguish logical progression, calendar time, elapsed duration and scheduling behavior.

Do not introduce production clock abstractions, external timer libraries or arbitrary execution delays solely to accommodate testing.

### Randomness and Controlled Variability

Establish sufficiently controlled inputs, generation conditions and independently justified expectations for verification involving randomness or other material variability.

Preserve sufficient scenario identification and reproduction information.

Prefer explicit controlled values, appropriate native mechanisms and existing approved dependency boundaries.

Do not establish native randomized test-order execution, third-party generation frameworks or additional production randomization abstractions without applicable assessment and approval.

### Temporary and Environmental Resources

Use appropriate approved native development-runtime facilities to acquire and manage test-owned temporary filesystem, storage, subprocess and environmental resources.

Establish unique or otherwise appropriately isolated resource identities and locations where shared environmental access could cause interference.

Preserve maintained source resources, fixtures, unrelated repository content, contributor configuration and externally owned data.

Restore intentionally modified environment state and restrict destructive operations to authorized owned resources.

Maintain generated verification resources outside tracked project content and preserve applicable security and information protection requirements.

### Controlled Subprocess Execution

Permit native Node.js subprocess facilities for applicable verification responsibilities that require independent process execution.

Establish the intended executable, arguments, working directory, relevant environment, output observation, completion conditions and resource ownership.

Prefer explicit executable and argument handling without unnecessary shell interpretation.

Establish appropriate bounded execution, cancellation and cleanup safeguards according to the subprocess responsibilities.

Do not infer successful verification or complete resource release solely from subprocess initiation, termination or an observed exit status.

### Operational Safeguards

Establish proportionate execution time, resource and interruption safeguards according to applicable verification responsibilities and environment constraints.

Use appropriate explicit timeout and containment mechanisms for potentially nonterminating scenarios and controlled subprocess execution.

Establish applicable infrastructure-level execution limits through the approved verification and workflow decisions.

Do not establish arbitrary universal test durations, product behavior limits or performance requirements through operational execution safeguards.

Do not use forced runner exit to conceal unfinished activity, retained resources or incomplete verification.

Assess actual completed verification scope and resource responsibilities following interruption or termination.

## Coverage, Diagnostics and Execution Evidence

### Meaningful Verification Coverage

Assess verification coverage according to applicable approved requirements, observable behavior, technical contracts, material risks and acceptance criteria.

Preserve the distinction between planned verification, implemented verification resources, actual execution and successfully established evidence.

Use quantitative coverage as supplementary information rather than a substitute for meaningful requirements, behavioral and risk-oriented verification.

### Native Coverage Technology

Permit the native Node.js code coverage facility enabled through `--experimental-test-coverage` as an explicitly qualified supplementary development verification capability.

Recognize its applicable experimental stability classification and assess its suitability, measurement semantics and limitations.

Do not establish mandatory coverage instrumentation for ordinary automated test execution.

Do not interpret this approval as general approval of other experimental development-runtime facilities.

### Production Coverage Scope

Establish the initial production JavaScript coverage inclusion expression as `src/**/*.js`.

Use the native `--test-coverage-include` and `--test-coverage-include-all` facilities to establish the applicable production measurement scope and include applicable source files that were not loaded during execution.

Distinguish production implementation coverage from measurements of test implementations, fixtures, supporting verification resources, demonstrations and external implementation.

Establish separate measurement scopes where justified by applicable verification requirements.

### Coverage Interpretation and Targets

Interpret actual line, function and branch coverage measurements according to their respective measurement semantics, scope, execution conditions and material limitations.

Assess material unexercised implementation responsibilities in conjunction with applicable requirements, assertions and risks.

Do not establish universal mandatory numerical coverage thresholds, automated coverage gates or arbitrary percentage-based completion requirements without demonstrated justification and explicit maintainer approval.

Do not infer implementation correctness solely from quantitative measurements.

### Coverage Exclusions and Applicability

Establish meaningful and appropriately justified coverage inclusion and exclusion boundaries.

Do not introduce exclusions, source-level coverage suppression or implementation changes solely to improve quantitative measurements.

Obtain applicable approval for material changes to coverage scope or measurement exclusions.

Distinguish absence of applicable production implementation from unavailable or unperformed coverage measurement.

Do not fabricate coverage percentages or remove applicable verification obligations merely because a resource is excluded from quantitative measurement.

### Native Test Reporting

Use the native Node.js `spec` reporter as the standard human-readable automated JavaScript test reporting mechanism.

Establish the explicit runner argument `--test-reporter=spec` and retain ordinary output on standard output.

Permit appropriate native alternative reporters for justified supplementary diagnostic purposes.

Do not introduce custom reporters, mandatory external reporting formats or reporting dependencies without demonstrated requirements and applicable approval.

### Supplementary Coverage Reports

Permit native LCOV reporting where detailed quantitative coverage output provides meaningful diagnostic or verification value.

Maintain generated coverage files and other transient reporting artifacts outside tracked project content.

Do not establish mandatory XML, HTML, dashboard, external reporting-service or artifact-storage infrastructure solely to anticipate future requirements.

Establish additional reporting and artifact requirements through applicable separately approved decisions.

### Diagnostic Integrity

Preserve meaningful test identities, failed expectations, observed outcomes, applicable error information, cleanup findings and material reproduction conditions in verification diagnostics.

Distinguish diagnostics produced by test infrastructure from product diagnostics and externally observable product behavior.

Protect credentials, unauthorized private content, sensitive security information and other protected material.

Do not introduce production logging or weaken approved production information-disclosure boundaries solely to improve verification reporting.

### Execution Evidence Identity

Associate verification evidence with the actual repository, implementation revision, verification resources, configuration, execution environment and intended verification scope.

Record applicable exact runtime and package-manager versions, executed commands, dependency conditions, execution configuration, actual results and material reproduction information.

Preserve revision-specific evidence and distinguish tested implementation from subsequent implementation or integrated state.

Do not represent generated predictions, planned execution or unobserved results as actual verification evidence.

### Remote Execution Evidence

Use applicable native GitHub Actions workflow, attempt, job, step and log records to establish evidence of remote executable verification.

Independently retrieve and assess sufficient native records to verify the applicable execution identities, required activities, actual completion and results.

Account for trigger differences, attempt selection, pagination, unavailable records, truncated output and other material retrieval limitations.

Do not infer successful verification solely from an aggregate workflow or job conclusion.

### Verification Inventory and Result Assessment

Reconcile intended verification objectives and selected execution scope with applicable actual discovery, execution, completion, failure, skip and omission information.

Preserve the authoritative verification result classifications established by Issue Management.

Distinguish infrastructure failures, execution failures, insufficient evidence and unsuccessful product verification according to the actual observations.

Do not treat missing, cancelled, incomplete or unperformed required verification as successfully completed.

### Retries and Subsequent Verification

Do not establish automatic verification retries for ordinary initial development infrastructure.

Permit deliberate reruns for legitimate reproduction, investigation, authorized correction or documented environmental recovery purposes.

Preserve the actual results and material conditions of each relevant execution attempt.

Do not conceal earlier failures, silently suppress verification activities or repeatedly rerun unsuccessful verification solely to obtain a favorable result.

### Evidence Preservation and Retrieval

Maintain significant verification decisions, actual results, evidence references, limitations and applicable dispositions in authorized project records.

Prefer references to existing native repository and execution evidence rather than unnecessary duplication.

Preserve sufficient additional sanitized evidence where retention, retrieval limitations or material reproduction requirements justify it.

Distinguish independently retrieved evidence from participant-reported observations and generated summaries.

Maintain generated reports, temporary artifacts and sensitive resources according to applicable repository exclusion, security and resource ownership requirements.

The initial infrastructure does not contain production JavaScript. Production coverage is not applicable in that state. Assess actual supplementary command behavior without assigning a synthetic measurement to product code.

## Canonical Development and Verification Commands

### Canonical Command Interface

Establish a minimal shared development and verification command interface using the approved npm package manager and native Node.js facilities.

Maintain npm scripts for recurring full-suite execution and supplementary production coverage.

Maintain documented native commands for applicable environment preparation, focused execution, diagnostic activities and other specialized verification responsibilities.

Do not establish a custom command orchestration framework or unnecessary command aliases without demonstrated requirements and explicit approval.

### Command Execution Prerequisites

Establish the intended repository, verification subject, execution scope, approved runtime, applicable package-manager compatibility and material environment conditions before relying on command execution.

Execute project-scoped canonical commands from the intended repository root.

Preserve applicable runtime maintenance, dependency preparation, authorization and execution-readiness requirements.

Do not treat successful command initiation as evidence that applicable prerequisites have been established.

### Environment Preparation and Inspection

Use the approved runtime provisioning and selection arrangements established by Decision 68.02.

Establish actual runtime and package-manager characteristics using appropriate approved native inspection capabilities, including version, LTS designation and material platform characteristics.

Preserve applicable repository revision and environment evidence.

Do not require a particular local runtime manager, editor, execution product or unnecessary development service where an approved alternative provides sufficient verification capability.

### Dependency Preparation Commands

Preserve the exact approved initial dependency-free lockfile generation and ordinary clean installation commands established by Decision 68.04.

Distinguish authorized dependency configuration generation or maintenance from ordinary clean environment preparation.

Do not automatically install dependencies, regenerate lockfiles or modify project configuration as incidental effects of ordinary test execution.

Preserve applicable installation lifecycle, network, integrity and security safeguards.

### Canonical Full-suite Command

Establish `npm test` as the canonical ordinary full-suite automated JavaScript verification command.

Configure the corresponding `test` manifest script as:

`node --test --test-isolation=process --test-reporter=spec "tests/**/*.test.js"`

Preserve the approved discovery boundary, native process isolation, adaptive file-level concurrency and standard reporting configuration.

Do not silently restrict canonical full-suite execution through additional selection, exclusion, retry or failure-suppression mechanisms.

### Supplementary Production Coverage Command

Establish `npm run test:coverage` as the canonical supplementary production JavaScript coverage command.

Configure the corresponding `test:coverage` manifest script as:

`node --test --test-isolation=process --test-reporter=spec --experimental-test-coverage --test-coverage-include="src/**/*.js" --test-coverage-include-all "tests/**/*.test.js"`

Preserve the explicitly qualified and supplementary nature of the approved coverage facility.

Do not introduce mandatory coverage thresholds, automated coverage gates or misleading measurements where applicable production implementation is absent.

### Manifest Command Configuration

Maintain approved development command declarations within the shared repository-root project manifest.

Establish the initial `scripts` object with the exact approved `test` and `test:coverage` declarations.

Preserve valid JSON escaping, applicable formatting conventions and consistency with approved runtime, package-manager and testing configuration.

Introduce additional script declarations only where demonstrated requirements and applicable explicit approval establish their necessity.

### Focused Execution

Permit appropriately scoped focused native verification commands using explicit test files, approved directory-restricted glob selection and native test-name filtering.

Preserve the approved isolation and applicable reporting requirements.

Establish and record the intended selection scope, material arguments and actual execution inventory.

Do not represent focused execution as complete full-suite verification or use focused results to omit applicable broader verification obligations.

### Argument Handling and Command Portability

Preserve meaningful command arguments and approved discovery expressions through applicable shell and package-manager execution boundaries.

Prefer portable argument handling and avoid unnecessary shell-specific syntax, path assumptions and command composition.

Assess the actual effective command and selection scope when additional arguments are forwarded to npm scripts.

Do not assume appended file arguments replace existing discovery expressions or that successful execution in one environment establishes compatibility in another.

### Diagnostic and Supplementary Commands

Permit appropriate native sequential execution restrictions, alternative reporting facilities and supplementary coverage export according to the approved testing and evidence requirements.

Preserve the intended verification scope and identify material diagnostic execution differences.

Maintain generated reporting and coverage resources outside tracked project content.

Do not require separate maintained script aliases or custom utilities solely to expose infrequently used native diagnostic arguments.

### Compatibility and Execution Integrity

Preserve applicable native npm development compatibility enforcement and independent environment-readiness requirements.

Permit direct execution of approved native commands where justified without treating direct execution as evidence that npm-specific compatibility enforcement was exercised.

Do not introduce automatic lifecycle scripts, optional required-command behavior, compatibility bypasses, forced runner exit, unauthorized tool acquisition or other mechanisms that conceal required verification or modify approved configuration.

Assess actual command completion, failure behavior and applicable execution evidence rather than relying solely on aggregate process success.

### Deferred Command Capabilities

Do not establish native test watch mode as part of the initial approved development command interface.

Establish additional experimental, continuous execution, build, formatting, linting, quality verification, deployment, publication or specialized operational commands only through applicable approved decisions.

Distinguish source inspection and syntax verification from actual behavioral execution.

Do not introduce speculative product entry points, automated provisioning behavior or additional development dependencies through command configuration.

### Command Documentation and Evidence

Maintain accurate authoritative documentation of canonical commands, applicable prerequisites, argument handling, expected responsibilities, execution limitations and appropriate failure investigation procedures.

Record the actual commands, material arguments, execution configuration, selected verification scope, observed results and applicable evidence identities.

Preserve the authoritative verification classifications and distinguish ordinary full-suite verification, focused execution, supplementary measurement and other verification methods.

Do not represent documented commands, illustrative examples or generated expected output as actual execution evidence.

### Contributor Onboarding

1. Identify authorized scope, applicable requirements and actual verification subject.
2. Select a suitable local or approved remote environment.
3. Establish actual Node.js and npm compatibility, maintenance currency and relevant platform and revision information.
4. Use the approved clean preparation procedure where applicable.
5. Execute the canonical full suite or a justified focused procedure, with applicable supplementary checks.
6. Reconcile intended discovery, actual execution, completion, omissions, failures and resource disposition.
7. Record revision-specific evidence and material limitations.

### Operational Command Examples

Execute project-scoped commands from the repository root. The nvm example applies only when the contributor already uses an authorized compatible installation. Actual GitHub revision evidence may substitute for local Git inspection where appropriate. Use actual identified revisions for BASE_SHA and HEAD_SHA. Focused and supplementary commands do not replace required full-suite execution. The npm test argument separator appends arguments rather than replacing the configured glob; use explicit native commands for selection. Prepare and own the LCOV output directory before execution and keep generated output outside tracked project content.

#### Runtime and Repository Inspection

```sh
node --version
npm --version
node -p "process.release.lts"
node -p "process.platform"
node -p "process.arch"
node -p "JSON.stringify({version:process.version,lts:process.release.lts||null,platform:process.platform,arch:process.arch})"
git rev-parse HEAD
git status --short
```

#### Conditional Provisioning Using an Existing Authorized nvm Installation

```sh
nvm install
nvm use
```

#### Authorized Lockfile Generation

```sh
npm install --package-lock-only --lockfile-version=3 --offline --ignore-scripts --no-audit --no-fund
```

#### Ordinary Clean Preparation

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
```

#### Ordinary Complete Suite

```sh
npm test
```

#### Supplementary Production Coverage

```sh
npm run test:coverage
```

#### Focused File, Directory, Multiple Files and Name Selection

```sh
node --test --test-isolation=process --test-reporter=spec tests/infrastructure/configuration.test.js
node --test --test-isolation=process --test-reporter=spec "tests/infrastructure/**/*.test.js"
node --test --test-isolation=process --test-reporter=spec --test-name-pattern="C01" tests/infrastructure/configuration.test.js
```

When multiple actual test files exist, supply their repository-relative paths as distinct arguments. The maintained infrastructure inventory currently contains one test file; do not name nonexistent files as executable examples.

#### Sequential Diagnostic and TAP Reporting

```sh
node --test --test-isolation=process --test-reporter=spec --test-concurrency=1 "tests/**/*.test.js"
node --test --test-isolation=process --test-reporter=tap "tests/**/*.test.js"
```

#### Supplementary LCOV Export

```sh
node --test --test-isolation=process --experimental-test-coverage --test-coverage-include="src/**/*.js" --test-coverage-include-all --test-reporter=spec --test-reporter=lcov --test-reporter-destination=stdout --test-reporter-destination=coverage/lcov.info "tests/**/*.test.js"
```

#### Applicable Native Syntax and Git Diagnostics

```sh
node --check tests/infrastructure/configuration.test.js
git diff --check
git diff --cached --check
git diff --check BASE_SHA HEAD_SHA
```

## Infrastructure Smoke Tests

### Infrastructure Smoke-test Scope

Establish maintained automated smoke tests that verify approved development and testing infrastructure responsibilities without introducing engine behavior or speculative product verification.

Distinguish infrastructure capability, actual execution and product implementation verification.

Select complementary verification methods according to the applicable approved requirements and verification objectives.

### Maintained Smoke-test Resources

Maintain `tests/infrastructure/configuration.test.js` and applicable directory documentation. [Decision 85.10](https://github.com/ja-sanborn/asterweave/issues/85#issuecomment-7367029140) retires the two synthetic tooling resources and cases T01–T06, preserving the historical bootstrap evidence and all unaffected requirements.

Preserve the approved responsibility-oriented test organization, naming conventions and local supporting resource boundaries.

Do not introduce unrelated test hierarchies, centralized fixture infrastructure, production modules or general-purpose development utilities.

### Configuration Verification

Maintain meaningful automated verification of the approved runtime identity and compatibility characteristics, runtime selector, project manifest and initial resolved dependency configuration.

Establish independently justified expectations consistent with approved configuration decisions.

Distinguish semantic configuration verification from complementary source-format, licensing, repository and authorization inspection requirements.

Reconcile affected verification expectations with subsequent explicitly approved configuration changes.

### Native Tooling Verification

The six synthetic native tooling cases T01–T06 established native ES module execution, strict assertions, asynchronous completion, independently controlled mutable resources, native mocking, temporal control and resource lifecycle behavior during [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68). Their recurring retention and execution requirements are superseded by Decision 85.10.

Preserve native testing capability. Perform relevant tooling compatibility verification when material runtime or tooling changes warrant it, using independently justified expectations and actual observable results. Preserve applicable failure propagation, discovery, isolation, restoration and evidence requirements.

Do not represent synthetic tooling scenarios as implemented engine functionality or verified product behavior.

### Synthetic Supporting Resources

The synthetic test-only native ES module used during initial infrastructure establishment is retired under Decision 85.10; preserve its historical purpose and evidence in ARCH-00068.

Maintain only synthetic supporting resources necessary for applicable approved verification responsibilities. Preserve applicable coding, documentation, licensing and attribution requirements.

Do not establish production dependencies on test-only implementation or include synthetic supporting resources in product distributions.

### Intended Test Inventory

Maintain the four principal configuration verification cases C01 through C04. The original ten-case inventory, including T01–T06, remains historical evidence of ARCH-00068; the recurring synthetic cases are retired under Decision 85.10.

Reconcile actual discovered and executed test identities, applicable subtests, completion results and omissions against the intended verification responsibilities.

Do not treat principal case inventory as an arbitrary mandatory minimum test count or assume that native reported totals exclude nested verification structures.

Consult the [Infrastructure Tests README](../../tests/infrastructure/README.md) for the maintained principal cases and local resources. Temporary initial probe implementation, workflow revisions, evidence retrieval and results belong in ARCH-00068. They are not ordinary recurring test responsibilities.

## Coding, Formatting and Quality Verification

### Authoritative Coding Requirements

Apply the approved Coding Standards, Documentation Standards, Testing Standards and applicable technical requirements when creating, modifying, reviewing and verifying development resources.

Treat quality tooling as a supporting mechanism rather than an independent source of project requirements.

Do not infer comprehensive coding conformity solely from successful formatting, parsing, automated analysis or executable verification.

### Shared Formatting Configuration

Preserve the approved repository-root `.editorconfig` configuration and its established formatting, matching and whitespace-preservation properties.

Use supported editor-independent formatting capabilities where appropriate.

Do not introduce mandatory editor-specific configuration, unsupported formatting properties or amendments to established formatting requirements without applicable justification and approval.

### Meaningful Content Preservation

Preserve meaningful whitespace, literal values, source representations, externally governed content, licensing material and intentionally constructed verification data.

Distinguish unnecessary formatting inconsistencies from permitted variations and representations whose contents have material semantic significance.

Do not establish indiscriminate whitespace normalization, automatic repository-wide formatting or mandatory format-on-save behavior through development infrastructure configuration.

### Native Syntax Verification

Permit and perform applicable native JavaScript syntax verification using the approved Node.js runtime's `--check` facility.

Identify and account for the intended source resources and actual syntax-check completion results.

Distinguish syntax acceptance from module resolution, behavioral verification, approved language-feature compatibility, formatting conformity and architectural correctness.

Do not treat syntax verification as a substitute for applicable executable tests or source review.

### Initial Syntax Verification Inventory

The initial three-resource native syntax verification inventory and its actual execution evidence remain in ARCH-00068. The current maintained infrastructure JavaScript inventory is `tests/infrastructure/configuration.test.js`.

Perform applicable native syntax verification and preserve actual execution evidence for each intended resource.

Establish future syntax verification scope according to actual affected resources and verification responsibilities rather than maintaining speculative file inventories or unnecessary command abstractions.

### Git Source-change Diagnostics

Permit applicable native Git whitespace and conflict-marker diagnostics as supplementary source-change verification.

Establish the intended comparison scope, relevant configuration, actual command results and material findings.

Assess diagnostic findings according to authoritative project requirements, including applicable meaningful-content preservation and permitted representation variations.

Do not automatically modify source content or repository configuration solely to suppress a diagnostic finding.

### Coding Conformity Review

Maintain appropriate source review of applicable organization, naming, formatting, language usage, module relationships, encapsulation, documentation, licensing, defensive coding and technical requirements.

Use proportionate complementary verification mechanisms according to the actual source responsibilities and risks.

Preserve applicable contributor accountability and contribution review requirements.

Do not treat the absence of an automated rule or tooling diagnostic as evidence that an authoritative requirement has been satisfied.

### Supporting-format Verification

Select appropriate verification mechanisms for applicable JSON, YAML, Markdown, EditorConfig and other approved supporting resources according to their syntax, semantics and consuming responsibilities.

Distinguish parsing, source inspection, configuration consistency, presentation and actual operational behavior.

Preserve applicable specialized representations and required formatting exceptions.

Do not introduce additional format-processing dependencies without demonstrated requirements and applicable approval.

### External Quality Tooling

Defer adoption of external linting, automated formatting, static analysis and related quality-tooling dependencies within the initial development infrastructure.

Preserve the evaluation of ESLint, Prettier, Biome and applicable native alternatives as justification for the initial tooling selection.

Establish additional quality technologies only through documented assessment, demonstrated engineering requirements and explicit maintainer approval.

Do not interpret the initial deferral as a permanent prohibition against subsequently justified development tooling.

### Command and Dependency Preservation

Preserve the approved initial dependency-free project configuration and the canonical `test` and `test:coverage` manifest scripts.

Document applicable native syntax verification and Git diagnostic procedures without introducing unnecessary npm aliases, custom tooling frameworks or speculative configuration.

Do not establish additional linting, formatting, type-checking, build or general quality orchestration commands without applicable justification and approval.

### Verification Evidence and Limitations

Preserve actual quality verification commands, applicable source identities, comparison revisions, environment conditions, completion results, findings and material limitations.

Distinguish successful checks, unsuccessful checks, permitted source variations, approved exceptions and comprehensive conformity assessment.

Use authoritative verification classifications and preserve independently established evidence.

Do not claim execution of unperformed quality checks or enforcement of requirements that the selected mechanisms cannot establish.

The [shared formatting configuration](../../.editorconfig) remains unchanged. ESLint, Prettier, Biome and other external quality tooling have been evaluated and deferred. See [EditorConfig](https://editorconfig.org/), [Node.js CLI](https://nodejs.org/download/release/latest-v26.x/docs/api/cli.html) and [Git diff](https://git-scm.com/docs/git-diff).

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

Preserve the approved temporary workflow dependency selection, security and full-commit-SHA pinning requirements during ARCH-00068 verification.

ARCH-00069 was canceled and its continuous integration changes reverted. Decision 85.01 excludes that work from the required foundation outcomes; do not reinstate it under ARCH-00085.

Evaluate actual workflow dependencies, update behavior, compatibility and applicable execution security before adopting workflow dependency maintenance configuration.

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

The [.github/dependabot.yml](../../.github/dependabot.yml) configuration establishes npm monitoring only. Verify actual default-branch recognition and applicable maintenance-job processing, not solely file presence or absence of proposals. See [GitHub Dependabot configuration](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference). The bounded native proposal authorization is established in the [Git and Pull Request Workflow](GIT_WORKFLOW.md).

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
| Unknown/Unknown/Unknown | AI |
| ChatGPT/GPT/6.2 | AI |
