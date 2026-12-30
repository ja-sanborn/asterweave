# Documentation Standards

This established entry point and the linked authoritative subject pages together constitute the Documentation Standards. Use [the local subject index](documentation/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Purpose and Scope

This standard establishes project-wide requirements for creating, organizing, reviewing, maintaining and validating documentation for the Asterweave Interactive Fiction Engine.

Project documentation supports accurate communication, consistent development practices, informed decision-making, contributor participation, technical understanding and verification throughout the project lifecycle.

Documentation must be clear, accurate, accessible, appropriately organized, maintainable and suitable for its intended audiences. Applicable governing requirements, document responsibilities and material limitations must be identifiable.

This standard applies to maintainers, human contributors, AI contributors and AI-assisted contributions when creating, reviewing or maintaining documentation for the canonical Asterweave project.

It applies to repository-level documentation, development policies and standards, product requirements, architecture documentation, technical specifications, decision records, planning documentation, instructional guidance, documentation accompanying repository resources and applicable documentation-related development records.

Apply these requirements according to the purpose, audience and responsibilities of the affected documentation. Do not impose document structures or administrative requirements where they provide no meaningful benefit.

Source code documentation and comments are governed by the applicable [Coding Standards](CODE_STYLE.md). Test-specific documentation and verification procedures are governed by the applicable [Testing Standards](TESTING_STANDARDS.md) and [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). Specialized documentation may establish additional approved conventions appropriate to its subject while remaining consistent with this standard.

This standard governs documentation practices. It does not independently establish product requirements, architectural decisions, technical contracts, implementation authorization, support commitments or additional licensing obligations.

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Documentation Authority and Responsibilities](#documentation-authority-and-responsibilities)
- [Living Documentation and Development Traceability](#living-documentation-and-development-traceability)
- [Authority, Precedence and Conflict Resolution](#authority-precedence-and-conflict-resolution)
- [Documentation Organization and Placement](documentation/ORGANIZATION_AND_METADATA.md#documentation-organization-and-placement)
- [Documentation Navigation and Directory README Files](documentation/ORGANIZATION_AND_METADATA.md#documentation-navigation-and-directory-readme-files)
- [Document Naming and Identification](documentation/ORGANIZATION_AND_METADATA.md#document-naming-and-identification)
- [Document Metadata and Version Information](documentation/ORGANIZATION_AND_METADATA.md#document-metadata-and-version-information)
- [Markdown Formatting and Readability](documentation/PRESENTATION.md#markdown-formatting-and-readability)
- [Requirement Terminology](#requirement-terminology)
- [Technical Examples and Code Presentation](documentation/PRESENTATION.md#technical-examples-and-code-presentation)
- [Diagrams, Visual Resources and Accessibility](documentation/PRESENTATION.md#diagrams-visual-resources-and-accessibility)
- [Formatting Conformity and Maintenance](documentation/PRESENTATION.md#formatting-conformity-and-maintenance)
- [Documentation Audiences and Content Responsibilities](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#documentation-audiences-and-content-responsibilities)
- [Public-Facing Documentation](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#public-facing-documentation)
- [Human and AI Contributor Documentation](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#human-and-ai-contributor-documentation)
- [Technical Reference and Instructional Documentation](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#technical-reference-and-instructional-documentation)
- [Audience Navigation and Information Protection](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#audience-navigation-and-information-protection)
- [Technical Decision Documentation](documentation/DECISIONS_AND_STATUS.md#technical-decision-documentation)
- [Requirement, Capability and Compatibility Status](documentation/DECISIONS_AND_STATUS.md#requirement-capability-and-compatibility-status)
- [Documentation References and Links](documentation/REFERENCES_AND_NAVIGATION.md#documentation-references-and-links)
- [External References and Supporting Sources](documentation/REFERENCES_AND_NAVIGATION.md#external-references-and-supporting-sources)
- [Documentation Navigation and Indexing](documentation/REFERENCES_AND_NAVIGATION.md#documentation-navigation-and-indexing)
- [Reference Maintenance and Verification](documentation/REFERENCES_AND_NAVIGATION.md#reference-maintenance-and-verification)
- [Human and AI Documentation Accountability](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#human-and-ai-documentation-accountability)
- [Documentation Accuracy and Generated Material](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-accuracy-and-generated-material)
- [Research, Evidence and Verification Accountability](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#research-evidence-and-verification-accountability)
- [Transparency and Material AI Involvement](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#transparency-and-material-ai-involvement)
- [Documentation Licensing, Provenance and Attribution](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-licensing-provenance-and-attribution)
- [Documentation Information Protection and Untrusted Content](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-information-protection-and-untrusted-content)
- [Documentation Review and Approval](documentation/REVIEW_AND_LIFECYCLE.md#documentation-review-and-approval)
- [Documentation Maintenance and Lifecycle](documentation/REVIEW_AND_LIFECYCLE.md#documentation-maintenance-and-lifecycle)
- [Documentation Validation and Verification](documentation/VALIDATION_AND_VERIFICATION.md#documentation-validation-and-verification)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Documentation Authority and Responsibilities

Maintain governing requirements in their respective authoritative documents. Determine authority according to the approved subject, scope and responsibility of the document or record.

The following sources have distinct responsibilities:

| Source | Governing responsibility |
| --- | --- |
| Project license | Applicable licensing terms and obligations. |
| Contributor policy | Contributor participation, responsibilities, accountability and maintainer authority. |
| Code of Conduct | Community behavior, confidential conduct reporting and moderation. |
| Security policy | Project security requirements, vulnerability reporting, coordinated disclosure and information protection. |
| Issue management standard | Issue governance, development lifecycle, authorization, progress reporting and completion requirements. |
| Development and technical standards | Approved requirements governing their respective development practices, technologies and technical subjects. |
| AI contributor instructions | Applicable operational instructions for AI contributors and navigation to governing requirements. |
| Product requirements | Approved product objectives, scope, capabilities, constraints and required outcomes. |
| Architecture documentation | Approved architectural principles, system boundaries, responsibilities and technical designs. |
| Technical contracts | Approved normative interfaces, data formats, behavior, invariants and other technical obligations. |
| Enduring decision records | Significant approved decisions, applicable constraints, rationale, alternatives, consequences and supersession. |
| GitHub Issues and approved issue records | Authoritative development backlog, approved work scope, acceptance criteria, issue-specific decisions, authorization records and development evidence. |
| Native repository and issue metadata | Actual recorded repository and issue state, configuration and relationships. |
| Approved planning documentation | Development direction, priorities, anticipated milestones and planning context. |
| Source code and integrated artifacts | Evidence of actual implementation. |
| Test results and other verification evidence | Evidence of behavior or requirements verified within the applicable scope and conditions. |
| Project attribution and notice files | Creator and contributor acknowledgment and applicable copyright, attribution and licensing notices. |

The responsibilities of future documentation categories apply when corresponding documents and requirements have been approved and established. Their identification in this standard does not establish those documents, requirements or capabilities.

The central documentation index provides project-wide navigation. Directory README files describe approved organizational responsibilities and boundaries and provide local navigation. Project overviews, guides, tutorials, examples and explanatory material support understanding and use of the project.

Navigation and explanatory resources do not independently establish or supersede substantive governing requirements. They must accurately reflect and reference applicable approved requirements and supported capabilities.

Clearly distinguish normative requirements from informative explanations, illustrative examples, rationale and nonbinding recommendations. Informative material must not silently introduce additional requirements. When an example, table, diagram or other representation is intended to establish a normative requirement, identify that responsibility explicitly.

Maintain a single authoritative location for each governing requirement where practical. Reference related requirements rather than unnecessarily duplicating them. Where a summary is useful for a particular audience, preserve its consistency with the governing source and identify the applicable authority.

External specifications and references govern project requirements only to the extent that their applicable provisions have been adopted through approved project decisions or are otherwise binding. Informative external guidance does not independently establish project requirements.

## Living Documentation and Development Traceability

Living documentation establishes current, self-contained requirements, contracts, standards, guidance and enduring decisions. Individual user stories and approval-comment references do not govern its technical content. GitHub issues and pull requests preserve issue-specific approvals, authorization, scope, criteria, progress and evidence; Git history preserves revisions. Development records reference governing documents. Preserve legitimate governance requirements, Theme/Epic navigation, applicable release references, licensing, attribution and historical records without rewriting history. See [Development and Decision References](documentation/REFERENCES_AND_NAVIGATION.md#development-and-decision-references).

## Authority, Precedence and Conflict Resolution

Apply all applicable approved requirements according to their subject and scope. Do not infer precedence solely from a document's filename, location, directory depth, publication date, revision date, formatting or author.

The project license and other applicable obligations remain binding. Maintainer approval and project documentation cannot waive obligations outside the maintainer's authority.

Respect explicitly approved supersession and formally approved amendments. Identify the requirements affected by a replacement or amendment, its approved scope and any conditions or effective boundaries.

An explicitly approved decision may establish or amend applicable requirements before the corresponding authoritative documentation is updated. Preserve traceability to that decision, identify the temporary discrepancy and reconcile affected documentation through authorized work. Do not treat an ordinary issue, proposal, comment or implementation change as an implicit amendment to governing requirements.

Approved issue scope, decisions and acceptance criteria must conform to applicable governing requirements unless an explicit, authorized amendment or exception establishes otherwise.

Implementation, test results, native configuration and other observed outcomes provide evidence of actual state or behavior. They do not independently amend approved requirements or establish authorization to change them.

When applicable requirements conflict, appear ambiguous, or differ materially from observed implementation or configuration:

- Identify the affected governing sources, approved decisions and available evidence.
- Determine whether an explicitly approved amendment or superseding decision resolves the discrepancy.
- Assess the affected scope, requirements, dependencies, deliverables and verification obligations.
- Raise unresolved material discrepancies for maintainer resolution before proceeding with affected work.
- Record the approved resolution and reconcile affected documentation and other artifacts through the applicable authorization and verification processes.

Unrelated authorized work may continue where it can proceed independently without relying on the unresolved requirement or compromising project integrity.

Preserve historical and superseded information where necessary for traceability. Clearly distinguish it from current governing requirements. Historical material, unapproved proposals, exploratory ideas and illustrative possibilities do not independently authorize implementation.

Maintainers retain approval authority over significant requirements, decisions, amendments, exceptions and project integration in accordance with the contributor policy and issue management standard.

Contributors are responsible for identifying applicable documentation, following approved requirements, maintaining affected documentation within authorized scope, and reporting material discrepancies and limitations accurately.

AI contributors may assist with research, documentation, recommendations, implementation and verification within applicable authorization. They must not independently establish maintainer approval, override governing requirements or grant implementation authorization.

Approval of documentation, a requirement or a design does not independently authorize implementation. Follow the separate authorization requirements for implementation, pull request creation, merge and issue closure.

## Documentation Organization and Placement

[Read the authoritative documentation organization and placement requirements](documentation/ORGANIZATION_AND_METADATA.md#documentation-organization-and-placement).

- <a name="repository-level-documentation"></a>[Repository-Level Documentation](documentation/ORGANIZATION_AND_METADATA.md#repository-level-documentation)
- <a name="document-cohesion-and-organizational-evolution"></a>[Document Cohesion and Organizational Evolution](documentation/ORGANIZATION_AND_METADATA.md#document-cohesion-and-organizational-evolution)

## Documentation Navigation and Directory README Files

[Read the authoritative documentation navigation and directory readme files requirements](documentation/ORGANIZATION_AND_METADATA.md#documentation-navigation-and-directory-readme-files).

## Document Naming and Identification

[Read the authoritative document naming and identification requirements](documentation/ORGANIZATION_AND_METADATA.md#document-naming-and-identification).

- <a name="document-titles"></a>[Document Titles](documentation/ORGANIZATION_AND_METADATA.md#document-titles)
- <a name="stable-identification-and-traceability"></a>[Stable Identification and Traceability](documentation/ORGANIZATION_AND_METADATA.md#stable-identification-and-traceability)

## Document Metadata and Version Information

[Read the authoritative document metadata and version information requirements](documentation/ORGANIZATION_AND_METADATA.md#document-metadata-and-version-information).

- <a name="document-revisions-and-technical-versions"></a>[Document Revisions and Technical Versions](documentation/ORGANIZATION_AND_METADATA.md#document-revisions-and-technical-versions)

## Markdown Formatting and Readability

[Read the authoritative markdown formatting and readability requirements](documentation/PRESENTATION.md#markdown-formatting-and-readability).

- <a name="document-titles-and-headings"></a>[Document Titles and Headings](documentation/PRESENTATION.md#document-titles-and-headings)
- <a name="encoding-whitespace-and-source-formatting"></a>[Encoding, Whitespace and Source Formatting](documentation/PRESENTATION.md#encoding-whitespace-and-source-formatting)
- <a name="lists-tables-and-emphasis"></a>[Lists, Tables and Emphasis](documentation/PRESENTATION.md#lists-tables-and-emphasis)
- <a name="language-and-editorial-style"></a>[Language and Editorial Style](documentation/PRESENTATION.md#language-and-editorial-style)

## Requirement Terminology

Express normative requirements clearly and unambiguously according to the applicable document's approved authority and scope.

Use the following terminology consistently when expressing requirements and recommendations:

| Term | Meaning |
| --- | --- |
| must | A mandatory requirement. |
| must not | A prohibition. |
| should | A recommended practice from which material deviations require justification. |
| should not | A discouraged practice for which material deviations require justification. |
| may | A permitted choice. |
| can | Capability or possibility; not permission. |

Use ordinary imperative wording where it clearly establishes an applicable requirement.

Use capability, possibility and future-oriented terminology carefully. Do not confuse permission with capability, recommendations with mandatory requirements, or planned behavior with implemented behavior.

Prefer lowercase requirement terminology in ordinary documentation.

Specialized normative documents may adopt uppercase requirement keywords or other formal requirement notation when an approved convention defines their interpretation.

Do not infer governing authority or requirement priority solely from keyword capitalization, bold formatting or other presentation choices.

Clearly distinguish illustrative examples, informative explanations, recommendations and normative requirements. Follow the applicable documentation authority and precedence requirements.

## Technical Examples and Code Presentation

[Read the authoritative technical examples and code presentation requirements](documentation/PRESENTATION.md#technical-examples-and-code-presentation).

## Diagrams, Visual Resources and Accessibility

[Read the authoritative diagrams, visual resources and accessibility requirements](documentation/PRESENTATION.md#diagrams-visual-resources-and-accessibility).

## Formatting Conformity and Maintenance

[Read the authoritative formatting conformity and maintenance requirements](documentation/PRESENTATION.md#formatting-conformity-and-maintenance).

## Documentation Audiences and Content Responsibilities

[Read the authoritative documentation audiences and content responsibilities requirements](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#documentation-audiences-and-content-responsibilities).

- <a name="documentation-audiences"></a>[Documentation Audiences](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#documentation-audiences)
- <a name="documentation-content-responsibilities"></a>[Documentation Content Responsibilities](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#documentation-content-responsibilities)

## Public-Facing Documentation

[Read the authoritative public-facing documentation requirements](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#public-facing-documentation).

## Human and AI Contributor Documentation

[Read the authoritative human and ai contributor documentation requirements](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#human-and-ai-contributor-documentation).

## Technical Reference and Instructional Documentation

[Read the authoritative technical reference and instructional documentation requirements](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#technical-reference-and-instructional-documentation).

## Audience Navigation and Information Protection

[Read the authoritative audience navigation and information protection requirements](documentation/AUDIENCES_AND_RESPONSIBILITIES.md#audience-navigation-and-information-protection).

## Technical Decision Documentation

[Read the authoritative technical decision documentation requirements](documentation/DECISIONS_AND_STATUS.md#technical-decision-documentation).

- <a name="adr-identification-and-naming"></a>[ADR Identification and Naming](documentation/DECISIONS_AND_STATUS.md#adr-identification-and-naming)
- <a name="adr-status-and-approval"></a>[ADR Status and Approval](documentation/DECISIONS_AND_STATUS.md#adr-status-and-approval)
- <a name="adr-content"></a>[ADR Content](documentation/DECISIONS_AND_STATUS.md#adr-content)
- <a name="decision-relationships-supersession-and-maintenance"></a>[Decision Relationships, Supersession and Maintenance](documentation/DECISIONS_AND_STATUS.md#decision-relationships-supersession-and-maintenance)
- <a name="adr-catalog-and-navigation"></a>[ADR Catalog and Navigation](documentation/DECISIONS_AND_STATUS.md#adr-catalog-and-navigation)
- <a name="illustrative-adr-structure"></a>[Illustrative ADR Structure](documentation/DECISIONS_AND_STATUS.md#illustrative-adr-structure)

## Requirement, Capability and Compatibility Status

[Read the authoritative requirement, capability and compatibility status requirements](documentation/DECISIONS_AND_STATUS.md#requirement-capability-and-compatibility-status).

- <a name="requirement-approval-and-development-planning"></a>[Requirement Approval and Development Planning](documentation/DECISIONS_AND_STATUS.md#requirement-approval-and-development-planning)
- <a name="implementation-status"></a>[Implementation Status](documentation/DECISIONS_AND_STATUS.md#implementation-status)
- <a name="verification-status-and-evidence"></a>[Verification Status and Evidence](documentation/DECISIONS_AND_STATUS.md#verification-status-and-evidence)
- <a name="integration-release-and-availability"></a>[Integration, Release and Availability](documentation/DECISIONS_AND_STATUS.md#integration-release-and-availability)
- <a name="compatibility-and-support"></a>[Compatibility and Support](documentation/DECISIONS_AND_STATUS.md#compatibility-and-support)
- <a name="deprecation-supersession-retirement-and-historical-information"></a>[Deprecation, Supersession, Retirement and Historical Information](documentation/DECISIONS_AND_STATUS.md#deprecation-supersession-retirement-and-historical-information)
- <a name="accurate-status-communication-and-maintenance"></a>[Accurate Status Communication and Maintenance](documentation/DECISIONS_AND_STATUS.md#accurate-status-communication-and-maintenance)

## Documentation References and Links

[Read the authoritative documentation references and links requirements](documentation/REFERENCES_AND_NAVIGATION.md#documentation-references-and-links).

- <a name="repository-relative-references"></a>[Repository-Relative References](documentation/REFERENCES_AND_NAVIGATION.md#repository-relative-references)
- <a name="heading-and-section-references"></a>[Heading and Section References](documentation/REFERENCES_AND_NAVIGATION.md#heading-and-section-references)
- <a name="living-and-revision-specific-references"></a>[Living and Revision-Specific References](documentation/REFERENCES_AND_NAVIGATION.md#living-and-revision-specific-references)
- <a name="development-and-decision-references"></a>[Development and Decision References](documentation/REFERENCES_AND_NAVIGATION.md#development-and-decision-references)

## External References and Supporting Sources

[Read the authoritative external references and supporting sources requirements](documentation/REFERENCES_AND_NAVIGATION.md#external-references-and-supporting-sources).

## Documentation Navigation and Indexing

[Read the authoritative documentation navigation and indexing requirements](documentation/REFERENCES_AND_NAVIGATION.md#documentation-navigation-and-indexing).

## Reference Maintenance and Verification

[Read the authoritative reference maintenance and verification requirements](documentation/REFERENCES_AND_NAVIGATION.md#reference-maintenance-and-verification).

## Human and AI Documentation Accountability

[Read the authoritative human and ai documentation accountability requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#human-and-ai-documentation-accountability).

## Documentation Accuracy and Generated Material

[Read the authoritative documentation accuracy and generated material requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-accuracy-and-generated-material).

## Research, Evidence and Verification Accountability

[Read the authoritative research, evidence and verification accountability requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#research-evidence-and-verification-accountability).

## Transparency and Material AI Involvement

[Read the authoritative transparency and material ai involvement requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#transparency-and-material-ai-involvement).

## Documentation Licensing, Provenance and Attribution

[Read the authoritative documentation licensing, provenance and attribution requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-licensing-provenance-and-attribution).

## Documentation Information Protection and Untrusted Content

[Read the authoritative documentation information protection and untrusted content requirements](documentation/CONTRIBUTOR_ACCOUNTABILITY.md#documentation-information-protection-and-untrusted-content).

## Documentation Review and Approval

[Read the authoritative documentation review and approval requirements](documentation/REVIEW_AND_LIFECYCLE.md#documentation-review-and-approval).

- <a name="documentation-change-classification"></a>[Documentation Change Classification](documentation/REVIEW_AND_LIFECYCLE.md#documentation-change-classification)
- <a name="documentation-review-responsibilities"></a>[Documentation Review Responsibilities](documentation/REVIEW_AND_LIFECYCLE.md#documentation-review-responsibilities)
- <a name="review-findings-and-resolution"></a>[Review Findings and Resolution](documentation/REVIEW_AND_LIFECYCLE.md#review-findings-and-resolution)
- <a name="approval-and-consolidation-of-authoritative-documentation"></a>[Approval and Consolidation of Authoritative Documentation](documentation/REVIEW_AND_LIFECYCLE.md#approval-and-consolidation-of-authoritative-documentation)
- <a name="implementation-and-integration-authorization"></a>[Implementation and Integration Authorization](documentation/REVIEW_AND_LIFECYCLE.md#implementation-and-integration-authorization)
- <a name="documentation-exceptions-and-limitations"></a>[Documentation Exceptions and Limitations](documentation/REVIEW_AND_LIFECYCLE.md#documentation-exceptions-and-limitations)

## Documentation Maintenance and Lifecycle

[Read the authoritative documentation maintenance and lifecycle requirements](documentation/REVIEW_AND_LIFECYCLE.md#documentation-maintenance-and-lifecycle).

- <a name="maintenance-triggers-and-impact-assessment"></a>[Maintenance Triggers and Impact Assessment](documentation/REVIEW_AND_LIFECYCLE.md#maintenance-triggers-and-impact-assessment)
- <a name="coordinated-documentation-maintenance"></a>[Coordinated Documentation Maintenance](documentation/REVIEW_AND_LIFECYCLE.md#coordinated-documentation-maintenance)
- <a name="document-lifecycle-and-current-documentation"></a>[Document Lifecycle and Current Documentation](documentation/REVIEW_AND_LIFECYCLE.md#document-lifecycle-and-current-documentation)
- <a name="documentation-supersession-and-retirement"></a>[Documentation Supersession and Retirement](documentation/REVIEW_AND_LIFECYCLE.md#documentation-supersession-and-retirement)
- <a name="historical-preservation"></a>[Historical Preservation](documentation/REVIEW_AND_LIFECYCLE.md#historical-preservation)
- <a name="documentation-consistency-and-temporary-discrepancies"></a>[Documentation Consistency and Temporary Discrepancies](documentation/REVIEW_AND_LIFECYCLE.md#documentation-consistency-and-temporary-discrepancies)
- <a name="retrospective-conformity-and-downstream-handoffs"></a>[Retrospective Conformity and Downstream Handoffs](documentation/REVIEW_AND_LIFECYCLE.md#retrospective-conformity-and-downstream-handoffs)

## Documentation Validation and Verification

[Read the authoritative documentation validation and verification requirements](documentation/VALIDATION_AND_VERIFICATION.md#documentation-validation-and-verification).

- <a name="verification-scope-and-categories"></a>[Verification Scope and Categories](documentation/VALIDATION_AND_VERIFICATION.md#verification-scope-and-categories)
- <a name="content-completeness-and-authority-verification"></a>[Content, Completeness and Authority Verification](documentation/VALIDATION_AND_VERIFICATION.md#content-completeness-and-authority-verification)
- <a name="reference-and-navigation-verification"></a>[Reference and Navigation Verification](documentation/VALIDATION_AND_VERIFICATION.md#reference-and-navigation-verification)
- <a name="markdown-presentation-and-accessibility-verification"></a>[Markdown, Presentation and Accessibility Verification](documentation/VALIDATION_AND_VERIFICATION.md#markdown-presentation-and-accessibility-verification)
- <a name="technical-information-examples-and-instructions"></a>[Technical Information, Examples and Instructions](documentation/VALIDATION_AND_VERIFICATION.md#technical-information-examples-and-instructions)
- <a name="licensing-information-protection-and-preservation-verification"></a>[Licensing, Information Protection and Preservation Verification](documentation/VALIDATION_AND_VERIFICATION.md#licensing-information-protection-and-preservation-verification)
- <a name="independent-verification-and-resulting-state"></a>[Independent Verification and Resulting State](documentation/VALIDATION_AND_VERIFICATION.md#independent-verification-and-resulting-state)
- <a name="verification-evidence-results-and-limitations"></a>[Verification Evidence, Results and Limitations](documentation/VALIDATION_AND_VERIFICATION.md#verification-evidence-results-and-limitations)
- <a name="verification-methods-and-automation"></a>[Verification Methods and Automation](documentation/VALIDATION_AND_VERIFICATION.md#verification-methods-and-automation)

## Related Documentation

Consult applicable authoritative requirements according to their approved subject, scope and responsibilities.

- [Central Documentation Index](../../DOC_INDEX.md)
- [Documentation](../README.md)
- [Development Documentation](README.md)
- [Contributor Policy](../../CONTRIBUTING.md)
- [Code of Conduct](../../CODE_OF_CONDUCT.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](CODE_STYLE.md)
- [Testing Standards](TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Security Policy](../../SECURITY.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Decision Records](../architecture/decisions/README.md)
- [Project License](../../LICENSE)
- [Authors](../../AUTHORS.md)
- [Notice](../../NOTICE)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
