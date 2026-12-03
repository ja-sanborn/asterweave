# Documentation Standards — Validation and Verification

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Documentation Validation and Verification](#documentation-validation-and-verification)
  - [Verification Scope and Categories](#verification-scope-and-categories)
  - [Content, Completeness and Authority Verification](#content-completeness-and-authority-verification)
  - [Reference and Navigation Verification](#reference-and-navigation-verification)
  - [Markdown, Presentation and Accessibility Verification](#markdown-presentation-and-accessibility-verification)
  - [Technical Information, Examples and Instructions](#technical-information-examples-and-instructions)
  - [Licensing, Information Protection and Preservation Verification](#licensing-information-protection-and-preservation-verification)
  - [Independent Verification and Resulting State](#independent-verification-and-resulting-state)
  - [Verification Evidence, Results and Limitations](#verification-evidence-results-and-limitations)
  - [Verification Methods and Automation](#verification-methods-and-automation)

## Documentation Validation and Verification

Perform applicable documentation validation and verification according to the deliverable's approved responsibilities, scope, substantive impact, complexity, risks and consequences.

Establish that documentation satisfies applicable approved requirements and accurately represents its governing authority, subject, limitations and supporting evidence.

Apply the approved documentation review, accountability, maintenance, reference, information-protection and authorization requirements.

Follow applicable acceptance criteria, the Definition of Done and the verification and reporting requirements established in Issue Management.

Match verification methods, scope and supporting evidence to the actual documentation deliverable.

Do not treat formatting conformity, successful link resolution, contributor assertions or automated checks alone as sufficient evidence of substantive documentation correctness.

### Verification Scope and Categories

Identify applicable documentation verification requirements before claiming conformity, completion or readiness for integration.

Evaluate the following verification categories according to their applicability:

| Verification category | Purpose |
| --- | --- |
| Authorization and scope | Establish that documentation changes correspond to approved work and applicable authorization boundaries. |
| Content and completeness | Establish accurate and complete representation of applicable requirements, decisions, information and limitations. |
| Authority and consistency | Establish correct governing relationships and consistency with applicable authoritative documentation and approved decisions. |
| Organization and presentation | Establish appropriate placement, identification, formatting, structure, readability, rendering and accessibility. |
| References and navigation | Establish correct reference resolution, identity, applicability and navigation. |
| Technical accuracy and capability claims | Establish sufficient support for documented technical information, examples, instructions, implementation, verification, compatibility and release claims. |
| Licensing and information protection | Establish applicable contribution-rights, licensing, attribution, confidentiality and information-protection conformity. |
| Repository integrity and preservation | Establish the intended resulting repository state, approved change scope and preservation of unaffected resources. |

These categories identify documentation verification responsibilities and do not establish additional issue classifications, mandatory test categories or separate administrative workflows.

Apply verification proportionate to the nature and consequences of the change.

Do not require unrelated verification activities solely to satisfy a universal checklist.

Do not omit applicable verification merely because a contribution is documentation-only, involves a small change or was produced by a human or AI contributor.

### Content, Completeness and Authority Verification

Compare documentation with applicable approved requirements, decisions, governing documents, implementation information and supporting evidence.

Verify that the documentation fulfills its approved responsibilities and preserves applicable substantive requirements, constraints, conditions, exceptions, authority and authorization boundaries.

Verify that mandatory requirements, recommendations, permitted choices, proposals, assumptions, examples and informative explanations are accurately distinguished.

Verify applicable requirement, capability, implementation, verification, compatibility, release and lifecycle descriptions against appropriate evidence.

Identify missing requirements, unsupported claims, material ambiguities, conflicting authority, inaccurate interpretations, unauthorized scope changes and other substantive discrepancies.

When establishing authoritative documentation from approved decisions, compare the resulting content against every applicable approved decision and governing requirement.

Preserve exact approved normative wording subject to applicable approved amendments or authorized meaning-preserving assembly adjustments.

Use appropriate decision, requirement or acceptance-criteria mappings for substantial deliverables where they provide meaningful completeness and traceability evidence.

Do not introduce permanent requirement identifiers, separate traceability registries or additional documentation artifacts solely for administrative uniformity.

Verify affected relationships between authoritative requirements, decisions, technical contracts, standards, contributor instructions, explanatory material and actual implementation information.

Resolve material discrepancies within authorized scope or obtain applicable maintainer resolution.

### Reference and Navigation Verification

Verify introduced and affected documentation references within the applicable change and verification scope.

Verify repository-relative paths, exact filename and directory-name capitalization, target existence, applicable heading anchors and intended resource identity.

Verify affected central documentation index entries, directory README navigation, local catalogs, tables of contents and related documentation references.

Verify generated heading anchors and renderer-dependent references using methods appropriate to the intended rendering behavior.

Distinguish source-level reference analysis from actual rendered navigation verification.

Verify applicable issue, approval, ADR, commit, artifact, release and verification evidence references.

Verify material external references against actual retrieved source material and assess applicable authority, version, lifecycle status and support for the associated claims.

Do not treat successful URL resolution alone as sufficient evidence of reference correctness, authority or applicability.

Preserve valid historical references and revision-specific evidence.

Report unavailable destinations, unresolved anchors, insufficient source evidence and other reference verification limitations accurately.

Do not claim comprehensive reference validation from partial or sampled checks that do not establish the claimed scope.

### Markdown, Presentation and Accessibility Verification

Verify applicable Markdown formatting, naming, encoding, whitespace, heading structure, lists, tables, code blocks and other presentation requirements.

Preserve meaningful formatting, literal content, protected material and permitted existing stylistic conventions.

Verify readability, organization and presentation according to the intended audiences and approved document responsibilities.

Inspect intended rendered presentation where it materially affects documentation correctness, readability, navigation, accessibility or usability.

Verify applicable diagram syntax, visual resource references, text alternatives and accompanying explanations.

Verify that essential information does not depend exclusively on visual presentation, color, images or renderer-specific features.

Distinguish source-level inspection from actual rendering, navigation or accessibility verification.

Report unavailable rendering mechanisms and applicable presentation or accessibility verification limitations.

Do not represent practical documentation accessibility checks as comprehensive accessibility certification.

### Technical Information, Examples and Instructions

Verify material technical documentation claims against applicable authoritative requirements, specifications, implementation, configuration, artifacts and actual evidence.

Assess the validity, applicability, accuracy and limitations of technical examples, code snippets, structured data, commands, instructions, diagrams and expected outcomes.

Match verification to the example's intended purpose and claims.

Distinguish syntax verification, technical requirement conformity and actual behavioral verification.

Do not infer valid behavior solely from successful parsing, syntactic correctness, source presence or illustrative examples.

Verify executable examples and documented operational behavior through applicable evidence and appropriately authorized verification where such verification is necessary to substantiate the associated claims.

Clearly identify pseudocode, hypothetical examples, abbreviated representations, proposed interfaces and unverified behavior.

Verify applicable prerequisites, execution environments, versions, supported interfaces and material limitations.

Do not represent illustrative output, expected results or generated execution summaries as actual verification evidence.

Do not execute documented commands or examples that exceed applicable authorization, security or information-protection boundaries.

Follow applicable coding, [Testing Standards](../TESTING_STANDARDS.md), [Testing Standards — Test Resources, Execution and Accountability](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md), language and runtime, security and operational verification requirements.

Documentation-only work does not independently require unrelated source testing, engine execution or infrastructure verification.

These documentation verification requirements do not establish detailed testing standards, testing frameworks, execution technologies or subsystem-specific verification requirements.

### Licensing, Information Protection and Preservation Verification

Review applicable documentation content, examples, external material, visual resources, references and supporting evidence for contribution rights, licensing, provenance, attribution and information-protection conformity.

Verify preservation of applicable project licensing resources, copyright notices, creator and contributor attribution and required third-party notices.

Review documentation and verification evidence for credentials, confidential vulnerability information, confidential conduct information, unauthorized private content and other protected material.

Apply applicable security, confidentiality, community conduct and contributor requirements.

Do not disclose protected information merely to substantiate verification or preserve development traceability.

Verify applicable preservation of approved decisions, historical evidence, repository references, unrelated documentation, legitimate development records and approved exceptions.

Match preservation verification to the applicable change scope, operational capabilities and material risks.

### Independent Verification and Resulting State

Establish an appropriate verification baseline identifying applicable approved requirements, repository or artifact identity, relevant existing state and intended change scope.

Inspect actual documentation content and resulting changes rather than relying solely on intended submissions, generated summaries or proposed changes.

Independently retrieve applicable resulting repository state after authorized mutations.

Compare actual resulting content, references, revisions, change sets and other applicable resources with approved requirements and intended outcomes.

Use independent evidence appropriate to the verification activity.

Do not treat repetition of an assertion or inspection of intended submission content alone as independent verification of an actual result.

Follow additional applicable independent review, human oversight and separation-of-responsibility requirements where established.

Verify preservation of unrelated files, settings, protections, historical references and development records where applicable.

Perform applicable working-change, persisted working-branch, pull request and integrated-target verification according to the authorized development stages.

Repeat affected verification when subsequent changes invalidate previous evidence or review results.

Do not treat verification requirements as independent authorization to perform implementation, pull request creation, merge, controlled operational tests or issue closure.

### Verification Evidence, Results and Limitations

Use the approved verification result classifications established in Issue Management.

Record Passed, Failed, Incomplete, Not performed and Not applicable according to their approved meanings.

Use Not applicable only when a verification requirement genuinely falls outside the applicable deliverable or scope.

Do not represent failed, incomplete, unperformed or insufficiently evidenced verification as successful.

Preserve actual results when an applicable exception or alternative disposition is approved.

Record significant documentation verification evidence in existing applicable development records.

Identify the subject, relevant revision or artifact, applicable scope, verification method, actual results, supporting evidence, findings, corrective actions and material limitations where necessary to establish reproducibility and acceptance traceability.

Use references to existing actual evidence rather than unnecessarily duplicating complete verification artifacts.

Distinguish direct observations from interpretation, assumptions, expected outcomes and generated summaries.

Identify material discrepancies, unavailable resources, invalidated evidence and outstanding verification requirements.

Correct applicable findings through authorized work and repeat affected verification.

Obtain applicable maintainer approval for material changes, exceptions and unresolved authority or scope questions.

Check acceptance criteria only after their applicable requirements have been satisfied and independently verified.

Apply the Definition of Done and applicable final acceptance and closure requirements.

Do not claim successful documentation conformity, completion or integration readiness while required verification remains failed, incomplete or unperformed, except where an explicitly approved disposition permits the applicable outcome without misrepresenting the actual verification status.

### Verification Methods and Automation

Use verification methods appropriate to the documentation deliverable and available approved development mechanisms.

Manual inspection, direct source comparison, native repository facilities, appropriate rendering and authorized temporary analysis may provide sufficient evidence where they establish the applicable verification requirements.

Use automated verification where approved and appropriate to its demonstrated capabilities.

Do not assume automated checks establish substantive accuracy, requirements completeness, governing authority, supported behavior or comprehensive accessibility conformity.

Evaluate applicable automation needs through approved development infrastructure and continuous integration work.

Do not introduce documentation validation dependencies, committed verification utilities, mandatory development commands, external verification services, continuous integration workflows or additional verification infrastructure without applicable approval.

Preserve approved dependency, tooling, security and repository configuration requirements.

Follow applicable documentation review, maintenance, verification, issue management and completion requirements when introducing or maintaining verification methods.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
