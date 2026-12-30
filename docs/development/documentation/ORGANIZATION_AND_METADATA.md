# Documentation Standards — Organization and Metadata

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Documentation Organization and Placement](#documentation-organization-and-placement)
  - [Repository-Level Documentation](#repository-level-documentation)
  - [Document Cohesion and Organizational Evolution](#document-cohesion-and-organizational-evolution)
- [Documentation Navigation and Directory README Files](#documentation-navigation-and-directory-readme-files)
- [Document Naming and Identification](#document-naming-and-identification)
  - [Document Titles](#document-titles)
  - [Stable Identification and Traceability](#stable-identification-and-traceability)
- [Document Metadata and Version Information](#document-metadata-and-version-information)
  - [Document Revisions and Technical Versions](#document-revisions-and-technical-versions)

## Documentation Organization and Placement

Organize project documentation according to its approved principal responsibility. Preserve the established repository hierarchy and directory responsibilities unless a material organizational change has been explicitly approved.

Maintain general project documentation in `docs/`, subject to approved repository-level exceptions and documentation that appropriately accompanies specific repository resources.

Use the following established documentation locations:

| Location | Principal responsibility |
| --- | --- |
| `docs/development/` | Project governance, development standards, engineering processes, development infrastructure, verification and maintenance procedures. |
| `docs/requirements/` | Product vision, objectives, scope, audiences, use cases and functional and non-functional requirements. |
| `docs/architecture/` | Architectural principles, system boundaries, component responsibilities, technical designs and supporting architecture resources. |
| `docs/architecture/contracts/` | Normative technical specifications, interfaces, data formats, behavior, invariants and other approved technical obligations. |
| `docs/architecture/decisions/` | Enduring architectural and significant technical decision records. |
| `docs/planning/` | Development roadmaps, high-level development direction, anticipated milestones and future considerations. |
| `docs/guides/` | Instructional documentation, tutorials, practical guidance and audience-specific usage information. |

Directory responsibilities describe approved organizational boundaries. They do not independently establish product requirements, architectural decisions, implemented capabilities or authorization to create anticipated resources.

Maintain resource-specific documentation alongside the associated resources where this supports their understanding, use or maintenance. Documentation accompanying source code, tests, samples and platform-specific repository resources must remain consistent with applicable authoritative requirements.

Maintain project-wide standards, policies, technical requirements and general instructional documentation in their designated authoritative locations rather than distributing competing requirements across resource directories.

When a document relates to multiple subjects or audiences, determine its placement according to its principal responsibility. Use cross-references to establish relevant relationships without duplicating governing requirements. Audience alone does not require a separate document or directory.

### Repository-Level Documentation

Preserve the approved repository-root placement and responsibilities of `README.md`, `AGENTS.md`, `DOC_INDEX.md`, `LICENSE`, `AUTHORS.md`, `NOTICE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` and `SECURITY.md`.

Repository-root placement may be justified by project-wide entry-point responsibilities, applicable legal or licensing requirements, repository platform conventions, established tool discovery behavior or a demonstrated need for repository-wide discoverability.

Obtain explicit maintainer approval before introducing additional repository-root documentation outside established conventions or relocating an approved repository-level document.

Document importance alone does not justify repository-root placement.

Preserve platform-required documentation, templates and supporting resources in their applicable approved locations. Verify relevant platform discovery behavior when introducing or relocating resources that depend on it.

### Document Cohesion and Organizational Evolution

Maintain documentation with clear, cohesive responsibilities and sufficient detail for its intended purpose.

Before creating a document, assess whether the proposed material belongs in an existing authoritative document or represents a distinct responsibility that justifies a separate resource.

Extend an existing document when additional material belongs within its approved responsibility and can be maintained coherently.

Consider splitting a document when distinct responsibilities, independently maintained subjects, meaningful audience needs, differing lifecycle requirements or readability concerns justify separation.

Consider consolidating documents when unnecessary fragmentation, duplicated requirements, overlapping responsibilities or competing authority impair understanding or maintenance.

Do not split or consolidate documents solely to satisfy arbitrary file-length, section-count or organizational targets.

When splitting or consolidating governing documentation, preserve applicable substantive requirements, decision rationale, authority, licensing obligations, traceability and meaningful references.

Introduce additional directories only when actual approved resources or a justified organizational boundary require them. Avoid speculative directory hierarchies, unnecessary subdivisions and documentation created solely to fill an organizational structure.

Established directories awaiting substantive resources may contain only their approved README files. Accurately describe their intended responsibilities and current resource availability without introducing placeholder requirements, unsupported claims or links to nonexistent resources.

Routine document additions, meaning-preserving editorial changes and applicable navigation maintenance within the approved organization may proceed as part of authorized work.

Obtain explicit maintainer approval for material organizational changes, including changes to principal directory responsibilities, documentation hierarchy, authoritative document placement or governing authority.

Assess affected documentation, incoming and outgoing references, navigation, contributor instructions, approved decisions and downstream work before implementing material organizational changes.

Perform authorized document relocation, splitting, consolidation and related reference reconciliation as cohesive changes. Preserve historical decision records and applicable revision-specific evidence. Do not retain competing authoritative copies or unnecessary duplicate historical copies.

## Documentation Navigation and Directory README Files

Maintain `DOC_INDEX.md` as the sole central project-wide documentation index.

The central index provides navigation to essential governing documentation, principal documentation areas, significant repository resources and appropriate audience reading paths. It must not duplicate comprehensive local inventories or introduce competing governing requirements.

Maintain `docs/README.md` as the documentation directory entry point. It describes documentation responsibilities, boundaries and local navigation and references the central documentation index.

Maintain a meaningful `README.md` in each established project-content directory.

Directory README files describe the directory's approved purpose, responsibilities, organizational boundaries and significant available resources. They provide local navigation and appropriate references to related authoritative documentation.

Use the following core sections in project-content directory README files:

- Purpose.
- Responsibilities.
- Boundaries.
- Contents.
- Related Documentation.

Additional sections may be included when justified by the directory's actual content or responsibilities. Avoid empty optional sections, unnecessary templates and duplicated governing requirements.

Include a direct reference to the central documentation index, a reference to the applicable parent directory README where relevant, and links to significant existing resources and relevant governing documentation.

Describe actual resource availability. Do not present anticipated files or implemented capabilities as existing solely because their future responsibilities are identified.

Local navigation should identify significant resources and organizational areas rather than enumerate every file.

The root project README, central documentation index and platform-specific or supporting infrastructure README files retain their distinct approved responsibilities and are not required to follow the common project-content directory README structure.

Maintain navigation incrementally as approved documentation, significant resources and organizational responsibilities evolve. Assess affected references broadly and update only those requiring reconciliation.

Follow the applicable documentation authority, referencing, maintenance and verification requirements. Documentation organization and navigation do not independently establish substantive requirements or implementation authorization.

## Document Naming and Identification

Use consistent, descriptive and stable names for documentation files and directories.

Preserve established authoritative filenames, approved repository-level filenames and applicable platform-required naming conventions.

Apply the following general naming conventions:

- Use descriptive lowercase names for documentation directories, with hyphens separating multiple words where necessary.
- Use uppercase snake case for ordinary named Markdown documents and technical specifications.
- Use the lowercase `.md` extension for Markdown documents.
- Use `README.md` for established project-content directory entry points.
- Preserve approved conventional filenames for repository-level documents, licensing resources, attribution records and platform-specific resources.

Use filenames that communicate the principal responsibility of the document. Avoid unnecessarily generic names, temporary descriptions, ambiguous abbreviations, spaces, filesystem-incompatible characters and names that differ only by capitalization within the same directory.

Use exact filename and directory-name capitalization in references.

Do not introduce arbitrary numeric ordering prefixes, development issue identifiers, collaborative decision identifiers or version suffixes into ordinary living documentation filenames.

Use document structure, indexes, directory README files and meaningful references to communicate reading order and relationships.

Specialized documentation may use different approved naming conventions where stable identification, version-specific publication, platform discovery or other demonstrated requirements justify an exception.

Use the filename pattern `ADR-#####_DESCRIPTION_HERE.md` for architectural decision records: the literal prefix `ADR-`, a five-digit decimal identifier, an underscore, a descriptive uppercase snake-case subject and the lowercase `.md` extension. Follow the applicable approved decision-record identification and lifecycle conventions.

Obtain applicable maintainer approval before establishing specialized naming conventions or materially changing approved authoritative document identities.

### Document Titles

Use concise, descriptive, human-readable document titles that communicate the principal subject and responsibility of the document.

A document title need not reproduce its filename verbatim. The title and filename must remain consistent in subject and purpose.

Use a clear primary document title for ordinary Markdown documentation. Follow the applicable Markdown heading and readability conventions.

Avoid titles based solely on development issue identifiers, temporary work assignments, revision descriptions or implementation progress.

Specialized documents may include approved identifiers or version information in their titles where appropriate to their responsibilities.

### Stable Identification and Traceability

Identify ordinary living documentation through its approved repository-relative path and descriptive title.

Use Git history and applicable revision-specific references to identify particular document revisions.

Maintain approval, implementation and verification traceability in GitHub issues, pull requests and Git history, linking governing documents from those records.

Additional document identifiers or numbering systems must serve a demonstrated purpose. Do not introduce universal document identifiers, arbitrary document numbering or separate identification registries without an approved need.

Use specialized identifiers for enduring technical decision records and other document types where established by applicable approved conventions.

Keep document identifiers distinct from development issue identifiers, issue-specific collaborative decision identifiers, software versions and technical specification versions.

Preserve established identifiers and authoritative filenames where practical. When an authorized change affects a document's identity, location or title, assess and reconcile affected references and preserve necessary historical traceability.

## Document Metadata and Version Information

Include information necessary to identify a document's purpose, responsibilities, applicable authority, scope, status and limitations.

Present this information in the document's content or an appropriate metadata structure according to its purpose. A separate administrative metadata header is not required for ordinary living documentation.

Use explicit status, applicable approval dates, version information, supersession information and other identifying details when necessary to establish authority, applicability, lifecycle state or traceability.

Maintain required licensing, copyright and attribution information in accordance with applicable governing requirements.

Do not require separate document owners, creation dates, modification dates, review dates, independent revision numbers or machine-readable metadata merely for administrative uniformity.

Use existing Git history, GitHub issue records, approved decision records and applicable release information rather than unnecessarily duplicating their responsibilities.

Specialized document types may establish additional approved metadata requirements where their responsibilities, lifecycle, compatibility obligations, platform conventions or verification needs justify them.

Structured metadata, including YAML front matter, may be used where justified by an applicable approved requirement. Its use is not a general documentation requirement.

Do not introduce a document metadata registry, separate document-control system, metadata-processing dependency or automated metadata maintenance without explicit approval.

### Document Revisions and Technical Versions

Distinguish document revisions from the versions of the software, interfaces, specifications, formats, content or distributions described by the document.

Use Git history and revision-specific references for ordinary document revision identification.

Do not introduce independent document version numbers or apply software versioning conventions to ordinary documentation revisions unless an approved requirement justifies them.

Where documentation describes a versioned technical subject, identify applicable versions and compatibility boundaries according to the governing requirements for that subject.

Maintain authoritative version information in its designated governing source. Reference that source rather than unnecessarily duplicating version declarations across documentation and navigation resources.

Documentation approval, document revision, technical specification approval, implementation, verification and software release are distinct events. Do not infer one solely from another.

Do not create duplicate versioned copies of ordinary living documentation merely to preserve historical revisions.

Separate version-specific documentation may be justified by approved release, compatibility, publication or specification requirements. Establish applicable naming, authority, maintenance and preservation conventions before introducing such documentation.

Follow approved lifecycle, supersession, reference and historical preservation requirements when maintaining or retiring version-specific information.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
