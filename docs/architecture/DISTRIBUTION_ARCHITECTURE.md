# Distribution Architecture

This architecture describes prepared Asterweave game artifacts and delivery boundaries. The [Distribution Contract](contracts/DISTRIBUTION_CONTRACT.md) governs normative contents, execution and compatibility; the [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md) governs preparation. No actual release, platform support or capability availability is established.

## Contents

- [Architectural Principles](#architectural-principles)
- [Prepared Gameplay Foundation](#prepared-gameplay-foundation)
- [Complete Player-Facing Distribution](#complete-player-facing-distribution)
- [Engine Artifact Organization and Preservation](#engine-artifact-organization-and-preservation)
- [Host and Presentation Integration](#host-and-presentation-integration)
- [Resource Preparation and Packaging](#resource-preparation-and-packaging)
- [Encrypted Definition Recovery](#encrypted-definition-recovery)
- [Portability Offline Operation and Compatibility](#portability-offline-operation-and-compatibility)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)

## Architectural Principles

> Prepare only what the intended experience requires, and preserve the author's definition.

> Prepare for capabilities, not platforms. Verify before claiming support.

The gameplay foundation provides the engine and game. The complete distribution provides the playable experience.

## Prepared Gameplay Foundation

The host-independent foundation contains the complete minified core, selected separate extension artifacts and necessary dependencies, and separate encrypted canonical JSON definition. It identifies execution and loading requirements; no particular host, player interface or loader implementation is mandatory. An independent integrator supplies compatible integration capabilities.

## Complete Player-Facing Distribution

Complete distributions supply or make available the foundation, compatible host, interface, applicable converter, loading and recovery capabilities, required resources and execution configuration. Both targets use the same preparation functionality.

```text
Prepared gameplay foundation
  Complete core + selected extension artifacts + encrypted definition
         |
         +--> Independent host integration
         |
         +--> Complete distribution
              Host + interface + applicable converter/loader + resources
```

No mandatory particular host inventory or packaging technology.

## Engine Artifact Organization and Preservation

Coordinated engine releases supply reusable independently minified artifacts. Complete core is always present. Select compatible extensions explicitly and include necessary dependencies; preserve selected unused extensions. Artifact identity, module relationships, semantics, portability and licensing/source availability obligations remain intact. No game-specific engine recompilation or bundling. Runtime participation remains governed by engine contracts.

## Host and Presentation Integration

Host and converter capabilities remain outside portable engine. The host interprets public responses and coordinates presentation and platform services through applicable converter capabilities; the engine determines outcomes. Preparation reuses compatible first-party components and applicable validation; independent hosts need no first-party converter. Authored presentation information is preserved, even when irrelevant optional parameters are ignored.

## Resource Preparation and Packaging

Identify applicable resources through authored references, explicit configuration and documented host/component requirements. Required missing resources fail complete preparation; optional resource handling follows host requirements. Do not silently infer undocumented author intent or remove canonical information. A prepared collection of files is the logical model, not a mandated directory, archive or executable format. No generalized asset conversion, hosting, publishing, installer, update or third-party packaging plugin requirement.

## Encrypted Definition Recovery

Encryption discourages casual inspection and modification without anti-cheat, DRM or complex key services. Applicable compatible recovery information and loader are available locally for offline experiences. Recovery and normalization remain external to the portable engine; valid canonical acceptance remains authoritative after recovery. The loader need not know Creator or the Build Tool. Preserve the [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md).

## Portability Offline Operation and Compatibility

Distinguish development/release, authoring, preparation and gameplay requirements. Compatibility depends on execution capabilities, engine composition, canonical definitions, recovery, host integration and required resources. Offline distributions make necessary resources and capabilities locally available without required network, activation or external AI. Optional connected host behavior stays outside engine requirements. The [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md#7-compatibility-and-verification) govern support classifications. Actual execution evidence is needed before support or offline claims; successful preparation is not such evidence. Independent integrators verify chosen environments. No mandatory Node.js gameplay, bundled runtime, automatic polyfills or universal platform claims.

## Architectural Boundaries and Deferrals

Packaging layouts, resource representation and acquisition, host configuration, recovery mechanism and formats, execution provisioning and support matrices remain deferred. Native executable packaging, installers, automated publishing and updates are not required. No additional runtime dependencies approved. Future verification is in the responsible contracts; no implementation evidence is asserted.

## Related Documentation

- [Distribution Contract](contracts/DISTRIBUTION_CONTRACT.md)
- [Build Tool Contract](contracts/BUILD_TOOL_CONTRACT.md)
- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Host Integration Contract](contracts/HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](contracts/PRESENTATION_CONTRACT.md)
- [ADR-00020](decisions/ADR-00020_GAMEPLAY_FOUNDATION_AND_COMPLETE_DISTRIBUTION.md)
- [ADR-00018](decisions/ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md)
- [Architecture](README.md)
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
