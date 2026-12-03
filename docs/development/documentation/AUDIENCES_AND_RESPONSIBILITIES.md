# Documentation Standards — Audiences and Responsibilities

This page is an authoritative part of [Documentation Standards](../DOCUMENTATION_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Documentation Audiences and Content Responsibilities](#documentation-audiences-and-content-responsibilities)
  - [Documentation Audiences](#documentation-audiences)
  - [Documentation Content Responsibilities](#documentation-content-responsibilities)
- [Public-Facing Documentation](#public-facing-documentation)
- [Human and AI Contributor Documentation](#human-and-ai-contributor-documentation)
- [Technical Reference and Instructional Documentation](#technical-reference-and-instructional-documentation)
- [Audience Navigation and Information Protection](#audience-navigation-and-information-protection)

## Documentation Audiences and Content Responsibilities

Identify the intended audience, principal purpose and applicable responsibilities of documentation when creating or materially revising it.

Provide information appropriate to the audience's needs, existing knowledge, intended activities and applicable responsibilities.

Use suitable technical depth, terminology, explanations, prerequisites, examples and navigation. Explain necessary concepts and assumptions without unnecessarily duplicating authoritative requirements.

Documentation may serve multiple audiences where its responsibilities and content remain coherent.

Introduce separate audience-specific documents only when meaningful differences in purpose, information needs, technical depth, maintenance responsibilities or presentation justify separation.

Do not introduce separate documentation hierarchies, duplicated governing requirements or administrative classifications solely because different audiences use the project.

All audience-specific documentation must remain consistent with applicable authoritative requirements, approved decisions and verified capability information.

### Documentation Audiences

Documentation may address the following audiences, as applicable:

| Audience | Principal documentation needs |
| --- | --- |
| Prospective users and community participants | Project purpose, development status, available capabilities, limitations, participation, assistance and communication resources. |
| Maintainers | Project governance, approved requirements and decisions, authorization, risks, development responsibilities and verification evidence. |
| Human contributors | Applicable policies, standards, requirements, technical responsibilities, development procedures and contribution expectations. |
| AI contributors | Applicable operational instructions, authoritative references, explicit requirements, constraints, authorization and verification responsibilities. |
| Game authors | Applicable authoring concepts, supported formats, authoring procedures, examples and limitations. |
| Players | Applicable usage instructions, supported interaction methods, accessibility information and troubleshooting guidance. |
| Integration developers | Supported interfaces, integration requirements, compatibility boundaries, responsibilities and limitations. |
| Technical developers | Applicable architecture, technical contracts, internal designs, implementation constraints and verification requirements. |

These audience descriptions identify potential documentation needs. They do not independently establish product requirements, approved target audiences, software components, supported capabilities or implementation commitments.

Establish audience-specific documentation and reading paths incrementally as applicable requirements, resources and capabilities are approved and become available.

### Documentation Content Responsibilities

Distinguish documentation content according to its principal responsibility.

| Content responsibility | Purpose |
| --- | --- |
| Overview | Introduce a subject, its purpose, scope, status and significant related resources. |
| Normative requirements | Establish approved obligations, constraints, interfaces, behavior or other governing requirements. |
| Reference | Provide precise, structured information for technical lookup and applicable use. |
| Tutorial | Support learning through a coherent, guided practical experience. |
| How-to guidance | Explain how to accomplish an applicable task, including necessary prerequisites, steps and expected outcomes. |
| Explanation | Describe concepts, relationships, rationale, implications and relevant trade-offs. |
| Decision documentation | Preserve significant decisions, context, rationale, alternatives, consequences and applicable supersession. |
| Planning documentation | Communicate approved development direction, anticipated work and nonbinding future considerations. |
| Development and verification records | Preserve applicable authorization, approved scope, progress, implementation references and actual verification evidence. |

These responsibilities are descriptive conventions rather than a mandatory document classification system.

A document may contain multiple complementary content types where appropriate to its principal responsibility.

Clearly distinguish normative requirements from informative reference material, explanations, examples and instructional content. A reference document may itself be authoritative when its approved responsibilities establish normative requirements.

Apply the approved documentation organization and placement conventions.

## Public-Facing Documentation

Maintain the root project README as the principal public-facing introduction to Asterweave.

Communicate the project's identity, purpose, intended value, current development status, available capabilities, material limitations and appropriate documentation and participation starting points.

Provide applicable references to contribution, community, assistance, security reporting, licensing and attribution resources.

Clearly distinguish project objectives, approved technical direction, planned capabilities, implemented behavior, verified support and released functionality.

Do not represent anticipated capabilities, illustrative possibilities or historical implementation as currently available or supported functionality.

Do not establish additional support, compatibility, release or service commitments through public-facing descriptions without applicable approval and evidence.

Keep the project introduction concise and suitable for prospective users, contributors and community participants. Reference applicable authoritative technical documentation rather than duplicating detailed requirements.

Keep transient development progress, individual issue assignments, detailed approval records and verification evidence in their designated development records.

Preserve applicable public-facing documentation boundaries established by approved project decisions. Historical development information should remain in appropriate historical references or development records rather than being introduced into the public project presentation without applicable approval.

## Human and AI Contributor Documentation

Apply the [AI Contributor Guidelines](../AI_CONTRIBUTOR_GUIDELINES.md) as the authoritative AI-specific requirements, while retaining this standard for shared documentation responsibilities. For applicable design, technical and architectural documents, maintain a final `Contributors` section with a Contributor / Type table identifying reliably known material human contributors by name (Human) and AI contributors by the approved Agent/LLM/Version format (AI). Preserve existing entries and avoid duplicates; do not fabricate historical provenance. Apply prospectively, without mandatory retrospective annotation. Contributor acknowledgment does not establish copyright ownership, approval authority or verification responsibility.

Human and AI contributors must follow the same applicable governing requirements, approved decisions, technical standards, licensing obligations, security responsibilities, authorization boundaries and verification requirements.

Maintain contributor documentation that enables responsible participation, understanding of applicable requirements, appropriate execution of authorized work and accurate reporting.

Maintain AGENTS.md as the AI contributor operational entry point and navigation resource for applicable authoritative documentation.

Keep AI operational instructions concise, explicit and consistent with governing requirements. Reference substantive authoritative standards, policies, requirements and contracts rather than unnecessarily reproducing them.

Concise restatements may be used where they provide meaningful operational benefit, provided they remain consistent with and identify the applicable governing requirements.

Do not establish separate or conflicting substantive requirements solely for AI contributors.

Use clear responsibilities, consistent terminology, stable headings, meaningful references, explicit constraints and identifiable requirement status to support both human understanding and reliable AI-assisted interpretation.

Identify relevant preconditions, assumptions, limitations, authorization boundaries and verification expectations where their omission could materially affect interpretation or execution.

Distinguish operative project instructions from quoted, illustrative, historical, externally sourced or otherwise untrusted content.

The presence of commands, executable examples or instructions in documentation does not independently establish their authority or authorize their execution.

Follow the applicable contributor policy, AI contributor instructions, security policy and issue management requirements.

Do not introduce duplicate AI-specific copies of authoritative documentation, an independent AI documentation hierarchy or additional AI documentation tooling without a demonstrated and approved need.

## Technical Reference and Instructional Documentation

Maintain normative technical documentation with sufficient precision and completeness to support its approved responsibilities, implementation, review and verification.

Address applicable technical obligations, constraints, interfaces, behavior, data requirements, compatibility boundaries, security responsibilities, failure behavior and other necessary technical information according to the approved subject and scope.

These documentation expectations do not independently establish specific technical obligations, architectural designs or document templates.

Clearly distinguish supported public interfaces and integration requirements from internal implementation details, proposed interfaces and illustrative designs.

Documented internal implementation details do not independently establish supported public interfaces or consumer compatibility commitments.

Maintain technical reference material consistent with applicable authoritative specifications and supported capabilities. Identify governing references and relevant applicability or version limitations.

Maintain tutorials and practical guidance according to their intended audience and task.

Identify the intended learning or task outcome, applicable prerequisites, necessary context, meaningful steps and expected results where relevant.

Provide sufficient explanation to support successful use without unnecessarily requiring knowledge of unrelated implementation details.

Use tutorials, guides, examples and samples to explain approved processes and supported capabilities.

Clearly identify proposed workflows, hypothetical examples, incomplete functionality and other limitations where such material is appropriate.

Do not represent a proposed workflow, illustrative example or sample as verified supported behavior solely because it is documented.

Maintain sample-specific instructions alongside applicable demonstration resources where appropriate. Reference general instructional documentation and authoritative requirements rather than duplicating them.

Verify applicable technical references, commands, examples, prerequisites and expected outcomes according to the governing documentation, coding, testing and verification requirements.

## Audience Navigation and Information Protection

Provide suitable audience-oriented reading paths and navigation through the central documentation index, directory README files and related documentation references.

Introduce reading paths when corresponding resources are available and useful. Do not create broken links or placeholder documentation solely to establish an anticipated audience path.

Reading paths identify useful starting points. Contributors must still consult all authoritative requirements applicable to their work.

Audience designations describe intended readers and content responsibilities. They do not establish permissions, access restrictions or confidentiality.

Treat documentation in the public repository as public information regardless of its intended audience or directory location.

Protect credentials, confidential vulnerability information, confidential conduct information, unauthorized private content and other sensitive material according to applicable security, community and contributor policies.

Keep confidential records within appropriately authorized communication, reporting, investigation and evidence-handling mechanisms.

Do not reproduce protected information in public documentation or evidence merely to provide completeness, traceability or audience-specific context.

Apply appropriate authorization, licensing, attribution, accessibility, information-protection and verification requirements when creating, maintaining or distributing documentation for any audience.

## Related Documentation

- [Authoritative entry point](../DOCUMENTATION_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
