# Development and Testing Infrastructure — Commands and Quality Checks

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Canonical Development and Verification Commands](#canonical-development-and-verification-commands)
  - [Canonical Command Interface](#canonical-command-interface)
  - [Command Execution Prerequisites](#command-execution-prerequisites)
  - [Environment Preparation and Inspection](#environment-preparation-and-inspection)
  - [Dependency Preparation Commands](#dependency-preparation-commands)
  - [Canonical Full-suite Command](#canonical-full-suite-command)
  - [Supplementary Production Coverage Command](#supplementary-production-coverage-command)
  - [Manifest Command Configuration](#manifest-command-configuration)
  - [Focused Execution](#focused-execution)
  - [Argument Handling and Command Portability](#argument-handling-and-command-portability)
  - [Diagnostic and Supplementary Commands](#diagnostic-and-supplementary-commands)
  - [Compatibility and Execution Integrity](#compatibility-and-execution-integrity)
  - [Deferred Command Capabilities](#deferred-command-capabilities)
  - [Command Documentation and Evidence](#command-documentation-and-evidence)
  - [Contributor Onboarding](#contributor-onboarding)
  - [Operational Command Examples](#operational-command-examples)
- [Infrastructure Smoke Tests](#infrastructure-smoke-tests)
  - [Infrastructure Smoke-test Scope](#infrastructure-smoke-test-scope)
  - [Maintained Smoke-test Resources](#maintained-smoke-test-resources)
  - [Configuration Verification](#configuration-verification)
  - [Native Tooling Verification](#native-tooling-verification)
  - [Synthetic Supporting Resources](#synthetic-supporting-resources)
  - [Intended Test Inventory](#intended-test-inventory)
- [Coding, Formatting and Quality Verification](#coding-formatting-and-quality-verification)
  - [Authoritative Coding Requirements](#authoritative-coding-requirements)
  - [Shared Formatting Configuration](#shared-formatting-configuration)
  - [Meaningful Content Preservation](#meaningful-content-preservation)
  - [Native Syntax Verification](#native-syntax-verification)
  - [Initial Syntax Verification Inventory](#initial-syntax-verification-inventory)
  - [Git Source-change Diagnostics](#git-source-change-diagnostics)
  - [Coding Conformity Review](#coding-conformity-review)
  - [Supporting-format Verification](#supporting-format-verification)
  - [External Quality Tooling](#external-quality-tooling)
  - [Command and Dependency Preservation](#command-and-dependency-preservation)
  - [Verification Evidence and Limitations](#verification-evidence-and-limitations)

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

Consult the [Infrastructure Tests README](../../../tests/infrastructure/README.md) for the maintained principal cases and local resources. Temporary initial probe implementation, workflow revisions, evidence retrieval and results belong in ARCH-00068. They are not ordinary recurring test responsibilities.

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

The [shared formatting configuration](../../../.editorconfig) remains unchanged. ESLint, Prettier, Biome and other external quality tooling have been evaluated and deferred. See [EditorConfig](https://editorconfig.org/), [Node.js CLI](https://nodejs.org/download/release/latest-v26.x/docs/api/cli.html) and [Git diff](https://git-scm.com/docs/git-diff).

## Related Documentation

- [Authoritative entry point](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
