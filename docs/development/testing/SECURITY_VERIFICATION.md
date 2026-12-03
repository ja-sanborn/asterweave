# Testing Standards — Security Verification

This page is an authoritative part of [Testing Standards](../TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md). The entry point establishes scope and authority; apply the relevant subject requirements together with other applicable project standards and approved decisions. Use the [local subject index](README.md) to select related requirements rather than retrieving unrelated pages.

## Contents

- [Security, Defensive Coding and Integrity Verification](#security-defensive-coding-and-integrity-verification)
  - [Security Verification Principles](#security-verification-principles)
  - [Authorization and Safe Verification Conditions](#authorization-and-safe-verification-conditions)
  - [Security Risk and Trust Boundary Assessment](#security-risk-and-trust-boundary-assessment)
  - [External Input and Runtime Validation Verification](#external-input-and-runtime-validation-verification)
  - [JavaScript Representation and Property Safety](#javascript-representation-and-property-safety)
  - [Authentication, Identification and Authorization Verification](#authentication-identification-and-authorization-verification)
  - [State Integrity and Reference Protection Verification](#state-integrity-and-reference-protection-verification)
  - [Atomicity, Failure Containment and Recovery](#atomicity-failure-containment-and-recovery)
  - [Numeric, Computational and Resource Safety](#numeric-computational-and-resource-safety)
  - [Safe Interpretation and Executable Collaboration](#safe-interpretation-and-executable-collaboration)
  - [Reentrancy and Operation Interference](#reentrancy-and-operation-interference)
  - [Information Disclosure and Diagnostic Safety](#information-disclosure-and-diagnostic-safety)
  - [Host, External Interaction and Presentation Verification](#host-external-interaction-and-presentation-verification)
  - [Architectural and Dependency Security Verification](#architectural-and-dependency-security-verification)
  - [Complementary Security Verification Methods](#complementary-security-verification-methods)
  - [Verification of Repository Security Safeguards](#verification-of-repository-security-safeguards)
  - [Security Findings and Confidential Reporting](#security-findings-and-confidential-reporting)
  - [Security Corrections and Regression Verification](#security-corrections-and-regression-verification)
  - [Security Verification Evidence and Limitations](#security-verification-evidence-and-limitations)
  - [Security Verification Review and Maintenance](#security-verification-review-and-maintenance)

## Security, Defensive Coding and Integrity Verification

### Security Verification Principles

Verify applicable security, defensive coding, state integrity, resource protection and information protection requirements according to approved requirements and material risks.

Apply the authoritative Security Policy, Coding Standards, Programming Language and Runtime Standards, applicable architecture, technical contracts and approved development requirements.

Distinguish verification of product security behavior from protection of the repository, verification environment and information used during development.

Establish appropriate protections for both responsibilities.

Identify relevant trust boundaries, protected resources, permitted operations, prohibited behavior, security assumptions and material consequences of failure.

Establish independently justified verification expectations according to the applicable approved requirements.

Integrate applicable security and defensive verification into ordinary development and change-related verification activities.

Use complementary verification methods where one method cannot sufficiently establish an applicable security or integrity requirement.

Do not infer security correctness solely from successful ordinary functional verification, structural coverage, source inspection or automated security checks.

Do not represent a finite collection of successful security verification activities as proof that vulnerabilities cannot exist.

Do not establish a universal security architecture, authentication mechanism, authorization model, threat-modeling framework or security certification requirement through these standards.

Apply the approved requirements traceability, isolation, reliability, outcome verification, regression and risk-based coverage requirements.

### Authorization and Safe Verification Conditions

Conduct security and adverse-condition verification within explicitly authorized resources, execution environments and development scope.

Establish the applicable verification purpose, affected resources, authority boundaries and material containment requirements before performing security-sensitive activities.

Prefer synthetic information, controlled collaborators and independently owned verification resources.

Use appropriately isolated environments where adverse verification conditions could affect shared state, execution integrity, external resources or unrelated activities.

Do not access, modify, disrupt or collect information from production, personal, third-party or other unauthorized resources.

Do not infer authorization to perform security investigation from public repository availability, accessible interfaces, available credentials or an existing development assignment.

Authorization to design or implement a security control does not independently authorize unrestricted investigation of external environments.

Do not circumvent repository protections, security safeguards or access restrictions solely to establish a verification condition.

Where verification requires specialized privileges, external interactions, destructive conditions or material environment modifications, establish the applicable separate authorization and containment requirements.

Restrict resource usage and adverse effects to the intended verification environment.

Stop affected verification activities where authority, containment, resource ownership or environment integrity cannot be established reliably.

Follow the authoritative Security Policy and applicable incident response requirements.

### Security Risk and Trust Boundary Assessment

Assess applicable security risks when selecting verification objectives, conditions, depth and complementary methods.

Identify relevant relationships between callers, externally supplied information, implementation components, executable collaborators, protected resources and execution environments.

Consider the consequences of incorrect acceptance, unauthorized access, state corruption, information disclosure, unintended execution and inappropriate resource consumption.

Assess assumptions concerning the origin, validity, ownership and authority of information crossing an applicable boundary.

Give appropriate attention to shared responsibilities and changes that could affect multiple security-sensitive operations.

Consider relevant historical defects, known weakness categories and approved external technical guidance where they provide meaningful verification insight.

Use threat-oriented analysis or other appropriate design assessment where material risks justify additional evaluation.

Do not require a formal threat model, standardized vulnerability score or separate risk register for every development activity.

Do not treat the absence of a documented threat scenario as evidence that a protected responsibility has no security risk.

Do not establish unsupported vulnerabilities or security requirements solely from the presence of a general weakness category.

Preserve the applicable authority of approved technical contracts when translating identified risks into verification objectives.

Apply the approved risk-based verification and change-impact assessment requirements.

### External Input and Runtime Validation Verification

Verify applicable runtime validation and defensive handling of externally supplied information.

Select representative valid, invalid, malformed, incompatible and specialized conditions according to the applicable supported representations and trust boundaries.

Verify required acceptance conditions as well as rejection of prohibited representations.

Assess relevant type, structure, value, reference, identity, relationship, ownership and semantic requirements.

Distinguish successful parsing from structural validity, semantic validity, authorization and satisfaction of applicable invariants.

Verify that required validation occurs before protected operations rely on information whose validity has not been established.

Verify applicable prevention of unsafe dependent processing when required prerequisites are invalid.

Verify appropriate handling of independent findings where the applicable validation contract requires their collection.

Verify that invalid external information does not cause prohibited state changes, resource effects or information disclosure.

Do not infer sufficient defensive behavior solely from the presence of validation functions, annotations, schemas or source-level type descriptions.

Do not treat an unexpected exception as sufficient evidence of correct handling of invalid information.

Verify applicable revalidation responsibilities where changes to representations, ownership, trust or relevant constraints may invalidate previously established guarantees.

Preserve intentionally invalid verification representations according to the approved fixture requirements.

Do not impose additional restrictions on supported input solely because particular values or representations could be associated with a general security concern.

Apply the actual approved validation and technical contracts.

### JavaScript Representation and Property Safety

Verify applicable defensive behavior arising from JavaScript object, collection, property and reference semantics.

Select representative specialized conditions where they materially affect approved security or integrity requirements.

Applicable verification conditions may concern:

- Own and inherited properties.
- Unsafe or unsupported property names.
- Accessor and property descriptor behavior.
- Mutable and shared references.
- Cyclic relationships.
- Unexpected object or collection representations.
- Explicit undefined, null and absent values.
- Implicit coercion and conversion behavior.
- Arbitrary externally thrown values.
- Other applicable language-specific defensive conditions.

Verify required protection against unintended modification of object prototypes, inherited state and unrelated resources where such risks are relevant to the implementation.

Verify that unsupported property access, implicit conversion or inspection does not invoke unintended executable behavior where the applicable contract requires safe handling.

Distinguish ordinary data representations from executable objects and collaborators.

Verify the relevant observable effects of specialized conditions rather than relying solely on the presence of a defensive language construct.

Do not assume that a particular object construction mechanism, property check, collection type or copying operation independently establishes complete protection.

Do not require every interface to accept or inspect arbitrary JavaScript object representations.

Do not introduce universal property-name restrictions, object representation requirements or defensive helper architectures through these standards.

Preserve appropriate containment when verification involves unusual object behavior or changes to execution-environment characteristics.

Apply the approved JavaScript semantics, runtime validation, reference ownership and specialized representation requirements.

### Authentication, Identification and Authorization Verification

Verify authentication, identification and authorization requirements according to their actual approved responsibilities and technical contracts.

Distinguish identification of a caller or resource from establishment of authority to perform a protected operation.

Verify applicable permitted and prohibited access conditions.

Select representative conditions involving callers, operations, resources, ownership, applicable capabilities and relevant execution contexts.

Verify that successful identification, valid input, possession of a resource identifier or access to an implementation object does not establish authority where additional authorization is required.

Verify applicable restrictions on reading, modifying, transferring or disclosing protected resources.

Assess alternative operation paths and delegated responsibilities where required authority checks could otherwise be bypassed.

Verify applicable restrictions on the scope, lifetime and use of granted capabilities where such capabilities are established by approved requirements.

Verify that rejected unauthorized operations do not produce prohibited effects.

Verify applicable isolation of independently owned resources and protected information.

Do not infer authorization correctness solely from presentation-layer restrictions, unavailable controls or the absence of an ordinary successful result.

Where the applicable requirements establish multiple authorization boundaries, obtain evidence appropriate to each responsibility.

Do not establish authentication protocols, identity representations, access-control models, player-control architecture or multiplayer security mechanisms through general verification conventions.

Apply the actual approved authority and interface contracts.

### State Integrity and Reference Protection Verification

Verify applicable ownership, state consistency, encapsulation and reference protection requirements.

Establish meaningful independently controlled initial conditions and expected state properties.

Verify that protected state cannot be modified through unauthorized operations or unintended writable references.

Assess relevant references returned to callers, received from external sources, retained by collaborators or shared between implementation responsibilities.

Where detached or read-only information is required, verify the applicable observable protection characteristics.

Do not infer protection of nested values, mutable collections or retained relationships solely from outer object identity or shallow freezing.

Verify applicable preservation of externally owned information and resources.

Exercise relevant changes to caller-owned values or returned representations where such changes could reveal unintended sharing or mutation.

Verify applicable independence between separately owned instances, operations and resources.

Verify required invariants under successful behavior, expected unsuccessful outcomes, rejection and unexpected failure.

Where state integrity cannot be established, verify the applicable restrictions on further operations, access and publication.

Do not require unauthorized exposure of private state solely to facilitate integrity verification.

Do not establish universal immutability, state normalization, snapshot, persistence or transaction mechanisms through these standards.

Apply the approved state, ownership, isolation, assertion and technical contract requirements.

### Atomicity, Failure Containment and Recovery

Verify applicable atomicity, failure containment, integrity preservation and recovery responsibilities.

Identify the relevant operation boundary, protected state, permitted effects, required preservation properties and applicable recovery conditions.

Exercise representative failure conditions where meaningful work has occurred or relevant resources have been acquired.

Verify that rejected or failed operations do not leave prohibited partial effects.

Verify applicable restrictions on publication or disclosure of incompletely established results.

Verify required preservation of authoritative state, independently owned resources and relevant outputs.

Where approved requirements permit intentional consequences or partial effects, verify those actual permitted consequences rather than imposing universal rollback.

Verify applicable handling of uncertain or compromised integrity.

Do not infer restored integrity solely from catching an exception, invoking cleanup, resetting an object or completing a recovery operation.

Where recovery is an approved responsibility, verify the relevant recovered conditions and permitted subsequent behavior.

Where recovery cannot establish the necessary integrity guarantees, verify the applicable safe restriction, termination or other approved disposition.

Distinguish recovery of application state from correction of defective executable code, restoration of external resources and establishment of environmental security.

Do not represent successful state restoration as proof that all associated security or execution conditions have been repaired.

Apply the approved failure, atomicity, resource ownership and technical contract requirements.

### Numeric, Computational and Resource Safety

Verify applicable numeric safety, termination, computational resource and resource lifecycle requirements.

Select representative conditions according to supported workloads, relevant input constraints and material resource risks.

Assess applicable numeric ranges, precision, intermediate calculations, aggregation and arithmetic result constraints.

Verify that unsupported values or unsafe arithmetic do not produce prohibited state, resource effects or accepted invalid results.

Assess externally influenced iteration, recursion, traversal, repeated processing, collection growth and resource acquisition where they may affect termination or availability.

Verify relevant handling of cyclic or otherwise unusual relationships where applicable.

Assess applicable text-processing and other computational mechanisms whose behavior may vary materially with input characteristics.

Use appropriately bounded, controlled verification workloads.

Establish safe execution conditions before exercising resource-intensive or potentially nonterminating behavior.

Do not intentionally exhaust shared, production or unauthorized computing resources.

Distinguish operational verification safeguards from product limits established by approved requirements.

Do not introduce arbitrary semantic limits, resource budgets or timing thresholds solely to simplify verification.

Where applicable requirements establish specific performance, capacity or resource constraints, verify those constraints using appropriate approved methods and representative conditions.

Verify applicable acquisition, ownership, retention, cancellation, release and cleanup behavior.

Include representative partial acquisition, repeated lifecycle and failure conditions where they provide meaningful evidence.

Do not infer absence of resource leaks or uncontrolled growth solely from a small collection of successful executions.

Do not rely solely on garbage-collection timing to establish required resource release.

Establish specific performance measurement, workload generation, execution budgets and profiling mechanisms through their applicable separately approved decisions.

Apply the approved numeric, failure, reliability and resource management requirements.

### Safe Interpretation and Executable Collaboration

Verify applicable distinctions between externally supplied data and executable instructions.

Verify required interpretation and validation behavior where authored information represents commands, expressions, conditions or other approved supported behavior.

Verify that data-only inputs cannot cause unintended execution or acquire executable authority contrary to applicable requirements.

Assess relevant code-loading, execution and interpretation boundaries through suitable behavioral and structural verification.

Verify applicable restrictions on dynamic code execution and prohibited implementation mechanisms.

Distinguish trusted executable collaborators from untrusted data according to the governing architecture and security contracts.

Verify applicable collaborator invocation, authority, input handling, result validation and lifecycle restrictions.

Use controlled adverse collaborators where they provide meaningful evidence of required defensive behavior.

Verify applicable handling of malformed results, unexpected exceptions, asynchronous behavior, repeated interactions or other relevant contract violations.

Do not infer that an executable collaborator is sandboxed solely because its ordinary interface exposes limited operations.

Do not represent encapsulation, data validation, capability descriptions or restricted interface access as complete execution isolation.

Where an approved requirement establishes executable isolation, obtain evidence appropriate to the actual isolation mechanism and its security guarantees.

Do not introduce unrestricted authored scripting, executable extension architectures, interpretation languages, sandbox mechanisms or additional trust models through these standards.

Apply the approved dependency, test double, security and technical contract requirements.

### Reentrancy and Operation Interference

Verify applicable protections against unintended operation interference, overlapping execution and reentrant behavior.

Identify the operation, state, collaborator and resource boundaries to which the applicable restrictions apply.

Exercise representative conditions involving nested invocation, retained callbacks, repeated requests or overlapping operations where relevant to approved requirements.

Verify that prohibited operation combinations cannot bypass required validation, authority, lifecycle or integrity checks.

Verify applicable preservation of protected state and independently owned resources.

Verify required handling of capabilities or execution contexts used outside their permitted lifetime.

Do not assume that ordinary sequential execution establishes absence of reentrant behavior.

Do not infer concurrency safety solely from successful isolated operation tests.

Do not require every implementation to support concurrent, reentrant or overlapping operations.

Establish expected behavior from applicable approved execution, lifecycle and state contracts.

Preserve appropriate controlled scheduling, resource ownership and asynchronous cleanup conditions during verification.

Do not establish a synchronization framework, concurrency model, operation-locking mechanism or capability lifetime architecture through these standards.

### Information Disclosure and Diagnostic Safety

Verify applicable information-disclosure restrictions according to the intended recipient, operation, interface and execution context.

Establish which information may be disclosed and which must remain protected.

Verify applicable return values, outputs, diagnostic representations, error information, callbacks, logs, serialization and other observable disclosure boundaries.

Use synthetic protected values where their presence or absence is material to the verification objective.

Verify that unauthorized recipients do not receive prohibited state, internal implementation details, credentials, private content or other protected information.

Verify applicable safe handling and translation of unexpected failures.

Do not infer safe diagnostics solely from the presence of an expected error code or rejection indicator.

Assess relevant message contents, nested data, retained references and serialized representations where they may expose protected information.

Verify applicable prevention of unintended disclosure through alternate operation paths and failure conditions.

Do not establish additional restrictions on legitimately authorized engineering diagnostics solely because those diagnostics contain implementation information.

Distinguish internal diagnostic responsibilities from externally observable interfaces.

Verify applicable restrictions on operational logging and platform-specific reporting.

Preserve the approved prohibition on operational console logging within the portable engine.

Do not introduce a logging framework, global error bus, diagnostic format or information-disclosure architecture through verification conventions.

Apply the approved Security Policy, error handling, output and authority requirements.

### Host, External Interaction and Presentation Verification

Verify applicable context-specific security protections at their approved implementation responsibility boundaries.

Distinguish portable engine verification from verification of first-party hosts, Creator, storage integrations, network interactions, rendering and distribution mechanisms.

Verify applicable safe presentation, encoding, interpretation, storage, transport and resource access behavior where established by approved requirements.

Do not assume that successful engine input validation establishes safe interpretation of the same information in every host or presentation context.

Verify that externally influenced content remains data where the applicable context requires it to remain data.

Assess applicable externally influenced paths, resource names and other structured values where they affect protected resources.

Verify applicable host authentication, authority enforcement and information-delivery restrictions where those responsibilities are established.

Obtain actual host or integration evidence where the governing requirements concern behavior of the corresponding platform or external facility.

Do not treat a simulated host, fake storage mechanism or development-runtime test as sufficient evidence of actual platform security.

Do not introduce platform-specific security responsibilities into the portable engine contrary to its approved architectural boundaries.

Do not infer that independent games, extensions, third-party hosts or services are secure solely because applicable engine verification succeeds.

Establish actual host, presentation, storage, networking and distribution security requirements through their applicable approved technical decisions.

### Architectural and Dependency Security Verification

Verify applicable architectural security boundaries and approved dependency restrictions.

Assess direct and indirect dependencies where their behavior may compromise platform independence, encapsulation, authority, offline operation or other applicable security requirements.

Verify that test-only collaborators, private verification mechanisms and development dependencies do not become unauthorized production responsibilities.

Assess applicable prohibited interfaces, execution mechanisms and dependency relationships through suitable inspection and executable verification.

Use automated source checks or dependency analysis where their actual capabilities provide meaningful evidence.

Establish the scope and limitations of any automated verification mechanism relied upon.

Do not represent limited source inspection, textual pattern matching or import analysis as comprehensive language interpretation, executable isolation or complete security assurance.

Verify actual distribution contents and behavior where applicable requirements concern assembled or delivered software.

Do not infer production dependency integrity solely from successful execution of individual source modules.

Apply approved dependency evaluation, licensing, architecture and distribution requirements.

Establish particular source-analysis technologies, automated dependency checks and security infrastructure through their applicable separately approved decisions.

### Complementary Security Verification Methods

Select security verification methods according to applicable requirements, identified risks and available evidence.

Appropriate complementary methods may include:

- Requirements-driven behavioral verification.
- Representative negative and boundary scenarios.
- Controlled adverse collaborator scenarios.
- Architectural and dependency inspection.
- Source review and structural verification.
- Regression verification of relevant corrected defects.
- Controlled generated input verification.
- Approved static or dynamic security analysis.
- Applicable actual host and integration verification.
- Other authorized verification methods justified by material risks.

Establish the intended verification scope and applicable limitations of the selected methods.

Do not require every security responsibility to be evaluated through every available verification method.

Do not treat automated scanner findings as automatically confirmed vulnerabilities without appropriate assessment.

Do not treat an empty scanner report as proof that security requirements are satisfied.

Do not treat successful negative verification as evidence of permitted behavior that has not been exercised.

Obtain complementary evidence where a selected method cannot establish a material security requirement.

Do not introduce mandatory fuzzing frameworks, penetration-testing procedures, scanning services, formal certification or other specialist security technologies through these general standards.

Apply the approved risk-based coverage and verification sufficiency requirements.

### Verification of Repository Security Safeguards

Preserve applicable repository security safeguards throughout verification activities.

Where an authorized development activity concerns a repository safeguard, verify its applicable configuration and behavior according to the approved acceptance criteria.

Distinguish configuration inspection from operational verification.

Do not represent an enabled setting as proof that every intended operational behavior has been demonstrated.

Do not introduce actual authentication material solely to test credential detection or repository protection.

Use suitable nonfunctional or synthetic verification material where an explicitly authorized controlled test requires it.

Do not bypass repository protections or dismiss unresolved security alerts to obtain favorable verification outcomes.

Preserve unrelated repository settings, protections and development work.

Obtain applicable separate authorization before performing controlled operational security tests or modifying repository safeguards.

Preserve established limitations and exception dispositions associated with earlier security verification.

Do not treat an earlier approved exception as general authorization to omit unrelated or subsequent verification obligations.

Apply the authoritative Security Policy, repository management and Issue Management requirements.

### Security Findings and Confidential Reporting

Assess security-related verification findings according to the authoritative Security Policy.

Distinguish observed behavior, confirmed requirement violations, suspected vulnerabilities, confirmed vulnerabilities, possible causes and unresolved limitations.

Do not represent a suspected security concern as a confirmed vulnerability without sufficient evidence.

Where a finding has actual or credible potential security implications, follow the applicable private vulnerability reporting requirements.

Where uncertainty remains concerning the security implications of a defect, use the designated private reporting mechanism.

Do not publish sensitive vulnerability reproduction conditions, protected information, confidential investigation findings or unauthorized security details in public development records.

Preserve sufficient safe supporting evidence for authorized investigation.

Use synthetic, minimized or appropriately protected reproduction information where practical.

Distinguish security vulnerability severity from ordinary verification result classifications and development priorities.

Apply the existing Security Policy severity and remediation-priority requirements.

Do not introduce competing severity classifications, reporting channels, disclosure mechanisms or vulnerability remediation authority.

Preserve applicable reporter confidentiality and authorized disclosure boundaries.

Follow the authoritative Security Policy when determining the appropriate response to actual or suspected information exposure.

### Security Corrections and Regression Verification

Verify authorized security corrections and mitigations against the applicable reported concern, approved security requirements and relevant regression risks.

Establish meaningful verification of the affected security behavior and applicable protected resources.

Prefer safe, controlled reproduction where practical and appropriately authorized.

Verify that the intended correction addresses the relevant incorrect behavior rather than merely changing its reported symptoms.

Assess related permitted behavior, prohibited behavior, boundary conditions, state preservation and applicable integration responsibilities.

Establish durable regression protection where applicable and practical.

Preserve appropriate confidentiality when constructing or maintaining security regression resources.

Coordinate the inclusion or publication of security-sensitive tests, fixtures, reproduction details and corrective information according to the applicable authorized disclosure process.

Do not assume that a public repository change is appropriate merely because it implements or tests a valid security correction.

Distinguish proposed remediation, implemented changes, temporary mitigation and verified remediation.

Report material limitations and unresolved risks through the applicable authorized channels.

Do not claim complete remediation where the available evidence establishes only a narrower correction or mitigation.

Apply the approved defect confirmation, regression, evidence and development completion requirements.

### Security Verification Evidence and Limitations

Maintain sufficient security verification evidence to establish the applicable verified requirements, exercised conditions and actual observations.

Identify the relevant implementation revision, verification scope, execution context and material assumptions.

Distinguish behavioral verification, inspection, simulated conditions, actual integration verification and automated analysis.

Identify material limitations of substitute collaborators, source checks, measurement mechanisms and verification environments.

Preserve applicable information protection and confidential reporting requirements when recording evidence.

Do not include actual credentials, unauthorized sensitive information or unrestricted vulnerability details in public evidence records.

Use safe summaries and appropriately authorized confidential records where detailed evidence cannot be published.

Do not represent unavailable, unperformed, incomplete or unsuccessful security verification as successful.

Do not classify a required security verification activity as not applicable solely because it cannot currently be performed.

Apply the authoritative verification result classifications and applicable approval requirements.

An authorized verification exception does not change the actual verification result or independently establish a security guarantee.

Do not introduce competing verification classifications, security certification statuses or independent completion authority.

### Security Verification Review and Maintenance

Review applicable security and defensive verification resources according to approved requirements, relevant trust boundaries and material risks.

Assess whether:

- Relevant security requirements and protected responsibilities are identified.
- Verification remains within appropriate authorization and containment boundaries.
- Representative valid, invalid and adverse conditions are exercised.
- Applicable authorization and prohibited effects are meaningfully verified.
- State integrity, reference protection and operation isolation are addressed.
- Failure containment, resource safety and applicable recovery are verified.
- Information-disclosure restrictions are appropriately evaluated.
- Host, architecture and dependency responsibilities remain distinguishable.
- Selected security verification methods provide meaningful evidence.
- Material security findings and limitations receive appropriate disposition.
- Sensitive evidence and reproduction resources remain protected.

Review affected security verification resources when requirements, trust assumptions, interfaces, dependencies, execution environments or implementation responsibilities materially change.

Reassess existing security evidence when its underlying conditions or applicable guarantees change.

Correct ineffective, misleading, incomplete or obsolete verification within authorized scope.

Maintain applicable regression protection for corrected security and integrity defects.

Do not weaken security verification solely to accommodate incorrect implementation behavior, improve reported results or reduce development effort.

Obtain applicable approval before materially changing security requirements, verification obligations, specialist technologies or exception dispositions.

Apply equivalent substantive requirements to human-authored, AI-assisted and authorized AI-generated verification resources.

Follow the authoritative Security Policy and applicable maintenance, execution, evidence, exception and development completion requirements.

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
