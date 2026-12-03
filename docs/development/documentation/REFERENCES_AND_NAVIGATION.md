# Documentation Standards — References and Navigation

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Documentation References and Links](#documentation-references-and-links)
  - [Repository-Relative References](#repository-relative-references)
  - [Heading and Section References](#heading-and-section-references)
  - [Living and Revision-Specific References](#living-and-revision-specific-references)
  - [Development and Decision References](#development-and-decision-references)
- [External References and Supporting Sources](#external-references-and-supporting-sources)
- [Documentation Navigation and Indexing](#documentation-navigation-and-indexing)
- [Reference Maintenance and Verification](#reference-maintenance-and-verification)

## Documentation References and Links

Use accurate, meaningful and verifiable references to establish relationships between documentation, governing requirements, approved decisions, repository resources, external specifications and supporting evidence.

Select references according to their intended purpose, authority, applicability and required traceability.

Reference applicable authoritative sources rather than unnecessarily duplicating governing requirements, technical information or development evidence.

Identify whether a referenced source establishes governing requirements, approved decisions, informative guidance, implementation evidence, verification results or historical context where that distinction affects interpretation.

Do not infer governing authority solely from the presence of a reference in an authoritative document.

### Repository-Relative References

Prefer document-relative Markdown links for living documentation and resources within the same repository.

Use exact filename and directory-name capitalization and forward slashes in repository paths.

Ensure relative references resolve to their intended destinations from the location of the referencing document.

Avoid machine-specific absolute filesystem paths, temporary locations and unnecessary branch-specific GitHub URLs when referencing living resources within the same repository.

Use standard Markdown link syntax. Inline links are preferred for ordinary references. Reference-style links may be used where they improve document readability or maintainability.

Use concise, descriptive link text that identifies the referenced resource, subject or intended destination.

Avoid ambiguous link text where the destination or purpose cannot be reasonably determined.

Raw URLs may be used when the URL itself is relevant to configuration, identification, reproduction, evidence or another applicable documentation responsibility.

Use references to actual available resources. Do not create broken links or unresolved placeholders for anticipated documents, files or capabilities.

### Heading and Section References

Use section-specific references when identifying a particular governing requirement, explanation or other relevant content within a larger document.

Use document-level references when the complete document or its general responsibilities are relevant.

Prefer meaningful and distinguishable headings that support stable navigation.

Preserve established heading identifiers and applicable references where practical.

Verify generated heading anchors according to the applicable Markdown rendering behavior. Do not assume that duplicate headings, punctuation, numbering or other formatting produce a particular anchor without appropriate verification.

Assess affected references and tables of contents when changing heading text, structure, order or numbering.

Custom anchors may be used where justified by meaningful reference-stability or specialized documentation requirements. Do not introduce separate identifiers for every documentation section solely for administrative uniformity.

### Living and Revision-Specific References

Distinguish references to current living documentation from references that identify particular historical revisions or evidence.

Use living references when directing readers to applicable current governing documentation and repository resources.

Use revision-specific references when the referenced content must identify a particular repository state, implementation, verification result or historical record.

Use Git commit identifiers and applicable permanent file or line-range references to identify exact repository revisions where necessary.

Identify applicable release versions, artifact identities and other relevant evidence boundaries when referencing version-specific resources.

A branch-specific reference identifies the content available through that branch and may change as the branch evolves. Do not represent a mutable branch reference as permanent evidence of a particular revision.

Identify the historical context of archived documentation, superseded decisions and earlier implementation when referencing them.

Preserve historical issue references, approved decision records, revision-specific evidence and previously applicable paths where they accurately identify the historical state.

Do not routinely rewrite historical references merely because current document locations or requirements have changed.

### Development and Decision References

Use applicable GitHub issue references to identify approved development scope, requirements, decisions, acceptance criteria, authorization and development evidence.

Use approved logical issue identifiers and native GitHub issue references according to their applicable identification responsibilities.

Use direct issue links where shorthand references may be ambiguous or may not resolve in the intended documentation environment.

Reference the specific approved decision record when traceability depends on an individual decision or approval rather than the general development issue.

Use complete approved ADR identifiers and applicable document links when referencing enduring architectural and significant technical decisions.

Preserve the distinction between issue-specific collaborative decision identifiers and enduring ADR identifiers.

Use direct references to applicable pull requests, commits, release records, verification results, workflow runs and other actual development evidence where necessary to substantiate implementation, integration, release or verification claims.

Identify the relevant scope, revision, artifact and conditions when those details materially affect the referenced evidence.

Do not represent a proposed change, issue status, pull request description or AI-generated execution summary as sufficient evidence of an implemented or verified outcome.

A direct reference does not independently establish that its target is immutable, current, authoritative or sufficient evidence. Apply the applicable approval, authority, historical preservation and verification requirements.

## External References and Supporting Sources

Use appropriate external specifications, technical documentation, research and informative material to support accurate project documentation and decision-making.

Prefer authoritative specifications, original sources, official technical documentation and other reliable primary material when supporting material technical requirements or factual claims.

Identify the responsibility and applicability of external sources. Distinguish adopted governing specifications from informative references, recommendations, research and illustrative examples.

External references do not independently amend approved project requirements, technical standards, supported capabilities or authorization boundaries.

Use applicable version-specific or edition-specific references when requirements, technical behavior, compatibility or historical evidence depend on a particular version or publication.

Use maintained living references when current information is appropriate to the referenced subject.

Identify applicable source titles, responsible organizations or authors, versions, editions, publication dates, retrieval dates and direct URLs when necessary to establish source identity, authority, applicability or traceability.

Do not impose a formal academic citation style, mandatory bibliography or universal reference metadata schema on ordinary project documentation.

Provide relevant source references near the material they support or in an appropriate document reference section.

Verify material external references and ensure the referenced content supports the associated claim.

Do not invent sources, publication details, quotations, specification versions, URLs or verification results.

Distinguish direct source evidence from contributor summaries, generated descriptions, interpretations and recommendations.

Preserve applicable licensing, attribution, copyright, confidentiality and information-protection requirements when referencing or incorporating external material.

Do not introduce external reference-management services, dependencies, citation infrastructure or automated reference-maintenance tooling without applicable approval.

## Documentation Navigation and Indexing

Preserve the approved layered documentation navigation model.

Maintain DOC_INDEX.md as the sole central project-wide documentation index.

Use the central documentation index to identify essential governing documentation, principal documentation areas, significant repository resources, appropriate audience reading paths and selectively identified project-wide reference entry points.

Do not duplicate comprehensive local catalogs, individual development records or substantive governing requirements in the central index.

Maintain directory README files as local organizational and navigation entry points according to their approved responsibilities and common structure.

Identify actual significant resources, applicable immediate subdirectories, relevant governing documentation, the central documentation index and the applicable parent directory README.

Maintain specialized local catalogs where established by approved documentation responsibilities, including the architectural decision record catalog.

Use direct cross-references between related authoritative documents, decisions, specifications, explanations and instructional resources where they improve understanding or establish necessary traceability.

Do not require readers to navigate through every index or directory entry point before consulting an applicable authoritative resource.

Provide audience-oriented reading paths where appropriate resources exist.

Reading paths identify useful starting points and do not independently establish governing authority, exhaustive applicable requirements or implementation authorization.

Distinguish documentation organization and anticipated responsibilities from actual available resources and implemented capabilities.

Do not create speculative indexes, duplicate navigation systems or unnecessary exhaustive file inventories.

## Reference Maintenance and Verification

Assess applicable incoming and outgoing references when documentation, requirements, decisions, repository resources, external authorities or organizational responsibilities are introduced, revised, renamed, relocated, superseded or retired.

Assess effects on central navigation, local catalogs, directory README files, document contents, section references, governing documentation, contributor instructions, approved decisions and relevant downstream work.

Update affected current references within authorized scope. Preserve valid historical references and applicable revision-specific evidence.

Perform authorized relocation, renaming, heading changes and associated reference reconciliation as cohesive changes.

Verify applicable references before claiming documentation conformity or successful maintenance.

Verify that referenced repository paths, files, directories, headings, URLs, issues, decisions, revisions, artifacts and other resources identify their intended destinations.

Assess the applicability, authority, lifecycle status, version and evidentiary relevance of material references.

Do not treat successful link resolution alone as sufficient verification of the authority, accuracy or relevance of the referenced content.

Use actual retrieved source material and evidence to substantiate material reference and verification claims.

Report unavailable references, unresolved destinations, unsupported claims, ambiguous authority and verification limitations accurately.

Where a reference is unavailable or no longer applicable, assess the effect on the associated requirement, decision, claim or evidence. Identify an appropriate replacement where available and obtain approval for material changes to governing authority or the evidence basis.

Preserve necessary historical traceability and reconcile affected current documentation through authorized work.

Do not disclose credentials, confidential reporting information, unauthorized private content or other protected material through references, attachments, embedded resource URLs or supporting evidence.

Follow applicable documentation review, maintenance, validation, issue management and information-protection requirements.

Do not introduce link-checking infrastructure, automated documentation synchronization or additional reference-management tooling without a demonstrated and approved need.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
