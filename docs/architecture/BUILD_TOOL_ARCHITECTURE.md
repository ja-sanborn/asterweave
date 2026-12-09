# Build Tool Architecture

This architecture establishes the approved standalone Build Tool and game preparation boundaries. Normative preparation obligations belong to the [Build Tool Contract](contracts/BUILD_TOOL_CONTRACT.md); the [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md) describes the resulting deliverables. Approved direction, not implemented functionality.

## Contents

- [Architectural Principles](#architectural-principles)
- [Standalone Application and Integration](#standalone-application-and-integration)
- [Engine Release Preparation and Artifact Consumption](#engine-release-preparation-and-artifact-consumption)
- [Build Configuration and Extension Selection](#build-configuration-and-extension-selection)
- [Validation and Dependency Resolution](#validation-and-dependency-resolution)
- [Encrypted Definition Preparation](#encrypted-definition-preparation)
- [Build Lifecycle and Diagnostics](#build-lifecycle-and-diagnostics)
- [Preparation Targets and Failure Containment](#preparation-targets-and-failure-containment)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)

## Architectural Principles

> The Build Tool owns game preparation. Creator orchestrates game preparation. Neither is required during gameplay.

> The author selects. The Build Tool validates and prepares. The engine executes.

> Compile and verify at release time. Select and validate at game preparation time.

> A build succeeds only when its requested output is valid and complete.
>
> Communicate progress clearly, report failures accurately and preserve valid work.

## Standalone Application and Integration

Creator collects project and host configuration, invokes the Build Tool outside its own process, and presents authoritative progress, outcomes and diagnostics. Independent authors, scripts and integrations use the same documented command-line and external contracts. The Build Tool neither embeds Creator nor supplies IDE, playtesting or presentation behavior. It reuses applicable conversion and validation rather than reconstructing gameplay semantics.

```text
Creator project ----+
                    +--> Standalone Build Tool --> Structured outcome
Independent caller -+          |
                               +--> Prepared requested output
```

Concrete invocation syntax, communication channels and runtime are deferred.

## Engine Release Preparation and Artifact Consumption

Engine release preparation compiles and verifies maintainable source into a complete minified core and separate minified first-party extension artifacts. Coordinated releases identify components, versions, capabilities, dependencies, compatibility and integrity information. The Build Tool selects and validates existing compatible artifacts rather than recompiling, minifying or bundling source per game. Release identity is not proof of compatibility; integrity information does not alone authenticate its source. Minification does not establish security. See [ADR-00018](decisions/ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md).

## Build Configuration and Extension Selection

Project or external configuration explicitly selects first-party extensions and an applicable compatible release, identifies inputs and target, and supplies applicable output and host/resource settings. Canonical gameplay requirements remain authoritative. The complete core is always included; selected compatible extensions remain included even when unused, and necessary direct and transitive artifact dependencies are resolved and reported. Unrelated unselected extensions are excluded. Physical inclusion is distinct from runtime participation and does not enable undeclared gameplay.

## Validation and Dependency Resolution

Reuse authoritative canonical definition, composition, conversion and applicable host validation. Reject missing, corrupted or incompatible artifacts, invalid definitions and unsatisfied capabilities or dependencies; parsing alone does not establish validity. Component information drives artifact selection and compatibility checks rather than source-module mapping. No silent authored repair or substitution.

## Encrypted Definition Preparation

> Discourage casual inspection and modification, not deliberate reverse engineering.

Prepare a separate encrypted representation of validated canonical JSON with a custom file extension. Use straightforward established encryption proportionate to that goal, outside the portable engine. No game-specific modification of released JavaScript is required. Local recovery and validation are governed by [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md) and the [Game Definition Loading Contract](contracts/GAME_DEFINITION_LOADING_CONTRACT.md).

## Build Lifecycle and Diagnostics

Logical activities include input validation, normalization and definition validation, artifact resolution, encryption, requested output preparation and completeness checks. They are not a fixed physical pipeline. Bounded invocations report progress and definitive success, failure or cancellation. Warnings may accompany valid success; preserve source-aware structured diagnostics and information protection. Fail fast or collect independently identifiable errors; do not continue dependent activities with unreliable inputs. Protect previous successful outputs and clean up as applicable. See the contract for authoritative obligations.

## Preparation Targets and Failure Containment

Prepare a host-independent gameplay foundation or a complete distribution using compatible selected host and resource information. Failure of a requested target is not successful partial output. The Build Tool assembles rather than implements host behavior. Preserve development/production separation and approved dependencies; no mandatory build caching, extensible task graph, custom scripts/plugins, build service, auto-download, deployment or publishing.

## Architectural Boundaries and Deferrals

No particular runtime product, compiler, minifier, algorithm, cryptographic mechanism, schema, release automation, metadata, progress protocol, file layout or packaging implementation is established. Node.js 26.x LTS remains the approved development/verification runtime, not a mandatory gameplay environment. Creator project settings and UI responsibilities are governed by the [Creator Architecture](CREATOR_ARCHITECTURE.md) and [Creator Contract](contracts/CREATOR_CONTRACT.md); concrete implementations remain subsequent design responsibilities. Future verification is governed by the applicable contracts.

## Related Documentation

- [Build Tool Contract](contracts/BUILD_TOOL_CONTRACT.md)
- [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [ADR-00017](decisions/ADR-00017_STANDALONE_BUILD_TOOL_ARCHITECTURE.md)
- [ADR-00018](decisions/ADR-00018_PRECOMPILED_MODULAR_ENGINE_DISTRIBUTION.md)
- [ADR-00019](decisions/ADR-00019_PROPORTIONATE_GAME_DEFINITION_ENCRYPTION.md)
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
