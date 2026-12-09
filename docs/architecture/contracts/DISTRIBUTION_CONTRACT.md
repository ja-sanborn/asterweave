# Distribution Contract

This normative foundational contract governs prepared gameplay foundations and complete player-facing distributions, their contents, artifact and resource integrity, recovery, execution and compatibility. The [Build Tool Contract](BUILD_TOOL_CONTRACT.md) governs preparation and failure outcomes. Host, presentation, loading and canonical data obligations remain in their responsible contracts; no concrete format or implemented capability is established.

## Contents

- [Gameplay Foundation](#gameplay-foundation)
- [Complete Player-Facing Distribution](#complete-player-facing-distribution)
- [Artifact Preservation](#artifact-preservation)
- [Recovery Availability](#recovery-availability)
- [Execution Independence and Compatibility](#execution-independence-and-compatibility)
- [Resource and Support Interpretation](#resource-and-support-interpretation)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Gameplay Foundation

**Complete core inclusion.** Every prepared gameplay foundation shall include the complete Asterweave core engine.

**Precompiled release artifacts.** The core and applicable first-party extensions shall be available as individually prepared minified JavaScript release artifacts.

**Release preparation.** Engine source compilation and minification shall occur during applicable engine release preparation rather than mandatory individual game builds.

**Preparation targets.** Gameplay foundation preparation and complete player-facing distribution preparation shall remain distinguishable responsibilities.

**Host configuration.** Creator and independent consumers shall provide applicable host, presentation, resource and distribution information when preparing a complete player-facing distribution through the common external build contract.

**Artifact preservation.** Selected release artifacts shall preserve applicable gameplay semantics, module relationships, public integration contracts, portability, offline operation and engine dependency restrictions.

Engine release preparation shall establish compatible minified core and extension artifacts without requiring game-specific authored definitions.

**Gameplay foundation contents.** A prepared gameplay foundation shall include the complete minified core engine, separately minified selected first-party extensions and necessary dependencies, and the separate encrypted canonical JSON game definition.

**Independent integration.** Gameplay foundation preparation shall not inherently require selection or inclusion of a particular host application, player interface or first-party host converter.

## Complete Player-Facing Distribution

**Complete distribution contents.** Complete player-facing distributions shall supply or make available the compatible host, player interface, applicable host converter, loading capabilities, resources and execution configuration necessary for the intended gameplay experience.

**Host responsibility preservation.** Distribution preparation shall preserve the approved separation between engine gameplay responsibilities, host converter interpretation, host presentation and platform services.

**Resource identification.** Applicable distribution resources shall be identifiable through authored references, explicit preparation configuration and documented host or component requirements.

**Resource completeness.** Complete distribution preparation shall include or make available resources required by the selected host and intended gameplay experience.

**Optional resource handling.** Irrelevant or unsupported optional presentation resources shall not be mandatory distribution dependencies. Applicable missing optional resources shall be handled according to documented host and preparation requirements.

**Authored information preservation.** Distribution preparation shall preserve conforming canonical gameplay and presentation information without silently removing or modifying authored semantics based on the selected host.

**Distribution integrity.** Distribution preparation shall preserve applicable engine artifact identity, integrity, module relationships, licensing obligations and necessary dependency relationships.

**Execution requirements.** Prepared gameplay foundations and complete distributions shall identify applicable integration prerequisites, execution requirements and necessary external capabilities.

## Artifact Preservation

**Semantic preservation.** Compilation, minification and applicable optimization shall preserve authoritative gameplay semantics, state integrity and documented component behavior.

**Interface preservation.** Independently prepared core and extension artifacts shall preserve applicable public interfaces, collaboration contracts and module relationships.

**Dependency integrity.** Released artifacts shall preserve approved engine runtime dependency restrictions and shall not introduce prohibited dependencies through generated output.

**Execution compatibility.** Released artifacts shall preserve applicable platform independence, finalized ECMAScript compatibility and offline operation requirements.

**Licensing preservation.** Engine release preparation and artifact distribution shall preserve applicable licensing, attribution and source availability obligations.

## Recovery Availability

**Local recovery.** Distributions intended for offline gameplay shall provide or make locally available the capabilities and information necessary to recover their encrypted game definitions.

**Loading integration.** Encrypted definition recovery shall utilize the approved unified game definition loading architecture and applicable representation normalization capabilities.

**Validation preservation.** Recovered definitions shall remain subject to authoritative validation and compatibility requirements. Successful decryption shall not independently establish validity, safety or trust.

**Recovery availability.** Complete distributions shall supply or make available the loading, normalization and decryption capabilities and information required by their encrypted game definitions.

## Execution Independence and Compatibility

**Capability-based compatibility.** Prepared gameplay foundations and complete distributions shall identify applicable execution and integration requirements based on required capabilities and documented contracts rather than mandatory platform identities.

**Portable artifact preservation.** Game preparation and distribution shall preserve the platform independence of the complete core and selected first-party engine extension artifacts.

**Environment separation.** Engine development, release preparation, authoring, game preparation and gameplay execution requirements shall remain distinguishable.

**Development independence.** Prepared games shall not inherently require Creator, the Build Tool, Node.js, the original source repository or development tooling during gameplay.

**Host compatibility.** Complete distributions shall satisfy applicable host, host converter, public integration, loading and presentation compatibility requirements.

**Offline engine operation.** The portable core and first-party engine extensions shall preserve approved offline gameplay capabilities independently of external services.

**Offline distribution completeness.** Complete distributions intended for offline gameplay shall supply or make locally available the execution capabilities, engine artifacts, game definition, recovery information and resources necessary for their intended experience.

**Connectivity independence.** Offline gameplay shall not inherently require network access, external authorization, online licensing, external AI services or access to the original development environment.

**Connected host boundaries.** Optional network-dependent host capabilities shall remain distinguishable from portable engine requirements and shall not introduce mandatory engine network dependencies.

**Dependency preservation.** Prepared engine artifacts shall preserve zero third-party engine runtime dependencies. Supporting application dependencies shall remain subject to applicable evaluation, approval and responsibility boundaries.

**Interoperability preservation.** Preparation and distribution shall preserve applicable canonical game definition semantics, saved-game interoperability and public integration contracts across compatible hosts.

**Compatibility classifications.** Applicable distribution and execution compatibility classifications shall conform to the existing Programming Language and Runtime Standards without establishing a competing support policy.

**Evidence-based support.** Official platform, runtime, host, distribution and offline operation claims shall require applicable verification evidence. Successful preparation, static inspection or language conformance alone shall not establish such claims.

**Detailed design deferral.** Concrete platform support matrices, execution capability representations, compatibility assessment mechanisms, runtime provisioning, verification environments and platform-specific packaging mechanisms shall remain subject to subsequent applicable design and approval.

## Resource and Support Interpretation

The foundation identifies integration and recovery prerequisites without mandating a host or loader implementation. Complete distributions include or make available required capabilities. Required missing resources prevent successful preparation; optional missing resources follow documented host requirements; irrelevant optional resources need not be included; explicitly selected compatible resources are preserved according to configuration. Reject invalid or unsafe references under applicable requirements. Existing Officially supported, Potentially compatible and Incompatible classifications govern; insufficient evidence must be disclosed rather than treated as demonstrated support or incompatibility. Independent integrators verify chosen environments.

## Verification Expectations

These are future implementation verification objectives, not execution evidence.

V17. Gameplay foundation preparation without mandatory host selection.

V18. Complete distribution preparation with compatible host, loader and necessary resources.

V19. Required and optional resource handling, with preservation of authored gameplay and presentation information.

V20. Independent gameplay and actual offline recovery and execution without inherent development-tool dependencies.

V21. Preservation of portability, dependency restrictions, interoperability and applicable licensing obligations.

V22. Evidence-based compatibility and support classifications, including preservation of engine independence from optional connected host features.

See [Build Tool Contract](BUILD_TOOL_CONTRACT.md#verification-expectations) for V01–V16. Actual execution evidence is required for applicable offline and compatibility claims.

## Related Documentation

- [Distribution Architecture](../DISTRIBUTION_ARCHITECTURE.md)
- [Build Tool Architecture](../BUILD_TOOL_ARCHITECTURE.md)
- [Build Tool Contract](BUILD_TOOL_CONTRACT.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Programming Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md#7-compatibility-and-verification)
- [Technical Contracts](README.md)
- [DOC-00106 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7541921011)
- [DOC-00106 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542252970)
- [DOC-00106 Decision 1.2.1](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542359969)
- [DOC-00106 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542425246)
- [DOC-00106 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542558857)
- [DOC-00106 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542600428)
- [DOC-00106 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542648858)
- [DOC-00106 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542723245)
- [DOC-00106 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/106#issuecomment-7542838908)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
