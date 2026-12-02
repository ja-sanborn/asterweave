# Continuous Integration

## Purpose and Scope

Continuous integration (CI) runs the approved repository verification on GitHub Actions. It provides revision-specific evidence for contribution review, integration and verification of integrated work. Apply these requirements to maintainers and human and AI contributors under the approved [ARCH-00069](https://github.com/ja-sanborn/asterweave/issues/69) decisions.

CI covers approved development infrastructure, repository integrity and the maintained canonical verification suite. Use substantive review and applicable additional verification for requirements the workflow cannot establish. Product behavior, supported host platforms, deployment, publication and release automation are governed separately.

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Authority and Responsibilities](#authority-and-responsibilities)
- [Workflow Organization and Identity](#workflow-organization-and-identity)
- [Execution Triggers and Verification Subjects](#execution-triggers-and-verification-subjects)
- [Runner Environment and Runtime Provisioning](#runner-environment-and-runtime-provisioning)
- [Verification Sequence and Commands](#verification-sequence-and-commands)
- [Security and Contribution Trust](#security-and-contribution-trust)
- [Concurrency and Resource Management](#concurrency-and-resource-management)
- [Verification Outcomes and Evidence](#verification-outcomes-and-evidence)
- [Required Status Checks and Integration](#required-status-checks-and-integration)
- [Dependency and Trust-resource Maintenance](#dependency-and-trust-resource-maintenance)
- [Troubleshooting and Recovery](#troubleshooting-and-recovery)
- [Maintenance and Evolution](#maintenance-and-evolution)
- [Related Documentation](#related-documentation)

## Authority and Responsibilities

This document governs CI operations. [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md) governs shared environment preparation, dependency configuration and canonical local commands. [Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md) govern compatibility and dependency policy. Both Testing Standards govern verification design, substantive completeness and evidence. [Git and Pull Request Workflow](GIT_WORKFLOW.md) governs contribution review, protection and integration. [Issue Management](ISSUE_MANAGEMENT.md) governs development authorization, lifecycle and completion. The [Security Policy](../../SECURITY.md) governs protected information, reporting and disclosure.

The [workflow source](../../.github/workflows/ci.yml) defines the executable configuration. Saved GitHub settings and effective rulesets determine native enforcement. Development issues hold approved decisions, authorizations, verification and material findings. Surface differences between actual and approved states and obtain applicable resolution before relying on affected behavior.

The maintainer approves material decisions, security dispositions, configuration and integration, and owns ongoing maintenance. Contributors perform and report authorized work, inspect evidence and escalate findings. GitHub Actions executes the workflow and reports native results. Distinguish approved design, implemented source, demonstrated behavior, permanent-use authorization and effective enforcement.

## Workflow Organization and Identity

| Item | Approved identity |
| --- | --- |
| Workflow path | `.github/workflows/ci.yml` |
| Workflow name | Continuous Integration |
| Job ID | `verify` |
| Job name and candidate check context | CI Verification |
| Runner | GitHub-hosted `ubuntu-24.04` x64 |
| Step defaults | Bash, repository-root working directory |
| Configurable token permissions | `permissions: {}` |

Use one workflow and one verification job. Maintain repository-wide check identity uniqueness and the ten approved step names. Require material identity or topology changes to reconcile check consumers, protections, security, verified revision correspondence and maintenance. Keep managed execution ephemeral. The workflow uses native tooling and has zero external action or reusable workflow references, service containers, cache or custom reporting infrastructure.

## Execution Triggers and Verification Subjects

Run eligible pull requests targeting `main` on `opened`, `synchronize`, `reopened` and `edited`. The edited trigger supports retargeting and can also produce runs for ordinary edits. Apply the same relevant verification to drafts, documentation-only changes, internal changes, forks and Dependabot proposals. Preserve approved execution and contribution trust requirements. Do not use path filters, author conditions, skip instructions or expected native skips to substitute for required verification.

Use native Git to acquire and verify the event's immutable execution revision. For a pull request, establish the relevant base B, contribution head H and actual GitHub prospective merge revision M. Check out M in detached state and verify its SHA against the event. Review and approve the exact contribution head H separately. For a push to `main`, check out and verify the triggering immutable revision. After squash integration, establish actual integrated S and its push-run evidence. PR verification of M never supplies direct verification of S, even for equal trees.

A new head, changed base, retargeting, merge conflict or unavailable revision can invalidate evidence. Reassess, bring the contribution up to date through the approved Git procedure and obtain fresh verification and applicable renewed approval. GitHub may withhold a run or prospective merge revision for conflicted contributions. Missing execution remains unsatisfied. A native rerun retains its original event subject and does not verify a newer head or base.

Ordinary working-branch pushes, historic refs and tags do not trigger this workflow. The approved events are ordinary `pull_request` and `push` on `main`. Manual, scheduled, release, chained, privileged and merge-queue triggers require a separate approved design. A temporary controlled establishment arrangement requires separate authorization and evidence and is outside the permanent workflow.

## Runner Environment and Runtime Provisioning

Use a fresh standard GitHub-hosted Ubuntu 24.04 x64 runner. Establish actual platform, image and executable correspondence before reliance, since GitHub manages the image and rolls out changes over time. Published inventories support investigation. Use assigned-run evidence for the actual environment. This configuration establishes no broader local platform or product support commitment.

Check native Git capability at 2.29 or later and native curl at 8.4 or later. Verify current security suitability, executable provenance and linked libraries separately. Use credential-free public HTTPS Git with bounded shallow fetch of the exact event SHA. Require an empty initial workspace, disable hooks for checkout, and reject authentication, alternate transport, archive or revision fallback.

Use the tracked `.nvmrc` selector `26` and the official Node.js release index. The release selector runs Ubuntu's system `/usr/bin/python3.12` in isolation, checks the interpreter and JSON modules against the approved system paths, and accepts matching, integrity-checked Ubuntu Python packages. Parse only bounded UTF-8 JSON. Enforce exact stable 26.x Lithium eligibility beginning at 26.13.0 and select the highest eligible numeric version. Fail if that release lacks a Linux x64 archive, the index is malformed, candidates are ambiguous or the parser cannot complete. Use neither jq nor libjq1. The approved [USN-9293-1](https://ubuntu.com/security/notices/USN-9293-1) disposition covers the JSON-only selector on the assessed Ubuntu Python package `3.12.3-1ubuntu0.17`. GitHub manages the standard image, and the selector uses none of the affected Python TLS, archive or XML paths. Reassess relevant package, module, library or input changes before relying on this disposition. [Hosted preflight evidence](https://github.com/ja-sanborn/asterweave/actions/runs/46940920446)

Obtain the approved binary release keyring from pinned commit `481637f813e912c4aa3622d7964ab426c97b8e8d`, verifying its SHA-256 against the workflow pin. Use isolated GnuPG processing and the approved primary signing fingerprint inventory to authenticate the distribution checksum manifest. Reject missing, unauthorized, expired, revoked or otherwise unsuccessful signature evidence. Report signer authorization only after assessing all relevant signature statuses. Select one exact validated archive digest from the authenticated manifest and verify the actual archive bytes before extraction. Use job-owned resources and verify runtime identity plus the actual Node.js and npm path and version correspondence before project commands.

Maintain stable Node.js `>=26.13.0 <27.0.0` and bundled npm `>=11.20.0 <12.0.0` under the approved runtime standards. Fail on incompatible bundled npm. Keep HTTPS acquisition limited to approved public resources and use no independent npm installation, system package installation, unverified runtime fallback or credentials.

## Verification Sequence and Commands

| Order | Step | Required behavior |
| --- | --- | --- |
| 1 | Verify native Git availability | Establish native Git version, minimum capability and timeout availability. |
| 2 | Checkout verification revision | Acquire the exact event revision through credential-free native Git and verify the fetched commit before detached checkout. |
| 3 | Verify repository revision | Verify repository/root and checked-out revision, then initial tracked-content integrity. |
| 4 | Set up approved Node.js | Establish platform, tooling and selector readiness, then verify and provision the official Linux x64 distribution. |
| 5 | Verify runtime readiness | Confirm the selected executable paths, version and approved runtime and npm compatibility. |
| 6 | Prepare approved dependency configuration | Execute `npm ci --offline --ignore-scripts --no-audit --no-fund` and verify tracked-content preservation. |
| 7 | Verify JavaScript syntax | Enumerate tracked JavaScript paths using native Git and check eligible files with the approved Node.js syntax command. |
| 8 | Execute canonical full suite | Execute `npm test` under the maintained native test configuration. |
| 9 | Verify workspace cleanliness | Detect unexpected nonignored untracked files. Respect approved ignore rules. |
| 10 | Verify repository preservation | Recheck exact revision identity and final tracked-content preservation. |

Apply the maintained native test discovery, process isolation, reporting and adaptive scheduling. Reconcile intended scope and actual discovered and completed cases. Assess omissions, skipped, TODO and exclusive tests individually. A successful run, count or coverage metric alone is insufficient. Additional authorized focused, coverage or diagnostic runs supplement the canonical suite. Keep ordinary verification free of permanent temporary fixtures, fixed test-count gates, custom output parsers, or automatic repair and cleanup. Documentation requires appropriate source, authority, navigation, reference and rendered-presentation review under the Documentation Standards. The syntax and integrity steps do not automate that review.

## Security and Contribution Trust

Use workflow-level `permissions: {}` for both approved events with no job grants. The workflow intentionally consumes no platform token, authentication credential, shell-provided secret, OIDC token, package registry credential or other deployment identity. GitHub-managed runner setup and check reporting remain separate. Verify effective permissions, credential-free acquisition and actual reporting before relying on the workflow. Keep restricted repository defaults and the prohibition on Actions creating or approving PRs.

Require approval for all external contributors under `all_external_contributors` for applicable public-fork execution. Establish actual native applicability, the relevant contribution revision and triggering actor. Review the proposed executable content before required approval, including workflow definitions and permissions, Git or symbolic link behavior, package scripts and lockfile, runtime selector, code, tests, supporting resources, source endpoints and trust checks. Review the actual revision even where GitHub starts the run automatically. Withhold approval for unresolved material findings or unsuitable conditions. Previous contribution, account or service identity alone supplies no continuing trust. Do not expand canonical write access to avoid fork approval.

Apply equivalent substantive verification to eligible Dependabot contributions and observe native execution restrictions. Keep material security and privacy findings in the designated private channel and public evidence appropriately sanitized. Treat contribution-controlled logs as untrusted. Execution approval, development authorization, human review, contribution approval, integration authorization and permanent-use clearance each require their applicable evidence and authority.

Preserve the five security gates in order.

1. Complete mandatory read-only environment, security and administration preflight before separate implementation authorization.
2. Establish actual secure provisioning before dependent activity, including platform, tool provenance, selector readiness, approved keyring, signature and archive digest.
3. Demonstrate actual execution and controlled failure on the appropriate revisions under separate authority.
4. Reconcile actual security evidence and obtain explicit permanent-use clearance.
5. Verify the check identity and behavior, obtain separate configuration authorization and demonstrate effective enforcement.

## Concurrency and Resource Management

Group pull request runs by native PR number and allow cancellation within that group. Group `main` push runs independently by run ID without PR-style cancellation. Preserve independence between unrelated PRs, integrated revisions and other workflows. Reassess an obsolete rerun before starting it. Grouping and cancellation provide no guarantee of queue order or complete current-revision evidence.

Keep the ten-minute job timeout. Git fetch has a 120-second limit and ten-second termination grace. Each HTTPS download has a ten-second connection allowance within its resource limit. Require HTTPS, the expected native response and verified nonempty size. The Python selector reads at most 4,194,304 admitted bytes and has a ten-second execution limit with a two-second termination grace.

| Download | Byte limit | Time limit |
| --- | ---: | ---: |
| Release index | 4,194,304 | 30 seconds |
| Pinned keyring | 1,048,576 | 30 seconds |
| Signed checksum manifest | 1,048,576 | 30 seconds |
| Node.js runtime archive | 134,217,728 | 180 seconds |

Preserve native failures and cleanup ownership. Do not treat job timeouts as queue or approval guarantees or impose arbitrary test or product limits. Obtain approval before materially changing allowances or adding retries, caching or concurrency mechanisms.

## Verification Outcomes and Evidence

Retrieve actual GitHub workflow, run, attempt, job, step, check and log evidence for the applicable event, exact revision, checkout, environment and effective settings. Protect private information and preserve essential evidence in existing development records before native retention expires. Record method, expected and observed behavior, scope, outcome, applicable native exit status, material limitations and disposition. Separate source inspection, isolated synthetic checks, actual hosted execution and maintainer statements. AI-assisted assessment does not constitute actual human review.

Use Passed, Failed, Incomplete, Not performed and Not applicable according to the approved verification standards. Classify obligations individually. Native CI status is distinct from substantive verification and authorized risk disposition. Missing, pending, expired, blocked, skipped, neutral, cancelled, timed-out, stale or unsuccessful applicable work provides no successful required verification. Preserve useful completed evidence from an unsuccessful run without changing its native result.

During authorized establishment, preserve initial PR success at M, the native assertion failure and workflow propagation, restored PR success, control-probe results and integrated-main success at S. Temporary demonstration resources have their own authorization and evidence and must remain outside the integrated tree. Follow the approved issue records for the demonstration, negative tests, revisions and evidence reconciliation. Do not create artificial contributions or unsafe scenarios merely to obtain evidence.

## Required Status Checks and Integration

The approved single check target is `CI Verification` in the existing active `main-integrity` ruleset, ID `28519469`. Use the verified GitHub Actions source app, whose approved candidate ID is `15368`. Establish the actual native check context, generating workflow/job, source app, revision, effective eligibility and current successful execution before activation. The YAML identity does not establish saved enforcement. Preserve strict branch freshness, no creation exemption and the empty integrity bypass list. Stop on any mismatch. Keep all other protections, maintenance settings and historical refs.

Obtain permanent-use clearance and separate required-check configuration authorization before activation. Independently retrieve saved settings and effective protections, then demonstrate specific failed-check blocking and successful-check satisfaction under separate authority. Preserve the evidence and retire the non-integrating demonstration contribution. Never rely on manually posted or unexpected-source results. Source association alone does not establish trusted workflow content or substantive verification.

The ordinary and sole-maintainer contribution pathways remain applicable. Required CI stays binding in either pathway once activated, including when the approved PR-only administrator privilege is used for the integration ruleset. Preserve actual maintainer review, exact-head contribution approval and separate integration authorization. Verify intended squash message and resulting commit, actual `main` push run, integrated revision and native protection preservation. Controlled initial establishment integration supplies evidence for permanent-use clearance and requires its separate approval.

## Dependency and Trust-resource Maintenance

Maintain the approved npm-only Dependabot configuration, including the weekly directory-root configuration and one-open-version-update limit. Preserve dependency graph and automatic submission, security and malware alerts, security updates and grouping, existing triage and other repository security protections. Distinguish version monitoring, security findings and proposed updates from authorized adoption. Review dependency necessity, provenance, compatibility, security, licensing and lockfile effects before separately authorized contribution approval and integration.

The permanent workflow uses zero external actions or reusable workflow references, so defer GitHub Actions ecosystem version-update configuration and a workflow dependency lockfile. The retired ARCH-00068 bootstrap supplies historical evidence and its case-specific security disposition remains limited to that bootstrap. Project npm monitoring does not cover the native tools, Ubuntu packages, Node.js, bundled npm or the release keyring. Review these explicitly, including current advisories, executable and module correspondence, package corrections, runner image changes and signing key expiry, retirement, revocation or compromise. Stop affected reliance if the trust or compatibility prerequisites are unresolved. Changes to trust resources or mechanisms require security assessment and maintainer authorization.

## Troubleshooting and Recovery

Identify the repository, workflow, event, attempt and exact expected revision. Find the first affected prerequisite and retrieve actual outcomes, logs, environment and completed work. Distinguish observed and expected results, suspected and confirmed causes, and remaining uncertainty. Record each relevant verification classification and preserve material unsuccessful evidence.

- For missing execution or stale verification, check triggers, fork authorization, event and commit identity, branch freshness, merge conflicts, concurrency and actual native configuration.
- For provisioning failures, inspect tooling, provenance, security corrections, package correspondence, HTTPS limits, release eligibility, keyring, native signer evidence and archive integrity. Stop on an unresolved integrity or security failure.
- For suite and preservation failures, inspect native test discovery and outcomes, npm preparation, syntax, tracked revision and content, and unexpected files. Resolve material omissions before relying on successful verification.
- For unexpected required-check behavior or a failing integrated result, preserve evidence, stop affected integration or permanent reliance as applicable, report under the governing issue and security policies, and obtain authorized recovery. Do not weaken protection or bypass an unsatisfied required check to repair it.
- Rerun, debug or change conditions only for justified authorized investigation or reverification. Preserve original evidence. Keep confidential information, unnecessary environment data and credentials out of diagnostics.

## Maintenance and Evolution

The maintainer reviews CI at least once every seven calendar days during active development, including authorized implementation, contribution review, verification, establishment and integration. Verify current suitability before renewed reliance after inactivity. Respond promptly to material advisories, runner or tooling changes, runtime policy changes, signing-resource changes, check-source or enforcement drift and recurring operational failures. The routine review interval provides no security grace period.

Review actual reliability and incomplete executions, runner currency, native utilities and supporting libraries, Node.js and bundled npm currency, signing trust, dependency maintenance, resource consumption, check identity and enforcement, evidence availability and documentation. Match reverification to the affected scope. Preserve actual observations, date, relevant baseline, classification, limitations and authorized disposition in the applicable development issue. Perform security reporting privately when required.

Consider additional workflows, jobs, platforms, actions, reporting, enforcement or maintenance automation only for demonstrated project requirements and after appropriate assessment and explicit approval. CodeQL, merge queue, additional checks and automated remediation remain deferred. Protect existing authorized functionality and scope for foundational documentation review and detailed AI-specific contributor policy.

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Development Documentation](README.md)
- [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Git and Pull Request Workflow](GIT_WORKFLOW.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Testing Standards](TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Tests](../../tests/README.md)
- [Contributor Policy](../../CONTRIBUTING.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Security Policy](../../SECURITY.md)
- [Continuous Integration Workflow](../../.github/workflows/ci.yml)
- [ARCH-00069](https://github.com/ja-sanborn/asterweave/issues/69)
