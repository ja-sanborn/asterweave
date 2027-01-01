# Testing Standards — Test Organization and Naming

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Organization and Resource Placement](#test-organization-and-resource-placement)
  - [Organizational Principles](#organizational-principles)
  - [Principal Resource Locations](#principal-resource-locations)
  - [Responsibility-Oriented Test Organization](#responsibility-oriented-test-organization)
  - [Specialized Verification Groupings](#specialized-verification-groupings)
  - [Test Data and Fixture Placement](#test-data-and-fixture-placement)
  - [Test Support Resources](#test-support-resources)
  - [Production and Verification Boundaries](#production-and-verification-boundaries)
  - [Samples, Demonstrations and Verification Resources](#samples-demonstrations-and-verification-resources)
  - [Generated and Local Verification Artifacts](#generated-and-local-verification-artifacts)
  - [Directory Documentation and Navigation](#directory-documentation-and-navigation)
  - [Path Consistency and Resource References](#path-consistency-and-resource-references)
  - [Organization Maintenance and Evolution](#organization-maintenance-and-evolution)
- [Test Naming and Identification](#test-naming-and-identification)
  - [Naming Principles](#naming-principles)
  - [Test Directory Naming](#test-directory-naming)
  - [JavaScript Test Implementation Filenames](#javascript-test-implementation-filenames)
  - [Test Suite Naming](#test-suite-naming)
  - [Test Case Naming](#test-case-naming)
  - [Parameterized and Generated Test Identification](#parameterized-and-generated-test-identification)
  - [Test Support Resource Naming](#test-support-resource-naming)
  - [Test Data and Fixture Naming](#test-data-and-fixture-naming)
  - [JavaScript Identifiers Within Test Resources](#javascript-identifiers-within-test-resources)
  - [Regression and Requirements Identification](#regression-and-requirements-identification)
  - [Naming Consistency, Portability and Maintenance](#naming-consistency-portability-and-maintenance)

## Test Organization and Resource Placement

### Organizational Principles

Organize test implementations and supporting verification resources according to their approved responsibilities, relationships, verification objectives and applicable maintenance requirements.

Preserve the established repository organization and principal directory responsibilities.

Maintain an organization that supports discoverability, understandable verification boundaries, cohesive maintenance and meaningful relationships between implementation resources and their associated verification resources.

Prefer responsibility-oriented organization that broadly corresponds to approved product and implementation organization where appropriate.

Organize tests according to meaningful verification subjects and responsibilities rather than mechanically reproducing all testing categories, verification dimensions or implementation directories.

Use specialized verification groupings where their distinct responsibilities, cross-component scope, execution environments, supporting resources or maintenance requirements justify separation.

Do not require every test to belong to a separate directory for each applicable testing category or verification dimension.

Do not establish an artificial one-to-one relationship between source files, test files and test directories.

Introduce files and directories when actual approved resources or meaningful organizational responsibilities justify their existence.

Avoid speculative test hierarchies, empty category directories, placeholder test implementations and unnecessary organizational subdivisions.

Apply the applicable Coding Standards, Documentation Standards, repository organization requirements and approved technical decisions.

Test organization does not independently establish product architecture, implementation dependencies, public interfaces, authority boundaries, supported capabilities or development authorization.

### Principal Resource Locations

Apply the following established repository resource placement boundaries.

| Location | Principal responsibility |
|---|---|
| `src/` | First-party product source code and associated implementation resources. |
| `tests/` | Test implementations, test-specific data, fixtures, test doubles, utilities and supporting verification resources. |
| `samples/` | Approved public instructional examples, sample game definitions, illustrative integrations and associated resources. |
| `demos/` | Approved complete executable demonstration games and associated resources, including separately approved game-local verification resources. |
| `docs/` | Authoritative project documentation, requirements, architecture, technical contracts, development standards and general instructional resources. |

Maintain test implementations and test-specific supporting resources in `tests/` unless a separately approved resource placement requirement establishes another location.

Do not introduce ordinary test implementations into production source directories solely for convenience or proximity to the implementation being verified.

Maintain production implementation in its applicable approved source location.

Do not place reusable production behavior in test directories solely to avoid establishing appropriate implementation responsibilities.

Maintain authoritative Testing Standards and general development documentation in their designated authoritative documentation locations.

Resource-specific documentation may accompany test implementations and supporting verification resources where this improves understanding, usage or maintenance.

Maintain execution infrastructure, platform-required resources, development configuration and other supporting resources in their applicable approved locations.

Do not infer approval of a testing technology, configuration file, execution mechanism or additional resource location from the general resource placement boundaries.

### Responsibility-Oriented Test Organization

Establish internal test organization incrementally as approved implementation resources and verification responsibilities are introduced.

Prefer organizing focused tests according to the product, component, domain, interface or cohesive responsibility being verified.

Broad correspondence with approved source organization should support locating relevant tests and assessing verification impacts when implementation responsibilities change.

Exact mirroring of source directory structure is not mandatory.

Adapt test organization where the verification subject, implementation relationships, shared requirements, execution conditions or maintenance responsibilities justify a different structure.

A cohesive group of test cases may verify multiple related implementation resources.

Multiple test files may verify different meaningful responsibilities, conditions or contracts associated with the same implementation resource.

Do not create separate test files or directories solely because each source file, function, method or declaration exists.

Do not consolidate unrelated verification responsibilities into a single test file or directory solely to reduce resource counts.

Prefer test files and directories with clear principal responsibilities.

Assess organizational cohesion according to the verification objectives, affected requirements, readability, complexity, change patterns, execution needs and maintenance implications.

Do not impose arbitrary mandatory limits on test file length, case count, directory depth or the number of test resources associated with an implementation resource.

Separate or consolidate verification resources where doing so materially improves clarity, cohesion, independent maintenance or applicable execution responsibilities.

Maintain applicable source and test relationships without unnecessarily coupling test organization to incidental implementation structure.

### Specialized Verification Groupings

Establish specialized verification groupings where their responsibilities cannot be represented clearly or maintained appropriately within ordinary responsibility-oriented organization.

Applicable specialized groupings may include:

- Cross-component integration verification.
- Public interface and contract verification.
- System and end-to-end verification.
- Architecture and structural verification.
- Host-specific and environment-specific verification.
- Development and testing infrastructure verification.
- Packaging and distribution verification.
- Other approved specialized verification responsibilities.

The identification of these possible groupings does not establish mandatory directories, testing technologies, implementation structures or supported capabilities.

Locate specialized verification resources according to their principal verification responsibilities and applicable organizational boundaries.

A specialized grouping may contain tests addressing multiple testing scopes and verification dimensions.

Do not require a separate security, regression, boundary, determinism, isolation or other cross-cutting directory solely because tests address the corresponding verification dimension.

Maintain such tests with their relevant verification subjects unless a distinct grouping is justified by actual responsibilities, risks, resource needs, execution conditions or maintenance requirements.

Where specialized verification addresses multiple implementation responsibilities, organize the corresponding resources around the meaningful integration boundary, contract, workflow or other verification objective.

Avoid duplicating test implementations solely to place equivalent verification within multiple organizational groupings.

Use appropriate references, descriptions or existing development evidence to identify relevant relationships when a verification resource serves multiple responsibilities.

### Test Data and Fixture Placement

Maintain test-specific data and fixtures according to their intended verification purposes, ownership, applicable resource requirements and reuse.

Prefer simple inline test data where it is sufficiently clear, cohesive and maintainable within the associated test case or test implementation.

Use separate fixture resources where their size, representation, complexity, reuse, readability or verification purpose justifies separation from test implementations.

Locate fixtures used exclusively by a test file, suite or cohesive verification responsibility near the associated test resources where practical.

Locate fixtures shared within a component or verification area in an appropriate location within that area's test organization.

Locate fixtures shared across otherwise distinct verification areas in an appropriate shared fixture location when meaningful reuse or maintenance requirements justify shared ownership.

Do not establish a mandatory centralized fixture collection for all verification data.

Do not duplicate substantial fixture resources unnecessarily where shared ownership provides an appropriate and maintainable alternative.

Separate fixtures with materially different verification purposes, ownership, compatibility requirements or lifecycle responsibilities where appropriate.

Preserve intentionally malformed, specialized, version-specific and exact-representation fixtures according to applicable Coding Standards and testing-specific preservation requirements.

Do not reorganize, normalize, reformat or regenerate a fixture in ways that alter its intended verification characteristics without appropriate assessment and authorization.

Maintain fixture references, applicable provenance, licensing information and supporting documentation.

Protect private, confidential, sensitive and unauthorized material in accordance with applicable project security, contribution and information protection requirements.

Apply detailed test data, fixture and specialized representation requirements as established in the applicable sections of these standards.

### Test Support Resources

Organize test-specific supporting source resources according to their actual responsibilities and the verification resources they support.

Test support resources may include:

- Fixture construction utilities.
- Test setup and cleanup functions.
- Reusable verification helpers.
- Independently established reference calculations.
- Test-specific resource management utilities.
- Test doubles and controlled collaborators.
- Other approved supporting verification resources.

Prefer keeping test-specific support resources within the smallest cohesive organizational scope that satisfies their responsibilities.

Simple helpers used exclusively by a test file or cohesive suite may remain within the associated test implementation.

Extract support resources into separate files when their responsibilities, complexity, reuse or maintainability justify separation.

Maintain component-specific supporting resources within the associated test organization where appropriate.

Establish shared test support resources where demonstrated reuse or meaningful organizational benefit justifies shared ownership.

Shared test support resources must have clear responsibilities.

Avoid unnecessary aggregation of unrelated test functionality into miscellaneous utility modules, generic test frameworks or speculative abstractions.

Do not establish additional dependencies, generalized infrastructure or shared mutable test state solely to facilitate support resource reuse.

Maintain appropriate boundaries between test implementations, test fixtures, test support resources, production implementation and approved execution infrastructure.

Apply the Coding Standards to supporting source resources and the applicable Testing Standards to their verification-specific responsibilities.

Verify material supporting behavior where defects in a supporting resource could undermine the reliability or correctness of associated verification activities.

The presence of a supporting resource does not establish that the resource itself has been independently verified.

### Production and Verification Boundaries

Preserve the distinction between production implementation and test-only resources.

Production implementation must not depend on test implementations, test-only fixtures, test doubles or test-specific support resources.

Test resources may depend on applicable production resources through intended interfaces or other approved verification mechanisms.

Apply approved architectural, dependency, interface, security and authority requirements to the relationships between production implementation and verification resources.

Do not modify production dependency direction, expose additional public interfaces, weaken encapsulation or introduce production testing backdoors solely to accommodate test organization.

Test-only handlers, collaborators, synthetic implementations and other supporting resources must remain identifiable as verification resources.

Do not represent the behavior of test-only implementations as implemented production functionality.

Assess applicable resource inclusion and exclusion requirements when developing approved packaging or distribution mechanisms.

Do not introduce packaging mechanisms or specific distribution configurations solely through these organizational conventions.

### Samples, Demonstrations and Verification Resources

Distinguish resources intended primarily to demonstrate approved capabilities from resources intended primarily to verify applicable requirements.

Maintain test-only fixtures and supporting verification resources in the applicable test organization.

Maintain approved public instructional examples, sample game definitions and illustrative integrations in `samples/`.

Maintain approved complete executable demonstration games and their associated resources in `demos/`.

A public demonstration resource may also serve as an input or subject of applicable verification.

Where an approved sample or demonstration resource provides an appropriate verification subject, tests may reference that resource rather than unnecessarily duplicate it.

Preserve the sample's or demonstration's principal responsibility and applicable documentation, licensing and maintenance requirements.

Do not make the correctness of essential focused tests unnecessarily dependent on incidental changes to public demonstration content.

Assess whether changes to a shared demonstration resource could invalidate verification assumptions, expected results or previously established evidence.

Use dedicated test fixtures where stable controlled inputs, deliberately invalid content, specialized representations or independent maintenance responsibilities justify separation from demonstration resources.

Maintain the specifically approved Asterweave Museum end-to-end verification implementations and associated test-only resources within the demonstration's own directory, in accordance with [ARCH-00230](https://github.com/ja-sanborn/asterweave/issues/230).

Keep these verification resources separate from playable resources and exclude them from ordinary static serving and publication.

Exercise the actual authored game through documented public engine interfaces using independently established expected outcomes.

Use an explicit, documented execution procedure for the game-local verification resources. Preserve the existing engine test suite, its resource placement and canonical test discovery configuration.

Do not duplicate comprehensive engine regression verification solely because a complete executable demonstration is introduced. Reuse applicable existing verification evidence subject to its established scope, revision, environment and limitations.

Do not interpret the approved Asterweave Museum verification arrangement as a general requirement for automated verification of every demonstration game or as authorization to establish additional verification locations or technologies without applicable approval.

Do not treat the existence of sample content, fixture data or illustrative integrations as evidence of successfully implemented or verified product capabilities.

### Generated and Local Verification Artifacts

Distinguish maintained test resources from artifacts generated during local or automated verification.

Generated and local verification artifacts may include:

- Test execution reports and logs.
- Coverage reports.
- Temporary fixture copies and generated test inputs.
- Temporary execution directories and intermediate files.
- Local diagnostic output.
- Local saves and other test-generated state.
- Other transient verification resources.

Do not commit generated test reports, local verification artifacts, private game content, local saves, credentials or other excluded resources.

Follow the approved repository exclusion requirements and applicable security and information protection policies.

Use appropriate approved temporary or excluded locations for transient verification resources.

Do not treat repository ignore rules as a security boundary or a substitute for reviewing material before publication.

Preserve intentionally maintained expected-result representations, approved reference data and committed verification fixtures as distinct from transient generated reports and local execution artifacts.

Where a generated representation is proposed for inclusion as a maintained verification resource, establish its verification purpose, applicable ownership, provenance, expected-result independence and maintenance requirements.

Do not automatically promote generated output into an authoritative test fixture or expected result.

Record applicable verification evidence in the designated development records using approved reporting practices.

Retain additional verification artifacts only according to applicable approved requirements, execution infrastructure and information protection responsibilities.

The organizational requirements for generated and local verification artifacts do not independently establish additional ignore rules, report formats, retention mechanisms, artifact storage infrastructure or execution tooling.

### Directory Documentation and Navigation

Maintain applicable directory documentation in accordance with the Documentation Standards and approved repository organization requirements.

Maintain `tests/README.md` as the principal entry point for the test directory.

Describe its approved purpose, responsibilities, boundaries, significant available resources and applicable authoritative references.

Maintain README files in established project-content directories according to the applicable Documentation Standards.

Assess the need for resource-specific documentation and local navigation when introducing meaningful test organizational areas.

Do not establish placeholder directories or unnecessary documentation solely to represent anticipated testing resources.

Directory documentation may describe:

- Principal verification responsibilities.
- Relationships with relevant implementation resources.
- Significant fixtures and supporting verification resources.
- Applicable environment or execution requirements.
- Specialized verification conditions and limitations.
- Relevant authoritative requirements and supporting documentation.

Maintain general testing requirements in the authoritative Testing Standards rather than duplicating them throughout directory README files.

Maintain general execution infrastructure and workflow procedures in their applicable authoritative locations.

Describe actual resource availability and established responsibilities accurately.

Do not represent anticipated test files, planned infrastructure, intended coverage or future verification capabilities as existing or successfully verified.

Maintain applicable links and navigation as significant verification resources and organizational responsibilities evolve.

### Path Consistency and Resource References

Apply the Coding Standards and Documentation Standards to applicable test paths, filenames, resource references, imports and documentation links.

Use exact filename and directory-name capitalization.

Preserve applicable filesystem and execution-environment portability requirements.

Do not rely on case-insensitive path resolution or undocumented environment-specific behavior.

Prefer maintainable resource references consistent with the approved programming language, module and execution environment requirements.

Resolve test-specific resource locations using appropriate approved mechanisms.

Do not introduce unapproved path aliases, module resolution mechanisms, loaders, directory discovery conventions or execution dependencies.

Assess applicable runner discovery, resource loading and execution requirements when the corresponding testing technologies and infrastructure are established.

Verify affected paths, imports, fixture references, documentation links and applicable configuration references when introducing, moving, renaming or removing verification resources.

Preserve resource identities where they form part of an applicable approved interface, compatibility requirement or externally governed resource convention.

### Organization Maintenance and Evolution

Maintain test organization incrementally as approved product capabilities, technical requirements, implementation responsibilities and verification resources evolve.

Prefer extending existing cohesive organizational structures where they continue to satisfy applicable verification responsibilities.

Assess whether changes to source organization, component responsibilities, contracts or integration boundaries require corresponding changes to test organization.

Do not mechanically mirror every source refactoring or implementation relocation when the applicable verification responsibilities and existing organization remain appropriate.

Maintain traceability between relevant approved requirements, implementation responsibilities, test resources and verification evidence.

Assess the effects of organizational changes on test discovery, execution, imports, resource loading, fixture ownership, documentation, applicable configuration and verification evidence.

Verify affected relationships and execution behavior as appropriate after authorized organizational changes.

Do not assume that moving or renaming a test resource preserves its discovery, execution or verification effectiveness.

Avoid unrelated test reorganizations solely to impose stylistic uniformity during otherwise focused development work.

Routine file and directory organization within approved boundaries may be performed as part of authorized engineering work.

Obtain applicable maintainer approval before materially changing principal repository responsibilities, approved organizational boundaries, architecture-dependent resource placement or established specialized conventions.

Preserve relevant historical verification evidence and traceability when reorganizing current verification resources.

Follow applicable test maintenance, execution, verification evidence, documentation and exception requirements.

Do not treat a proposed organizational improvement as independent authorization to restructure existing resources.

Establish specific test directory structures, testing technologies, execution discovery conventions and infrastructure-related resource locations incrementally through their applicable approved development and technical decisions.

## Test Naming and Identification

### Naming Principles

Use descriptive, consistent and meaningful names for test implementations, test suites, test cases, supporting resources and applicable verification identifiers.

Choose names that communicate the principal verification subject, intended behavior, relevant conditions or supporting responsibility of the associated resource.

Maintain naming consistency with applicable approved requirements, established project terminology, the Coding Standards, the Documentation Standards and approved repository organization.

Prefer descriptive English terminology appropriate to the applicable verification responsibility.

Names should support discoverability, comprehension, diagnostic interpretation, requirements traceability and maintenance.

Avoid unnecessarily generic names, ambiguous abbreviations, misleading descriptions and naming complexity that does not provide meaningful engineering value.

Apply naming conventions according to the actual responsibility of the named resource rather than solely according to its directory location or associated testing category.

Test naming does not independently establish product requirements, approved interfaces, implemented capabilities, verification coverage, execution behavior or testing infrastructure.

### Test Directory Naming

Apply the approved source directory naming conventions to ordinary test directories.

Use descriptive lowercase directory names.

Separate multiple words with hyphens where necessary.

Prefer names that communicate a meaningful verification subject, associated implementation responsibility, specialized verification responsibility or supporting resource ownership.

Maintain broad correspondence with approved source organization where appropriate.

Do not require exact directory-name correspondence where verification responsibilities justify a different organization.

Do not introduce mandatory category directories, numeric ordering prefixes, issue identifiers, temporary development descriptions or arbitrary version suffixes into ordinary test directory names.

Preserve applicable platform-required directories, externally governed resource structures and approved specialized naming conventions.

Introduce directories only where their actual verification responsibilities or approved organizational needs justify them.

Apply the test organization and resource placement requirements established in these standards.

### JavaScript Test Implementation Filenames

Use descriptive filenames for ordinary first-party JavaScript test implementation files.

Use the lowercase `.test.js` suffix for JavaScript files principally responsible for implementing executable test cases or suites.

Apply the following naming conventions to the filename portion preceding `.test.js`.

| Principal verification subject | Naming convention | Illustrative filename |
|---|---|---|
| A named class | PascalCase | `ValidationResult.test.js` |
| A named function | camelCase | `validateInput.test.js` |
| A cohesive collection of related functions | camelCase | `numericUtilities.test.js` |
| A component or behavioral responsibility | camelCase | `inputProcessing.test.js` |
| A contract, integration boundary or workflow | camelCase | `initializationWorkflow.test.js` |
| A specialized verification responsibility | camelCase | `moduleBoundaries.test.js` |

Where a test implementation principally verifies a named class or named function, prefer a filename corresponding to the applicable declaration's identifier.

Where the principal verification subject consists of multiple related implementation resources, use a descriptive filename representing their cohesive verification responsibility.

Where multiple test files verify distinct responsibilities associated with the same named implementation resource, use descriptive qualifiers or responsibility-oriented names to distinguish their intended verification objectives.

A test file that verifies behavior involving several classes does not independently require PascalCase naming.

A test file containing test-specific class declarations does not require PascalCase naming unless its principal verification subject otherwise justifies that convention.

Do not create unnecessary test files solely to establish filename correspondence with individual source declarations.

Distinguish test implementation filenames from ordinary supporting JavaScript module filenames.

Do not apply the `.test.js` suffix to files whose principal responsibility is providing fixtures, helpers, test doubles or other non-test supporting resources.

A test verifying the behavior of a supporting resource may use the ordinary test implementation naming convention.

Preserve the approved native ECMAScript module and JavaScript requirements.

Alternative extensions, specialized filenames or externally governed names may be used where an applicable approved environment, resource format, discovery requirement or technical decision justifies the variation.

Do not establish an alternative module system, additional programming language, test framework or execution technology through filename conventions.

The `.test.js` naming convention does not independently establish runner discovery behavior, test execution mechanisms or compatibility with a particular testing technology.

Verify applicable filename recognition and discovery behavior when the corresponding testing technologies and infrastructure are established.

### Test Suite Naming

Use descriptive suite names where test cases are organized into named suites or equivalent groupings.

A suite name should identify its principal verification subject, applicable responsibility, relevant behavioral area or meaningful verification context.

Prefer names that provide useful context for understanding the associated test cases and interpreting verification results.

A suite name may correspond to a named class, function, component, interface, technical contract, workflow or other meaningful verification responsibility.

Use established identifier spelling and capitalization where a suite name intentionally refers to an existing named implementation resource.

Use readable descriptive terminology where a suite represents behavior or responsibilities rather than an individual named declaration.

Nested suite names may provide additional context where the resulting organization improves clarity and maintainability.

Do not introduce nested suites solely to reproduce the source directory hierarchy, testing classification catalog or implementation call structure.

Do not require a named suite for every test implementation where the test cases and surrounding context already provide sufficient identification.

Avoid redundant suite names and unnecessary repetition of information already supplied by meaningful surrounding context.

Suite names and grouping conventions do not independently establish a required testing framework, suite declaration mechanism or execution hierarchy.

### Test Case Naming

Use descriptive test case names that communicate the intended verification objective and expected behavior.

Prefer concise present-tense behavioral phrases for ordinary test case descriptions.

Include relevant conditions, inputs, expected outcomes or required effects where they are necessary to distinguish the verification objective.

A useful test case name should enable contributors to understand the principal behavior being verified without requiring immediate inspection of the complete test implementation.

Use surrounding suite or verification context to avoid unnecessary repetition where the resulting test identification remains clear.

Prefer names that distinguish successful behavior, expected unsuccessful outcomes, invalid input, relevant boundary conditions, state preservation and other materially different verification objectives.

Describe the expected behavior of the test subject rather than merely stating that a test exists or an operation is being executed.

Do not use generic descriptions such as `test1`, `works correctly`, `basic test` or equivalent names when they fail to communicate a meaningful verification objective.

Do not require a universal test case naming prefix, sentence template or grammatical structure where another descriptive form communicates the verification objective more clearly.

Do not require every test name to include the complete setup, action sequence, expected result and applicable requirement reference.

Include sufficient information to distinguish materially different test scenarios.

Names should be distinguishable within their applicable suite, file or other meaningful reporting context.

Do not require test case names to be globally unique throughout the entire repository.

Where multiple test cases have equivalent descriptions in different verification contexts, preserve sufficient surrounding context to distinguish their execution results and intended responsibilities.

Do not treat a descriptive test name as evidence that its implementation actually verifies the stated behavior.

Maintain consistency between the test description, actual test conditions, assertions and applicable expected results.

### Parameterized and Generated Test Identification

Where approved test implementations exercise multiple representative inputs, conditions or generated scenarios, maintain sufficient identification of individual cases or relevant scenario groups.

Prefer descriptive scenario labels where they improve comprehension and diagnostic usefulness.

Include meaningful input characteristics, condition names, boundary descriptions or other appropriate distinctions where individual scenario outcomes need to be understood independently.

Do not rely solely on arbitrary numerical case positions where more meaningful identification is practical and materially improves diagnosis.

Numerical indexes may supplement descriptive identification or distinguish generated scenarios where appropriate.

Where scenario identity depends on generated inputs, random generation, recorded seeds or other relevant generation conditions, preserve sufficient applicable information to identify and reproduce material failures.

Do not include credentials, private content, sensitive values or unauthorized information in generated case names, reporting identifiers or diagnostic descriptions.

Do not generate excessively large or unintelligible case names from complete input representations where concise identification and separately controlled diagnostic information provide sufficient evidence.

Apply the applicable determinism, repeatability, test data, security and verification evidence requirements.

Parameterized and generated test naming conventions do not independently require a particular testing framework, data-driven execution mechanism, random generator or property-testing technology.

### Test Support Resource Naming

Apply the Coding Standards to ordinary JavaScript files and declarations whose principal responsibilities involve test support rather than executable test cases.

Use meaningful names that communicate the supporting responsibility of the resource.

| Principal supporting responsibility | Illustrative filename |
|---|---|
| Fixture construction function | `createTestInput.js` |
| Cohesive fixture construction utilities | `inputFixtures.js` |
| State preparation function | `prepareTestState.js` |
| Test-specific assertion helper | `assertStatePreserved.js` |
| Independently established reference calculation | `calculateReferenceTotal.js` |
| Synthetic collaborator class | `FakeInputProvider.js` |
| Test-specific resource management utilities | `testResources.js` |

Use test-specific qualifiers where they communicate a meaningful responsibility or distinguish a supporting resource from a corresponding production resource.

Do not require every helper, utility, variable or supporting type to contain a `test` prefix or suffix when its purpose is already clear from its name and context.

Avoid broad or misleading support resource names that obscure distinct responsibilities.

Prefer names that identify what a supporting operation creates, prepares, verifies, observes, substitutes or manages.

Where a supporting resource provides a substitute collaborator, use a name that accurately communicates its role and applicable behavior.

Do not represent a test double or synthetic implementation as a complete production implementation through its naming or documentation.

Apply the applicable test double, support resource, source documentation and maintainability requirements.

### Test Data and Fixture Naming

Use descriptive names for maintained test data and fixture resources.

Prefer lowercase, hyphen-separated descriptive filenames for ordinary non-source fixture resources.

Use filename extensions appropriate to the intended resource format or applicable specialized verification purpose.

Choose names that communicate the principal verification condition, data responsibility, relevant representation, applicable compatibility requirement or intended use.

| Fixture responsibility | Illustrative filename |
|---|---|
| Representative valid input | `valid-input.json` |
| Input containing an invalid identifier | `invalid-identifier.json` |
| Deliberately malformed representation | `malformed-input.json` |
| Required boundary scenario | `maximum-value.json` |
| Shared reference data | `reference-values.json` |
| Version-specific compatibility data | `format-v1.json` |

These examples do not establish product data schemas, identifier rules, format versions or supported limits.

Use qualifiers such as `valid`, `invalid`, `malformed`, `empty`, `minimum`, `maximum`, `reference` or version identifiers where they accurately communicate a meaningful verification distinction.

Do not name a resource as valid, canonical, authoritative or verified unless that characterization is justified by its intended conditions and applicable requirements.

Preserve exact externally governed filenames, format-specific identities, compatibility representations and intentionally specialized names where they are relevant to verification.

Do not rename, normalize or otherwise alter meaningful fixture identifiers or representations solely to impose ordinary source or resource naming conventions.

Deliberately invalid file extensions, filenames, paths and identifiers may be maintained where they are required to verify applicable behavior and can be represented safely within the approved development environment.

Assess applicable filesystem portability, repository integrity and security considerations when constructing specialized filename or path scenarios.

Where a specialized representation cannot be safely or portably maintained as a repository resource, use an appropriate approved verification approach that preserves the intended test objective.

Do not expose private content, confidential information, credentials or other sensitive values through fixture filenames or identifiers.

Apply the applicable test data, fixture preservation, security, licensing and information protection requirements.

### JavaScript Identifiers Within Test Resources

Apply the approved JavaScript identifier naming conventions to test implementations and supporting source resources.

Use descriptive identifiers that communicate relevant test conditions, inputs, expected values, observed results, affected state and supporting responsibilities.

Prefer meaningful distinctions between expected and actual results where both are represented.

Use contextual qualifiers where they improve understanding of state, ownership, lifecycle, conditions or verification objectives.

Appropriate illustrative identifiers include:

- `expectedResult`
- `actualResult`
- `validInput`
- `invalidInput`
- `initialState`
- `resultingState`
- `expectedCount`
- `actualCount`
- `referenceValue`
- `candidateValue`

These identifiers are examples rather than mandatory names.

Do not require test implementations to declare separate variables for values that are more clearly expressed directly within the applicable verification statements.

Do not introduce routine type-encoding prefixes, test-specific naming markers or redundant qualifiers where they do not improve comprehension.

Preserve applicable contract-defined property names, authored identifiers, diagnostic codes, serialized fields and other externally governed values.

Do not apply ordinary JavaScript identifier conventions to test data values whose exact representation forms part of the intended verification scenario.

Apply the applicable Coding Standards, source documentation and specialized representation requirements.

### Regression and Requirements Identification

Maintain meaningful identification of tests that verify approved requirements, defect corrections and regression protection.

Prefer naming regression tests according to the behavior or condition being protected rather than solely according to an issue number or historical defect identifier.

Include applicable issue, contract or requirement references where they materially improve traceability, comprehension or maintenance.

Such references may be established through descriptive test documentation, associated source comments, applicable development records or other appropriate traceability mechanisms.

An approved defect identifier may supplement a descriptive test name where doing so provides meaningful value.

Do not require issue identifiers, requirement identifiers or defect numbers in every regression test name, filename or directory.

Do not introduce mandatory test case identification schemes, numeric test identifiers, classification prefixes or separate test inventories without a demonstrated requirement and applicable approval.

Where an approved requirement or verification mechanism establishes a stable identifier, preserve its identity and applicable references.

Do not confuse a descriptive test identifier with successful verification evidence.

Apply the requirements traceability and regression verification requirements established in these standards.

### Naming Consistency, Portability and Maintenance

Apply the Coding Standards to applicable filename, directory-name, identifier and path consistency requirements.

Preserve applicable filesystem compatibility, exact path capitalization and approved execution environment requirements.

Do not introduce sibling resources whose names differ only by capitalization.

Avoid ordinary filenames and directory names containing spaces, filesystem-incompatible characters, reserved platform names or unnecessary punctuation.

Specialized verification resources may intentionally exercise such naming conditions where their representation and execution are safe, appropriate and authorized.

Maintain names consistent with the actual responsibilities and intended verification objectives of the associated resources.

Review affected test names, identifiers, references and supporting documentation when approved requirements, verification subjects or resource responsibilities materially change.

Correct misleading or obsolete test names where their continued use would impair comprehension, traceability or diagnostic interpretation.

Do not rename unrelated verification resources solely to impose stylistic uniformity during otherwise focused development work.

Assess applicable test discovery, execution filtering, reporting, fixture loading, import, documentation and configuration impacts before renaming established verification resources.

Verify affected resource references and applicable execution behavior following authorized changes.

Preserve relevant historical issue records, revision-specific verification evidence and traceability when current verification resources are renamed.

Do not assume that a renamed test remains discoverable or that previously recorded evidence independently verifies the renamed implementation.

Obtain applicable approval before introducing materially different naming conventions, externally significant identifier changes or specialized naming requirements.

Follow applicable organization, maintenance, review and exception procedures.

Establish additional technology-specific discovery, filtering, reporting and identification conventions through their applicable separately approved decisions.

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
