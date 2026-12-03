# Development and Testing Infrastructure — Environment and Runtime

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Development Environment](#development-environment)
  - [Development Environment Scope](#development-environment-scope)
  - [Development Platforms](#development-platforms)
  - [Development Prerequisites](#development-prerequisites)
  - [Environment Readiness and Capability Limitations](#environment-readiness-and-capability-limitations)
  - [Development Infrastructure Portability](#development-infrastructure-portability)
  - [Shared Development Runtime](#shared-development-runtime)
  - [Development Utilities Organization](#development-utilities-organization)
  - [Development Tooling Boundaries](#development-tooling-boundaries)
  - [Provisioning and Security](#provisioning-and-security)
  - [Environment Evidence and Responsibility](#environment-evidence-and-responsibility)
- [Runtime Provisioning and Version Management](#runtime-provisioning-and-version-management)
  - [Approved Runtime](#approved-runtime)
  - [Runtime Compatibility Range](#runtime-compatibility-range)
  - [Machine-readable Version Selection](#machine-readable-version-selection)
  - [Runtime Compatibility Declarations](#runtime-compatibility-declarations)
  - [Runtime Provisioning](#runtime-provisioning)
  - [Maintenance-release Management](#maintenance-release-management)
  - [Runtime Currency Assessment](#runtime-currency-assessment)
  - [Runtime Readiness Verification](#runtime-readiness-verification)
  - [Incompatible or Unavailable Runtimes](#incompatible-or-unavailable-runtimes)
  - [Reproducibility and Execution Evidence](#reproducibility-and-execution-evidence)
  - [Runtime Lifecycle and Compatibility Changes](#runtime-lifecycle-and-compatibility-changes)
  - [Infrastructure Boundaries and Preservation](#infrastructure-boundaries-and-preservation)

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

Use [official Node.js releases](https://nodejs.org/en/about/previous-releases) and applicable trusted distribution documentation to establish maintenance currency. The [.nvmrc](../../../.nvmrc) selector and actual runtime readiness are distinct.

## Related Documentation

- [Authoritative entry point](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
