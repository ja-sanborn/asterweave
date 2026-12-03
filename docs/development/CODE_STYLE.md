# Coding Standards

This established entry point and the linked authoritative subject pages together constitute the Coding Standards. Use [the local subject index](coding/README.md) or the contents below for targeted retrieval. Moved requirements have one authoritative home; the retained headings and compact historical anchor links below direct earlier references to their current locations. They are navigation signposts, not duplicate requirements.

## Contents

- [Purpose and Scope](#purpose-and-scope)
- [Source Organization and Resource Placement](coding/ORGANIZATION_AND_NAMING.md#source-organization-and-resource-placement)
- [Source Formatting and Readability](coding/FORMATTING.md#source-formatting-and-readability)
- [Identifier Naming](coding/ORGANIZATION_AND_NAMING.md#identifier-naming)
- [JavaScript Language Conventions](coding/JAVASCRIPT.md#javascript-language-conventions)
- [Modules and Encapsulation](coding/MODULES_AND_ENCAPSULATION.md#modules-and-encapsulation)
- [Source Documentation and Commenting](coding/SOURCE_DOCUMENTATION.md#source-documentation-and-commenting)
- [Source Licensing and Attribution](coding/LICENSING_AND_ATTRIBUTION.md#source-licensing-and-attribution)
- [General Code Quality and Maintainability](coding/CODE_QUALITY.md#general-code-quality-and-maintainability)
- [Defensive Coding and Security](coding/DEFENSIVE_CODING.md#defensive-coding-and-security)
- [Supporting Format Conventions](coding/SUPPORTING_FORMATS.md#supporting-format-conventions)
- [Editor-Independent Formatting Configuration](coding/FORMATTING.md#editor-independent-formatting-configuration)
- [Human and AI Coding Accountability](coding/REVIEW_AND_ACCOUNTABILITY.md#human-and-ai-coding-accountability)
- [Coding Standards Maintenance, Review and Exceptions](coding/REVIEW_AND_ACCOUNTABILITY.md#coding-standards-maintenance-review-and-exceptions)
- [Illustrative Examples](#illustrative-examples)
- [Technical References](#technical-references)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Purpose and Scope

These Coding Standards establish the authoritative project-wide requirements and recommended practices for writing, organizing, formatting, documenting, reviewing and maintaining source code and applicable supporting implementation resources within the Asterweave project.

The standards promote correctness, readability, consistency, maintainability, portability, security and effective collaboration among human and AI contributors.

Apply these standards to applicable first-party resources, including:

- Engine source code.
- Creator source code.
- Official host implementations.
- Other approved first-party product components.
- Test implementations and supporting source resources.
- Sample and demonstration source code.
- Development utilities and infrastructure source code.
- Applicable supporting markup, styling, data and configuration resources.

Apply requirements according to the resource's purpose, format, execution environment and approved responsibilities.

The identification of components, resource categories and execution environments in these standards does not establish corresponding architectural decisions, implementation commitments, supported capabilities or development authorization.

Independent games, applications, integrations and other externally maintained resources are not required to adopt Asterweave's internal coding conventions solely because they use, modify or integrate Asterweave. Applicable licensing obligations and approved integration contracts remain independent of these coding conventions.

Material proposed for inclusion in the canonical Asterweave project must satisfy applicable project requirements and contribution evaluation procedures.

### Coding Standards Authority and Responsibilities

Maintain this document as the authoritative reference for Asterweave's approved coding conventions, including:

- General source organization and naming.
- Source formatting and readability.
- Identifier naming and language usage.
- Module-level coding practices and encapsulation.
- Source documentation and commenting.
- Source file licensing and attribution conventions.
- General code quality and maintainability.
- Defensive coding practices.
- Applicable supporting-format conventions.
- Editor-independent formatting configuration.
- Coding accountability, review and maintenance.

Maintain substantive requirements in their respective authoritative documents.

Reference related governing requirements rather than unnecessarily duplicating their contents.

Coding conventions must remain consistent with applicable approved technical, architectural, behavioral, licensing, security, documentation, contribution and development requirements.

Human and AI contributors must follow the same applicable coding requirements and recommended practices.

Contributors are responsible for identifying applicable standards, evaluating their work for conformity, reporting material discrepancies and obtaining applicable approval for changes or exceptions.

The maintainer retains authority over significant coding standards decisions, amendments, exceptions and final contribution acceptance, in accordance with the applicable contributor and issue management requirements.

### Relationships with Other Governing Requirements

Apply the following governing relationships according to their approved subject, scope and responsibilities.

| Governing source | Applicable responsibility |
|---|---|
| Project license and applicable licensing notices | Licensing obligations, copyright and attribution. |
| Contributor Policy | Contributor responsibilities, accountability and maintainer authority. |
| Code of Conduct | Community participation, conduct and confidentiality. |
| Security Policy | Security responsibilities, information protection and applicable incident procedures. |
| Programming Language and Runtime Standards | Programming languages, runtime environments, portability, compatibility, runtime validation and dependencies. |
| Documentation Standards | Documentation authority, organization, naming, presentation, decision records, references, accountability, maintenance and verification. |
| Coding Standards | Source coding, organization, naming, formatting, documentation and maintainability conventions. |
| Issue Management and Definition of Done | Development authorization, scope, workflow, evidence and completion requirements. |
| Approved product requirements | Product objectives, capabilities, constraints and required outcomes. |
| Approved architecture documentation | Architectural principles, component responsibilities, system boundaries and technical designs. |
| Approved technical contracts | Normative interfaces, data formats, behavior, invariants and technical obligations. |
| [Testing Standards](TESTING_STANDARDS.md) and [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) | Authoritative testing-specific practices, verification requirements, test resource conventions, execution, evidence, accountability and maintenance requirements. |
| Approved development infrastructure standards | Development environment, tooling and applicable automation requirements. |
| Enduring decision records | Significant approved technical decisions, constraints, rationale, consequences and supersession. |
| GitHub Issues and approved issue records | Approved work scope, acceptance criteria, issue-specific decisions, authorization and development evidence. |
| AI contributor instructions | Operational instructions and authoritative references for AI contributors. |

The responsibilities of future governing resources apply when the corresponding requirements and resources have been approved and established.

Do not interpret the identification of a future governing resource as establishing its substantive requirements.

Maintain source documentation in accordance with these Coding Standards and applicable Documentation Standards.

The Coding Standards govern documentation embedded in or directly associated with source code, including source comments, documented declarations and source-level technical descriptions. The Documentation Standards govern project documentation organization, authority, presentation and applicable documentation lifecycle requirements.

Apply both standards where their responsibilities intersect.

Editor-independent formatting configuration expresses applicable approved formatting requirements within the capabilities of the configuration mechanism. Configuration does not independently establish new coding requirements or override authoritative standards.

Testing-specific requirements are governed by the [Testing Standards](TESTING_STANDARDS.md) and [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). Development tooling configuration and automated quality enforcement remain governed by their respective approved standards.

### Authority, Precedence and Conflict Resolution

Apply the [authority, precedence and conflict resolution requirements](DOCUMENTATION_STANDARDS.md#authority-precedence-and-conflict-resolution) in the Documentation Standards according to the subject and scope of applicable approved requirements.

Do not infer precedence solely from a document's filename, location, revision date, publication date, author or presentation.

The project license and other applicable obligations remain binding. Coding standards, configuration, issue decisions and maintainer approval cannot waive obligations outside the maintainer's authority.

Coding conventions do not supersede applicable approved programming language, runtime, security, architectural or technical contract requirements.

Approved architectural requirements and technical contracts do not independently amend general coding conventions merely because their implementation requires source code.

Respect explicitly approved supersession, applicable approved amendments and authorized exceptions.

An explicitly approved decision may establish or amend a coding requirement before the corresponding authoritative document or configuration is updated. Preserve traceability, identify the discrepancy and reconcile affected resources through authorized work.

Do not treat an ordinary issue, proposed implementation, external recommendation, existing source pattern or configuration setting as an implicit amendment to an approved standard.

Existing implementation, configuration and verification results provide evidence of actual state or behavior. Their existence does not independently establish conformity or amend governing requirements.

When requirements appear ambiguous or conflicting, or when existing source code materially differs from applicable approved requirements:

- Identify the governing requirements and affected resources.
- Determine whether an explicitly approved amendment, superseding decision or applicable exception resolves the discrepancy.
- Assess applicable risks, requirements, scope, dependencies and verification obligations.
- Raise unresolved material discrepancies for maintainer resolution before proceeding with affected work.
- Record approved resolutions and reconcile affected resources through applicable authorization and verification procedures.

Unrelated authorized work may proceed where it does not depend on the unresolved requirement or compromise project integrity.

Preserve historical and superseded information where required for traceability. Do not automatically adopt historical source conventions, architectural requirements, technical contracts, tooling or implementation decisions.

### Requirement Terminology

Apply the authoritative [requirement terminology](DOCUMENTATION_STANDARDS.md#requirement-terminology) in the Documentation Standards, including mandatory requirements, prohibitions, recommendations, permitted choices and capability distinctions.

Prefer lowercase requirement terminology in ordinary coding standards documentation.

Use ordinary imperative wording where it clearly establishes an applicable requirement.

Distinguish mandatory requirements, recommended practices, permitted choices, informative guidance and illustrative examples.

A permitted choice does not independently establish an implemented capability or authorize a significant technical or architectural decision.

Recommended practices permit appropriate engineering judgment within approved requirements. Material deviations require justification in the applicable development or review context.

Deviations from mandatory requirements require an applicable approved exception or amendment. Contributors must not independently reinterpret mandatory requirements as preferences.

Follow applicable maintainer authorization, contributor autonomy, review and exception requirements.

### External References and Illustrative Examples

Use applicable authoritative technical specifications and reliable technical references to support the establishment, interpretation and maintenance of coding standards.

Distinguish binding technical specifications and approved project requirements from informative external style guides, recommendations and examples.

External style guides do not independently establish Asterweave coding requirements.

Adopt external conventions only through applicable project approval procedures.

Maintain illustrative examples consistent with approved language, runtime, coding, licensing, security and documentation requirements.

Examples explain applicable coding conventions and do not independently establish product requirements, architectural decisions, public interfaces, technical contracts or implemented capabilities.

Clearly identify pseudocode, illustrative interfaces, abbreviated representations and other examples whose limitations materially affect interpretation.

Verify material technical claims and examples according to applicable standards and their intended purpose.

### Coding Standards Boundaries

Establish coding practices according to approved programming languages, runtime requirements and applicable technical decisions.

Do not use these standards to introduce unapproved programming languages, runtime products, dependencies, frameworks, product capabilities, architectural requirements, subsystem designs or technical contracts.

General coding practices may establish expectations for readability, cohesion, encapsulation, clarity, correctness, resource ownership and maintainability without requiring a particular product architecture or mandatory design pattern.

Do not establish testing frameworks, detailed testing standards, package management procedures, editor-specific configuration, automated linting, automated formatting or continuous integration infrastructure through these standards without applicable separate approval.

Extend coding conventions incrementally as relevant language, runtime, architecture, technical, testing and development infrastructure decisions are approved.

Approval of these Coding Standards or an individual coding standards decision does not independently authorize implementation, repository changes, pull request creation, merge or issue closure.

Follow applicable approved scope, authorization, implementation and verification requirements.

## Source Organization and Resource Placement

[Read the authoritative source organization and resource placement requirements](coding/ORGANIZATION_AND_NAMING.md#source-organization-and-resource-placement).

- <a name="source-directory-naming"></a>[Source Directory Naming](coding/ORGANIZATION_AND_NAMING.md#source-directory-naming)
- <a name="javascript-file-naming"></a>[JavaScript File Naming](coding/ORGANIZATION_AND_NAMING.md#javascript-file-naming)
- <a name="supporting-resource-naming"></a>[Supporting Resource Naming](coding/ORGANIZATION_AND_NAMING.md#supporting-resource-naming)
- <a name="file-and-module-cohesion"></a>[File and Module Cohesion](coding/ORGANIZATION_AND_NAMING.md#file-and-module-cohesion)
- <a name="path-consistency-and-resource-references"></a>[Path Consistency and Resource References](coding/ORGANIZATION_AND_NAMING.md#path-consistency-and-resource-references)
- <a name="source-organization-maintenance"></a>[Source Organization Maintenance](coding/ORGANIZATION_AND_NAMING.md#source-organization-maintenance)

## Source Formatting and Readability

[Read the authoritative source formatting and readability requirements](coding/FORMATTING.md#source-formatting-and-readability).

- <a name="encoding-and-line-endings"></a>[Encoding and Line Endings](coding/FORMATTING.md#encoding-and-line-endings)
- <a name="indentation-and-whitespace"></a>[Indentation and Whitespace](coding/FORMATTING.md#indentation-and-whitespace)
- <a name="line-length-and-wrapping"></a>[Line Length and Wrapping](coding/FORMATTING.md#line-length-and-wrapping)
- <a name="blocks-and-brace-placement"></a>[Blocks and Brace Placement](coding/FORMATTING.md#blocks-and-brace-placement)
- <a name="statements-and-semicolons"></a>[Statements and Semicolons](coding/FORMATTING.md#statements-and-semicolons)
- <a name="string-formatting-and-quotation-marks"></a>[String Formatting and Quotation Marks](coding/FORMATTING.md#string-formatting-and-quotation-marks)
- <a name="collection-and-list-formatting"></a>[Collection and List Formatting](coding/FORMATTING.md#collection-and-list-formatting)
- <a name="operator-expression-and-declaration-spacing"></a>[Operator, Expression and Declaration Spacing](coding/FORMATTING.md#operator-expression-and-declaration-spacing)
- <a name="logical-separation-and-readability"></a>[Logical Separation and Readability](coding/FORMATTING.md#logical-separation-and-readability)
- <a name="formatting-exceptions-and-preservation"></a>[Formatting Exceptions and Preservation](coding/FORMATTING.md#formatting-exceptions-and-preservation)
- <a name="formatting-configuration-and-verification"></a>[Formatting Configuration and Verification](coding/FORMATTING.md#formatting-configuration-and-verification)

## Identifier Naming

[Read the authoritative identifier naming requirements](coding/ORGANIZATION_AND_NAMING.md#identifier-naming).

- <a name="javascript-identifier-capitalization"></a>[JavaScript Identifier Capitalization](coding/ORGANIZATION_AND_NAMING.md#javascript-identifier-capitalization)
- <a name="variables-parameters-and-local-identifiers"></a>[Variables, Parameters and Local Identifiers](coding/ORGANIZATION_AND_NAMING.md#variables-parameters-and-local-identifiers)
- <a name="constants-and-fixed-values"></a>[Constants and Fixed Values](coding/ORGANIZATION_AND_NAMING.md#constants-and-fixed-values)
- <a name="function-and-method-naming"></a>[Function and Method Naming](coding/ORGANIZATION_AND_NAMING.md#function-and-method-naming)
- <a name="class-and-type-naming"></a>[Class and Type Naming](coding/ORGANIZATION_AND_NAMING.md#class-and-type-naming)
- <a name="property-accessor-and-private-member-naming"></a>[Property, Accessor and Private Member Naming](coding/ORGANIZATION_AND_NAMING.md#property-accessor-and-private-member-naming)
- <a name="boolean-and-predicate-naming"></a>[Boolean and Predicate Naming](coding/ORGANIZATION_AND_NAMING.md#boolean-and-predicate-naming)
- <a name="collection-and-lookup-naming"></a>[Collection and Lookup Naming](coding/ORGANIZATION_AND_NAMING.md#collection-and-lookup-naming)
- <a name="acronyms-initialisms-and-abbreviations"></a>[Acronyms, Initialisms and Abbreviations](coding/ORGANIZATION_AND_NAMING.md#acronyms-initialisms-and-abbreviations)
- <a name="units-representations-and-semantic-qualifiers"></a>[Units, Representations and Semantic Qualifiers](coding/ORGANIZATION_AND_NAMING.md#units-representations-and-semantic-qualifiers)
- <a name="external-and-authored-identifiers"></a>[External and Authored Identifiers](coding/ORGANIZATION_AND_NAMING.md#external-and-authored-identifiers)
- <a name="identifier-consistency-and-maintenance"></a>[Identifier Consistency and Maintenance](coding/ORGANIZATION_AND_NAMING.md#identifier-consistency-and-maintenance)

## JavaScript Language Conventions

[Read the authoritative javascript language conventions requirements](coding/JAVASCRIPT.md#javascript-language-conventions).

- <a name="variable-declarations-and-scope"></a>[Variable Declarations and Scope](coding/JAVASCRIPT.md#variable-declarations-and-scope)
- <a name="data-types-and-value-semantics"></a>[Data Types and Value Semantics](coding/JAVASCRIPT.md#data-types-and-value-semantics)
- <a name="equality-and-comparison"></a>[Equality and Comparison](coding/JAVASCRIPT.md#equality-and-comparison)
- <a name="type-conversion-and-coercion"></a>[Type Conversion and Coercion](coding/JAVASCRIPT.md#type-conversion-and-coercion)
- <a name="absence-null-and-default-values"></a>[Absence, Null and Default Values](coding/JAVASCRIPT.md#absence-null-and-default-values)
- <a name="numeric-language-conventions"></a>[Numeric Language Conventions](coding/JAVASCRIPT.md#numeric-language-conventions)
- <a name="objects-collections-and-data-representation"></a>[Objects, Collections and Data Representation](coding/JAVASCRIPT.md#objects-collections-and-data-representation)
- <a name="copying-mutation-and-reference-semantics"></a>[Copying, Mutation and Reference Semantics](coding/JAVASCRIPT.md#copying-mutation-and-reference-semantics)
- <a name="functions-and-methods"></a>[Functions and Methods](coding/JAVASCRIPT.md#functions-and-methods)
- <a name="conditional-expressions-and-control-flow"></a>[Conditional Expressions and Control Flow](coding/JAVASCRIPT.md#conditional-expressions-and-control-flow)
- <a name="iteration"></a>[Iteration](coding/JAVASCRIPT.md#iteration)
- <a name="switch-statements"></a>[Switch Statements](coding/JAVASCRIPT.md#switch-statements)
- <a name="operators-and-modern-language-features"></a>[Operators and Modern Language Features](coding/JAVASCRIPT.md#operators-and-modern-language-features)
- <a name="strings-and-text-operations"></a>[Strings and Text Operations](coding/JAVASCRIPT.md#strings-and-text-operations)
- <a name="asynchronous-programming-and-promise-management"></a>[Asynchronous Programming and Promise Management](coding/JAVASCRIPT.md#asynchronous-programming-and-promise-management)
- <a name="language-convention-maintenance"></a>[Language Convention Maintenance](coding/JAVASCRIPT.md#language-convention-maintenance)

## Modules and Encapsulation

[Read the authoritative modules and encapsulation requirements](coding/MODULES_AND_ENCAPSULATION.md#modules-and-encapsulation).

- <a name="ecmascript-module-conventions"></a>[ECMAScript Module Conventions](coding/MODULES_AND_ENCAPSULATION.md#ecmascript-module-conventions)
- <a name="import-conventions"></a>[Import Conventions](coding/MODULES_AND_ENCAPSULATION.md#import-conventions)
- <a name="export-conventions"></a>[Export Conventions](coding/MODULES_AND_ENCAPSULATION.md#export-conventions)
- <a name="module-responsibilities-and-visibility"></a>[Module Responsibilities and Visibility](coding/MODULES_AND_ENCAPSULATION.md#module-responsibilities-and-visibility)
- <a name="dependency-clarity-and-organization"></a>[Dependency Clarity and Organization](coding/MODULES_AND_ENCAPSULATION.md#dependency-clarity-and-organization)
- <a name="platform-independence-and-component-boundaries"></a>[Platform Independence and Component Boundaries](coding/MODULES_AND_ENCAPSULATION.md#platform-independence-and-component-boundaries)
- <a name="module-initialization-and-side-effects"></a>[Module Initialization and Side Effects](coding/MODULES_AND_ENCAPSULATION.md#module-initialization-and-side-effects)
- <a name="source-file-structure"></a>[Source File Structure](coding/MODULES_AND_ENCAPSULATION.md#source-file-structure)
- <a name="classes-and-functional-implementation"></a>[Classes and Functional Implementation](coding/MODULES_AND_ENCAPSULATION.md#classes-and-functional-implementation)
- <a name="class-members-and-encapsulation"></a>[Class Members and Encapsulation](coding/MODULES_AND_ENCAPSULATION.md#class-members-and-encapsulation)
- <a name="constructors-and-initialization"></a>[Constructors and Initialization](coding/MODULES_AND_ENCAPSULATION.md#constructors-and-initialization)
- <a name="properties-getters-and-setters"></a>[Properties, Getters and Setters](coding/MODULES_AND_ENCAPSULATION.md#properties-getters-and-setters)
- <a name="static-members"></a>[Static Members](coding/MODULES_AND_ENCAPSULATION.md#static-members)
- <a name="class-member-organization"></a>[Class Member Organization](coding/MODULES_AND_ENCAPSULATION.md#class-member-organization)
- <a name="composition-and-inheritance"></a>[Composition and Inheritance](coding/MODULES_AND_ENCAPSULATION.md#composition-and-inheritance)
- <a name="encapsulation-and-reference-ownership"></a>[Encapsulation and Reference Ownership](coding/MODULES_AND_ENCAPSULATION.md#encapsulation-and-reference-ownership)
- <a name="module-and-encapsulation-maintenance"></a>[Module and Encapsulation Maintenance](coding/MODULES_AND_ENCAPSULATION.md#module-and-encapsulation-maintenance)

## Source Documentation and Commenting

[Read the authoritative source documentation and commenting requirements](coding/SOURCE_DOCUMENTATION.md#source-documentation-and-commenting).

- <a name="javascript-documentation-format"></a>[JavaScript Documentation Format](coding/SOURCE_DOCUMENTATION.md#javascript-documentation-format)
- <a name="file-and-module-documentation"></a>[File and Module Documentation](coding/SOURCE_DOCUMENTATION.md#file-and-module-documentation)
- <a name="declaration-documentation-coverage"></a>[Declaration Documentation Coverage](coding/SOURCE_DOCUMENTATION.md#declaration-documentation-coverage)
- <a name="purpose-and-behavioral-descriptions"></a>[Purpose and Behavioral Descriptions](coding/SOURCE_DOCUMENTATION.md#purpose-and-behavioral-descriptions)
- <a name="types-and-type-expressions"></a>[Types and Type Expressions](coding/SOURCE_DOCUMENTATION.md#types-and-type-expressions)
- <a name="parameters-and-input-contracts"></a>[Parameters and Input Contracts](coding/SOURCE_DOCUMENTATION.md#parameters-and-input-contracts)
- <a name="return-values-and-output-contracts"></a>[Return Values and Output Contracts](coding/SOURCE_DOCUMENTATION.md#return-values-and-output-contracts)
- <a name="exceptions-and-failure-documentation"></a>[Exceptions and Failure Documentation](coding/SOURCE_DOCUMENTATION.md#exceptions-and-failure-documentation)
- <a name="state-mutation-and-side-effects"></a>[State, Mutation and Side Effects](coding/SOURCE_DOCUMENTATION.md#state-mutation-and-side-effects)
- <a name="class-and-constructor-documentation"></a>[Class and Constructor Documentation](coding/SOURCE_DOCUMENTATION.md#class-and-constructor-documentation)
- <a name="fields-properties-and-accessors"></a>[Fields, Properties and Accessors](coding/SOURCE_DOCUMENTATION.md#fields-properties-and-accessors)
- <a name="constants-and-data-declarations"></a>[Constants and Data Declarations](coding/SOURCE_DOCUMENTATION.md#constants-and-data-declarations)
- <a name="named-types-and-structured-documentation"></a>[Named Types and Structured Documentation](coding/SOURCE_DOCUMENTATION.md#named-types-and-structured-documentation)
- <a name="callback-and-callable-contracts"></a>[Callback and Callable Contracts](coding/SOURCE_DOCUMENTATION.md#callback-and-callable-contracts)
- <a name="asynchronous-source-documentation"></a>[Asynchronous Source Documentation](coding/SOURCE_DOCUMENTATION.md#asynchronous-source-documentation)
- <a name="documentation-tags-and-references"></a>[Documentation Tags and References](coding/SOURCE_DOCUMENTATION.md#documentation-tags-and-references)
- <a name="documentation-block-organization"></a>[Documentation Block Organization](coding/SOURCE_DOCUMENTATION.md#documentation-block-organization)
- <a name="ordinary-implementation-comments"></a>[Ordinary Implementation Comments](coding/SOURCE_DOCUMENTATION.md#ordinary-implementation-comments)
- <a name="source-documentation-examples"></a>[Source Documentation Examples](coding/SOURCE_DOCUMENTATION.md#source-documentation-examples)
- <a name="public-internal-and-private-documentation"></a>[Public, Internal and Private Documentation](coding/SOURCE_DOCUMENTATION.md#public-internal-and-private-documentation)
- <a name="source-documentation-maintenance-and-verification"></a>[Source Documentation Maintenance and Verification](coding/SOURCE_DOCUMENTATION.md#source-documentation-maintenance-and-verification)

## Source Licensing and Attribution

[Read the authoritative source licensing and attribution requirements](coding/LICENSING_AND_ATTRIBUTION.md#source-licensing-and-attribution).

- <a name="project-licensing-authority"></a>[Project Licensing Authority](coding/LICENSING_AND_ATTRIBUTION.md#project-licensing-authority)
- <a name="ordinary-javascript-source-license-header"></a>[Ordinary JavaScript Source License Header](coding/LICENSING_AND_ATTRIBUTION.md#ordinary-javascript-source-license-header)
- <a name="license-header-placement"></a>[License Header Placement](coding/LICENSING_AND_ATTRIBUTION.md#license-header-placement)
- <a name="spdx-license-identification"></a>[SPDX License Identification](coding/LICENSING_AND_ATTRIBUTION.md#spdx-license-identification)
- <a name="creator-and-contributor-attribution"></a>[Creator and Contributor Attribution](coding/LICENSING_AND_ATTRIBUTION.md#creator-and-contributor-attribution)
- <a name="copyright-notices"></a>[Copyright Notices](coding/LICENSING_AND_ATTRIBUTION.md#copyright-notices)
- <a name="supporting-format-license-notices"></a>[Supporting-Format License Notices](coding/LICENSING_AND_ATTRIBUTION.md#supporting-format-license-notices)
- <a name="resources-without-suitable-inline-comment-support"></a>[Resources Without Suitable Inline Comment Support](coding/LICENSING_AND_ATTRIBUTION.md#resources-without-suitable-inline-comment-support)
- <a name="third-party-and-externally-governed-material"></a>[Third-Party and Externally Governed Material](coding/LICENSING_AND_ATTRIBUTION.md#third-party-and-externally-governed-material)
- <a name="human-and-ai-contribution-rights"></a>[Human and AI Contribution Rights](coding/LICENSING_AND_ATTRIBUTION.md#human-and-ai-contribution-rights)
- <a name="specialized-generated-and-verification-resources"></a>[Specialized, Generated and Verification Resources](coding/LICENSING_AND_ATTRIBUTION.md#specialized-generated-and-verification-resources)
- <a name="independent-games-and-other-separately-authored-material"></a>[Independent Games and Other Separately Authored Material](coding/LICENSING_AND_ATTRIBUTION.md#independent-games-and-other-separately-authored-material)
- <a name="distribution-and-license-preservation"></a>[Distribution and License Preservation](coding/LICENSING_AND_ATTRIBUTION.md#distribution-and-license-preservation)
- <a name="licensing-exceptions-and-preservation"></a>[Licensing Exceptions and Preservation](coding/LICENSING_AND_ATTRIBUTION.md#licensing-exceptions-and-preservation)
- <a name="licensing-maintenance-and-verification"></a>[Licensing Maintenance and Verification](coding/LICENSING_AND_ATTRIBUTION.md#licensing-maintenance-and-verification)

## General Code Quality and Maintainability

[Read the authoritative general code quality and maintainability requirements](coding/CODE_QUALITY.md#general-code-quality-and-maintainability).

- <a name="engineering-principles"></a>[Engineering Principles](coding/CODE_QUALITY.md#engineering-principles)
- <a name="cohesion-and-separation-of-responsibilities"></a>[Cohesion and Separation of Responsibilities](coding/CODE_QUALITY.md#cohesion-and-separation-of-responsibilities)
- <a name="coupling-and-collaboration"></a>[Coupling and Collaboration](coding/CODE_QUALITY.md#coupling-and-collaboration)
- <a name="simplicity-and-implementation-complexity"></a>[Simplicity and Implementation Complexity](coding/CODE_QUALITY.md#simplicity-and-implementation-complexity)
- <a name="abstraction-and-reuse"></a>[Abstraction and Reuse](coding/CODE_QUALITY.md#abstraction-and-reuse)
- <a name="duplication-and-authoritative-knowledge"></a>[Duplication and Authoritative Knowledge](coding/CODE_QUALITY.md#duplication-and-authoritative-knowledge)
- <a name="design-patterns-and-implementation-approaches"></a>[Design Patterns and Implementation Approaches](coding/CODE_QUALITY.md#design-patterns-and-implementation-approaches)
- <a name="gang-of-four-design-patterns"></a>[Gang of Four Design Patterns](coding/CODE_QUALITY.md#gang-of-four-design-patterns)
- <a name="adaptation-to-native-javascript"></a>[Adaptation to Native JavaScript](coding/CODE_QUALITY.md#adaptation-to-native-javascript)
- <a name="pattern-selection-and-safeguards"></a>[Pattern Selection and Safeguards](coding/CODE_QUALITY.md#pattern-selection-and-safeguards)
- <a name="other-established-design-patterns"></a>[Other Established Design Patterns](coding/CODE_QUALITY.md#other-established-design-patterns)
- <a name="pattern-documentation-and-approval"></a>[Pattern Documentation and Approval](coding/CODE_QUALITY.md#pattern-documentation-and-approval)
- <a name="state-ownership-and-consistency"></a>[State Ownership and Consistency](coding/CODE_QUALITY.md#state-ownership-and-consistency)
- <a name="mutation-and-side-effects"></a>[Mutation and Side Effects](coding/CODE_QUALITY.md#mutation-and-side-effects)
- <a name="predictable-behavior-and-reproducibility"></a>[Predictable Behavior and Reproducibility](coding/CODE_QUALITY.md#predictable-behavior-and-reproducibility)
- <a name="performance-and-algorithm-selection"></a>[Performance and Algorithm Selection](coding/CODE_QUALITY.md#performance-and-algorithm-selection)
- <a name="caching-and-derived-representations"></a>[Caching and Derived Representations](coding/CODE_QUALITY.md#caching-and-derived-representations)
- <a name="resource-awareness"></a>[Resource Awareness](coding/CODE_QUALITY.md#resource-awareness)
- <a name="testability-and-reviewability"></a>[Testability and Reviewability](coding/CODE_QUALITY.md#testability-and-reviewability)
- <a name="refactoring-and-focused-maintenance"></a>[Refactoring and Focused Maintenance](coding/CODE_QUALITY.md#refactoring-and-focused-maintenance)
- <a name="technical-debt-and-maintenance-findings"></a>[Technical Debt and Maintenance Findings](coding/CODE_QUALITY.md#technical-debt-and-maintenance-findings)
- <a name="code-quality-assessment-and-verification"></a>[Code Quality Assessment and Verification](coding/CODE_QUALITY.md#code-quality-assessment-and-verification)

## Defensive Coding and Security

[Read the authoritative defensive coding and security requirements](coding/DEFENSIVE_CODING.md#defensive-coding-and-security).

- <a name="trust-boundaries-and-external-input"></a>[Trust Boundaries and External Input](coding/DEFENSIVE_CODING.md#trust-boundaries-and-external-input)
- <a name="runtime-validation"></a>[Runtime Validation](coding/DEFENSIVE_CODING.md#runtime-validation)
- <a name="validation-responsibilities-and-failure-propagation"></a>[Validation Responsibilities and Failure Propagation](coding/DEFENSIVE_CODING.md#validation-responsibilities-and-failure-propagation)
- <a name="safe-data-inspection"></a>[Safe Data Inspection](coding/DEFENSIVE_CODING.md#safe-data-inspection)
- <a name="property-names-dynamic-keys-and-prototype-safety"></a>[Property Names, Dynamic Keys and Prototype Safety](coding/DEFENSIVE_CODING.md#property-names-dynamic-keys-and-prototype-safety)
- <a name="references-relationships-and-cyclic-data"></a>[References, Relationships and Cyclic Data](coding/DEFENSIVE_CODING.md#references-relationships-and-cyclic-data)
- <a name="numeric-and-arithmetic-safety"></a>[Numeric and Arithmetic Safety](coding/DEFENSIVE_CODING.md#numeric-and-arithmetic-safety)
- <a name="authorization-and-protected-operations"></a>[Authorization and Protected Operations](coding/DEFENSIVE_CODING.md#authorization-and-protected-operations)
- <a name="safe-execution-and-interpretation"></a>[Safe Execution and Interpretation](coding/DEFENSIVE_CODING.md#safe-execution-and-interpretation)
- <a name="safe-external-interaction-and-presentation"></a>[Safe External Interaction and Presentation](coding/DEFENSIVE_CODING.md#safe-external-interaction-and-presentation)
- <a name="state-integrity-and-reference-protection"></a>[State Integrity and Reference Protection](coding/DEFENSIVE_CODING.md#state-integrity-and-reference-protection)
- <a name="failure-classification-and-handling"></a>[Failure Classification and Handling](coding/DEFENSIVE_CODING.md#failure-classification-and-handling)
- <a name="exceptions-and-error-objects"></a>[Exceptions and Error Objects](coding/DEFENSIVE_CODING.md#exceptions-and-error-objects)
- <a name="catching-propagation-and-translation"></a>[Catching, Propagation and Translation](coding/DEFENSIVE_CODING.md#catching-propagation-and-translation)
- <a name="cleanup-and-failure-preservation"></a>[Cleanup and Failure Preservation](coding/DEFENSIVE_CODING.md#cleanup-and-failure-preservation)
- <a name="diagnostics-and-information-disclosure"></a>[Diagnostics and Information Disclosure](coding/DEFENSIVE_CODING.md#diagnostics-and-information-disclosure)
- <a name="logging-and-operational-reporting"></a>[Logging and Operational Reporting](coding/DEFENSIVE_CODING.md#logging-and-operational-reporting)
- <a name="credentials-and-sensitive-information"></a>[Credentials and Sensitive Information](coding/DEFENSIVE_CODING.md#credentials-and-sensitive-information)
- <a name="resource-ownership-and-management"></a>[Resource Ownership and Management](coding/DEFENSIVE_CODING.md#resource-ownership-and-management)
- <a name="computational-resource-safety"></a>[Computational Resource Safety](coding/DEFENSIVE_CODING.md#computational-resource-safety)
- <a name="defensive-coding-and-design-patterns"></a>[Defensive Coding and Design Patterns](coding/DEFENSIVE_CODING.md#defensive-coding-and-design-patterns)
- <a name="fail-safe-behavior-and-integrity-uncertainty"></a>[Fail-Safe Behavior and Integrity Uncertainty](coding/DEFENSIVE_CODING.md#fail-safe-behavior-and-integrity-uncertainty)
- <a name="defensive-coding-verification-and-maintenance"></a>[Defensive Coding Verification and Maintenance](coding/DEFENSIVE_CODING.md#defensive-coding-verification-and-maintenance)

## Supporting Format Conventions

[Read the authoritative supporting format conventions requirements](coding/SUPPORTING_FORMATS.md#supporting-format-conventions).

- <a name="common-supporting-resource-conventions"></a>[Common Supporting Resource Conventions](coding/SUPPORTING_FORMATS.md#common-supporting-resource-conventions)
- <a name="html-conventions"></a>[HTML Conventions](coding/SUPPORTING_FORMATS.md#html-conventions)
- <a name="html-and-css-identifier-conventions"></a>[HTML and CSS Identifier Conventions](coding/SUPPORTING_FORMATS.md#html-and-css-identifier-conventions)
- <a name="css-conventions"></a>[CSS Conventions](coding/SUPPORTING_FORMATS.md#css-conventions)
- <a name="json-conventions"></a>[JSON Conventions](coding/SUPPORTING_FORMATS.md#json-conventions)
- <a name="yaml-conventions"></a>[YAML Conventions](coding/SUPPORTING_FORMATS.md#yaml-conventions)
- <a name="svg-conventions"></a>[SVG Conventions](coding/SUPPORTING_FORMATS.md#svg-conventions)
- <a name="markdown-and-documentation-resources"></a>[Markdown and Documentation Resources](coding/SUPPORTING_FORMATS.md#markdown-and-documentation-resources)
- <a name="supporting-resource-comments-and-documentation"></a>[Supporting Resource Comments and Documentation](coding/SUPPORTING_FORMATS.md#supporting-resource-comments-and-documentation)
- <a name="supporting-resource-licensing"></a>[Supporting Resource Licensing](coding/SUPPORTING_FORMATS.md#supporting-resource-licensing)
- <a name="embedded-content-and-representation-boundaries"></a>[Embedded Content and Representation Boundaries](coding/SUPPORTING_FORMATS.md#embedded-content-and-representation-boundaries)
- <a name="supporting-resource-verification-and-maintenance"></a>[Supporting Resource Verification and Maintenance](coding/SUPPORTING_FORMATS.md#supporting-resource-verification-and-maintenance)

## Editor-Independent Formatting Configuration

[Read the authoritative editor-independent formatting configuration requirements](coding/FORMATTING.md#editor-independent-formatting-configuration).

- <a name="configuration-scope-and-organization"></a>[Configuration Scope and Organization](coding/FORMATTING.md#configuration-scope-and-organization)
- <a name="ordinary-formatting-properties"></a>[Ordinary Formatting Properties](coding/FORMATTING.md#ordinary-formatting-properties)
- <a name="whitespace-and-content-preservation"></a>[Whitespace and Content Preservation](coding/FORMATTING.md#whitespace-and-content-preservation)
- <a name="configuration-authority-and-precedence"></a>[Configuration Authority and Precedence](coding/FORMATTING.md#configuration-authority-and-precedence)
- <a name="editor-compatibility-and-limitations"></a>[Editor Compatibility and Limitations](coding/FORMATTING.md#editor-compatibility-and-limitations)
- <a name="specialized-resources-and-configuration-exceptions"></a>[Specialized Resources and Configuration Exceptions](coding/FORMATTING.md#specialized-resources-and-configuration-exceptions)
- <a name="configuration-maintenance-and-verification"></a>[Configuration Maintenance and Verification](coding/FORMATTING.md#configuration-maintenance-and-verification)

## Human and AI Coding Accountability

[Read the authoritative human and ai coding accountability requirements](coding/REVIEW_AND_ACCOUNTABILITY.md#human-and-ai-coding-accountability).

- <a name="responsibility-and-human-oversight"></a>[Responsibility and Human Oversight](coding/REVIEW_AND_ACCOUNTABILITY.md#responsibility-and-human-oversight)
- <a name="authorized-engineering-autonomy"></a>[Authorized Engineering Autonomy](coding/REVIEW_AND_ACCOUNTABILITY.md#authorized-engineering-autonomy)
- <a name="establishing-authoritative-implementation-context"></a>[Establishing Authoritative Implementation Context](coding/REVIEW_AND_ACCOUNTABILITY.md#establishing-authoritative-implementation-context)
- <a name="generated-implementation-accuracy"></a>[Generated Implementation Accuracy](coding/REVIEW_AND_ACCOUNTABILITY.md#generated-implementation-accuracy)
- <a name="coding-standards-conformity"></a>[Coding Standards Conformity](coding/REVIEW_AND_ACCOUNTABILITY.md#coding-standards-conformity)
- <a name="implementation-understanding-and-reviewability"></a>[Implementation Understanding and Reviewability](coding/REVIEW_AND_ACCOUNTABILITY.md#implementation-understanding-and-reviewability)
- <a name="implementation-scope-and-change-integrity"></a>[Implementation Scope and Change Integrity](coding/REVIEW_AND_ACCOUNTABILITY.md#implementation-scope-and-change-integrity)
- <a name="generated-source-documentation"></a>[Generated Source Documentation](coding/REVIEW_AND_ACCOUNTABILITY.md#generated-source-documentation)
- <a name="licensing-provenance-and-attribution"></a>[Licensing, Provenance and Attribution](coding/REVIEW_AND_ACCOUNTABILITY.md#licensing-provenance-and-attribution)
- <a name="secure-use-of-ai-and-development-tools"></a>[Secure Use of AI and Development Tools](coding/REVIEW_AND_ACCOUNTABILITY.md#secure-use-of-ai-and-development-tools)
- <a name="untrusted-content-and-embedded-instructions"></a>[Untrusted Content and Embedded Instructions](coding/REVIEW_AND_ACCOUNTABILITY.md#untrusted-content-and-embedded-instructions)
- <a name="verification-of-generated-implementations"></a>[Verification of Generated Implementations](coding/REVIEW_AND_ACCOUNTABILITY.md#verification-of-generated-implementations)
- <a name="independent-verification-and-actual-evidence"></a>[Independent Verification and Actual Evidence](coding/REVIEW_AND_ACCOUNTABILITY.md#independent-verification-and-actual-evidence)
- <a name="technical-claims-and-capability-status"></a>[Technical Claims and Capability Status](coding/REVIEW_AND_ACCOUNTABILITY.md#technical-claims-and-capability-status)
- <a name="transparency-and-material-ai-involvement"></a>[Transparency and Material AI Involvement](coding/REVIEW_AND_ACCOUNTABILITY.md#transparency-and-material-ai-involvement)
- <a name="limitations-blockers-and-corrective-work"></a>[Limitations, Blockers and Corrective Work](coding/REVIEW_AND_ACCOUNTABILITY.md#limitations-blockers-and-corrective-work)
- <a name="accountability-maintenance-and-acceptance"></a>[Accountability Maintenance and Acceptance](coding/REVIEW_AND_ACCOUNTABILITY.md#accountability-maintenance-and-acceptance)

## Coding Standards Maintenance, Review and Exceptions

[Read the authoritative coding standards maintenance, review and exceptions requirements](coding/REVIEW_AND_ACCOUNTABILITY.md#coding-standards-maintenance-review-and-exceptions).

- <a name="responsibilities-for-coding-standards-conformity"></a>[Responsibilities for Coding Standards Conformity](coding/REVIEW_AND_ACCOUNTABILITY.md#responsibilities-for-coding-standards-conformity)
- <a name="requirement-classification-and-interpretation"></a>[Requirement Classification and Interpretation](coding/REVIEW_AND_ACCOUNTABILITY.md#requirement-classification-and-interpretation)
- <a name="ordinary-conformity-and-permitted-variations"></a>[Ordinary Conformity and Permitted Variations](coding/REVIEW_AND_ACCOUNTABILITY.md#ordinary-conformity-and-permitted-variations)
- <a name="recommended-practices-and-justified-deviations"></a>[Recommended Practices and Justified Deviations](coding/REVIEW_AND_ACCOUNTABILITY.md#recommended-practices-and-justified-deviations)
- <a name="new-and-modified-implementation-resources"></a>[New and Modified Implementation Resources](coding/REVIEW_AND_ACCOUNTABILITY.md#new-and-modified-implementation-resources)
- <a name="existing-code-and-incremental-conformity"></a>[Existing Code and Incremental Conformity](coding/REVIEW_AND_ACCOUNTABILITY.md#existing-code-and-incremental-conformity)
- <a name="specialized-and-externally-governed-resources"></a>[Specialized and Externally Governed Resources](coding/REVIEW_AND_ACCOUNTABILITY.md#specialized-and-externally-governed-resources)
- <a name="coding-review-scope-and-responsibilities"></a>[Coding Review Scope and Responsibilities](coding/REVIEW_AND_ACCOUNTABILITY.md#coding-review-scope-and-responsibilities)
- <a name="review-findings-and-resolution"></a>[Review Findings and Resolution](coding/REVIEW_AND_ACCOUNTABILITY.md#review-findings-and-resolution)
- <a name="mandatory-requirement-exceptions"></a>[Mandatory Requirement Exceptions](coding/REVIEW_AND_ACCOUNTABILITY.md#mandatory-requirement-exceptions)
- <a name="exception-scope-and-authority"></a>[Exception Scope and Authority](coding/REVIEW_AND_ACCOUNTABILITY.md#exception-scope-and-authority)
- <a name="temporary-exceptions-and-reconsideration"></a>[Temporary Exceptions and Reconsideration](coding/REVIEW_AND_ACCOUNTABILITY.md#temporary-exceptions-and-reconsideration)
- <a name="verification-limitations-and-exceptions"></a>[Verification Limitations and Exceptions](coding/REVIEW_AND_ACCOUNTABILITY.md#verification-limitations-and-exceptions)
- <a name="standards-maintenance-triggers"></a>[Standards Maintenance Triggers](coding/REVIEW_AND_ACCOUNTABILITY.md#standards-maintenance-triggers)
- <a name="coding-standards-change-classification"></a>[Coding Standards Change Classification](coding/REVIEW_AND_ACCOUNTABILITY.md#coding-standards-change-classification)
- <a name="standards-amendment-and-supersession"></a>[Standards Amendment and Supersession](coding/REVIEW_AND_ACCOUNTABILITY.md#standards-amendment-and-supersession)
- <a name="coordinated-standards-and-implementation-maintenance"></a>[Coordinated Standards and Implementation Maintenance](coding/REVIEW_AND_ACCOUNTABILITY.md#coordinated-standards-and-implementation-maintenance)
- <a name="discrepancies-between-standards-and-implementation"></a>[Discrepancies Between Standards and Implementation](coding/REVIEW_AND_ACCOUNTABILITY.md#discrepancies-between-standards-and-implementation)
- <a name="historical-preservation-and-retrospective-work"></a>[Historical Preservation and Retrospective Work](coding/REVIEW_AND_ACCOUNTABILITY.md#historical-preservation-and-retrospective-work)
- <a name="conformity-verification-and-evidence"></a>[Conformity Verification and Evidence](coding/REVIEW_AND_ACCOUNTABILITY.md#conformity-verification-and-evidence)
- <a name="maintenance-completion-and-downstream-handoffs"></a>[Maintenance Completion and Downstream Handoffs](coding/REVIEW_AND_ACCOUNTABILITY.md#maintenance-completion-and-downstream-handoffs)

## Illustrative Examples

The following examples illustrate the application of selected Coding Standards. They do not establish product interfaces, architecture, technical contracts, domain constraints or implemented capabilities.

Illustrative fragments omit unrelated implementation details where appropriate. Such omissions do not establish exceptions to applicable requirements for complete implementation resources.

Evaluate each example according to its stated illustrative purpose and the applicable authoritative requirements.

### Example: Complete JavaScript Source

Illustrative file: `src/example/inputValidation.js`. This is a complete illustrative module, not an existing source file.

```javascript
/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * @fileoverview Provides numeric input inspection.
 * @module example/inputValidation
 */

/**
 * Determines whether a candidate is a finite JavaScript number.
 *
 * @param {*} candidate - The value to inspect.
 * @returns {boolean} Whether the candidate is a finite number.
 */
export function isFiniteNumber(candidate) {
    return Number.isFinite(candidate);
}
```

### Example: Identifier Naming

The following illustrative fragment distinguishes a meaningful fixed constant, an ordinary local binding and a Boolean predicate. `JsonReader` is an illustrative class name, not an existing class.

```javascript
const MAXIMUM_COUNT = 10;
const candidateCount = 3;
const isAvailable = candidateCount < MAXIMUM_COUNT;
```

The numeric value is illustrative and does not establish a domain limit.

### Example: Equality and Fallback

Strict equality does not coerce the operands. Nullish fallback preserves non-nullish falsy values.

```javascript
0 === false; // false
'5' === 5; // false
0 ?? 42; // 0
0 || 42; // 42
```

### Example: Module Visibility and Shallow Copies

In this illustrative module fragment, only the named export is available to importing modules. Module-local declarations are not automatically exported. An internal export does not independently establish a public product interface.

```javascript
function isFiniteNumber(candidate) {
    return Number.isFinite(candidate);
}

export function containsFiniteNumbers(values) {
    return values.every(isFiniteNumber);
}
```

The fragment assumes an appropriate array input. A shallow array copy detaches the outer array, not nested objects.

```javascript
const options = [{ enabled: true }];
const copy = [...options];

copy[0] === options[0]; // true
```

### Example: Strategy in Native JavaScript

A function can represent interchangeable behavior without requiring a class. A class-based strategy may be appropriate when it has meaningful state or responsibilities. The following fragments illustrate alternatives, not required patterns or interfaces.

```javascript
function calculateValue(value, strategy) {
    return strategy(value);
}

const doubleValue = (value) => value * 2;
```

```javascript
class ExampleStrategy {
    #factor;

    constructor(factor) {
        this.#factor = factor;
    }

    calculate(value) {
        return value * this.#factor;
    }
}
```

The examples omit applicable validation and source documentation for clarity. They do not establish numeric or architectural contracts.

### Example: Checked Safe-Integer Arithmetic

Where an operation actually requires safe-integer semantics, checking both operands and the result protects against accepting an unsupported representation. The following fragment is illustrative; the exception choices do not establish domain failure contracts.

```javascript
function addSafeIntegers(left, right) {
    if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right)) {
        throw new TypeError('Expected safe integers.');
    }

    const result = left + right;

    if (!Number.isSafeInteger(result)) {
        throw new RangeError('Result exceeds safe-integer precision.');
    }

    return result;
}
```

### Example: HTML and CSS Formatting

The following illustrative fragments use ordinary markup and stylesheet conventions. They do not establish a presentation architecture or visual design system.

```html
<section class="example-panel">
    <h2>Example</h2>
    <p>Supporting information.</p>
    <button type="button" disabled>Continue</button>
</section>
```

```css
.example-panel {
    padding: 1rem;
    background-color: var(--panel-background);
    border-radius: 0.5rem;
}

.example-panel button {
    font-weight: 600;
}
```

### Example: JSON and YAML Representations

This is valid JSON, not a JavaScript object literal.

```json
{
  "name": "Example",
  "enabled": true,
  "values": [
    1,
    2,
    3
  ]
}
```

In YAML, choose scalar style according to the intended value and consuming parser. The quoted identifier preserves leading zeros; the quoted Boolean-like value represents a string. The literal block scalar preserves its internal line break and strips the final line break.

```yaml
name: Example
enabled: true
identifier: '001'
label: 'true'
description: |-
  First line.
  Second line.
```

Neither fragment establishes an Asterweave data or configuration contract.

### Example: Verification Against Authoritative Requirements

Suppose a hypothetical requirement establishes an inclusive upper limit. This implementation is incorrect for that requirement.

```javascript
function isPermitted(value, maximum) {
    return value < maximum;
}
```

A generated assertion that expects false at the boundary could confirm the incorrect implementation rather than the requirement. The required expectation in this hypothetical example is true.

```javascript
assert.equal(isPermitted(10, 10), true);
```

Correct the implementation rather than weakening the required expectation. This fragment does not establish a test framework or numeric contract.

### Example: Variations and Exceptions

Using double quotation marks to reduce substantial escaping is an established permitted variation under the applicable string conventions. Exceeding a mandatory formatting limit without an established variation requires correction or explicit approval. An unavailable required verification activity retains its actual classification even if an exception is approved.

## Technical References

The following references provide technical specifications, established engineering guidance and supporting information relevant to these Coding Standards. Their applicability is subject to approved Asterweave requirements, supported execution environments and actual resource responsibilities.

External references do not independently amend project requirements, authorize additional technologies or dependencies, establish architectural decisions or demonstrate implementation conformity.

| Reference group | References |
|---|---|
| ECMAScript and JavaScript | [ECMA-262](https://262.ecma-international.org/), [MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference), [JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) |
| Node.js | [ECMAScript Modules](https://nodejs.org/api/esm.html), applicable to approved Node.js development and execution environments |
| Source documentation | [JSDoc documentation](https://jsdoc.app/about-getting-started), [ES2015 Modules](https://jsdoc.app/howto-es2015-modules), [JSDoc Types](https://jsdoc.app/tags-type), [Namepaths](https://jsdoc.app/about-namepaths) |
| Licensing | [Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/2.0/), [MPL FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/), [Mozilla License Headers](https://www.mozilla.org/en-US/MPL/headers/), [SPDX MPL-2.0 Identifier](https://spdx.org/licenses/MPL-2.0.html) |
| Engineering design patterns | [Design Patterns: Elements of Reusable Object-Oriented Software](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610) |
| Defensive coding | [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/), [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html), [Prototype Pollution Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Prototype_Pollution_Prevention_Cheat_Sheet.html), [Error Handling](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html), [Logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| HTML | [WHATWG HTML Standard](https://html.spec.whatwg.org/multipage/) |
| CSS | [CSS Syntax](https://www.w3.org/TR/css-syntax/), [CSS Custom Properties](https://www.w3.org/TR/css-variables/) |
| JSON | [RFC 8259](https://www.rfc-editor.org/info/rfc8259/) |
| YAML | [YAML 1.2.2 Specification](https://yaml.org/spec/1.2.2/) |
| SVG | [SVG Document Structure](https://www.w3.org/TR/SVG/struct.html) |
| EditorConfig | [EditorConfig Specification](https://spec.editorconfig.org/), [EditorConfig Project](https://editorconfig.org/) |

## Related Documentation

- [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md)
- [Central Documentation Index](../../DOC_INDEX.md)
- [Development Documentation](README.md)
- [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md)
- [Documentation Standards](DOCUMENTATION_STANDARDS.md)
- [Testing Standards](TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Issue Management](ISSUE_MANAGEMENT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Contributor Policy](../../CONTRIBUTING.md)
- [AI Contributor Instructions](../../AGENTS.md)
- [Security Policy](../../SECURITY.md)
- [Code of Conduct](../../CODE_OF_CONDUCT.md)
- [Project License](../../LICENSE)
- [Project Notice](../../NOTICE)
- [Authors and Contributors](../../AUTHORS.md)
- [Shared Formatting Configuration](../../.editorconfig)
- [Source Code Organization](../../src/README.md)
- [Test Resource Organization](../../tests/README.md)
- [Sample Resources](../../samples/README.md)
- [Architecture Documentation](../architecture/README.md)
- [Technical Contracts](../architecture/contracts/README.md)
- [Decision Records](../architecture/decisions/README.md)
- [Establish Coding Standards — ARCH-00062](https://github.com/ja-sanborn/asterweave/issues/62)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
