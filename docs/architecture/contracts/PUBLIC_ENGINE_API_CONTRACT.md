# Public Engine API Contract

This normative foundational contract governs public engine integration, structured communication, information access, lifecycle exposure and compatibility. It does not prescribe concrete signatures or transport. The [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md) and [Presentation Contract](PRESENTATION_CONTRACT.md) govern consuming responsibilities; existing gameplay, state, definition and persistence contracts govern authoritative semantics. Consolidation: [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

## Contents

- [Public Integration and Structured Communication](#public-integration-and-structured-communication)
- [Semantic Interaction and Information Access](#semantic-interaction-and-information-access)
- [Presentation Information and Disclosure](#presentation-information-and-disclosure)
- [Lifecycle Operations and Failure Semantics](#lifecycle-operations-and-failure-semantics)
- [Development-Time Debugging](#development-time-debugging)
- [Contract Compatibility and Verification](#contract-compatibility-and-verification)
- [Host Independence and Presentation Data Exposure](#host-independence-and-presentation-data-exposure)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Public Integration and Structured Communication

**Public integration boundary.** All UI/UX and network-originated engine interactions shall pass through documented public engine interfaces.

**Structured communication.** Public gameplay requests, information queries, outcomes and applicable diagnostic information shall utilize documented JSON-compatible data representations.

**Serialization independence.** Communication through public engine interfaces shall not inherently require physical JSON files, serialization, deserialization or a particular transport mechanism.

**Canonical definition authority.** Game-specific content, rules, conditions, consequences and authored response information shall originate from the applicable canonical game definition and supported gameplay semantics.

**Authoritative evaluation.** The engine shall determine applicable gameplay outcomes through evaluation of authored definitions, authoritative gameplay state and validated interaction inputs.

**Response composition.** Engine responses shall make applicable authoritative outcomes, authored feedback and semantic gameplay information available to consuming applications.

**Presentation independence.** Engine responses shall not require a particular presentation technology, interaction method, interface layout or rendering mechanism.

**Host interpretation.** Hosts shall interpret supported engine response information and translate it into presentation appropriate to their respective interfaces without altering authoritative gameplay semantics.

**Semantic independence from narrative.** Hosts shall not be required to parse human-readable narrative or authored feedback to determine authoritative gameplay outcomes where applicable structured semantic information is available.

**Diagnostic distinction.** Engine-generated validation, lifecycle, compatibility and failure diagnostics shall remain distinguishable from authored gameplay response content.

**Common integration obligations.** First-party and independent hosts shall utilize the same applicable public engine contracts without privileged access or validation bypass.

**Encapsulation and validation.** Public engine interfaces shall enforce applicable input validation, operation conditions, information access and state integrity obligations without exposing uncontrolled access to protected implementation information.

**Explicit public status.** Only interfaces designated and documented as public integration interfaces shall establish supported public API obligations.

**Detailed design deferral.** Concrete request and response schemas, method signatures, event representations, serialization mechanisms, transport adapters and presentation mapping mechanisms shall remain subsequent detailed design responsibilities.

Approval: [DOC-00105 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506459251).


## Semantic Interaction and Information Access

**Interaction independence.** Engine gameplay capabilities shall remain independent of particular physical input devices, command languages, interface controls and presentation technologies.

**Equivalent interactions.** Equivalent semantic gameplay requests under equivalent applicable gameplay conditions shall utilize the same authoritative gameplay behavior independently of their originating input methods.

**Supported capability access.** Public integration interfaces shall provide access to applicable core and first-party extension gameplay capabilities through documented semantic interaction contracts.

**Interaction information.** The engine shall make applicable gameplay interaction information available through documented interfaces sufficient to support host input interpretation and interaction presentation.

**Authoritative eligibility.** The engine shall determine applicable interaction eligibility, authored conditions and gameplay outcomes rather than rely upon host assertions that an interaction is permitted or will succeed.

**Interaction availability.** Information previously supplied to a host concerning applicable interactions shall not exempt subsequent gameplay requests from authoritative validation and evaluation against current applicable gameplay conditions.

**Accessibility independence.** Public gameplay interaction capabilities shall not unnecessarily restrict alternative accessible input methods or require particular sensory or physical interaction mechanisms.

Approval: [DOC-00105 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506544014).


## Presentation Information and Disclosure

**Presentation-independent information.** The engine shall expose applicable gameplay information through documented public contracts independently of particular rendering mechanisms, interface layouts and presentation technologies.

**Gameplay information access.** Public engine interfaces shall make applicable gameplay information available sufficiently to support independent host presentation without requiring access to private engine implementation details.

**Information disclosure.** Player-facing gameplay information shall respect applicable authored visibility, discovery, accessibility and narrative conditions as determined through authoritative engine behavior.

**Information reconciliation.** Public integration contracts shall support obtaining sufficient applicable authoritative gameplay information to establish or reconcile host presentation following relevant gameplay and lifecycle operations.

Approval: [DOC-00105 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506591735).


The approved [initial exploration semantics](GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation) govern the applicable Look and Move domain information, protected references, outcome and consequence distinctions, authored feedback and permitted disclosure. Public integration shall preserve these distinctions without exposing private definition/state access or inferring actor or destination authority; concrete public request and response schemas and applicable presentation exposure remain DEV-00207. This is a design handoff, not an implemented public interface.

## Lifecycle Operations and Failure Semantics

**Lifecycle distinction.** Public integration contracts shall preserve the distinction between engine composition, game instance lifecycle, player sessions and application lifecycle.

**Lifecycle operation access.** The engine shall expose applicable creation, restart, persistence, restoration, conclusion and release capabilities through documented public integration contracts.

**Failure distinction.** Public integration and host behavior shall preserve applicable distinctions between resource acquisition failures, loading failures, validation failures, unsuccessful authored interactions, engine processing failures, physical storage failures and presentation failures.

Approval: [DOC-00105 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506635032).


## Development-Time Debugging

Authoritative execution shall support applicable breakpoint suspension and continuation through documented development-time integration capabilities.

Asterweave shall support applicable semantic breakpoint locations associated with meaningful authored constructs and supported authoritative execution boundaries.

The engine shall determine supported safe suspension and continuation boundaries, preserving authoritative gameplay semantics and state integrity.

Applicable documented integration shall support normal run and debug execution, breakpoint registration or equivalent configuration, supported suspension outcomes, read-only state inspection and controlled continuation for the intended test instance. Identify supported breakpoint correspondence and distinguish unsupported locations, suspension, failure, unsafe continuation and termination. Do not infer authoritative execution from narrative text. Development-time integration shall preserve the common public boundary, encapsulation, authoritative semantics, lifecycle and portability without requiring Creator or an active debugger during ordinary gameplay. Engine-controlled safe boundaries may be at supported coherent points associated with authored constructs; no suspension at every statement or processing stage is established. See the [State Contract](STATE_CONTRACT.md#debugger-suspension-integrity), [Conversion Contract](CONVERSION_CONTRACT.md#semantic-debugging-correspondence) and [Creator Contract](CREATOR_CONTRACT.md#playtesting-and-semantic-debugging).

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Contract Compatibility and Verification

**Integration documentation.** Public integration documentation shall establish applicable usage requirements, supported behavior, information semantics, compatibility requirements and failure conditions sufficiently to support independent integration.

**Independent integration.** Compatible independently developed hosts shall be capable of utilizing applicable supported engine capabilities without modifying engine source code or depending upon undocumented implementation details.

**Compatibility boundaries.** Execution-environment, public interface, engine capability, game definition, saved-game and host compatibility shall remain distinguishable according to their respective governing contracts.

**Distribution compatibility.** Applicable source and compiled engine distributions shall preserve their approved public integration obligations and gameplay semantics.

**Public contract stability.** Internal engine implementation changes shall not inherently require host modifications where applicable public integration contracts and observable gameplay semantics remain unchanged.

**Controlled interface evolution.** Changes affecting documented public integration contracts, supported behavior or compatibility shall be evaluated and documented according to applicable development and compatibility requirements.

**Compatibility failure handling.** Applicable incompatible interfaces, unsupported capabilities, execution limitations and incompatible gameplay information shall be identified and handled according to their governing contracts.

**Integration testability.** Public engine contracts shall support verification of applicable integration behavior, outcomes, validation and failure semantics independently of particular player-facing presentation technologies.

**Semantic equivalence verification.** Applicable integration verification shall demonstrate equivalent authoritative gameplay behavior across differing supported host interaction and presentation approaches under controlled equivalent gameplay conditions.

**Boundary verification.** Applicable integration verification shall demonstrate preservation of public interface boundaries, authoritative state ownership, instance isolation, host responsibility separation, persistence portability and failure integrity.

**Verification integrity.** Integration verification shall preserve applicable encapsulation, security, validation and state ownership requirements without introducing privileged production interfaces or unsupported validation bypasses.

**Verification standards.** Integration verification shall conform to applicable approved Testing Standards, Development and Testing Infrastructure, Programming Language and Runtime Standards and requirements-driven verification obligations.

**Detailed design deferral.** Concrete API versioning conventions, compatibility expressions, supported version ranges, deprecation policies, migration mechanisms, platform support matrices, integration test implementations and release-specific support commitments shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454).


## Host Independence and Presentation Data Exposure

**Host independence.** The portable engine shall remain independent of host identities, host implementations, host converters and host-specific presentation semantics.

**Presentation data exposure.** Public engine interfaces shall make applicable authored presentation data available alongside or through association with authoritative gameplay information and outcomes, preserving applicable information disclosure and encapsulation requirements.

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

These objectives apply to subsequent authorized implementation; they do not establish implemented functionality, executed tests, release or official support. Verify through applicable public interfaces and approved testing standards; no dedicated test-only public API is established.

- V01 — Independent host integration without engine source modifications
- V02 — Common public contracts for first-party and independent hosts
- V03 — Structured JSON-compatible requests and responses without mandatory serialization
- V04 — Equivalent gameplay through different input methods
- V05 — Authored feedback and authoritative outcome preservation
- V06 — Presentation without competing gameplay logic
- V07 — Applicable player-facing information disclosure and state encapsulation
- V08 — Public interface validation and rejection of invalid requests
- V09 — Independent instance lifecycle and host session coordination
- V10 — Canonical saved-game exchange between compatible hosts
- V11 — Preservation of state following rejected restoration
- V12 — Separation of presentation, storage and gameplay failures
- V13 — Preservation of authoritative outcomes following applicable external failures
- V14 — Reconciliation of presentation with authoritative gameplay information
- V15 — Platform-service and third-party dependency independence
- V16 — Offline gameplay under applicable supported conditions
- V17 — Source and compiled engine integration compatibility
- V18 — Accurate compatibility diagnostics and evidence-based support claims
- V19 — Preserve unfamiliar conforming presentation parameters through authoring, conversion and loading.
- V20 — Expose applicable authored presentation data without host-specific engine interpretation.
- V21 — Demonstrate different host converters consuming the same canonical configuration.
- V22 — Integrate a new host and presentation parameter without engine or language grammar modifications.
- V23 — Demonstrate first-party converter reuse in applicable Creator and player-facing workflows.
- V24 — Preserve strict gameplay validation alongside extensible presentation data.
- V25 — Preserve gameplay integrity and applicable information disclosure when presentation conversion fails.

Approvals: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454); [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

## Related Documentation

- [Creator Contract](CREATOR_CONTRACT.md)

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Technical Contracts](README.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [Testing Standards](../../development/TESTING_STANDARDS.md)
- [Development Infrastructure](../../development/DEVELOPMENT_INFRASTRUCTURE.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
