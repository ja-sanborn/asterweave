# Git and Pull Request Workflow — Commits and Traceability

This page is an authoritative part of [Git and Pull Request Workflow](../GIT_WORKFLOW.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Commit Conventions and Organization](#commit-conventions-and-organization)
  - [Commit Principles](#commit-principles)
  - [Commit Organization](#commit-organization)
  - [Commit Message Structure](#commit-message-structure)
  - [Commit Types](#commit-types)
  - [Optional Commit Scopes](#optional-commit-scopes)
  - [Commit and Issue Traceability](#commit-and-issue-traceability)
  - [Commit Message Examples](#commit-message-examples)
  - [Commit Authorship and Attribution](#commit-authorship-and-attribution)
  - [Commit Sign-Off](#commit-sign-off)
  - [Cryptographic Commit Signing](#cryptographic-commit-signing)
  - [Commit Creation and Verification](#commit-creation-and-verification)
  - [Commit Corrections and History Integrity](#commit-corrections-and-history-integrity)
  - [Commit Conventions and Maintenance](#commit-conventions-and-maintenance)
- [Development Traceability](#development-traceability)
  - [Traceability Principles](#traceability-principles)
  - [Authoritative Development Records](#authoritative-development-records)
  - [Development Issue Associations](#development-issue-associations)
  - [Primary and Related Development Relationships](#primary-and-related-development-relationships)
  - [Multiple Development Resources](#multiple-development-resources)
  - [Native GitHub Associations and Issue Closure](#native-github-associations-and-issue-closure)
  - [Revision-Specific Development Evidence](#revision-specific-development-evidence)
  - [Development Evidence and Progress Reporting](#development-evidence-and-progress-reporting)
  - [Review, Approval and Integration Traceability](#review-approval-and-integration-traceability)
  - [Contributor Attribution and AI-Assisted Development](#contributor-attribution-and-ai-assisted-development)
  - [Preservation Following Integration](#preservation-following-integration)
  - [Traceability Verification and Maintenance](#traceability-verification-and-maintenance)

## Commit Conventions and Organization

### Commit Principles

Use Git commits to record cohesive, meaningful and traceable version-controlled development changes.

Organize commits to support understanding, review, verification, maintenance and applicable development evidence.

Apply equivalent substantive commit requirements to human-authored, AI-assisted and authorized AI-generated contributions.

Create commits within applicable authorized development scope and approved working branch arrangements.

A commit does not independently establish development acceptance, successful verification, contribution approval, integration authorization or completion of an associated development issue.

### Commit Organization

Prefer cohesive commits that represent meaningful development changes or independently understandable implementation increments.

Select commit boundaries according to approved scope, change dependencies, reviewability, verification relevance and material development risks.

Include applicable implementation, verification resources, documentation and supporting changes together where they form a cohesive development increment.

Do not require separate commits solely because affected resources have different file types, directory locations or technical responsibilities.

Separate unrelated changes rather than combining them solely to reduce commit count or administrative effort.

Avoid arbitrary commit-size requirements, mandatory commit counts or commit boundaries based solely on the number of affected files or lines.

A development issue may be implemented through one or multiple cohesive commits according to its approved scope and applicable development needs.

Intermediate commits need not independently constitute complete development stories or releasable product versions.

Represent incomplete changes, outstanding verification and material limitations accurately.

Follow applicable requirements for incremental verification, development reporting and correction of identified problems.

### Commit Message Structure

Use clear, concise and descriptive commit messages that identify the actual changes recorded by the commit.

Use the following ordinary commit subject structure:

`type[(scope)]: description`

Use an approved lowercase commit type followed by a colon and a space.

An optional scope may appear in parentheses immediately after the commit type.

Use a concise descriptive subject identifying the principal change.

Prefer imperative English wording for commit subjects.

Avoid unnecessary ending punctuation, redundant terminology, vague descriptions and transient development information.

Keep commit subjects reasonably concise and readable.

Do not impose arbitrary mandatory subject or body length limits without demonstrated requirements.

Include an explanatory commit body where additional context materially improves understanding of the change, its purpose, relevant decisions, compatibility consequences or applicable development considerations.

Separate the subject from the body and applicable reference or trailer information using blank lines.

Prefer readable body paragraphs and appropriate line wrapping without compromising meaningful content.

Do not duplicate complete issue descriptions, acceptance criteria, technical decisions or verification reports in ordinary commit messages.

Preserve significant development decisions and applicable verification evidence through their designated authoritative records.

### Commit Types

Use the following commit types according to the principal purpose of the recorded change.

| Type | Responsibility |
| --- | --- |
| `feat` | Introduce or extend capabilities and substantive technical enablers. |
| `fix` | Correct defects or established incorrect behavior. |
| `refactor` | Restructure implementation while preserving applicable behavior and requirements. |
| `docs` | Create, amend or correct documentation and governing instructions. |
| `test` | Introduce, extend or correct verification resources. |
| `style` | Formatting-only changes that preserve meaning and behavior. |
| `build` | Development tooling, build configuration and applicable dependency maintenance. |
| `ci` | Continuous integration workflows and supporting configuration. |
| `chore` | Routine repository maintenance not better represented by another approved type. |
| `revert` | Deliberately reverse an identified earlier change. |

Select the commit type according to the principal purpose of the complete recorded change.

Supporting verification, documentation and configuration changes may accompany other applicable commit types.

Do not classify a substantive behavioral or normative change as formatting-only maintenance.

Use `chore` for meaningful routine maintenance rather than as a substitute for identifying an applicable more specific commit type.

Commit types do not establish issue taxonomy, branch classifications, development authorization, release availability or semantic-version changes.

Obtain explicit maintainer approval before introducing additional commit types.

### Optional Commit Scopes

A commit scope may identify an affected subsystem, resource group, technical responsibility or other meaningful change boundary.

Use concise and understandable scope names.

Prefer lowercase descriptive scope identifiers and hyphen-separated words where appropriate.

Preserve established technical terminology where required for accurate identification.

Use scopes only where they materially improve identification or understanding of the change.

Do not require a scope for every commit or introduce a comprehensive scope catalog without demonstrated need.

A commit scope does not establish a new architectural boundary or technical requirement.

### Commit and Issue Traceability

Associate ordinary issue-related development commits with their applicable approved development issues.

Use a direct, non-closing issue reference in the commit message.

Prefer the following reference form for issues in the canonical repository:

`Refs #number`

Use the actual GitHub issue number.

Do not require repetition of the full issue title or custom issue identifier in every commit subject.

Reference additional materially related issues where appropriate.

Do not use multiple issue references to justify combining unrelated or unauthorized development scope.

Use sufficiently explicit repository-qualified references where necessary to avoid ambiguous cross-repository associations.

Follow applicable development traceability, issue closure authorization and closing-keyword requirements.

Do not use commit messages to circumvent separate maintainer authorization for issue closure.

Preserve applicable relationships between the development issue, working branch, commits, pull request and integrated changes.

### Commit Message Examples

The following illustrates an ordinary concise commit message:

```text
docs: correct contributor workflow references

Refs #66
```

The following illustrates a commit requiring additional explanatory context:

```text
docs: establish Git and pull request workflow

Document the approved branching, commit, review and
integration conventions.

Establish the sole-maintainer review pathway and
integrate applicable contributor responsibilities.

Refs #66
```

The following illustrates an optional technical scope:

```text
fix(parser): preserve ambiguous vocabulary resolution

Refs #125
```

Examples are illustrative and do not independently establish development requirements or authorize the identified work.

### Commit Authorship and Attribution

Maintain accurate applicable Git authorship, committer identity and contribution attribution information.

Use authorized development identities and repository access mechanisms.

Do not impersonate another contributor, fabricate authorship or misrepresent contribution provenance.

Preserve applicable contributor attribution and licensing requirements when creating, combining or integrating changes.

Use co-author attribution or other applicable contribution metadata only where accurate and appropriate.

Follow the Contributor Policy requirements for material AI involvement disclosure, human oversight, accountability and contribution rights.

Material AI involvement may be recorded through applicable development issues, pull requests or other approved contribution records.

Do not require repetitive AI attribution in every commit where sufficient applicable disclosure is already maintained through designated development records.

Git authorship, committer identity and attribution metadata do not independently establish maintainer authorization, independent human review or contribution acceptance.

### Commit Sign-Off

Distinguish textual commit sign-off from cryptographic commit signing.

Follow applicable existing repository and platform sign-off requirements.

Preserve the approved web commit sign-off configuration.

Do not represent the configured web commit sign-off policy as a universal sign-off requirement for commits created through other development mechanisms.

Do not introduce a repository-wide Developer Certificate of Origin requirement, Contributor License Agreement, mandatory copyright assignment or additional contributor certification requirement through ordinary commit conventions.

Do not add another person's sign-off or certification without applicable authority.

Do not fabricate sign-off records or represent unsupported declarations as established contribution-rights evidence.

Raise material contribution rights, sign-off or licensing concerns for maintainer resolution according to the Contributor Policy.

### Cryptographic Commit Signing

Cryptographic commit signing may be used where supported by applicable authorized development mechanisms.

Contributors should use appropriately managed signing capabilities where practical and beneficial.

Do not establish mandatory cryptographic commit signing or corresponding repository protection requirements without demonstrated need, compatibility assessment and explicit maintainer approval.

Do not misrepresent an unsigned, unavailable or unverified signature as successfully verified.

A verified cryptographic signature does not independently establish correctness, development authorization, licensing conformity, successful verification, independent review or contribution acceptance.

Protect signing keys, credentials and other sensitive authentication information in accordance with the Security Policy.

### Commit Creation and Verification

Before creating a commit, verify the intended repository, working branch, applicable development scope and relevant existing changes.

Review the proposed commit contents for applicable requirements, unrelated modifications, sensitive information, licensing and attribution obligations.

Include only changes appropriate to the authorized commit scope.

Verify that excluded local resources, credentials, unauthorized private content and inappropriate generated artifacts are not introduced.

Use an appropriate commit message and applicable development references.

Perform applicable pre-commit review and verification according to the approved development scope and governing standards.

Independently verify the resulting commit identity, intended branch, relevant parent revision, actual committed changes and applicable development association.

Do not treat a successful commit or repository mutation response as sufficient independent verification of the resulting state.

Establish applicable verification evidence for the actual committed revision.

Where verification is performed before committing, establish that the committed content remains consistent with the verified subject and conditions.

Where verification depends on an authorized remote execution environment, preserve the actual execution subject, results and limitations.

Do not represent pending, unavailable, unsuccessful or unperformed verification as successful.

### Commit Corrections and History Integrity

Prefer additional cohesive corrective commits when resolving identified problems in established published development history.

Do not rewrite established commits, amend published history, force-update branch references or discard material development evidence without applicable explicit maintainer authorization.

Follow the approved branch lifecycle, history preservation and destructive-operation requirements.

Where a corrective change reverses an earlier contribution, identify the relevant change and preserve applicable rationale and development traceability.

Follow the approved conflict resolution, rejected-change and integration requirements.

Do not use commit rewriting or history manipulation to conceal errors, remove material review findings or circumvent applicable authorization and verification requirements.

### Commit Conventions and Maintenance

Apply approved commit conventions prospectively.

Do not rewrite historical commits solely to achieve conformity with newly established conventions.

Platform-generated commit messages, synchronization commits and integration commits may use applicable alternative formats where authorized by the approved workflow.

Assess applicable commit conventions when reviewing and verifying development changes.

Do not introduce commit-message linters, Git hooks, automated release mechanisms, changelog generators or other additional tooling without applicable evaluation and explicit approval.

The approved commit conventions are informed by established structured commit practices but do not independently establish formal adoption of the complete Conventional Commits specification or automated semantic-versioning requirements.

Maintain applicable commit conventions, contributor instructions and integration requirements through approved documentation and configuration amendment procedures.

## Development Traceability

### Traceability Principles

Maintain meaningful and verifiable relationships between approved development work, applicable repository changes, review activities, verification evidence, integration outcomes and development disposition.

Establish sufficient traceability for human and AI contributors to understand applicable approved requirements, identify relevant development resources and assess the resulting project state without relying on undocumented assumptions or inaccessible collaboration history.

Apply development traceability requirements proportionately to the nature, scope, complexity and material risks of the applicable activity.

Preserve the authoritative responsibilities established in Issue Management, the Documentation Standards, the Contributor Policy and other applicable governing requirements.

Use existing project and repository records rather than introduce unnecessary parallel traceability registers, duplicated development inventories or competing sources of authority.

A recorded relationship between development resources does not independently establish approval, implementation authorization, integration authorization, successful verification or completion.

### Authoritative Development Records

GitHub Issues remain the authoritative backlog and designated record of approved development scope, acceptance criteria, significant decisions, applicable development evidence and final disposition.

Use native issue metadata to establish actual issue identity, classification, state, status and applicable issue relationships.

Use working branches to isolate applicable development changes.

Use Git commits to record actual version-controlled changes and their applicable development associations.

Use pull requests to identify proposed integration changes, applicable review activities, approval evidence, integration decisions and resulting native integration records.

Use applicable test execution records, repository inspection, configuration evidence and other appropriate verification resources to establish actual verification results.

Preserve significant progress, applicable implementation references, material verification results, limitations and final acceptance evidence in the designated development issue.

Cross-reference existing authoritative evidence where sufficient rather than unnecessarily duplicate complete records.

Do not treat a generated summary, inferred relationship, successful mutation response or unsupported participant statement as establishing evidence beyond what the actual record supports.

### Development Issue Associations

Associate ordinary implementation branches, commits and pull requests with their applicable approved development issues.

Verify the actual development issue identity, approved scope and applicable authorization before establishing or materially changing these associations.

Use the approved issue identifier in ordinary working branch names according to the applicable branching conventions.

Use direct non-closing issue references in ordinary issue-associated commit messages.

Include a direct reference to the applicable primary development issue in ordinary implementation pull requests.

Prefer the following reference form for issues within the canonical repository:

`Refs #number`

Use the actual GitHub issue number.

Use repository-qualified references or direct resource links where necessary to establish an unambiguous relationship.

Do not require reproduction of the complete issue title, custom identifier or URL in every related development resource where sufficient identification is already established.

Distinguish references to current approved work from references to historical issues, historical classifications and superseded development activities.

Do not use retired historical identifiers to establish new development authorization.

### Primary and Related Development Relationships

Prefer one primary development issue for an ordinary implementation pull request.

The primary development issue establishes the applicable approved implementation scope and acceptance criteria.

Additional issue references may identify materially relevant requirements, prerequisites, decisions, historical information, affected work or downstream handoffs.

Distinguish primary implementation relationships from related issue references, parent epic relationships, development prerequisites and other contextual relationships.

Use applicable native issue relationships for authoritative development dependencies and parent-child relationships according to Issue Management.

Do not represent an ordinary issue reference as establishing a native dependency, approved prerequisite or implementation relationship.

Do not use additional issue references to expand approved scope or imply completion of unrelated work.

Do not combine unrelated development issues into a shared working branch or pull request solely to reduce administrative effort.

Where an explicitly approved integration arrangement covers multiple development issues, preserve the applicable scope, criteria, authorization, verification responsibilities and completion disposition of each issue.

### Multiple Development Resources

Preserve traceability where approved development requires multiple working branches, commits, pull requests or independently reviewable integration increments.

Identify the applicable development issue and the purpose of each material development resource.

Preserve applicable integration order, dependency relationships, review boundaries and verification conditions.

Do not represent integration of one increment as completion of the entire development issue unless all applicable completion requirements have been satisfied and independently verified.

Research, configuration-only work, investigations and other activities without applicable version-controlled changes do not independently require a working branch, Git commit or pull request.

Maintain evidence appropriate to the actual approved deliverable.

### Native GitHub Associations and Issue Closure

Distinguish ordinary issue references from native development associations and mechanisms that may automatically change issue state or status.

Prefer direct non-closing issue references for ordinary development traceability.

Native GitHub branch and pull request associations may be used where their behavior is consistent with the approved development lifecycle and applicable repository configuration.

Do not require duplicate native associations where existing references provide sufficient traceability and no additional approved requirement applies.

Assess the effects of native development associations on issue status, issue closure, development visibility and applicable workflow requirements.

Do not use closing keywords, native associations or automated mechanisms to close ordinary development issues as an incidental consequence of integrating repository changes.

The applicable Issue Management completion, verification, maintainer authorization and closure requirements remain authoritative.

Do not infer issue closure authorization from successful verification, pull request approval, merge authorization, native merge completion or an automatic state transition.

Verify relevant native issue state and status where repository operations may materially affect development lifecycle information.

Report and reconcile unintended state or status changes through applicable authorized procedures.

### Revision-Specific Development Evidence

Establish the actual repository revision or other applicable subject of material development review, approval and verification activities.

Identify relevant starting revisions, working branch revisions, reviewed pull request heads, integration baselines and resulting integrated revisions where necessary to establish applicable evidence.

Use complete commit identifiers or unambiguous permanent resource references where exact revision identity is material.

Do not require redundant manual recording of revision information already sufficiently established through native development records.

Preserve applicable relationships between reviewed changes, approval evidence, verification subjects and resulting integrated changes.

Do not assume that review or verification evidence remains applicable after material changes to its subject, dependencies, integration baseline or execution conditions.

Reassess affected evidence and repeat or supplement applicable review and verification according to the governing requirements.

Do not infer successful integration from the existence of a reviewed revision or native merge record alone.

Independently establish the resulting repository state and its relationship to the approved development changes.

### Development Evidence and Progress Reporting

Record significant development milestones, approved decisions, implementation references, material review findings, verification results, integration outcomes and outstanding limitations according to Issue Management.

Use concise references to relevant development resources and existing evidence.

Preserve sufficient information to identify the verification subject, applicable requirements, actual results, evidence source and material limitations.

Distinguish proposed, approved, implemented, verified, reviewed, integrated and completed development states.

Do not represent an unverified reference, generated report or expected outcome as established actual evidence.

Preserve the authoritative verification classifications and applicable approved exception requirements.

Do not require separate records for every routine commit, branch operation or development activity where existing evidence provides sufficient traceability.

Record material discrepancies, invalidated evidence and approved reconciliation decisions in the applicable authoritative development record.

### Review, Approval and Integration Traceability

Preserve the applicable review pathway, reviewed revision, actual review evidence, maintainer approval, merge authorization and integration result according to the approved workflow.

Distinguish contributor self-review, independent verification, independent human review, native approving reviews and maintainer approval.

Maintain material review findings and their dispositions in the applicable pull request or development issue.

Cross-reference applicable review and verification evidence rather than reproduce complete reports unnecessarily.

Do not infer maintainer approval or merge authorization solely from the identity of a contributor, native repository permissions or a previous authorization relating to another development activity.

Record significant maintainer decisions and applicable authorization received through approved collaboration mechanisms in the designated development records.

Accurately attribute maintainer statements and distinguish recorded participant confirmations from directly observed activities.

Preserve applicable evidence timing.

Identify evidence added after the relevant review, approval or integration activity as retrospective or supplementary where that distinction is material.

Do not present retrospective documentation as contemporaneous review, approval or verification evidence.

### Contributor Attribution and AI-Assisted Development

Follow the [AI Contributor Guidelines](../AI_CONTRIBUTOR_GUIDELINES.md) for AI-specific provenance and repository communication attribution. Begin AI-authored PR descriptions, comments, reviews and verification reports with `Recorded by AI Agent: {Agent}/{LLM}/{Version}`. Preserve required template content and material involvement disclosure. Authenticated account identity does not establish content authorship, human review or maintainer authorization. Preserve revision-specific evidence and distinct approval, integration and closure requirements.

Preserve accurate contribution attribution, applicable provenance information and material AI involvement disclosures according to the Contributor Policy.

Record material AI involvement through applicable development issues, pull requests or other approved contribution records.

Do not require unnecessary duplication of AI disclosures, private collaboration transcripts or individual prompts where sufficient applicable evidence is already maintained.

Preserve significant approved decisions and authorization independently of the availability of a particular conversation, development environment or AI service.

Do not represent AI-generated review or verification assessments as independent human review or maintainer approval.

Protect credentials, confidential vulnerability information, unauthorized private content and other sensitive information.

Development traceability requirements do not authorize inappropriate publication of confidential collaboration, conduct, security or contributor information.

Follow the applicable Security Policy, Code of Conduct, licensing and contributor accountability requirements.

### Preservation Following Integration

Preserve applicable development traceability after integration and retirement of ordinary working branches.

Maintain issue and pull request records, applicable reviewed revision references, integration references, significant decisions, verification evidence and final dispositions.

Do not rely solely on continued availability of a temporary branch, unreachable Git objects or deleted development references.

Assess the actual integration strategy when establishing relationships between original commits and integrated changes.

Do not assume original working branch commit identities remain part of the authoritative integration branch's ancestry following squash or rebase integration.

Preserve sufficient evidence to establish the relationship between approved proposed changes and the actual resulting integrated state.

Do not retain unnecessary merged working branches solely to duplicate evidence appropriately preserved through designated authoritative records.

### Traceability Verification and Maintenance

Independently verify material development associations and resulting repository state according to applicable governing requirements.

Verify relevant issue references, branch identities, commit associations, pull request scope, reviewed revisions, integration references and final development evidence.

Identify missing, incorrect, misleading or ambiguous material relationships.

Resolve material traceability discrepancies before relying on the affected records for review, integration or development completion.

Preserve historical evidence when approved issue classifications, development relationships, branch arrangements or traceability conventions change.

Do not rewrite historical commits, protected references or historical development records solely to achieve conformity with subsequently established traceability conventions.

Maintain applicable authoritative documentation, contributor instructions and operational templates through their approved amendment procedures.

Do not introduce additional traceability databases, custom reference numbering, automated issue closure mechanisms or external tracking dependencies without demonstrated need and explicit maintainer approval.

## Related Documentation

- [Authoritative entry point](../GIT_WORKFLOW.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
