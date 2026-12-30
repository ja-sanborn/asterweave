# Documentation Standards — Review and Lifecycle

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Documentation Review and Approval](#documentation-review-and-approval)
  - [Documentation Change Classification](#documentation-change-classification)
  - [Documentation Review Responsibilities](#documentation-review-responsibilities)
  - [Review Findings and Resolution](#review-findings-and-resolution)
  - [Approval and Consolidation of Authoritative Documentation](#approval-and-consolidation-of-authoritative-documentation)
  - [Implementation and Integration Authorization](#implementation-and-integration-authorization)
  - [Documentation Exceptions and Limitations](#documentation-exceptions-and-limitations)
- [Documentation Maintenance and Lifecycle](#documentation-maintenance-and-lifecycle)
  - [Maintenance Triggers and Impact Assessment](#maintenance-triggers-and-impact-assessment)
  - [Coordinated Documentation Maintenance](#coordinated-documentation-maintenance)
  - [Document Lifecycle and Current Documentation](#document-lifecycle-and-current-documentation)
  - [Documentation Supersession and Retirement](#documentation-supersession-and-retirement)
  - [Historical Preservation](#historical-preservation)
  - [Documentation Consistency and Temporary Discrepancies](#documentation-consistency-and-temporary-discrepancies)
  - [Retrospective Conformity and Downstream Handoffs](#retrospective-conformity-and-downstream-handoffs)

## Documentation Review and Approval

Review documentation and documentation changes according to their approved responsibilities, substantive impact, complexity, risks and consequences.

Apply the applicable contributor accountability, maintainer authorization, issue management, documentation authority and verification requirements.

Distinguish routine documentation maintenance from implementation of previously approved substantive requirements and material changes requiring additional approval.

Contributors may perform routine documentation work within explicitly authorized scope without unnecessary separate approval requests.

Obtain explicit maintainer approval for significant requirements, decisions, material amendments, exceptions and other changes requiring approval under applicable project policies.

Documentation changes do not become exempt from applicable authorization, review, verification or integration requirements solely because they do not modify executable source code.

### Documentation Change Classification

Assess documentation changes according to their actual substantive effect rather than their apparent size, formatting, file count or method of authorship.

Use the following descriptive change categories where appropriate:

| Change category | Meaning |
| --- | --- |
| Editorial correction | A correction or improvement that preserves substantive meaning, governing requirements and approved responsibilities. |
| Routine maintenance | Reconciliation of documentation, references, navigation or factual information with existing approved requirements and applicable verified evidence. |
| Approved substantive documentation | Establishment or revision of authoritative documentation to implement previously approved requirements or decisions. |
| Material substantive change | Establishment, alteration, removal or supersession of significant requirements, obligations, authority, approved scope, constraints or commitments. |

These categories support appropriate review and authorization. They do not establish additional issue types, labels, workflow statuses or administrative tracking requirements.

Editorial corrections and routine maintenance may proceed within applicable authorized work when they preserve substantive requirements and approved responsibilities.

Implement previously approved substantive documentation only within applicable implementation authorization. Verify that the resulting documentation accurately and completely represents the approved requirements and decisions.

Obtain explicit maintainer approval before implementing material substantive changes or other changes requiring approval under applicable project policies.

Material changes may include changes to governing requirements, technical obligations, public interfaces, compatibility requirements, support commitments, approved exceptions, decision applicability, principal document responsibilities, authoritative document placement and documentation organization.

Assess whether changes to requirement terminology, examples, explanations, headings, references, document structure or editorial wording alter substantive meaning or governing authority.

Do not classify a change as editorial or routine solely because it modifies a small amount of text or does not change source code.

Do not conceal material substantive changes within formatting, consolidation, relocation or other routine documentation work.

Where a change includes both routine and material substantive elements, apply the appropriate approval requirements to its substantive elements.

Raise uncertain classifications and material ambiguities for maintainer resolution before proceeding with affected changes.

### Documentation Review Responsibilities

Review actual documentation content and applicable changes before representing the documentation as conforming, complete or ready for integration.

Contributors are responsible for evaluating their documentation, verifying applicable requirements and accurately identifying material findings, unresolved discrepancies and limitations.

Designated reviewers may perform applicable documentation evaluation within their authorized responsibilities.

AI contributors may perform authorized documentation review, identify findings, recommend corrections and assess applicable evidence. They must not independently grant maintainer approval or determine final contribution acceptance.

Apply appropriate human oversight in accordance with the Contributor Policy.

Evaluate the following matters according to their applicability to the documentation and proposed changes:

- Authorization, approved scope and applicable governing responsibilities.
- Preservation and completeness of approved requirements, conditions and exceptions.
- Accuracy of factual, technical, implementation, verification, compatibility and release claims.
- Consistency with applicable authoritative documentation and approved decisions.
- Appropriate requirement terminology, organization, readability and audience suitability.
- Reference integrity, source identity, applicability and supporting evidence.
- Technical examples, instructions, prerequisites and applicable limitations.
- Licensing, copyright, provenance, attribution and contribution rights.
- Security, confidentiality and information protection.
- Maintainability, historical preservation and protection of unrelated repository resources.

Match review depth and supporting evidence to the significance, complexity and consequences of the change.

Do not impose unnecessary independent administrative review records, universal review checklists or separate documentation approval procedures where existing development and review mechanisms provide sufficient accountability.

Follow applicable repository protections, contribution review requirements and approved development workflows.

### Review Findings and Resolution

Identify documentation findings accurately and distinguish failures of applicable requirements from optional improvements and permitted stylistic differences.

Resolve material inaccuracies, missing approved requirements, conflicting authority, unsupported claims, invalid required references, unauthorized changes and other findings that prevent satisfaction of applicable requirements.

Obtain applicable maintainer resolution for material conflicts, ambiguities, proposed requirement changes and exceptions.

Do not characterize a failure of an applicable requirement as a nonblocking suggestion solely to permit integration or completion.

Address optional improvements within authorized scope when they provide meaningful benefit. Do not require unrelated improvements or normalization of permitted stylistic differences as a condition of successful completion.

Raise unrelated defects, independent improvements, missing prerequisites and proposed scope expansion through applicable issue management and approval processes.

When correcting review findings, preserve approved requirements, assess the impact of the proposed correction and obtain additional approval where required.

Review corrected documentation and repeat applicable affected verification.

Assess whether subsequent changes invalidate previous review, approval or verification evidence.

Preserve significant findings, approved resolutions, outstanding limitations and applicable verification evidence in existing development records.

Follow the applicable approved verification classifications and completion requirements.

### Approval and Consolidation of Authoritative Documentation

Obtain explicit approval of significant documentation requirements, material substantive changes, decision dispositions and applicable exceptions.

Identify the applicable approved requirements, scope, conditions, rationale, affected responsibilities and authorization boundaries.

Record and independently verify significant approved decisions in the applicable GitHub issue according to Issue Management.

Use applicable enduring decision records where required by the approved technical decision documentation conventions.

When assembling authoritative documentation from previously approved requirements or decisions, preserve their applicable substance, conditions, constraints, rationale, exceptions, authority and authorization boundaries.

Preserve exact approved normative wording where it has been explicitly established, subject to applicable approved amendments or authorized meaning-preserving assembly adjustments.

Reconcile approved content into a coherent document using the applicable organization, naming, formatting and referencing conventions.

Compare the resulting documentation with the applicable approved decisions and governing requirements.

Do not use consolidation, summarization, restructuring or editorial interpretation to introduce unapproved requirements, remove obligations, alter conditions or silently resolve conflicting authority.

Raise newly identified material gaps, ambiguities, conflicts and proposed changes for maintainer resolution before incorporating affected material.

Do not require repeated approval of unchanged substantive requirements solely because they are being incorporated into their designated authoritative document.

Approval of the requirements or documentation design does not independently authorize repository implementation.

### Implementation and Integration Authorization

Preserve the distinct authorization requirements for implementation, pull request creation, merge and issue closure established by the Contributor Policy and Issue Management.

Obtain applicable authorization before performing repository documentation changes or separately reserved integration activities.

Review and verify the actual authorized change set against the approved requirements, deliverables, acceptance criteria and applicable documentation standards.

Follow applicable repository protections, required reviews and approved Git and pull request procedures.

Do not treat prior design approval, documentation-only scope, successful contributor review, technical permissions or an available repository bypass capability as independent authorization to merge or circumvent applicable safeguards.

Assess and reconcile material changes discovered after approval, implementation or review through the applicable approval and verification processes.

Independently verify applicable resulting repository state and implementation outcomes before claiming successful completion.

Maintain final contribution acceptance and issue closure requirements in accordance with the applicable maintainer authority, Definition of Done and issue management processes.

### Documentation Exceptions and Limitations

Follow the approved exception and limitation requirements established in Issue Management and other applicable governing policies.

Identify the specific affected requirement, scope, rationale, consequences, applicable alternatives or conditions and necessary follow-up when requesting an exception.

Obtain explicit maintainer approval for exceptions within the maintainer's authority.

Record and independently verify the approved exception and reconcile affected requirements, scope, criteria and documentation where applicable.

Do not treat an exception as a general waiver of unrelated requirements or authorization boundaries.

Exceptions cannot waive applicable licensing obligations or other obligations outside maintainer authority.

Preserve accurate verification results and limitations. Do not represent an approved exception, unresolved finding, incomplete verification or unperformed verification as successful verification.

Preserve valid historical decisions, completion evidence and approved exceptions when documentation standards evolve.

Apply separate authorization requirements to retrospective corrective work.

Do not introduce separate documentation governance bodies, mandatory reviewer roles, approval registries, additional workflow statuses or review automation without a demonstrated and approved need.

## Documentation Maintenance and Lifecycle

Maintain documentation as an integral part of applicable authorized project development, verification and maintenance activities.

Keep current authoritative documentation accurate, coherent, applicable, discoverable and consistent with approved requirements, decisions and actual capability information.

Apply the approved documentation authority, organization, naming, status, reference, accountability, review and authorization requirements.

Contributors are responsible for assessing and maintaining affected documentation within their authorized work. The maintainer retains approval authority over material requirements, significant decisions, organizational changes, exceptions and other activities requiring approval under applicable project policies.

Use existing project development and contribution mechanisms to coordinate documentation maintenance.

Do not introduce separate document ownership registries, mandatory periodic review schedules, document expiration dates or lifecycle-management infrastructure without a demonstrated and approved need.

### Maintenance Triggers and Impact Assessment

Assess applicable documentation impacts when requirements, decisions, standards, architecture, technical contracts, implementation, configuration, verification evidence, compatibility, releases, support commitments or repository organization are established or materially changed.

Assess affected documentation when discrepancies, outdated information, invalid references, external specification changes or other material maintenance needs are identified.

Evaluate applicable effects on:

- Authoritative requirements, policies, standards, architecture documentation and technical contracts.
- Enduring decision records, supersession relationships and historical information; approval evidence in development records.
- Contributor instructions and applicable development, verification and completion requirements.
- Central documentation navigation, directory README files, local catalogs and affected references.
- Technical references, instructional material, examples, source documentation and public-facing information.
- Implementation, capability, verification, compatibility, release and support descriptions.
- Applicable development scope, dependencies, prerequisites, acceptance criteria and downstream work.

Assess affected resources broadly and update only those requiring reconciliation.

A maintenance trigger does not independently require modification of every related resource or authorize changes outside approved scope.

Apply the approved documentation change classification and review requirements when determining whether maintenance can proceed under existing authorization or requires additional approval.

### Coordinated Documentation Maintenance

Perform necessary documentation maintenance within the applicable authorized development work where practical.

Maintain affected governing documentation, instructions, references, navigation and related resources as cohesive changes where their responsibilities or requirements are interdependent.

Do not defer documentation changes necessary to satisfy approved deliverables or applicable completion requirements solely because source implementation or another development activity has been completed.

Where documentation and implementation changes are intentionally separated into different approved work, identify their applicable boundaries, remaining obligations, discrepancies and downstream handoffs.

Preserve subject-specific documentation authority. Maintain substantive requirements in their applicable authoritative locations and use references rather than unnecessary independently maintained copies.

Reconcile affected summaries, explanations, examples and instructions with their governing requirements and actual applicable capability information.

Use stable document identities and existing approved organization where practical.

Obtain applicable approval before materially changing document responsibilities, authoritative placement, governing authority, organizational structure or substantive requirements.

Verify affected documentation and references after maintenance. Repeat applicable verification when changes invalidate previous evidence or review results.

### Document Lifecycle and Current Documentation

Identify the applicable lifecycle and authority of documentation where necessary to avoid ambiguity.

Distinguish draft or proposed material, current documentation, partially superseded requirements, superseded documentation, retired resources and historical information.

These descriptions identify documentation applicability and do not establish a mandatory document lifecycle workflow or metadata schema.

Apply the separately approved lifecycle conventions for enduring architectural decision records and other specialized document types.

Maintain ordinary living documentation under stable approved identities. Revise current authoritative documentation in place when approved requirements or applicable information change.

Use Git history and applicable revision-specific references to preserve earlier revisions.

Do not create separate versioned or historical copies of ordinary living documentation solely because its contents have changed.

Maintain separate version-specific documentation where approved release, compatibility, publication or technical specification requirements justify it.

### Documentation Supersession and Retirement

Obtain applicable explicit approval before materially superseding, retiring or withdrawing authoritative requirements, documentation responsibilities or governing authority.

Identify the affected document or provisions, approved replacement where applicable, effective scope, rationale, remaining governing requirements and relevant approval records.

Distinguish partial supersession from full supersession. Identify provisions that remain applicable when only part of a requirement or decision has been replaced.

Do not infer supersession from document age, identifier order, file location, overlapping subject matter or the existence of a newer implementation.

Reconcile affected current authoritative documentation, navigation, references, instructions and downstream work when approved supersession or retirement changes applicable requirements.

Assess whether a superseded or retired document remains necessary for historical understanding, decision traceability, version-specific guidance, supported releases, licensing obligations or other approved purposes.

Retain significant historical records where their continued presence provides necessary value or satisfies applicable preservation requirements.

Obsolete living documents may be removed through authorized work when their applicable responsibilities have been transferred or withdrawn, necessary historical information remains preserved and affected current references are reconciled.

Do not retain competing authoritative copies or unnecessary obsolete documents within current navigation.

Clearly identify historical, superseded or retired material retained in the repository. Identify applicable replacement information and remaining limitations where appropriate.

Follow the approved ADR identification, supersession, retirement and catalog requirements for enduring decision records.

Do not introduce a dedicated archive directory, historical documentation hierarchy or archive-management mechanism without a demonstrated and approved organizational need.

### Historical Preservation

Preserve applicable approved decisions, original decision rationale, requirements history, approval records, implementation references, verification evidence, legitimate development outcomes and approved exceptions.

Use existing Git history, protected historical references, approved decision records and applicable GitHub issues and pull requests to maintain historical traceability. Keep living documentation independent of individual user-story references without changing the historical records.

Preserve the original substantive content of accepted ADRs in accordance with the approved technical decision documentation conventions.

Do not silently rewrite historical decisions, evidence or completion records to make previous work appear consistent with requirements established later.

Record necessary historical corrections, clarifications, subsequent evidence and approved lifecycle changes in a manner that preserves the original context and accurately identifies the later change.

Maintain valid historical references even when corresponding current documentation has changed location, responsibility or applicability.

Do not represent historical or superseded material as current governing documentation or evidence of currently supported capabilities without applicable authority and evidence.

Preserve established repository protections, historical branches, licensing obligations, attribution and legitimate development records.

Historical preservation does not override governing security, confidentiality, information-protection, licensing or other applicable obligations.

Follow authorized incident response and recovery requirements when historical material contains protected information or otherwise requires exceptional remediation.

Do not perform repository history rewriting, protected reference changes or exceptional recovery operations without the applicable separate authorization.

### Documentation Consistency and Temporary Discrepancies

Maintain consistency between applicable approved requirements, architectural decisions, technical contracts, standards, implementation descriptions, instructional material and verification claims.

Distinguish approved requirements from actual implementation, verification, compatibility, release and support status.

An approved requirement that has not yet been implemented must not be represented as an available or verified capability.

Observed implementation does not independently amend an approved requirement or establish new governing authority.

Identify material discrepancies between approved requirements, documentation, implementation, configuration and verification evidence.

Resolve applicable discrepancies within authorized scope where the governing requirements and necessary corrections are clear.

Obtain maintainer resolution when correcting a discrepancy would require changing approved requirements, decisions, authority, scope, commitments or other material obligations.

Do not silently modify authoritative documentation to make nonconforming implementation or insufficient verification appear compliant.

Where temporary discrepancies remain, identify the applicable governing requirements, actual state, affected scope, material risks, approved disposition, limitations and necessary follow-up.

Maintain material discrepancy and follow-up information in existing applicable development records.

Do not introduce an independent discrepancy registry or synchronization workflow without a demonstrated and approved need.

Preserve actual verification results and approved exceptions. Do not represent unresolved discrepancies, incomplete maintenance or unperformed verification as successful completion.

### Retrospective Conformity and Downstream Handoffs

Apply approved documentation standards to applicable new documentation and maintenance of affected current resources.

Assess existing current documentation for material conformity issues when governing requirements or documentation standards change.

Distinguish required corrective maintenance from permitted existing differences, optional improvements and unrelated historical material.

Preserve valid historical approvals, verification results, exceptions and completed development outcomes.

Do not automatically invalidate, reopen or retrospectively revise completed work solely because documentation standards or other governing requirements subsequently change.

Obtain applicable separate authorization for retrospective conformity work, material corrections, new development scope and changes to previously completed outcomes.

Record significant documentation changes, material maintenance findings, approved supersession, applicable verification evidence and downstream handoffs in the relevant development issue.

Identify affected subsequent work, dependencies, prerequisites, governing requirements and outstanding limitations where necessary.

Inspect applicable predecessor decisions and handoffs before performing receiving work.

A downstream handoff does not independently establish additional implementation authorization or amend the receiving issue's approved scope, priority, dependencies or acceptance criteria.

Follow applicable issue management, documentation review, verification and completion requirements when maintaining documentation and resolving lifecycle changes.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
