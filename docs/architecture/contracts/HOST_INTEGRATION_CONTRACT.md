# Host Integration Contract

This normative foundational contract governs host-owned coordination, input interpretation, security, platform services, session management, physical persistence and external converter integration. It does not prescribe a host framework or implementation. The [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md) governs engine-facing interfaces and verification; the [Presentation Contract](PRESENTATION_CONTRACT.md) governs presentation conversion. Consolidation: [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

## Contents

- [Host Responsibilities and Platform Services](#host-responsibilities-and-platform-services)
- [Input Interpretation](#input-interpretation)
- [Session Lifecycle, Persistence and Recovery](#session-lifecycle-persistence-and-recovery)
- [Development-Time Host Testing](#development-time-host-testing)
- [Host Compatibility](#host-compatibility)
- [Host Converter Integration and Security](#host-converter-integration-and-security)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Host Responsibilities and Platform Services

**Host responsibility.** Host applications shall provide or coordinate the execution environment, player interaction, presentation, physical resource access and applicable platform services necessary for their supported gameplay experiences.

**External service coordination.** Platform-specific service execution and coordination shall remain outside the portable engine.

**Dependency direction.** The portable engine shall not depend directly or indirectly upon host implementations, platform-specific service implementations or mandatory host integration frameworks.

**Execution compatibility.** Hosts shall provide or utilize execution environments satisfying the applicable documented engine and distribution capability requirements.

**Supporting capability reuse.** Hosts may utilize applicable first-party loading, conversion, input interpretation and other supporting capabilities without duplicating their authoritative responsibilities.

**Resource acquisition.** Hosts or applicable supporting applications shall acquire game definitions, saved-game data and presentation resources through mechanisms appropriate to their execution environments.

**Representation normalization.** Hosts shall utilize applicable authoritative loading and normalization capabilities for supported game definition representations while preserving the canonical definition acceptance boundary.

**Physical persistence.** Physical storage and retrieval of saved-game information shall remain host responsibilities, distinct from authoritative engine persistence and restoration responsibilities.

**Optional platform capabilities.** Hosts may provide additional platform-specific capabilities without imposing those capabilities as requirements on the portable engine or unrelated hosts.

**Network independence.** Optional network-dependent host capabilities shall not introduce mandatory network dependencies into the portable engine.

**Offline preservation.** Host integration shall preserve applicable offline gameplay requirements when necessary compatible execution capabilities and local resources are available.

**Application security ownership.** Hosts shall retain responsibility for their applicable application, platform, network, authentication, authorization and physical information protection requirements.

**Safe presentation.** Hosts shall treat externally supplied and authored presentation information as data and apply appropriate safeguards against unintended execution or unsafe interpretation within their environments.

**Engine integrity ownership.** The engine shall retain responsibility for applicable validation, authorized gameplay evaluation, encapsulation, authoritative state integrity and instance isolation.

**Independent security boundaries.** Host security controls shall not substitute for applicable engine validation and integrity obligations, and engine integrity controls shall not be represented as securing the host environment.

**Common host obligations.** First-party and independently developed hosts shall respect the same applicable public integration, validation and authoritative gameplay boundaries.

**Application dependencies.** First-party host dependencies shall conform to applicable dependency evaluation and approval requirements. Independent integrators remain responsible for their own application dependencies.

**Detailed design deferral.** Concrete service interfaces, adapters, resource acquisition mechanisms, storage technologies, cryptographic implementations, network protocols, security mechanisms and host frameworks shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506507627).


## Input Interpretation

**Input ownership.** Host applications shall retain responsibility for receiving and interpreting player input independently of the portable engine.

**Semantic translation.** Hosts shall translate applicable player input into supported semantic gameplay requests through documented public engine interfaces.

**Interaction flexibility.** Hosts shall be capable of supporting individual or combined interaction methods without requiring separate authoritative gameplay implementations.

**Entity reference resolution.** Hosts shall utilize applicable supported gameplay identities and references when constructing requests involving game entities, relationships or authored choices.

**Input ambiguity.** Hosts shall retain responsibility for resolving ambiguities in their player-facing input mechanisms, using applicable engine-provided information without independently establishing gameplay eligibility.

**Authored interaction authority.** Hosts shall preserve applicable authored interaction semantics, conditions and consequences without establishing competing authoritative gameplay rules.

**Interpretation failure.** Failure to interpret player input shall remain distinguishable from invalid engine requests, unsuccessful authored interactions and engine processing failures.

**Information access boundaries.** Host input interpretation shall utilize applicable documented information access interfaces without exposing protected engine information or independently modifying authoritative gameplay state.

**Supporting interpretation capabilities.** Applicable first-party input interpretation functionality may be reused by hosts but shall remain outside the portable engine and shall not become a mandatory dependency for other interaction methods.

**Detailed design deferral.** Concrete command grammars, input parsers, interaction discovery representations, reference resolution algorithms, input mappings, control bindings and interface-specific interpretation mechanisms shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506544014).


## Session Lifecycle, Persistence and Recovery

**Session ownership.** Host applications shall retain responsibility for player session management and application lifecycle coordination independently of authoritative engine game instance lifecycle responsibilities.

**Readiness authority.** Hosts shall rely upon applicable authoritative engine readiness information before representing a game instance as available for supported gameplay.

**Lifecycle coordination.** Hosts shall coordinate applicable resource acquisition, loading and player-facing activities with supported engine lifecycle operations without bypassing applicable validation or readiness requirements.

**Instance association.** Hosts shall associate gameplay requests, applicable presentation information and player session activity with the intended game instance without compromising independent instance isolation.

**Restart coordination.** Hosts shall reconcile applicable presentation and session information following an authoritative restart without independently reconstructing or modifying gameplay state.

**Completion independence.** Authored game completion shall remain distinguishable from player session termination, game instance conclusion, resource release and host application termination.

**Resource lifecycle ownership.** Hosts shall manage their application-owned resources and applicable references while the engine retains responsibility for its instance-owned resources and lifecycle integrity.

**Canonical persistence integration.** Hosts shall utilize documented authoritative saved-game production and restoration capabilities rather than independently serialize or reconstruct internal gameplay state.

**Saved-game portability.** Host persistence mechanisms shall preserve applicable canonical saved-game information and compatibility requirements without introducing mandatory host-specific gameplay dependencies.

**Persistence outcome distinction.** Hosts shall distinguish successful engine saved-game production from successful physical storage and retrieval.

**Restoration outcome authority.** Hosts shall rely upon authoritative engine restoration outcomes and shall reconcile applicable presentation information following successful restoration.

**Host metadata independence.** Host-specific session, storage and presentation metadata shall remain distinguishable from authoritative canonical gameplay state and shall not become a prerequisite for restoration of otherwise compatible saved-game information.

**Optional persistence capabilities.** Host-provided save-slot management, autosave scheduling, synchronization and other optional persistence capabilities shall preserve applicable authoritative saved-game and lifecycle contracts.

**Failure recovery boundaries.** Hosts shall perform applicable recovery through documented public interfaces without bypassing authoritative state ownership, validation or lifecycle integrity requirements.

**Uncertain operation outcomes.** Hosts shall not assume that failure to receive or present an operation outcome establishes that the authoritative operation was not performed.

**Safe continuation.** Hosts shall respect applicable engine-reported readiness, failure and continuation conditions and shall not attempt to bypass restrictions intended to prevent unsafe gameplay continuation.

**Diagnostic consumption.** Hosts shall interpret and communicate applicable diagnostics appropriately for their audiences while preserving established failure semantics, encapsulation and information protection requirements.

**Detailed design deferral.** Concrete session models, lifecycle method signatures, instance identification mechanisms, storage adapters, save-slot representations, synchronization strategies, retry policies, operation correlation mechanisms and recovery implementations shall remain subsequent applicable design responsibilities.

Approval: [DOC-00105 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506635032).


## Development-Time Host Testing

Applicable gameplay and host operations during debugger suspension shall respect authoritative readiness and continuation restrictions.

Embedded testing shall preserve applicable host presentation, security, resource access, platform service and engine integration responsibilities.

Applicable embedded first-party testing shall preserve host ownership of presentation, player input, security, resource access and platform services. Hosts shall coordinate supported test instance suspension, continuation and termination with authoritative engine readiness, prevent incompatible requests and reconcile presentation without repeating authoritative gameplay operations. Testing must not unintentionally affect production sessions, external services or persisted information. Distinguish simulated presentation from actual tested host/platform behavior. Embedded testing does not mandate in-process execution, a host inventory or a particular technology. See [Creator Architecture](../CREATOR_ARCHITECTURE.md#playtesting-and-semantic-debugging) and [Creator Contract](CREATOR_CONTRACT.md#playtesting-and-semantic-debugging).

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Host Compatibility

**Capability-based compatibility.** Host integration compatibility shall be determined by satisfaction of applicable documented execution capabilities, public contracts and integration requirements rather than particular device brands, operating systems or runtime products.

**Capability compatibility.** Host integrations shall respect applicable engine composition, first-party extension and game definition capability requirements without silently substituting incompatible gameplay behavior.

**Interoperable representations.** Compatible hosts shall preserve applicable canonical game definition and saved-game semantics independently of host-specific presentation and physical resource mechanisms.

**Support classifications.** Integration compatibility and platform support claims shall conform to the existing support classifications established by the Programming Language and Runtime Standards.

**Independent verification responsibility.** Independent integrators shall retain responsibility for verifying compatibility and appropriate operation within their chosen application and execution environments.

**Evidence-based commitments.** Official integration, platform, distribution and offline capability claims shall require applicable verification evidence and shall not be established solely by architectural suitability or language conformance.

Approval: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454).


## Host Converter Integration and Security

**Independent host converters.** Independently developed host converters and hosts shall be supported through documented public integration contracts without requiring engine modifications or first-party converter dependencies.

**Converter dependency direction.** Host converters shall remain outside the portable engine and shall not become mandatory engine runtime dependencies.

**Executable behavior separation.** Authored presentation configuration shall remain declarative data and shall not authorize arbitrary executable behavior within the engine. Custom executable host converter functionality shall remain within its consuming application's responsibility and security boundaries.

**Logical component independence.** Host converter responsibilities shall remain architecturally distinguishable from host application responsibilities without prescribing mandatory physical module, package or deployment separation.

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Verification Expectations

See the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md#verification-expectations) for applicable future implementation verification objectives. These are not evidence of implementation or verification.

The [initial public integration contract](PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration) uses engine-owned acceptance, explicit initialization and instance-bound communication. Hosts may check the separate API version before establishment, query current interaction/presentation information explicitly and reconcile following movement or restart. No public event API, automatic replay, parser, resource acquisition or session ownership is established by this increment.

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
- [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [System Architecture](../SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
