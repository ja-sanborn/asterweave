# Automated Verification

This page is an authoritative part of [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md). Apply the relevant Testing Standards, Git and Pull Request Workflow, Issue Management and Security Policy alongside these operational requirements.

## Purpose and Scope

Maintain permanent remote automated testing and CodeQL security analysis using GitHub Actions. Provide equivalent official verification for human and AI contributors, including contributors without a compatible local environment. Automated execution supplements independent review and does not authorize integration or establish final acceptance.

Preserve the approved native testing framework, canonical commands, runtime requirements, test methodology and engine platform independence. Introduce no product runtime dependency, external testing or coverage service, numerical coverage gate, deployment or publication mechanism.

## Workflow Architecture and Triggers

Maintain two independent workflows: [automated verification](../../../.github/workflows/verification.yml) and [CodeQL](../../../.github/workflows/codeql.yml). Keep distinct development, prospective-integration and integrated-revision verification subjects.

Run the complete suite for each push to an authorized working branch, including an approved Dependabot proposal branch or explicitly covered naming variation, whether or not a pull request exists. For a multi-commit push, verify the resulting branch tip. Include the approved feature, fix, refactor and docs categories. Explicitly exclude protected historical branches and tags. Assess trigger coverage before authorizing a branch naming variation.

Run the complete suite and CodeQL on pull requests targeting main when opened, synchronized or reopened. Verify the actual prospective merge revision, not just the pull request head. A push to an open pull request branch intentionally triggers distinct development and prospective-integration test runs. Following integration into main, run the complete suite and CodeQL on the actual integrated revision. Run CodeQL additionally on Monday at 04:23 UTC using the default-branch workflow; scheduled execution may be delayed by GitHub.

Do not skip required runs based on changed paths, introduce automatic cancellation or replace pending runs in a manner that drops required revisions. Do not substitute development results for prospective-integration or integrated results.

## Execution Environment and Runtime Provisioning

Use standard GitHub-hosted Ubuntu 24.04 Linux x64 runners. The label selects an operating system family, not an immutable image or a general product compatibility claim. Establish the actual runner image identity where available. No self-hosted runner, custom container or additional operating system package installation is required.

Use the official setup-node action with the approved repository runtime selector, latest compatible release checking and automatic package-manager caching disabled. Provision the latest maintained stable Node.js 26.x LTS release satisfying the approved compatibility range. Verify actual runtime identity, complete version, LTS designation, executable and applicable platform conditions. Resolve maintenance currency against authoritative release evidence.

Resolve the latest maintained stable npm release within the approved range using official HTTPS registry metadata and native Node.js facilities, outside the repository workspace. Validate the exact version and install only when needed in an isolated runner-owned temporary prefix. Suppress installation lifecycle scripts and unnecessary audit and funding requests; preserve normal transport and package-integrity verification. Verify the actual selected npm executable and version. Restrict provisioning network access to trusted necessary resources. Do not modify the project manifest, lockfile or runtime selector for toolchain provisioning.

Fail verification on incompatible, unavailable or unsuccessful provisioning. Preserve the distinction between provisioning tool dependencies and project dependencies. Apply [Environment and Runtime](ENVIRONMENT_AND_RUNTIME.md) and [Project Configuration and Dependencies](PROJECT_CONFIGURATION_AND_DEPENDENCIES.md).

## Automated Testing and Production Coverage

Identify the triggering event, ref, actual checkout revision and applicable pull request head and base. Confirm the checkout matches the intended GitHub event revision.

Execute the approved dependency preparation command from the repository root:

`npm ci --offline --ignore-scripts --no-audit --no-fund`

Execute the complete automated test suite using `npm test`. Preserve canonical discovery, process isolation, native reporting, all applicable tests and actual failure propagation. Do not introduce test selection exclusions, automatic retries or failure suppression. The initial test job timeout is 15 minutes.

After successful ordinary tests, assess the presence of applicable production JavaScript under `src/**/*.js`. Execute `npm run test:coverage` when applicable and report actual line, function and branch measurements and limitations. Report Not applicable when production source is absent; do not assign synthetic measurements. Distinguish unsuccessful supplementary measurement from ordinary test results; investigate applicable failures. Preserve the [Testing Facilities](TESTING_FACILITIES.md) and [canonical commands](COMMANDS_AND_QUALITY_CHECKS.md#canonical-development-and-verification-commands).

## Security Analysis

Use GitHub advanced CodeQL setup with the official init and analyze actions, language designation javascript-typescript, build mode none, the default standard security query suite and category /language:javascript-typescript. Use the action's maintained default CLI bundle provisioning. This language designation does not authorize TypeScript. Establish no additional query suites, custom queries or packs or explicit source exclusions. Include applicable maintained production, test and development JavaScript; verify actual extracted and analyzed files and investigate omissions. The initial analysis job timeout is 30 minutes.

Do not execute project dependency installation or tests in the CodeQL workflow. Confirm default setup does not conflict with advanced setup. Demonstrate successful initialization, nonempty extraction, analysis and upload for applicable PR and integrated revisions. Zero reported findings is not evidence of extraction completeness.

Assess findings for applicability, confidence, severity and impact. Report sensitive concerns privately under the [Security Policy](../../../SECURITY.md), perform authorized correction and fresh analysis, or obtain a formal maintainer-approved evidence-based disposition. Do not independently dismiss alerts, accept risk or suppress queries. Preserve relevant findings dispositions and actual analysis limitations.

## Workflow Security and Dependency Maintenance

Use only approved official checkout, setup-node and CodeQL action dependencies. Pin every action to an independently verified full commit SHA from an approved maintained release; annotate the release for maintenance. Assess applicable provenance, compatibility and security updates before adoption. Use the bounded [Dependency Maintenance](DEPENDENCY_MAINTENANCE.md) procedure for native GitHub Actions update proposals; proposals confer no adoption, review or merge authority.

Use pull_request rather than pull_request_target for proposed-change execution. Disable persistent checkout credentials. Set explicit least-privilege workflow permissions: contents read for verification; contents read and security-events write for CodeQL, subject to native fork restrictions. Do not grant repository-content, issue or pull request writes, use personal access tokens or custom secrets, or interpolate untrusted metadata into executable commands. Preserve fork approval settings, credential safeguards and information protection. Assess material security concerns affecting components actually relied upon rather than treating a complete inventory of unrelated runner packages as a prerequisite.

## Repository Enforcement

Maintain required prospective-integration testing and CodeQL execution checks in the non-bypassable main-integrity ruleset, with strict up-to-date verification and native CodeQL scanning requirements. Use actual observed check contexts and their expected GitHub Actions source where supported. Keep development, prospective-integration and integrated test check identities distinct. Development Verification and Integrated Verification are not prospective merge gates; Integration Verification and CodeQL Analysis are the intended required check identities, subject to actual native context verification.

Require native code scanning protection at High or higher security severity and Only errors standard alert severity. Assess all applicable findings regardless of merge threshold; native enforcement does not replace repository-wide security review. Preserve all other main-integrity requirements, main-integration review arrangements and historical protections. Establish or change enforcement only after applicable execution evidence and explicit maintainer authorization. Independently retrieve actual configuration and verify satisfied, failed and missing-check behavior without bypassing or weakening protection. Apply [Repository Protections](../git-workflow/REPOSITORY_PROTECTIONS.md).

## Verification Evidence and Failure Handling

Retain native workflow, run, attempt, job, step and log evidence. Publish concise job summaries derived from actual observed revision, environment, command outcomes and coverage applicability. Summaries do not replace underlying logs; report unavailable counts or details rather than inventing them. Reconcile actual test identities, results, failures, skips, omissions and coverage with independently established expectations. Retrieve applicable CodeQL analysis, version, query configuration, analyzed file and upload evidence, and relevant check states.

Identify the actual checked-out revision, PR head and prospective merge revision, integrated commit, runtime and npm versions, runner identity, applicable commands and results. Distinguish native evidence from participant observations and unavailable records. Preserve significant evidence in the authorized issue or PR; retain sufficient sanitized evidence if native retention or retrieval limitations justify it. Do not commit generated reports or confidential information.

Investigate unsuccessful commands, incompatible environments, missing runs, cancelled or skipped required activities and incomplete evidence. Preserve unsuccessful attempts. Perform authorized in-scope corrections and obtain fresh verification on the actual corrected revision. Deliberate diagnostic reruns may be used when justified, not repeated merely to obtain a favorable result. Report Passed, Failed, Incomplete, Not performed or Not applicable according to the established evidence requirements; never convert unavailable evidence into success.

## Development Lifecycle and Troubleshooting

Before activating or completing a DEV story, verify that required automated verification infrastructure is operational and applicable prerequisites are satisfied. Push authorized commits and retrieve revision-specific development results during implementation. Do not require PR creation solely to obtain routine test feedback. Obtain successful current-branch verification before requesting PR creation, prospective-integration tests and CodeQL evidence before integration, and actual main revision verification after integration. Maintain separate review, exact-revision maintainer approval, merge authorization and closure obligations.

If a push produces no run, inspect branch filters, actual revision, Actions permissions and event eligibility; obtain maintainer-assisted evidence where native records are inaccessible. If CodeQL cannot extract or upload results, investigate the actual tool configuration, logs, applicable setup and permissions without disabling security safeguards. If required checks do not persist or do not match actual check contexts, stop affected integration and reconcile the configuration; do not bypass required verification. Stop affected development when infrastructure is materially unavailable and obtain authorized resolution. Preserve unaffected authorized work and record outstanding limitations.

## Related Documentation

- [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md)
- [Infrastructure subject index](README.md)
- [Issue Management](../ISSUE_MANAGEMENT.md)
- [Testing Standards](../TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Git and Pull Request Workflow](../GIT_WORKFLOW.md)
- [Security Policy](../../../SECURITY.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
