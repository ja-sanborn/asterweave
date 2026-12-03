# Testing Standards — Fixtures and Test Data

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Test Data, Fixtures and Specialized Representations](#test-data-fixtures-and-specialized-representations)
  - [Test Data and Fixture Principles](#test-data-and-fixture-principles)
  - [Synthetic and Representative Test Data](#synthetic-and-representative-test-data)
  - [Test Data Selection and Sufficiency](#test-data-selection-and-sufficiency)
  - [Inline Data, Fixture Files and Construction Utilities](#inline-data-fixture-files-and-construction-utilities)
  - [Fixture Placement and Shared Responsibilities](#fixture-placement-and-shared-responsibilities)
  - [Mutable Fixture State and Ownership](#mutable-fixture-state-and-ownership)
  - [Valid Baselines and Controlled Variations](#valid-baselines-and-controlled-variations)
  - [Invalid and Specialized Representations](#invalid-and-specialized-representations)
  - [Serialized and Runtime Representations](#serialized-and-runtime-representations)
  - [Exact Representation Preservation](#exact-representation-preservation)
  - [Independent Expected Results and Reference Data](#independent-expected-results-and-reference-data)
  - [Maintained Expected-Output Representations](#maintained-expected-output-representations)
  - [Generated and Parameterized Test Data](#generated-and-parameterized-test-data)
  - [Historical and Compatibility Fixtures](#historical-and-compatibility-fixtures)
  - [Representative Domain and Integration Fixtures](#representative-domain-and-integration-fixtures)
  - [Public Samples and Demonstration Resources](#public-samples-and-demonstration-resources)
  - [Information Protection and Credential Handling](#information-protection-and-credential-handling)
  - [Provenance, Licensing and Contribution Rights](#provenance-licensing-and-contribution-rights)
  - [Fixture Documentation and Identification](#fixture-documentation-and-identification)
  - [Temporary and Generated Verification Artifacts](#temporary-and-generated-verification-artifacts)
  - [Fixture Review and Maintenance](#fixture-review-and-maintenance)

## Test Data, Fixtures and Specialized Representations

### Test Data and Fixture Principles

Maintain test data and fixtures as engineering resources supporting meaningful verification of applicable approved requirements.

Test data comprises information and representations used to establish verification conditions, exercise intended behavior, evaluate observed results or otherwise support an applicable verification objective.

A fixture is an intentionally established test data resource, prepared state, representation or supporting arrangement used to establish or preserve applicable verification conditions.

Reference data comprises independently justified information used to evaluate observed behavior or establish applicable expected results.

These definitions do not establish mandatory fixture classes, file formats, schemas or preparation mechanisms.

Select test data and fixtures according to their actual verification purposes, applicable requirements, representation characteristics, ownership responsibilities and maintenance needs.

Prefer purpose-driven, understandable and representative verification data over unnecessarily large, complex or generalized fixture resources.

Establish sufficient data to exercise the intended verification conditions and evaluate the relevant behavior.

Do not include unrelated data solely to imitate the apparent complexity of production resources.

Do not represent the existence of fixture data as evidence that corresponding product capabilities are implemented, supported or successfully verified.

Apply the approved test organization, naming, source conventions, test design, isolation, reliability, boundary, compatibility and coverage requirements.

### Synthetic and Representative Test Data

Prefer intentionally constructed synthetic data for ordinary verification activities.

Use synthetic representations that meaningfully exercise the applicable requirements without depending unnecessarily on actual personal information, private content, production data or externally controlled resources.

Establish representative data characteristics according to the intended verification objectives.

Relevant characteristics may include valid and invalid values, relationships, identities, sizes, representations, initial conditions, operation sequences and applicable boundary conditions.

Preserve meaningful differences between conditions that require different behavior.

Do not assume that simplified synthetic data is sufficient where the applicable requirement depends on more complex relationships, realistic workloads or representative integration conditions.

Use larger or more realistic synthetic fixtures where their additional characteristics provide meaningful verification evidence.

Do not introduce unrelated domain assumptions, fictional mechanics or product requirements solely to construct representative data.

Do not require realistic names, personal identities or production-derived information where synthetic equivalents provide sufficient verification.

Treat realistic appearance as distinct from suitability for verification.

A synthetic fixture must establish the characteristics necessary for its intended verification objective, regardless of whether it resembles ordinary production content.

Apply the applicable security, information protection, licensing and contribution-rights requirements.

### Test Data Selection and Sufficiency

Select test data according to applicable approved requirements, verification conditions, representative partitions, material risks and intended coverage.

Identify the characteristics that must be present for the intended behavior to be exercised.

Establish relevant valid, invalid, boundary, absent, empty, specialized and incompatible conditions where applicable.

Use the smallest sufficiently understandable representation that preserves the intended verification objective and applicable relationships.

Minimal fixture size is a preference rather than an independent verification requirement.

Use broader fixtures where multiple interacting responsibilities, lifecycle conditions, integration behavior or representative workflows require additional information.

Do not simplify a fixture in ways that remove materially relevant conditions or alter its intended behavior.

Do not assume that a fixture representing a single condition adequately represents every condition within an apparent input partition.

Assess meaningful variations in values, types, relationships, representations and operation conditions.

Avoid unnecessary duplication of equivalent fixture data that does not contribute meaningful additional verification.

Do not require exhaustive combinations of fixture values and representations without an applicable justified requirement.

Apply the approved representative condition, boundary verification, combination coverage and risk-based verification requirements.

### Inline Data, Fixture Files and Construction Utilities

Prefer straightforward inline test data where the representation is sufficiently small, understandable and cohesive with the associated verification scenario.

Use maintained fixture files where representation requirements, size, complexity, reuse, provenance or maintenance responsibilities justify separation.

Use fixture construction functions or other appropriate supporting resources where they provide meaningful benefits for independent state construction, representative variations or repeated setup responsibilities.

Do not require every test to load a separate fixture file.

Do not require every fixture to be constructed through a factory or shared support module.

Do not require fixture data to be maintained exclusively as executable source, serialized resources or another particular representation.

Select fixture representations according to their intended verification purposes and applicable approved resource formats.

Keep material scenario-specific values and verification assumptions sufficiently visible or understandable.

Avoid fixture construction abstractions that obscure meaningful input characteristics, required conditions or expected outcomes.

Use defaults and configurable fixture construction where they improve clarity and reuse without introducing hidden assumptions.

Do not silently supply required values, repair invalid conditions or normalize specialized inputs when their absence or invalidity is the verification objective.

Apply the applicable test support, organization, naming and Coding Standards requirements.

### Fixture Placement and Shared Responsibilities

Maintain test-specific fixtures in the applicable test organization established by these standards.

Prefer locating fixtures used by a focused test file or cohesive verification responsibility near the associated verification resources where practical.

Use shared fixture locations where demonstrated reuse, common ownership or meaningful maintenance benefits justify them.

Do not establish a mandatory centralized fixture collection.

Establish clear responsibilities for shared fixtures, including their intended verification purposes, applicable consumers and material maintenance constraints.

Assess whether modifying a shared fixture could alter the verification conditions or expected results of other activities.

Preserve relevant scenario independence and traceability when fixture resources are reused.

Separate fixture resources where materially different representations, version commitments, ownership responsibilities or verification purposes justify separation.

Maintain applicable documentation and references according to the approved Documentation Standards and test organization requirements.

Do not introduce speculative fixture directories, registries or resource management infrastructure solely to represent anticipated future verification needs.

### Mutable Fixture State and Ownership

Establish appropriate ownership and lifecycle responsibilities for fixture data and prepared verification state.

Distinguish maintained reference representations from mutable runtime values constructed or loaded from those representations.

Prefer independent construction of mutable fixture state for independent test cases where the test subject or supporting resources may modify, retain or otherwise affect the data.

Preserve applicable independence between repeated executions of the same verification scenario.

Do not assume that loading a fixture once and sharing its resulting mutable object preserves test independence.

Do not assume that a new outer object, constant binding, shallow copy or shallow freeze establishes independence of relevant nested values.

Assess shared references, mutable collection contents, retained objects, accessors and other representation characteristics that may affect fixture ownership.

Use appropriate construction, copying, isolation or restoration mechanisms according to the actual representation and applicable verification requirements.

Do not establish one universal copying, cloning, serialization or immutability mechanism for all fixtures.

Do not use a copying or transformation mechanism that changes the characteristics relevant to the intended verification objective.

Preserve applicable reference identity, relationships, cycles, descriptors, collection semantics or specialized values where those characteristics are material to the scenario.

Where a fixture intentionally contains shared mutable references, establish that relationship within the applicable independently controlled verification scenario.

Distinguish intentional reference sharing within a scenario from unintended sharing between independent scenarios.

Apply the approved isolation, resource ownership, copying and reference semantics requirements.

### Valid Baselines and Controlled Variations

Establish suitable valid baseline data where verification concerns a meaningful variation from otherwise valid conditions.

Verify material assumptions concerning the baseline where incorrect baseline conditions could prevent the intended verification behavior from being exercised.

Construct controlled variations that introduce the relevant changes, invalid conditions or boundary characteristics.

Prefer changing only the conditions necessary to exercise a focused verification objective where doing so improves causal understanding.

Multiple related conditions may be introduced together where the verification objective concerns their interaction, precedence or combined effects.

Do not require every negative scenario to originate from a valid baseline where direct construction of the intended invalid representation is clearer or necessary.

Do not inadvertently introduce unrelated invalid conditions that prevent meaningful evaluation of the intended scenario.

Where a fixture deliberately contains multiple invalid conditions, preserve the relevant distinctions between independent and dependent validation responsibilities.

Identify material assumptions concerning baseline validity and controlled variations.

Do not infer baseline validity solely because a production validator accepts the fixture.

Use independently established expectations and appropriate complementary verification where baseline correctness is material.

Apply the approved test preparation, validation, failure and boundary verification requirements.

### Invalid and Specialized Representations

Maintain deliberately invalid or specialized representations where their characteristics are necessary to evaluate applicable approved requirements.

Applicable representations may include:

- Malformed or incomplete serialized data.
- Syntactically valid data that violates applicable structural or semantic requirements.
- Missing, explicit null, explicit undefined and other materially distinct value conditions.
- Duplicate member names and other specialized serialized representations.
- Unsupported numeric representations and unsafe arithmetic conditions.
- Cyclic or intentionally shared reference relationships.
- Specialized object, collection and property characteristics.
- Unsupported identifiers, references, versions or resource conditions.
- Meaningful encoding, whitespace or line-ending variations.
- Other approved negative, boundary, compatibility or security verification inputs.

Select specialized representations according to the actual governing requirements and intended verification objectives.

Do not assume that every specialized representation is relevant to every interface or supported format.

Preserve the characteristic that makes a representation invalid, unusual or otherwise significant to verification.

Do not automatically correct, normalize, sanitize or transform the representation in ways that remove the intended condition.

Identify material specialized characteristics sufficiently to support correct interpretation and maintenance.

Preserve the distinction between verification data and maintained executable implementation.

The presence of a specialized or unsupported source representation does not establish approval to execute it as an ordinary project implementation mechanism.

Use appropriate authorized containment and resource boundaries when constructing or exercising specialized verification inputs.

Apply the approved security, defensive coding, source convention and information protection requirements.

### Serialized and Runtime Representations

Distinguish verification of serialized representations from verification of runtime values constructed from those representations.

Identify the applicable boundary at which the intended verification characteristic must be preserved and evaluated.

Where the verification objective concerns serialized syntax, encoding, member occurrences, exact numeric text or other representation characteristics, provide the relevant serialized representation to the applicable verification subject.

Do not parse and reserialize a representation before verification where doing so would remove or alter the intended characteristic.

Where the verification objective concerns runtime object relationships, property characteristics, specialized values or other runtime semantics, construct the applicable runtime representation directly or through another suitable approved mechanism.

Do not assume that ordinary JSON serialization can preserve every relevant JavaScript value, object relationship or property characteristic.

Do not require specialized runtime values to be represented in JSON where doing so would be impossible or would alter their verification purpose.

Distinguish absence of a property from properties containing explicit values where the governing requirements establish that distinction.

Distinguish numeric values from their serialized textual representations where either characteristic is material to verification.

Apply appropriate comparison semantics to the representation actually being verified.

Do not establish additional parsing rules, serialization guarantees, normalization policies or data format restrictions solely through fixture conventions.

Apply the actual approved format, interface and technical contracts.

### Exact Representation Preservation

Preserve exact text, byte sequences and other representation characteristics where they form part of an applicable verification objective.

Relevant characteristics may include encoding, byte order marks, line endings, whitespace, ordering, repeated member names, escape sequences, numeric notation and malformed or incomplete syntax.

Assess the effects of editing, version-control transformations, formatting, resource loading and generation mechanisms on the intended representation.

Do not assume that the maintained source representation is identical to the runtime input received by the verification subject.

Verify material representation characteristics at the relevant boundary where transformations could conceal the condition being exercised.

Use suitable approved storage, construction or loading mechanisms where ordinary repository text handling cannot reliably preserve the required representation.

Where specialized filenames, paths or filesystem conditions cannot safely or portably be maintained as ordinary repository resources, use appropriate controlled construction or isolated verification environments.

Do not introduce broad formatting, source-control or repository configuration exceptions solely for ordinary fixture convenience.

Obtain applicable approval where exact representation preservation requires a material configuration change or specialized resource convention not already authorized.

Preserve applicable licensing and attribution through suitable accompanying notices where ordinary inline comments would alter the intended representation.

Do not introduce a universal requirement for binary fixtures, checksums, encoding manifests or representation preservation infrastructure.

Establish specific mechanisms where their use is justified through applicable approved decisions.

### Independent Expected Results and Reference Data

Maintain expected-result representations and reference data according to the approved expected-result independence requirements.

Establish expected results from applicable requirements, independently justified calculations, authoritative reference material or other sufficiently independent evidence.

Distinguish data used to exercise the implementation from data used to evaluate the resulting behavior.

A fixture may provide both input and independently established expectations where their respective responsibilities remain understandable.

Do not derive expected results solely from the same unverified behavior being exercised.

Do not automatically treat existing implementation output as correct reference data.

Review externally obtained reference data for applicability, accuracy, provenance, licensing and compatibility with the governing requirements.

Preserve relevant expected-result assumptions and the verification objectives associated with maintained reference representations.

Do not make expected results dependent on mutable values that the test subject may modify in ways that conceal incorrect behavior.

Verify material supporting calculations and reference construction logic where their defects could undermine associated verification.

Do not represent a reference implementation as correct merely because it is maintained separately from the production implementation.

Use complementary verification where paired implementation defects, shared assumptions or correlated calculations could conceal incorrect behavior.

Apply the approved assertion precision, test support and requirements traceability requirements.

### Maintained Expected-Output Representations

Maintained expected-output representations may be used where comparing a complete or materially significant output provides meaningful verification evidence.

Such representations may include independently prepared expected documents, serialized data, structured output, reference text and other approved expected results.

Establish the verification purpose and applicable comparison semantics of each maintained expected-output resource.

Distinguish exact representation requirements from expectations concerning semantic or structural equivalence.

Do not impose exact output formatting, ordering or incidental metadata requirements solely because an expected-output file captures those characteristics.

Preserve representation details where they are established by the applicable contract.

Review material differences between observed output and maintained expectations.

Do not automatically regenerate or replace expected-output resources solely because current implementation output differs from them.

Assess whether a difference identifies a product defect, an incorrect expectation, an approved requirement change or another relevant condition.

Update maintained expectations according to independently justified requirements and applicable authorization.

Preserve meaningful historical verification evidence when approved expectation changes occur.

Do not treat automatic expected-output acceptance as an independent verification mechanism.

These requirements do not establish a mandatory snapshot-testing technology, golden-file framework, approval-testing mechanism or generated-output workflow.

### Generated and Parameterized Test Data

Use generated and parameterized test data where it provides meaningful verification of representative conditions, combinations, boundaries, invariants or other approved requirements.

Establish the applicable purpose, input constraints, generation conditions and independently justified expectations.

Preserve sufficient identification of generated scenarios and relevant reproduction information.

Prefer concrete reproduction inputs where they provide more reliable or accessible evidence than generation parameters alone.

Use controlled variability according to the approved repeatability and determinism requirements.

Do not rely on uncontrolled generation to exercise a particular required condition.

Do not treat large quantities of generated data as sufficient evidence of meaningful behavioral coverage.

Assess the applicability and distribution of generated conditions according to the intended verification objectives.

Apply appropriate resource bounds, termination conditions and ownership responsibilities.

Do not establish unbounded generation workloads or unnecessarily large persistent fixture collections.

Distinguish transient generated verification inputs from maintained fixture resources.

Where a generated representation is proposed for continued maintenance, establish its verification purpose, provenance, ownership and applicable expected-result independence.

Review generated data for meaningful validity or intended invalidity according to the verification scenario.

Do not introduce generators, fuzzing infrastructure, generation libraries or property-testing frameworks without applicable separate approval.

### Historical and Compatibility Fixtures

Maintain historical and version-specific fixtures where they provide meaningful regression or compatibility evidence under applicable approved requirements.

Identify the relevant representation, version, provenance and intended verification purpose.

Preserve historical fixture characteristics required to reproduce a defect or evaluate an approved compatibility commitment.

Do not automatically normalize historical representations to the latest format where doing so would eliminate the compatibility condition being verified.

Distinguish a historical fixture preserved for compatibility from a current-format fixture derived through an approved conversion.

Maintain applicable source and target expectations where migration or conversion behavior is an approved requirement.

Do not infer compatibility solely from the existence of a historical fixture or the ability to parse its representation.

Verify applicable interpretation, semantic behavior, preservation and unsupported-condition handling.

Do not treat historical fixtures as current authoritative data contracts merely because they were previously used by the project.

Assess archived project resources against current approved requirements before their reuse in the canonical project.

Preserve applicable historical evidence, licensing and attribution.

Do not restore historical formats, implementations or fixture hierarchies solely through these testing conventions.

### Representative Domain and Integration Fixtures

Use domain-oriented and integration fixtures where their relationships and behavior provide meaningful verification evidence.

Such fixtures may represent authored content, structured definitions, application state, exchanged data, configuration, resource relationships or other approved product responsibilities.

Establish fixture content according to the applicable approved technical contracts and verification objectives.

Prefer focused domain fixtures for independently meaningful responsibilities where broader integration content would introduce unnecessary conditions.

Use cohesive representative workflows or complete authored examples where the intended verification objective requires interacting responsibilities or assembled behavior.

Preserve meaningful relationships and constraints necessary to exercise the intended scenario.

Do not introduce unnecessary fictional mechanics, game-specific policies or external dependencies into verification of general engine responsibilities.

Keep supporting synthetic implementations, authored test content and maintained production behavior distinguishable.

Do not represent a synthetic game, saved representation, sample resource or constructed state as a successfully functioning product capability without applicable verification.

Distinguish verification of a definition, representation or fixture's validity from verification of the implementation behavior that consumes it.

Establish actual game definition, content, state, persistence and distribution fixture requirements through their applicable approved technical contracts.

### Public Samples and Demonstration Resources

Distinguish maintained test fixtures from resources whose principal responsibility is public demonstration.

A public sample may serve as a verification subject or input where it provides relevant evidence.

Preserve the sample's demonstration responsibilities, applicable contracts, licensing and documentation requirements.

Use dedicated test data where stable controlled conditions, specialized representations, deliberately invalid information or independent maintenance requirements justify separation.

Do not make focused verification unnecessarily dependent on incidental changes to public narrative or demonstration content.

Assess the verification implications of changes to samples used by test implementations.

Do not modify public sample behavior solely to accommodate unrelated test expectations.

Do not duplicate substantial demonstration content into fixture collections without a meaningful verification or maintenance justification.

Apply the approved repository organization and sample resource responsibilities.

### Information Protection and Credential Handling

Protect test data, fixture resources, generated inputs, reference representations and associated verification evidence according to the authoritative Security Policy and applicable contribution requirements.

Use nonfunctional placeholders or synthetic values when verification requires credential-like, identity-like or otherwise sensitive-looking representations.

Do not include actual credentials, authentication secrets, recovery information or other sensitive authentication material in test data.

Do not introduce unauthorized personal information, private game content, local saved games, private playtesting records, confidential reports or other information not authorized for publication.

Prefer independently constructed synthetic information over data derived from sensitive or private resources.

Where a specialized verification activity legitimately requires restricted information, obtain applicable authorization and use appropriately protected environments and handling procedures.

Such authorization does not independently permit committing, publishing or transmitting the information through unauthorized channels.

Do not assume that removing obvious identifiers makes previously sensitive information suitable for publication.

Assess whether retained values, relationships, metadata or combined characteristics could reveal protected information.

Preserve confidentiality when reducing, transforming or sanitizing reproduction material.

Do not alter an intended verification condition through sanitization without assessing the resulting verification implications.

Review applicable fixtures, generated resources, failure output, logs, attachments and supporting evidence before publication or external transmission.

Follow applicable private vulnerability reporting, information protection and repository recovery requirements.

### Provenance, Licensing and Contribution Rights

Establish sufficient provenance and applicable contribution rights for maintained fixture data, reference resources and other verification material.

Apply the governing project license, Contributor Policy, Coding Standards and applicable third-party licensing requirements.

Prefer original synthetic material where it provides sufficient verification evidence and avoids unnecessary rights or provenance uncertainty.

Identify relevant source origins, adaptations, governing licenses and required attribution where material originates from another source.

Do not assume that public availability establishes permission to incorporate or redistribute a resource.

Do not assume that use for testing independently removes licensing or attribution obligations.

Do not make unsupported representations concerning originality, authorship, ownership or contribution rights.

Preserve applicable notices and attribution when copying, transforming or reducing externally sourced resources.

Use suitable accompanying documentation or notices where inserting licensing information directly into the representation would alter its intended verification characteristics.

Do not add synthetic licensing fields to fixture data solely to communicate licensing information.

Resolve material rights, licensing and provenance uncertainties before affected inclusion or distribution.

Obtain applicable maintainer approval for separately licensed or otherwise externally governed material where required.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated data.

Disclose material AI involvement according to the Contributor Policy.

Do not treat generated data as automatically original, accurate, authorized or suitable for verification.

### Fixture Documentation and Identification

Maintain sufficient identification and documentation of fixture resources to support their intended verification use and maintenance.

Apply the approved resource naming, organization, source documentation and Documentation Standards requirements.

Prefer descriptive fixture names that communicate their principal verification purposes or significant characteristics.

Document material fixture assumptions, intended invalidity, representation preservation requirements, applicable version commitments, ownership and provenance where these characteristics are not sufficiently evident.

Identify relevant governing requirements and defect records where they materially improve traceability.

Do not require a separate documentation file or metadata manifest for every simple fixture.

Use applicable test documentation, resource-specific documentation, directory README files or existing development records where they provide sufficient information.

Do not duplicate complete technical contracts within fixture documentation.

Keep fixture descriptions consistent with actual fixture contents and applicable approved requirements.

Distinguish synthetic, historical, generated, externally sourced and demonstration resources where their origins or responsibilities materially affect interpretation.

Do not represent anticipated fixture usage, planned product behavior or unexecuted scenarios as established verification evidence.

### Temporary and Generated Verification Artifacts

Distinguish maintained fixture resources from temporary data and artifacts produced during verification.

Preserve applicable ownership, isolation, resource bounds and cleanup requirements for generated inputs, temporary copies, intermediate representations and local execution output.

Do not modify maintained reference fixtures through ordinary test execution unless an explicitly approved verification responsibility requires a controlled modification.

Use appropriate independently owned copies or controlled temporary resources where verification involves mutation, destructive behavior or transformation.

Do not overwrite maintained expected-result resources automatically during ordinary verification.

Do not commit generated test reports, local verification artifacts, private game content, local saved games or other excluded resources.

Do not promote transient generated output into maintained fixture data without assessing its verification purpose, accuracy, independence, provenance and authorization.

Preserve sufficient reproduction information for material failures without unnecessarily retaining large or sensitive transient resources.

Retain diagnostic artifacts only according to applicable approved requirements and information protection responsibilities.

Apply the approved repository exclusion, cleanup, execution and verification evidence requirements.

Establish specific artifact formats, retention mechanisms and storage infrastructure through their applicable separately approved decisions.

### Fixture Review and Maintenance

Review test data, fixtures and reference resources according to their intended verification purposes and applicable approved requirements.

Assess whether:

- The data establishes the intended verification conditions.
- Relevant representative, invalid and boundary characteristics are preserved.
- Mutable values have appropriate ownership and independence.
- Material assumptions and expected results are independently justified.
- Specialized representations remain intact at the applicable verification boundary.
- Shared resources preserve appropriate cohesion and maintenance responsibilities.
- Historical resources continue to address applicable requirements.
- Provenance, licensing and contribution rights are sufficient.
- Sensitive and unauthorized information remains protected.
- Temporary resources are appropriately managed.
- Applicable documentation and traceability remain accurate.

Review affected fixtures when requirements, representations, interfaces, validation rules, dependencies, environments or verification responsibilities materially change.

Assess the effects of fixture modifications on associated tests, expected results, reproduction conditions and previously obtained evidence.

Correct inaccurate, unreliable, misleading or obsolete fixture resources within applicable authorized scope.

Preserve intentionally invalid or specialized characteristics where they remain applicable to the verification objective.

Do not modify fixture data solely to conceal incorrect implementation behavior or obtain favorable verification results.

Do not remove meaningful historical or regression conditions solely because they are inconvenient to maintain.

Consolidate or retire fixture resources where their responsibilities are superseded, duplicated or no longer applicable and the appropriate disposition has been established.

Obtain applicable approval before materially changing verification obligations, compatibility commitments, specialized resource conventions or established exception dispositions.

Follow the applicable test maintenance, security, execution, evidence, exception and development completion requirements.

## Related Documentation

- [Authoritative entry point](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Local subject index](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [Illustrative examples and technical references](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md#illustrative-examples)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
