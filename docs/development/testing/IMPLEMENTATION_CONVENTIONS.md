# Testing Standards — Test Implementation Conventions

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [JavaScript and Supporting Resource Conventions](#javascript-and-supporting-resource-conventions)
  - [Applicability of Existing Engineering Standards](#applicability-of-existing-engineering-standards)
  - [Approved Programming Language and Module Requirements](#approved-programming-language-and-module-requirements)
  - [Development Runtime and Execution Environment Boundaries](#development-runtime-and-execution-environment-boundaries)
  - [Dependencies and Verification Technologies](#dependencies-and-verification-technologies)
  - [JavaScript Coding and Module Conventions](#javascript-coding-and-module-conventions)
  - [Asynchronous Test Implementations](#asynchronous-test-implementations)
  - [Formatting and Shared Configuration](#formatting-and-shared-configuration)
  - [Test Source Documentation](#test-source-documentation)
  - [Source Licensing and Attribution](#source-licensing-and-attribution)
  - [Supporting Resource Formats](#supporting-resource-formats)
  - [Specialized Verification Representations](#specialized-verification-representations)
  - [Review, Maintenance and Conformity](#review-maintenance-and-conformity)

## JavaScript and Supporting Resource Conventions

### Applicability of Existing Engineering Standards

Treat test implementations and supporting verification resources as maintained engineering resources subject to applicable approved project requirements.

Apply the Programming Language and Runtime Standards, Coding Standards, Documentation Standards, licensing requirements, security requirements and applicable approved technical decisions to test implementations and supporting resources.

Apply those requirements according to the actual responsibilities, execution environments, resource formats, verification objectives and applicable technical constraints of the resources.

Maintain the same applicable substantive engineering requirements for human-authored, AI-assisted and authorized AI-generated verification resources.

Testing-specific conventions supplement applicable general engineering standards. They do not independently replace or supersede requirements governing programming languages, runtime environments, coding, documentation, licensing, security or architecture.

Apply established specialized-resource variations where ordinary source or formatting conventions would alter meaningful verification characteristics.

Do not classify ordinary maintained test implementations or supporting source resources as specialized resources solely to avoid applicable engineering requirements.

Distinguish expressly permitted variations from departures requiring an approved exception or amendment.

Obtain applicable approval before introducing material requirements, conventions or exceptions not established by existing authoritative standards.

### Approved Programming Language and Module Requirements

Use standard ECMAScript JavaScript for first-party executable test implementations and supporting source resources.

Use native ECMAScript modules in accordance with the approved Programming Language and Runtime Standards and Coding Standards.

Use finalized ECMAScript language features supported by the applicable execution environments.

Assess language-feature compatibility according to the environments in which the test implementations or supporting resources are intended to execute.

Do not introduce TypeScript, alternative implementation languages, experimental language proposals, proprietary language extensions, alternative module systems or mandatory transpilation without applicable separate approval.

Supporting markup, styling, data, documentation and configuration formats may be used according to their approved responsibilities and applicable requirements.

Distinguish executable verification implementations from source representations maintained as data for verification purposes.

An intentionally unsupported, invalid or specialized source representation may be maintained as verification data where its representation is necessary to evaluate an applicable approved requirement.

Such a representation does not establish approval to use the represented programming language, module system, syntax or technology as an ordinary project implementation mechanism.

Preserve applicable security, licensing and execution boundaries when maintaining or exercising specialized source representations.

### Development Runtime and Execution Environment Boundaries

Use the approved development and verification runtime for official development verification in accordance with the Programming Language and Runtime Standards.

Apply the currently approved Node.js runtime version and maintenance requirements.

Development and verification resources may use applicable approved development-runtime facilities where their responsibilities justify such use.

Do not introduce development-runtime dependencies into the platform-independent engine through test implementations, test support resources, generated output or other verification mechanisms.

Distinguish the execution requirements of a test implementation from the execution requirements of the production implementation being verified.

A test implementation may use approved development-runtime capabilities that are not permitted within the production component being verified.

Use environment-specific verification mechanisms only where the applicable verification responsibilities and approved execution environments justify them.

Verify applicable host, application and distribution behavior in appropriate environments according to approved requirements.

Do not infer support for a browser, device, operating system, host, distribution format or offline execution solely from successful execution in the official development runtime.

Apply the authoritative runtime, portability, compatibility and platform-independence requirements.

Establish specific environment matrices, execution mechanisms, runtime installation procedures and infrastructure configuration through their applicable separately approved decisions.

### Dependencies and Verification Technologies

Apply the authoritative dependency requirements established in the Programming Language and Runtime Standards.

Preserve the engine's zero-third-party-runtime-dependency requirement.

Prefer approved native language and development-runtime capabilities when implementing applicable verification resources.

Third-party development dependencies require applicable evaluation, demonstrated justification and explicit maintainer approval before adoption.

Evaluate proposed verification dependencies according to the approved dependency requirements, including applicable security, licensing, maintenance, portability, reproducibility, resource and contributor-accessibility considerations.

Do not infer approval of a testing framework, runner, assertion library, mocking library, fixture generator, coverage tool or other verification technology solely because it is available within an approved execution environment.

Do not automatically adopt historical testing dependencies, technology choices or restrictions that have not been established by current approved requirements.

Distinguish development-only dependencies from dependencies executing within a distributed product or application.

Do not introduce prohibited runtime dependencies through verification tooling, generated resources, supporting modules or distribution procedures.

Do not establish package manifests, dependency installation procedures, runner configuration, automated quality enforcement or continuous integration mechanisms through these general testing conventions.

Establish specific testing technologies and their applicable dependencies through separately approved technical and development infrastructure decisions.

The approved operational testing technologies, configuration and procedures are maintained in [Development and Testing Infrastructure](../DEVELOPMENT_INFRASTRUCTURE.md).

### JavaScript Coding and Module Conventions

Apply the Coding Standards to ordinary JavaScript test implementations and supporting source resources.

Use clear, cohesive and understandable implementation structures appropriate to the applicable verification responsibilities.

Apply approved language conventions concerning declarations, scope, equality, value semantics, type conversion, control flow, collections, mutation, asynchronous behavior and other applicable JavaScript practices.

Apply approved naming and resource organization conventions, including the testing-specific naming and placement requirements established in these standards.

Use applicable approved import conventions and meaningful module boundaries.

Import production resources through their intended interfaces or other approved verification boundaries.

Do not bypass approved architectural, encapsulation, interface or authority boundaries solely to simplify test implementation.

Apply ordinary export conventions to test support resources where their legitimate consumers require access to exported declarations.

Test implementation files do not require exported declarations solely because they are ECMAScript modules.

Do not introduce unnecessary exports, classes, interfaces, abstractions or module structures solely to satisfy an assumed testing convention.

Organize test implementation files consistently with the approved source file structure where applicable.

Maintain applicable licensing notices, module documentation, imports, supporting declarations and test implementation responsibilities in a clear and understandable arrangement.

Adapt the ordinary declaration arrangement where the test organization, execution semantics or applicable verification responsibilities justify doing so.

Preserve required initialization, registration, evaluation and execution behavior when organizing test declarations.

Do not reorder declarations, imports or test registration activities solely for stylistic conformity where doing so could alter applicable behavior.

Preserve the distinction between maintained test code and intentionally constructed source representations used as verification data.

### Asynchronous Test Implementations

Apply the approved JavaScript asynchronous programming and promise management conventions to test implementations and supporting resources.

Use asynchronous verification mechanisms where the applicable test subject, execution environment or supporting responsibility requires them.

Do not introduce unnecessary asynchronous execution solely to follow a uniform test declaration style.

Ensure applicable asynchronous operations, assertions, setup activities and cleanup activities complete or are appropriately managed before treating the associated verification activity as complete.

Await, return, handle or explicitly manage promises according to their applicable verification responsibilities and approved execution mechanisms.

Do not silently abandon asynchronous operations whose completion or rejection affects the intended verification result.

Do not assume that successful initiation of an asynchronous operation establishes its successful completion.

Verify applicable asynchronous rejection and failure behavior rather than inadvertently treating unobserved or unhandled failures as successful verification.

Preserve applicable execution ordering, resource ownership, isolation and cleanup requirements.

Do not assume that a rejected promise or failed coordination operation automatically cancels remaining underlying operations.

Apply the applicable test isolation, reliability, failure handling and execution requirements established in these standards.

Establish framework-specific asynchronous completion, timeout, cancellation and execution mechanisms through applicable approved testing infrastructure decisions.

### Formatting and Shared Configuration

Apply the approved Coding Standards formatting requirements to ordinary JavaScript test implementations and supporting source resources.

Apply the approved format-specific conventions to applicable markup, styling, data, documentation and configuration resources.

Follow the repository's approved shared editor-independent formatting configuration.

Maintain ordinary source formatting, indentation, encoding, line endings, whitespace, punctuation and logical separation consistent with applicable approved requirements.

Treat shared formatting configuration as a representation of approved requirements rather than an independent source of testing authority.

Do not introduce competing test-only formatting conventions solely because a resource is used for verification.

Do not require different formatting for test implementations and ordinary supporting source resources without an applicable justified and approved requirement.

Preserve meaningful whitespace, exact representations, encoding characteristics, malformed syntax and other intentionally constructed verification conditions where ordinary formatting would alter their intended purpose.

Use appropriate editing and maintenance practices to preserve specialized verification resources.

Do not automatically normalize, reformat or regenerate verification data where doing so would change the behavior or conditions being verified.

Do not introduce broad formatting exclusions or permanent configuration overrides solely to avoid correcting ordinary test source formatting.

Obtain applicable approval for configuration changes or specialized formatting requirements not covered by existing approved variations.

Maintain the distinction between an approved specialized-resource variation and an unapproved departure from mandatory coding requirements.

### Test Source Documentation

Apply the approved source documentation and commenting requirements to ordinary JavaScript test implementations and supporting source resources.

Include the required JSDoc file or module overview in ordinary first-party JavaScript test files and supporting modules.

Place the overview according to the approved source file structure and licensing header placement requirements.

Use `@fileoverview` to describe the principal verification or supporting responsibility of the resource.

Use `@module` to identify the applicable module.

Identify ordinary JavaScript modules maintained in `tests/` using their repository-relative paths beginning with `tests/`, omitting the `.js` extension and preserving actual path capitalization.

Use forward slashes in documented module identities.

Apply appropriately qualified module identities to approved verification resources located outside the ordinary test directory.

Documented module identities do not establish executable import specifiers, package namespaces, public interfaces or distribution paths.

Include additional module overview information where material verification boundaries, applicable requirements, assumptions, supporting responsibilities or limitations need to be communicated.

Do not use the module overview merely to repeat the filename, enumerate test cases or duplicate governing technical contracts.

Apply declaration-level JSDoc requirements to applicable classes, named functions, constructors, methods, fields, accessors, exported declarations, documented types and other independently meaningful supporting responsibilities.

Document applicable inputs, outputs, state changes, mutation, failure behavior, asynchronous completion, resource ownership and other material characteristics according to the declaration's responsibilities.

Maintain accurate documentation of reusable test support resources, including applicable fixture factories, reference calculations, assertion helpers, resource management utilities and synthetic collaborators.

Routine local variables, short inline test callbacks, straightforward local expressions and other declarations whose purposes are sufficiently evident do not require unnecessary separate documentation blocks.

Document significant callbacks and supporting declarations where their responsibilities, assumptions or behavior are not sufficiently evident.

Descriptive test names and meaningful test organization may communicate ordinary verification objectives without duplicating those objectives in separate comments.

Test names do not replace applicable required documentation for independently meaningful supporting declarations.

Use comments to explain material verification rationale, non-obvious expectations, specialized conditions, unusual setup, required representation preservation or other information necessary for correct understanding and maintenance.

Prefer comments that communicate why a particular verification approach or condition is necessary rather than restating readily understandable implementation statements.

Maintain applicable references to approved requirements, technical contracts, decisions and defect records where they materially improve traceability.

Do not represent illustrative behavior, test-only implementations, generated comments or planned verification as implemented or successfully verified production capabilities.

Apply the Documentation Standards to applicable accompanying documentation and explanatory resources.

### Source Licensing and Attribution

Apply the authoritative project licensing and attribution requirements to test implementations and supporting verification resources.

Include the exact approved ordinary JavaScript source license header established in the Coding Standards in ordinary first-party JavaScript test files and supporting modules governed by MPL-2.0.

Preserve the approved MPL Exhibit A wording, SPDX license identifier, placement requirements and applicable formatting.

Preserve applicable creator attribution, contributor attribution, copyright notices and other governing licensing information.

Do not substitute an inaccurate license identifier or abbreviated informal notice for the applicable approved ordinary header.

Apply applicable licensing and attribution requirements to test fixtures, reference implementations, generated resources, examples, synthetic data and externally sourced verification material.

Assess the actual governing terms and sufficient contribution rights before incorporating externally sourced or separately licensed verification resources.

Obtain applicable approval before introducing separately licensed material or material with unresolved licensing, attribution or contribution-rights concerns.

Do not assume that material is freely available for project incorporation solely because it is publicly accessible, generated automatically or intended for testing purposes.

Apply the existing approved licensing notice placement provisions where inline comments are unsuitable or would alter required verification characteristics.

Do not insert invalid comments, synthetic licensing properties or unapproved data fields into fixtures solely to communicate licensing information.

Preserve required licensing information through appropriate accompanying notices or other suitable approved locations where necessary.

Do not alter meaningful fixture contents, externally governed representations or intentionally malformed verification inputs solely to insert an ordinary source header.

Do not require new fixture-specific licensing infrastructure or individual notice files for every resource without a demonstrated requirement and applicable approval.

Apply the governing license, Contributor Policy, Coding Standards and applicable information protection requirements.

### Supporting Resource Formats

Use supporting resource formats according to their applicable verification purposes and approved technical requirements.

Apply the approved format-specific Coding Standards and Documentation Standards to ordinary supporting resources.

Applicable supporting resources may include JSON data, HTML markup, CSS stylesheets, SVG resources, YAML configuration, Markdown documentation and other appropriately approved representations.

The identification of these formats does not establish approval of a particular testing framework, data schema, configuration format, presentation technology or distribution mechanism.

Use valid ordinary resource syntax where the intended verification scenario requires a valid representation.

Preserve intentionally invalid, incomplete, ambiguous or specialized representations where those conditions form part of the intended verification objective.

Distinguish syntactic validity from compliance with an applicable data schema, technical contract, semantic requirement or authorization condition.

A syntactically valid fixture may intentionally violate an applicable semantic or technical contract requirement.

Do not correct intentionally invalid fixture content merely because it does not conform to an ordinary valid production representation.

Preserve applicable member names, ordering, numeric representations, text values, whitespace, encoding, line endings and other characteristics that materially affect the intended verification behavior.

Use appropriate accompanying documentation where ordinary inline documentation or licensing comments would alter the required resource representation.

Apply approved security, licensing, portability, resource management and information protection requirements to supporting resources.

Establish actual fixture schemas, resource loading mechanisms, generated representations and technology-specific configuration through applicable approved technical and development infrastructure decisions.

### Specialized Verification Representations

Maintain specialized verification representations where they are necessary to evaluate applicable approved requirements.

Such representations may include:

- Deliberately malformed or incomplete data.
- Syntactically valid data containing invalid semantic values.
- Unsupported or otherwise inappropriate source representations.
- Exact serialized representations.
- Version-specific compatibility data.
- Intentionally unusual filenames, paths or identifiers.
- Meaningful whitespace, encoding or line-ending variations.
- Applicable boundary, failure and security verification inputs.

Identify material specialized characteristics and their intended verification purposes sufficiently to prevent inadvertent correction or reinterpretation.

Preserve specialized representations through appropriate construction, storage, editing, loading and maintenance practices.

Do not normalize or transform an input before verification where the transformation would remove the condition the verification is intended to exercise.

Where specialized resources cannot safely or portably be maintained directly as ordinary repository files, use an appropriate approved representation or controlled construction approach that preserves the intended verification objective.

Distinguish specialized verification data from maintained executable implementation.

The presence of intentionally invalid or unsupported source representations does not authorize ordinary implementation using those representations.

Do not execute or expose specialized verification material outside its applicable approved verification boundaries.

Apply the detailed test data, fixture, security, isolation and resource ownership requirements established in these standards.

### Review, Maintenance and Conformity

Review ordinary test implementations and supporting source resources against applicable approved engineering requirements.

Assess the correctness, readability, maintainability, documentation, resource ownership, dependencies, formatting, licensing and security characteristics of verification resources according to their responsibilities.

Assess specialized resources according to their intended verification characteristics and applicable approved variations.

Do not classify an intentionally preserved verification characteristic as an ordinary coding defect solely because it differs from the corresponding valid production representation.

Do not use the existence of specialized verification resources to justify unrelated departures from approved engineering requirements.

Review generated and automatically modified verification resources against applicable approved requirements before relying on or incorporating them.

Verify material supporting behavior where incorrect helper logic, reference calculations, fixture construction or other supporting responsibilities could undermine associated verification.

Distinguish inspection of test source conformity from execution of tests and verification of actual production behavior.

Do not represent conformance with formatting, naming, documentation or licensing conventions as evidence that the associated tests execute successfully or verify the correct behavior.

Review affected verification resources when applicable language, runtime, coding, documentation, licensing, security or technical requirements change.

Preserve meaningful fixture characteristics, applicable notices, approved resource identities and relevant verification traceability during authorized maintenance.

Avoid unrelated formatting, naming or documentation changes solely to impose stylistic uniformity during otherwise focused development work.

Obtain applicable approval for material changes to specialized conventions, mandatory requirements or verification technology.

Follow the applicable review, maintenance, evidence, exception and development completion requirements.

Establish additional technology-specific coding, execution and configuration conventions only through their applicable approved decisions.

## Related Documentation

- [Authoritative entry point](../TESTING_STANDARDS.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../TESTING_STANDARDS.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
