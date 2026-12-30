# Documentation Standards — Decisions and Capability Status

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Technical Decision Documentation](#technical-decision-documentation)
  - [ADR Identification and Naming](#adr-identification-and-naming)
  - [ADR Status and Approval](#adr-status-and-approval)
  - [ADR Content](#adr-content)
  - [Decision Relationships, Supersession and Maintenance](#decision-relationships-supersession-and-maintenance)
  - [ADR Catalog and Navigation](#adr-catalog-and-navigation)
  - [Illustrative ADR Structure](#illustrative-adr-structure)
- [Requirement, Capability and Compatibility Status](#requirement-capability-and-compatibility-status)
  - [Requirement Approval and Development Planning](#requirement-approval-and-development-planning)
  - [Implementation Status](#implementation-status)
  - [Verification Status and Evidence](#verification-status-and-evidence)
  - [Integration, Release and Availability](#integration-release-and-availability)
  - [Compatibility and Support](#compatibility-and-support)
  - [Deprecation, Supersession, Retirement and Historical Information](#deprecation-supersession-retirement-and-historical-information)
  - [Accurate Status Communication and Maintenance](#accurate-status-communication-and-maintenance)

## Technical Decision Documentation

Maintain enduring Architectural Decision Records (ADRs) for approved architectural and significant technical decisions that establish or materially affect the project's enduring technical direction.

Use ADRs where preserving the decision, context, considered alternatives, rationale, consequences and relationships provides meaningful value to future development, maintenance and technical understanding.

Evaluate ADR applicability according to the significance and enduring consequences of the decision. Applicable subjects may include architectural principles, structural and component boundaries, significant interface decisions, technology and dependency strategies, portability, interoperability, security architecture, cross-cutting technical patterns and other significant technical trade-offs.

Do not create an ADR solely because a decision concerns technical work. Routine implementation choices, editorial corrections, ordinary defect corrections, development scheduling and operational progress do not ordinarily require enduring decision records.

Maintain one principal cohesive decision per ADR. Closely related provisions may be documented together when they share meaningful context, rationale and consequences.

GitHub Issues remain the authoritative development backlog and record of issue-specific requirements, approval, authorization, scope, acceptance criteria and implementation evidence.

Obtain explicit maintainer approval for significant technical decisions according to applicable contributor and issue management requirements. Record and independently verify approved decisions in the applicable issue.

Establish corresponding ADRs through authorized repository documentation work. Preserve approval traceability and consolidate enduring decision information without unnecessarily reproducing complete issue discussions or development records.

A Proposed ADR may be maintained where an approved need justifies documenting a proposal before its acceptance. Clearly identify its nonbinding status.

An ADR records a significant decision and its applicable constraints and rationale. It does not replace current authoritative requirements, technical contracts, implementation authorization or verification evidence.

Maintain affected authoritative requirements, architecture documentation, technical specifications and standards in accordance with approved decisions and explicit supersession.

### ADR Identification and Naming

Maintain ADRs in the approved architectural decision records directory at `docs/architecture/decisions/`.

Use repository-wide sequential identifiers consisting of the literal prefix `ADR-` followed by a five-digit decimal number.

Begin the current ADR sequence at `ADR-00001`. Do not allocate `ADR-00000`.

Use the filename convention `ADR-#####_DESCRIPTION_HERE.md`, consisting of the ADR identifier, an underscore, a descriptive uppercase snake-case subject and the lowercase `.md` extension.

Use the document title format `ADR-##### — Descriptive Decision Title`.

Preserve the identifier and filename as stable references to the decision. Use the complete ADR identifier when referring to the decision.

Before allocating an identifier, inspect the existing ADR catalog, integrated records and applicable active development work for existing allocations or conflicts.

Allocate the next unused sequential identifier and record the allocation in the applicable issue.

Do not reuse previously allocated identifiers or renumber existing decisions to eliminate gaps. Resolve conflicting allocations before integration while preserving established published and integrated identities.

Do not establish separate category-specific ADR sequences or introduce an identifier registry or automated allocation mechanism without applicable approval.

Historical decision identifiers and numbering do not establish the current ADR sequence. Treat historical decisions as reference material unless their substantive requirements are independently approved for the current project.

### ADR Status and Approval

Identify the applicable decision lifecycle status in each ADR.

Use the following statuses:

| Status | Meaning |
| --- | --- |
| Proposed | A decision under consideration that has not been approved as a governing decision. |
| Accepted | A decision explicitly approved by the maintainer and currently applicable within its approved scope. |
| Partially Superseded | An accepted decision for which identified provisions have been explicitly replaced while remaining provisions continue to apply. |
| Superseded | A previously accepted decision fully replaced by one or more approved decisions. |
| Retired | A previously accepted decision explicitly withdrawn from applicability without a governing replacement. |
| Rejected | A proposed decision explicitly not accepted. |
| Withdrawn | A proposed decision withdrawn from consideration without acceptance. |

A deferred proposal remains Proposed unless another applicable lifecycle disposition is approved.

Record applicable approval dates using the `YYYY-MM-DD` format; retain the authoritative approval or disposition record in GitHub Issues rather than embedding individual issue references in the ADR.

Obtain applicable approval for material decision lifecycle changes. Preserve their rationale, conditions, effective scope and traceability.

Decision lifecycle status does not establish implementation, verification, compatibility, release or development issue completion status.

Do not represent a proposed decision as approved or an accepted decision as implemented or verified solely because it is documented.

### ADR Content

Use a concise, structured record appropriate to the significance and complexity of the decision.

Include the following principal content:

- The stable ADR identifier and descriptive title.
- Applicable decision lifecycle status.
- Approval date when applicable; approval and disposition evidence remains in the applicable development record.
- Context, including the problem, relevant circumstances, decision scope, requirements, constraints, assumptions and decision drivers.
- The decision, including the selected outcome and its applicable obligations, responsibilities, conditions and boundaries.
- Alternatives considered, including their principal trade-offs, risks, advantages and disadvantages.
- Rationale explaining why the selected decision was approved.
- Consequences, including material positive and negative implications, limitations, risks, dependencies and affected responsibilities.
- References to applicable related decisions and authoritative documentation.
- Supersession or other lifecycle information where applicable.

Use meaningful section headings and the approved Markdown, naming, metadata and readability conventions.

Prefer concise decision records over comprehensive design specifications or implementation journals.

Use references to applicable authoritative requirements, contracts, architecture documents and related enduring decisions rather than unnecessarily duplicating their contents.

Include additional sections where the complexity or responsibilities of the decision justify them. Do not impose formal scoring matrices, separate decision owners, administrative review schedules or other unnecessary metadata.

Keep transient development progress, branch assignments, pull request operations, test execution reports and completion evidence in their designated development records.

### Decision Relationships, Supersession and Maintenance

Identify meaningful relationships between ADRs and their applicable requirements, architecture documentation, standards and technical contracts.

Distinguish elaboration, dependency and other related decisions from explicit partial or full supersession.

A related or subsequent decision does not supersede an existing decision solely because of its subject, date, identifier or document location.

Obtain explicit approval for material changes to accepted decisions and their applicable requirements.

Establish a new enduring decision record when a material replacement warrants an ADR. Identify the affected previous decisions and precisely describe the provisions being replaced.

Maintain applicable supersession references between the previous and replacement decisions.

Use Partially Superseded when identified provisions are replaced while other approved provisions remain applicable. Identify the replaced provisions and remaining applicable scope.

Use Superseded when the previous decision is fully replaced. Use Retired when its applicability is explicitly withdrawn without a governing replacement.

Preserve the original substantive decision, context, considered alternatives, rationale and consequences as historical information.

Do not silently rewrite an accepted ADR to represent a subsequent decision as its original outcome.

Meaning-preserving editorial corrections, reference repairs and clearly identified additions concerning subsequent decisions or evidence may be made within authorized maintenance.

Record applicable lifecycle changes, approval dates, effective boundaries and material subsequent information without obscuring the original decision.

Preserve allocated identifiers, historical records and applicable approval evidence, subject to governing security, confidentiality and information-protection requirements.

Reconcile affected authoritative documentation, references and downstream work through applicable approval and implementation processes.

Identify material discrepancies between approved decisions, authoritative documentation and observed implementation. Follow applicable authority, conflict-resolution and verification requirements.

### ADR Catalog and Navigation

Maintain the architectural decision records directory README as the local ADR catalog and navigation resource.

Identify integrated ADRs by their stable identifiers, descriptive titles and applicable lifecycle statuses.

Maintain the catalog in ascending numerical identifier order with links to actual decision records.

Identify applicable supersession relationships where they provide meaningful navigation or clarify decision applicability.

Preserve catalog references to integrated historical, rejected, withdrawn, retired and superseded decision records where applicable.

Do not duplicate complete decision rationale, transient development progress, governing technical requirements or unrelated specification version information in the catalog.

Maintain central documentation navigation to the ADR directory and use selective cross-references from applicable authoritative requirements, architecture documentation, technical contracts and development standards.

When adding or maintaining ADRs, assess and reconcile applicable catalog entries, decision relationships, governing documentation, issue references and downstream requirements.

Verify ADR identifiers, filenames, content, lifecycle status, approval dates, supersession relationships, affected documentation and catalog consistency under applicable documentation validation requirements.

Do not introduce ADR-generation tooling, automated numbering, an independent decision governance system or additional organizational structures without applicable approval.

### Illustrative ADR Structure

The following illustrates the general ADR content structure. It does not establish an actual architectural decision or allocate an ADR identifier.

```markdown
# ADR-##### — Descriptive Decision Title

**Status:** Applicable decision status

**Approval Date:** YYYY-MM-DD, when applicable

## Context

Describe the problem, circumstances, relevant requirements, constraints, assumptions and decision drivers.

Identify the scope of the decision and any material boundaries.

## Decision

State the selected decision clearly.

Identify applicable requirements, conditions, constraints and responsibilities established by the decision.

Distinguish approved commitments from unresolved details or future decisions.

## Alternatives Considered

Describe the meaningful alternatives evaluated.

Identify their principal advantages, disadvantages, risks and trade-offs.

## Rationale

Explain why the selected alternative was approved.

Relate the reasoning to the applicable requirements, constraints and decision drivers.

## Consequences

Describe the significant positive and negative consequences of the decision.

Identify applicable risks, limitations, obligations, dependencies, affected documentation and necessary downstream considerations.

## Related Decisions and Documentation

Reference applicable approved decisions, requirements, architecture documentation, technical contracts and other governing resources.

Identify whether related decisions are elaborated, constrained, partially superseded or fully superseded, where applicable.

## Supersession and Lifecycle Information

Include this section when applicable.

Identify the approved lifecycle change, its effective scope, the replacement decision where applicable, the approval evidence in the development record and any remaining applicable provisions.

Preserve the historical decision and rationale.
```

## Requirement, Capability and Compatibility Status

Accurately identify the status, applicability, maturity and limitations of requirements, decisions, capabilities, implementation, verification and released functionality.

Distinguish requirement approval, development planning, implementation, verification, release availability, compatibility, support and lifecycle disposition.

These distinctions describe different aspects of a requirement or capability. Do not treat them as interchangeable or impose a single universal capability lifecycle.

Identify the applicable status information necessary for the document's purpose, audience, authority and responsibilities. A formal status field or comprehensive status matrix is not required for every document or capability.

Use terminology consistently and qualify claims according to their applicable scope, version, revision, environment, conditions and available evidence.

Do not infer approval, implementation, verification, release, support or authorization solely from the existence of another status.

### Requirement Approval and Development Planning

Distinguish aspirations, potential future considerations, proposals and approved requirements.

Use the following terminology according to its applicable meaning:

| Term | Meaning |
| --- | --- |
| Aspiration | A desired direction or outcome that does not independently establish an approved requirement. |
| Future consideration | A nonbinding idea or potential development opportunity. |
| Proposed | Under consideration but not approved as a governing requirement. |
| Approved | Explicitly approved by the maintainer within an identifiable scope and applicable conditions. |
| Planned | Identified for future development within approved scope or planning direction. |
| Deferred | Postponed or excluded from the currently applicable development scope. |
| In development | Undergoing authorized implementation or other identified development activities. |

An approved project objective does not independently establish all technical requirements, capabilities or commitments necessary to achieve it.

Clearly identify unapproved proposals, tentative planning information, unresolved decisions and nonbinding future considerations.

Do not represent proposed or anticipated functionality as an approved requirement or committed deliverable without applicable approval.

Planning, issue acceptance, assignment, activation and requirement approval do not independently authorize implementation.

Use Accepted and other applicable lifecycle terminology for architectural decision records in accordance with the approved decision-record conventions.

Preserve the approved issue classifications, dispositions, native statuses and workflow requirements established in Issue Management.

### Implementation Status

Describe implementation according to the actual functionality present in the applicable source, configuration, artifact or other implementation.

Use the following descriptive terms where appropriate:

| Term | Meaning |
| --- | --- |
| Not implemented | Applicable functionality has not been established in the identified implementation. |
| Partially implemented | Some applicable functionality exists, but material implementation requirements remain incomplete. |
| Implemented | The identified functionality exists in the applicable implementation or artifact. |

State that implementation status is unknown or not established when available evidence is insufficient to determine it.

Identify the scope of implementation claims and material incomplete requirements, known deviations or limitations.

Do not represent an entire capability as implemented solely because one component, operation or supporting mechanism exists.

The presence of a filename, declaration, interface, placeholder, source reference, proposed change or design document does not independently establish implementation of the associated functionality.

Identify applicable implementation revisions or artifacts where necessary to avoid ambiguity.

Distinguish implementation from conformity with approved requirements, integration into the designated target, successful verification and release availability.

### Verification Status and Evidence

Describe verified behavior only when sufficient applicable evidence establishes successful verification.

Use the following descriptive terms where appropriate:

| Term | Meaning |
| --- | --- |
| Not verified | Sufficient applicable verification evidence is not established. |
| Partially verified | Some applicable behavior or requirements have been verified, but material verification remains incomplete. |
| Verified | Sufficient evidence establishes successful verification within an identifiable scope and applicable conditions. |
| Verification invalidated | Previously applicable evidence no longer establishes the relevant verification claim. |

These descriptive terms do not replace the authoritative verification result classifications established in Issue Management.

Use Passed, Failed, Incomplete, Not performed and Not applicable according to their approved meanings when reporting individual verification results.

Disclose applicable failed, incomplete and unperformed verification. Do not conceal unsuccessful checks or material unresolved requirements through generalized capability descriptions.

Identify the applicable subject, revision or artifact, verification scope, relevant environment and conditions, actual results, supporting evidence and material limitations where necessary to substantiate verification claims.

Reference existing authoritative development and verification records rather than unnecessarily reproducing detailed execution evidence.

Approved requirements, implementation presence, contributor statements, AI-generated summaries, expected outcomes and illustrative examples do not independently establish successful verification.

A successful verification result establishes only what was examined under its applicable scope and conditions. Do not infer broader capability, compatibility, security or release claims without sufficient supporting evidence.

Assess the continuing applicability of earlier verification evidence when relevant requirements, implementation, configuration or execution conditions change.

Identify invalidated or insufficient evidence and reconcile affected verification claims through authorized work.

Do not represent an approved exception, deferred check, incomplete verification or unperformed check as successful verification.

Maintain the applicable exception, limitations, acceptance tracking and follow-up conditions in accordance with Issue Management and approved decision records.

### Integration, Release and Availability

Distinguish implementation in a development revision from integration into an approved target and availability through a published software release.

Use Integrated or equivalent terminology when applicable changes have been incorporated into the identified target branch or artifact.

Use Unreleased when functionality has not been made available through an applicable approved software release.

Use Released when functionality is included in an identifiable, approved published software release.

Use Pre-release only when the applicable release has been explicitly designated as such. Identify its material limitations and applicable support commitments.

Identify relevant release versions, artifacts, applicability and availability where necessary for accurate interpretation.

Repository access, source availability, a Git tag, a generated artifact or pull request integration does not independently establish official release availability.

A published release does not independently establish unrestricted functionality, compatibility, security maintenance or other support commitments.

Follow applicable approved release, distribution, versioning and support requirements when those requirements are established.

These documentation conventions do not establish a release workflow, software versioning policy, distribution mechanism or release authorization.

### Compatibility and Support

Follow the compatibility classifications and verification requirements established in the Programming Language and Runtime Standards.

Use Officially supported, Potentially compatible and Incompatible according to their approved governing meanings.

When sufficient evidence is unavailable to assess compatibility, explicitly identify that limitation. Do not infer compatibility or incompatibility solely from the absence of verification.

Distinguish approved technology and runtime requirements from verified compatibility with particular execution environments, devices, platforms and distributions.

Identify applicable language features, execution requirements, supported interfaces, version boundaries, configuration requirements and other material compatibility conditions according to governing requirements.

Use appropriate evidence for browser, device, offline, source, packaged distribution and other applicable compatibility claims.

Published language specifications, runtime documentation and external compatibility datasets may inform compatibility assessment. They do not independently establish verified compatibility of Asterweave or its distributions.

Verification in one development or application environment does not independently establish compatibility in another environment.

Distinguish supported public interfaces from internal implementation details, experimental interfaces, proposed functionality and illustrative examples.

Maintain public interface and compatibility claims in accordance with applicable approved technical contracts and supporting verification evidence.

Distinguish execution compatibility, product capability support, security maintenance, community assistance and other support commitments.

Follow the Security Policy for security support commitments and the Contributor Policy for applicable assistance and participation expectations.

Do not introduce or imply unsupported maintenance periods, service commitments, compatibility guarantees or support obligations.

### Deprecation, Supersession, Retirement and Historical Information

Use lifecycle terminology according to its applicable subject and approved disposition.

| Term | Meaning |
| --- | --- |
| Superseded | An approved requirement or decision has been explicitly replaced by a subsequent approved requirement or decision. |
| Deprecated | A previously available capability or interface has been explicitly designated as discouraged for continued or new use, subject to its approved disposition. |
| Retired | A requirement, decision, document or capability has been explicitly withdrawn from its former applicability. |
| Removed | Functionality is no longer present in the identified implementation or release. |
| Unsupported | Applicable official support or maintenance commitments do not exist or no longer apply. |
| Historical | Information is retained for reference or traceability rather than represented as current governing material. |

Identify applicable partial supersession and remaining governing provisions.

Preserve the distinction between lifecycle decisions and their actual implementation.

Deprecation does not independently establish removal or withdrawal of support. Supersession or retirement does not independently establish that affected implementation has been changed or removed.

Identify applicable effective versions, transition conditions, replacements, migration guidance, remaining support and limitations where established by approved requirements.

Do not establish deprecation periods, migration commitments, support durations or removal schedules without applicable approval.

Maintain historical and superseded information according to approved preservation, authority and reference requirements.

Do not represent archived implementation, historical decisions or superseded requirements as current approved capabilities or governing requirements.

### Accurate Status Communication and Maintenance

Use status descriptions appropriate to the intended audience and document responsibility.

Public-facing documentation and instructional guidance must accurately identify currently available capabilities, approved direction, material limitations and applicable release and support information.

Normative documentation must distinguish required behavior from actual implementation and verification.

Decision records must distinguish decision lifecycle status from implementation, verification, integration and release status.

Planning documentation must distinguish approved development direction from proposals and nonbinding future considerations.

Maintain authoritative requirements, technical specifications, status information and supporting evidence in their applicable governing locations.

Reference authoritative status information and evidence rather than introducing unnecessary duplicate capability inventories, status registries or independently maintained version declarations.

Do not introduce a separate capability lifecycle workflow, tracking system or status-management infrastructure without a demonstrated and approved need.

Assess affected status descriptions, guidance, requirements, references and public claims when approved requirements, implementation, verification, compatibility, releases or support commitments materially change.

Update affected documentation through applicable authorized maintenance and verification processes.

Disclose known temporary discrepancies and material limitations. Do not silently resolve conflicting status claims by changing governing requirements or overstating available evidence.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
