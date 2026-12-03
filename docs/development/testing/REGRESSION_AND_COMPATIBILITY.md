# Testing Standards — Regression and Compatibility

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Regression and Compatibility Verification](#regression-and-compatibility-verification)
  - [Change-Related Verification Principles](#change-related-verification-principles)
  - [Change Impact Assessment](#change-impact-assessment)
  - [Defect Investigation and Reproduction](#defect-investigation-and-reproduction)
  - [Defect Confirmation and Corrective Verification](#defect-confirmation-and-corrective-verification)
  - [Regression Protection for Corrected Defects](#regression-protection-for-corrected-defects)
  - [Regression Verification for Other Changes](#regression-verification-for-other-changes)
  - [Refactoring and Behavior-Preserving Changes](#refactoring-and-behavior-preserving-changes)
  - [Approved Requirement Changes and Supersession](#approved-requirement-changes-and-supersession)
  - [Compatibility Authority and Scope](#compatibility-authority-and-scope)
  - [Public Interface and Contract Compatibility](#public-interface-and-contract-compatibility)
  - [Data and Representation Compatibility](#data-and-representation-compatibility)
  - [Version-Related Compatibility](#version-related-compatibility)
  - [Runtime, Host and Distribution Compatibility](#runtime-host-and-distribution-compatibility)
  - [Interoperability and External Integrations](#interoperability-and-external-integrations)
  - [Regression and Compatibility Evidence](#regression-and-compatibility-evidence)
  - [Regression and Compatibility Maintenance](#regression-and-compatibility-maintenance)

## Regression and Compatibility Verification

### Change-Related Verification Principles

Assess applicable verification requirements whenever approved development activities introduce or modify implementation behavior, technical contracts, dependencies, configuration, supporting resources or execution environments.

Distinguish defect confirmation, regression verification and compatibility verification.

Defect confirmation establishes whether an identified defect has been corrected.

Regression verification evaluates whether changes have adversely affected existing required behavior or other approved properties.

Compatibility verification evaluates conformity with applicable approved interface, representation, version, environment and interoperability requirements.

These verification responsibilities may overlap and may be addressed through common verification activities where the resulting evidence adequately addresses their respective objectives.

Do not require separate test implementations solely to classify equivalent verification activities differently.

Preserve applicable approved behavior rather than every historical or incidental implementation characteristic.

Establish verification expectations from current applicable approved requirements and explicitly preserved compatibility commitments.

Do not treat an observed historical behavior as a binding requirement solely because it existed in an earlier implementation, test, release or development branch.

Apply the authoritative Issue Management, Coding Standards, Language and Runtime Standards, technical contracts and applicable testing requirements.

### Change Impact Assessment

Assess the direct and indirect verification implications of authorized changes.

Identify applicable approved requirements, affected implementation responsibilities, relevant dependencies, integration boundaries and existing verification resources.

Consider changes to:

- Observable behavior and supported operations.
- Public and internal interfaces.
- Data representations and technical contracts.
- Validation and failure-handling responsibilities.
- State ownership, mutation and lifecycle behavior.
- Security and authority boundaries.
- Dependencies, algorithms and resource management.
- Runtime and environment requirements.
- Supporting fixtures and verification utilities.
- Development, packaging and execution infrastructure.
- Other materially affected requirements and responsibilities.

Assess verification impacts beyond the files or declarations directly modified where dependent behavior or shared responsibilities may be affected.

Do not assume that a small source change has a correspondingly small behavioral or compatibility impact.

Do not assume that a change with no intended behavioral effect cannot introduce a regression.

Identify existing verification evidence that remains applicable, evidence requiring renewal and material verification gaps.

Select verification activities according to actual change impacts, relevant requirements, available evidence and material risks.

Record material verification scope decisions, assumptions and limitations in the applicable development context.

Do not establish mandatory impact-analysis tooling, dependency-analysis infrastructure or formal change-impact matrices without a demonstrated requirement and applicable approval.

### Defect Investigation and Reproduction

Investigate suspected defects according to the authoritative Issue Management and Security Policy requirements.

Distinguish reported behavior, independently observed behavior, approved expectations, suspected causes and confirmed findings.

Establish the governing requirement before representing an observed behavior as a defect.

Where an applicable requirement is missing, ambiguous or conflicting, seek appropriate resolution rather than introducing an unapproved expectation through a regression test.

Preserve relevant reproduction conditions, including applicable implementation revisions, inputs, initial state, operation sequences, environment characteristics and observed results.

Prefer reproducible verification of the suspected defect where safe, practical and appropriate to the authorized investigation.

Establish sufficient evidence that a reproduction scenario reaches the intended behavior and evaluates the relevant incorrect outcome.

Do not treat an unrelated setup failure, exception or execution limitation as confirmation of the reported defect.

Failure to reproduce an intermittent or environment-dependent defect does not independently establish that the defect does not exist.

Evaluate credible diagnostic information and other applicable evidence where direct reproduction is unavailable or incomplete.

Preserve the distinction between confirmation of a defect and confirmation of its underlying cause.

Do not invent a cause where the available evidence does not establish one.

Do not perform unauthorized changes, destructive verification, production experiments or exposure of sensitive information solely to reproduce a defect.

Follow applicable private vulnerability reporting requirements.

Defect investigation does not independently authorize corrective implementation.

### Defect Confirmation and Corrective Verification

Establish verification objectives for authorized defect corrections according to the approved defect findings, corrective scope and applicable acceptance criteria.

Where safe and practical, prefer establishing a verification scenario that demonstrates the incorrect behavior before implementing the correction.

A pre-correction verification scenario should distinguish the identified defect from unrelated execution failures and incorrect test expectations.

Where an existing test already detects the defect adequately, use or refine that test rather than unnecessarily duplicating it.

Verify the corrected behavior against independently established expectations.

Where applicable, verify related successful behavior, unsuccessful outcomes, invalid conditions, boundaries, state effects, security responsibilities and affected invariants.

Do not infer successful correction solely from an implementation change, removal of an error message or successful execution of an unrelated test.

Verify the behavior that constituted the original defect.

A correction addressing one manifestation of a defect does not independently establish correction of every related condition.

Assess materially related scenarios and underlying responsibilities where the nature or consequences of the defect justify additional verification.

Where pre-correction execution is impractical, unsafe, unavailable or otherwise inappropriate, preserve the applicable defect evidence and document the relevant limitation.

Use sufficient alternative evidence to establish the correction within its actual verified scope.

Do not require execution of every historical implementation, restoration of retired environments or deliberate reintroduction of a defect solely to demonstrate pre-correction failure.

Apply the approved verification result classifications and completion requirements.

### Regression Protection for Corrected Defects

Establish durable regression protection for confirmed and corrected defects where applicable and practical.

Prefer maintained automated regression tests where recurring behavioral verification provides meaningful value and can be implemented proportionately.

A regression test should evaluate the required behavior or invariant whose violation constituted the defect.

Preserve meaningful verification of the conditions under which the defect occurred.

Use representative additional scenarios where they provide evidence that the relevant correction is not limited to an incidental reproduction case.

Avoid introducing unnecessarily broad test assertions that constrain unrelated implementation behavior.

Do not create a regression test that merely confirms the presence of a particular source change, internal implementation structure or corrective mechanism unless that characteristic is itself an applicable requirement.

Maintain appropriate references to defect records and governing requirements where they materially improve traceability or maintenance.

Prefer descriptive behavioral test names over names consisting solely of defect identifiers.

Where existing tests provide sufficient regression protection, identify the applicable evidence and avoid unnecessary duplication.

Where durable executable regression protection is not practical or applicable, assess appropriate alternative verification or documented corrective responsibilities.

Record material limitations and obtain applicable approval where a required verification obligation cannot be satisfied.

Preserve applicable security, information protection and licensing requirements when maintaining regression inputs and reproduction resources.

Do not retain actual credentials, unauthorized private information or uncontrolled external dependencies solely to reproduce a historical defect.

### Regression Verification for Other Changes

Assess regression verification requirements for feature development, refactoring, optimization, maintenance, dependency changes, infrastructure changes and other authorized modifications.

Verify existing required behavior that may be affected by the change.

Include applicable directly affected and indirectly affected responsibilities.

Select focused verification where the affected scope can be established reliably and focused checks provide sufficient evidence.

Extend verification to broader component, integration, system or end-to-end responsibilities where the change may affect their behavior.

Consider the need for broader verification when changes affect shared implementation resources, public interfaces, common validation mechanisms, security boundaries, state management, dependency relationships or other widely used responsibilities.

Do not limit regression verification solely to the tests associated with modified files when material indirect impacts are possible.

Do not require exhaustive execution of every available test for every intermediate development activity regardless of its scope.

Apply all applicable approved integration, review, release and completion verification requirements.

Where broader execution is practical and provides meaningful additional confidence, prefer obtaining that evidence at the appropriate development stage.

Preserve the distinction between targeted development verification and verification required for integration or final completion.

Do not represent targeted successful execution as successful execution of a broader test inventory that was not exercised.

### Refactoring and Behavior-Preserving Changes

Verify applicable existing behavior following authorized refactoring and other changes intended to preserve observable requirements.

Establish the behavior, properties and technical constraints that the change must preserve.

Assess affected architectural, security, compatibility, resource ownership and performance requirements where applicable.

Use existing verification evidence to establish an appropriate baseline where its applicability can be demonstrated.

Perform applicable pre-change verification where necessary to establish the baseline or investigate uncertainty.

Perform applicable post-change verification against the required preserved behavior.

Do not classify a change as behavior-preserving solely because it has been described as refactoring, cleanup or optimization.

Do not infer compatibility or behavioral equivalence solely from matching declaration names, method signatures or source organization.

Avoid modifying meaningful test expectations solely to accommodate an internal refactoring.

Test implementation changes may be necessary when internal verification boundaries or supporting mechanisms legitimately change.

Preserve the approved verification objective when making such changes.

Where a proposed refactoring requires material changes to approved behavior or technical contracts, resolve those changes through the applicable approval process.

### Approved Requirement Changes and Supersession

Distinguish unintended regressions from intentional changes to approved requirements.

Assess the effects of approved requirement changes on existing tests, fixtures, supporting resources, expected results and prior verification evidence.

Update affected verification expectations according to the newly approved requirements and applicable supersession.

Preserve verification of unaffected requirements.

Do not retain obsolete test expectations solely because they were previously approved or successfully verified.

Do not remove tests or weaken assertions solely because the implementation no longer satisfies an unchanged requirement.

Obtain applicable approval before retiring verification responsibilities associated with superseded requirements or materially changing verification obligations.

Maintain sufficient traceability to distinguish approved behavioral changes from unintended regressions.

Preserve applicable historical defect records, approved decisions and revision-specific verification evidence.

Do not rewrite historical verification results to make them appear consistent with subsequently changed requirements.

Apply applicable documentation, versioning, compatibility and change-management requirements.

### Compatibility Authority and Scope

Establish compatibility verification objectives from applicable approved compatibility commitments, technical contracts and support requirements.

Apply the authoritative Language and Runtime Standards and other applicable versioning, interface, distribution and product requirements.

Distinguish compatibility with a required capability from official support for a particular environment, product configuration or distribution.

Preserve the applicable support classifications established by the Language and Runtime Standards.

Do not introduce competing classifications of officially supported, potentially compatible or incompatible environments through testing conventions.

Identify the specific interface, representation, version, configuration, environment or combination of conditions to which a compatibility claim applies.

Distinguish intended compatibility, assessed potential compatibility and compatibility established through actual applicable verification.

Do not infer a universal compatibility commitment from a successful test, an existing fixture, a version identifier or the availability of a development runtime.

Do not infer compatibility with unverified versions, distributions, environments or integrations solely from successful verification of another supported context.

Apply compatibility requirements according to their actual approved scope.

These Testing Standards do not independently establish supported environments, version ranges, minimum platform capabilities, product support periods or release compatibility policies.

### Public Interface and Contract Compatibility

Verify preservation of applicable public interface and technical contract commitments when relevant changes are introduced.

Applicable verification objectives may concern:

- Supported entry points and invocation conditions.
- Required parameters and accepted representations.
- Return values and semantic outcomes.
- Documented error and rejection behavior.
- Required state changes and preservation.
- Observable outputs and ordering.
- Ownership and reference semantics.
- Applicable resource and lifecycle responsibilities.
- Other documented contractual properties.

Select verification objectives according to the actual approved interface commitments.

Verify behavioral compatibility rather than relying solely on declaration names, parameter lists or nominal type correspondence.

Distinguish internal implementation changes from changes to approved externally observable behavior.

Internal exports, test access paths and supporting declarations do not independently become public compatibility commitments because they exist or are exercised by tests.

Do not require indefinite compatibility with private implementation details or incidental behavior.

Verify applicable deprecation, replacement and removal behavior where established by approved requirements.

Obtain applicable approval for incompatible changes according to the governing versioning and development requirements.

### Data and Representation Compatibility

Verify compatibility of data representations, serialized formats and other exchanged resources where applicable approved requirements establish such obligations.

Identify the relevant supported formats, versions, interpretation rules and permitted transformations.

Use appropriate maintained fixtures, independently established reference representations and representative data conditions.

Verify applicable acceptance of supported representations.

Verify applicable rejection, reporting or other required treatment of unsupported, malformed or incompatible representations.

Distinguish successful parsing from successful interpretation, semantic compatibility and preservation of required information.

Do not infer compatibility solely because a representation can be loaded, decoded or parsed without an exception.

Verify required preservation of values, relationships, identifiers, optional information and other relevant representation characteristics.

Where migration or conversion behavior is explicitly supported, verify applicable source and target representations, transformations, failure handling and preservation requirements.

Do not establish implicit migration, conversion, upgrade or downgrade behavior solely through compatibility tests.

Verify exact representation characteristics only where they form part of an applicable requirement.

A successful round trip through the same implementation does not independently establish correctness of the representation or compatibility with another implementation or version.

Use independently established expected representations or other complementary verification where paired encoding and decoding defects could conceal incompatibility.

Preserve meaningful historical fixtures where they continue to represent applicable supported contracts or regression conditions.

Apply the detailed fixture preservation, provenance, licensing and specialized representation requirements.

### Version-Related Compatibility

Assess version-related compatibility according to the applicable approved versioning policies and technical contracts.

Distinguish product implementation versions, public interface versions, data format versions, content versions, saved representation versions and distribution versions where they have independently established responsibilities.

Do not assume that matching version numbers establish compatibility across independently versioned resources.

Do not assume that a product version change automatically requires corresponding changes to every associated representation version.

Verify backward compatibility, forward compatibility and interoperability only where the applicable approved requirements establish those commitments.

Identify the direction and scope of each applicable compatibility requirement.

Do not infer forward compatibility from demonstrated backward compatibility or the reverse.

Verify explicitly supported version combinations and representative incompatible conditions according to the applicable contracts.

Do not require support for retired, unsupported, unreleased or historical versions solely because they remain available.

Recognize applicable distinctions between initial development, pre-release development and stable interface commitments.

Do not use pre-stable development status as independent authorization to alter approved requirements or introduce undocumented incompatible behavior.

A version identifier communicates version-related information according to its governing policy. It does not independently constitute successful compatibility verification.

Establish actual version ranges, compatibility commitments, deprecation policies and migration responsibilities through their applicable approved decisions.

### Runtime, Host and Distribution Compatibility

Verify applicable runtime, host, application and distribution compatibility according to the authoritative Language and Runtime Standards and approved technical requirements.

Identify the relevant execution environments and required capabilities for the implementation or distribution being verified.

Assess applicable language features, module behavior, platform facilities, integration responsibilities and resource-loading requirements.

Verify implementation behavior in the approved development runtime according to its applicable responsibilities.

Verify actual target environment behavior before making official support claims that require such evidence.

Distinguish verification of platform-independent source behavior from verification of host-specific integration and assembled distribution behavior.

Do not infer browser, device, operating-system, embedded-runtime or offline compatibility solely from successful development-runtime execution.

Do not infer packaged-distribution compatibility solely from successful verification of individual source modules.

Where offline operation is an applicable approved requirement, exercise representative required behavior under appropriately established offline conditions.

Where a distribution has specific packaging, loading or environmental requirements, verify the applicable assembled distribution.

Use published specifications and applicable compatibility information to support technical assessment and selection of verification conditions.

Do not substitute published capability information for actual execution verification where official support requires such evidence.

Apply the established capability-based compatibility approach.

Do not unnecessarily restrict compatibility to particular brands, devices or current environment versions where the applicable requirements are expressed in terms of capabilities.

Establish specific environment support matrices and verification infrastructure through applicable separately approved decisions.

### Interoperability and External Integrations

Verify interoperability where approved requirements establish cooperation between distinct components, products, implementations or external facilities.

Identify the applicable integration boundaries, supported representations, operation semantics, ownership responsibilities and environmental conditions.

Verify representative interactions and applicable failure behavior across the required boundaries.

Where applicable compatibility depends on actual communication or resource exchange, exercise the relevant integration using an appropriate authorized environment.

Do not treat a controlled substitute as evidence of successful interaction with an actual external implementation that was not exercised.

Controlled substitutes may provide complementary evidence concerning individual contractual behavior and failure handling.

Distinguish first-party compatibility responsibilities from independent integrator responsibilities established by applicable requirements.

Do not make unsupported claims concerning third-party integrations or independently maintained extensions.

Preserve applicable security, information protection and authority boundaries during interoperability verification.

### Regression and Compatibility Evidence

Maintain sufficient evidence to identify the changes, applicable requirements, verification objectives and actual conditions addressed by regression and compatibility activities.

Identify the relevant implementation revision and verification resource revision.

Record material test selections, applicable execution environments, supported version combinations and other relevant conditions.

Distinguish tests selected for execution from tests actually executed and successfully completed.

Preserve applicable pre-correction, post-correction and regression verification evidence.

Identify where existing evidence has been reused and establish its continued applicability.

Do not claim successful regression verification solely because previously obtained evidence exists.

Do not claim successful compatibility across a range of versions or environments where only a subset has been verified.

Report material verification gaps, incompatible behavior, unverified combinations and limitations accurately.

Apply the authoritative verification classifications, support classifications and completion requirements.

Do not introduce competing result classifications through regression or compatibility reporting.

Where required verification cannot be performed or remains unsuccessful, obtain its applicable disposition without altering the actual verification result.

Preserve confidentiality and applicable repository exclusion requirements when recording verification evidence.

### Regression and Compatibility Maintenance

Maintain regression and compatibility verification resources as approved requirements, implementation responsibilities and support commitments evolve.

Review affected tests and supporting resources when defects are corrected, behavior changes, interfaces evolve, dependencies change or execution environments are modified.

Preserve relevant historical evidence and applicable defect traceability.

Assess whether existing regression tests continue to evaluate meaningful required behavior.

Correct invalid expectations, unreliable reproduction scenarios and obsolete supporting resources within applicable authorized scope.

Consolidate unnecessarily duplicated regression tests where sufficient verification effectiveness and traceability can be preserved.

Do not retire meaningful regression protection solely because a defect has not recurred recently.

Do not retain obsolete compatibility tests that impose superseded requirements after their appropriate approved disposition.

Review the applicability of historical fixtures, supported version combinations and compatibility claims when governing requirements change.

Assess verification effects when removing, replacing or reorganizing regression and compatibility resources.

Obtain applicable approval before materially changing supported compatibility commitments, verification requirements or established exception dispositions.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow the applicable testing, documentation, security, execution, evidence, maintenance, exception and development completion requirements.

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
