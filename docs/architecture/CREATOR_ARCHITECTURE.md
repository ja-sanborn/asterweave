# Asterweave Creator Architecture

## Purpose and Authority

Creator is the specialized Asterweave interactive fiction IDE. This architecture consolidates approved product and component boundaries under [DOC-00107 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561477734); [DOC-00107 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561578135); [DOC-00107 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561679639); [DOC-00107 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561776544); [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761); [DOC-00107 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562003546); [DOC-00107 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7562109982). The [Creator Contract](contracts/CREATOR_CONTRACT.md) establishes normative Creator obligations; the [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md#asterweave-creator) govern required capabilities. This is approved foundational design, not an implementation, release, compatibility claim or detailed screen design.

## Contents

- [Architectural Principles](#architectural-principles)
- [Progressive IDE Responsibilities](#progressive-ide-responsibilities)
- [Project and Information Architecture](#project-and-information-architecture)
- [Language and Graphical Authoring](#language-and-graphical-authoring)
- [Validation and Diagnostics](#validation-and-diagnostics)
- [Playtesting and Semantic Debugging](#playtesting-and-semantic-debugging)
- [Preparation and Host Integration](#preparation-and-host-integration)
- [Architectural Boundaries and Deferrals](#architectural-boundaries-and-deferrals)
- [Related Documentation](#related-documentation)

## Architectural Principles

> Creator provides an integrated environment for authoring, testing, debugging and preparing interactive fiction experiences while delegating authoritative gameplay, conversion and game preparation to their responsible components.

> Creator owns the development project. The author owns the authored game. The engine owns gameplay state. The Build Tool owns game preparation.

> One authored source, multiple editing interfaces, one authoritative conversion path and one canonical gameplay definition.

> Validation informs the author; it does not author the game. Only authoritative validation establishes readiness for the operation being evaluated.

> Creator controls the development-time testing experience. The engine controls authoritative gameplay execution. Debugging observes and safely suspends gameplay without redefining it.

> Creator coordinates the author's preparation intent. The Build Tool establishes the prepared result. The host provides the playable experience.

> Design visually or author directly. Both approaches preserve the same authored source, game structure and authoritative gameplay semantics.

## Progressive IDE Responsibilities

Initial authoring uses the declarative language exclusively, with project management, conversion, validation and interactive script testing. The future Game Designer is an approved enhancement, not an initial IDE prerequisite. Later applicable first-party hosts enable embedded testing including normal execution and semantic breakpoint debugging. These are capability groupings, not fixed delivery milestones. Applicable game preparation uses the external Build Tool. Creator supports authors without requiring traditional programming knowledge and reuses authoritative capabilities rather than implementing competing behavior.

```text
Creator development environment
  Project + language editor + future Game Designer
  Validation and diagnostic coordination
  Integrated test host + debug control
  Preparation configuration and outcome presentation
          |                       |
  Converter / validation      External Build Tool
          |                       |
  Canonical definition         Prepared output
          |
  Engine + selected extensions / applicable host
```

Logical responsibilities do not prescribe physical modules or processes except the approved external Build Tool boundary. Engine, converter, Build Tool and first-party hosts do not depend on Creator. See [System Architecture](SYSTEM_ARCHITECTURE.md) and [ADR-00021](decisions/ADR-00021_PROGRESSIVE_INTEGRATED_CREATOR_ARCHITECTURE.md).

## Project and Information Architecture

The distinct logical development project contains or references authored scripts, applicable resources, development configuration, explicit extension and engine release selections, testing settings and preparation inputs. Physical storage, schemas and filenames remain deferred. Authored content and game-specific presentation parameters belong to the game definition, not project metadata. The author controls authored source; canonical JSON defines authoritative gameplay semantics; active state is engine-owned and isolated; build outcomes belong to the Build Tool. Saving incomplete work is not a validity or readiness claim. Project and diagram layout metadata do not become distributed gameplay prerequisites.

## Language and Graphical Authoring

```text
Language editor -----------------------+
Future graphical Game Designer --------+--> Authored script
                                               |
                                        Authoritative converter
                                               |
                                        Canonical JSON definition
```

Within Creator, declarative source is the authoritative editable representation. The later Game Designer builds or modifies scripts behind the scenes. A graphical interface can add supported objects, inspect and edit properties, create relationships and visualize the game world including associated objects. It is a game-world authoring capability, not a separate player-interface designer. Visual Studio WinForms Designer and Visio are interaction inspirations only. Changing a diagram's layout or viewing state does not change gameplay distances, traversal or relationships. Explicit semantic edits apply supported canonical meaning. No coordinate-based gameplay mechanic is introduced.

Sequential language and graphical use shares the source; controlled transformations preserve unaffected information including applicable comments and abstractions. Unsafe transformations retain source and report diagnostics. Both eventually support complete authoring with applicable first-party extensions; independent language and direct JSON workflows remain available. No general reverse conversion or synchronized simultaneous editing. See [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md) and [ADR-00022](decisions/ADR-00022_LANGUAGE_CENTERED_GRAPHICAL_AUTHORING.md).

## Validation and Diagnostics

Creator coordinates responsive authoring-time feedback, explicit validation and authoritative checks at dependent operation boundaries. Converter, definition, capability, compatibility, host and Build Tool validation remain authoritative for their respective subjects. Creator validates its own project and application configuration. Structured diagnostics retain meaning, applicable source correspondence and corrective guidance. Associate results with their evaluated inputs and scope; changes may invalidate results, and incomplete or outdated results cannot establish readiness. Incomplete or invalid source can be edited and saved; safely interpretable graphical operations may proceed only if source integrity is preserved. Validation is not implicit repair.

## Playtesting and Semantic Debugging

Creator starts with a script-focused testing experience, independent of later first-party player-facing hosts. Applicable future embedded host experiences reuse actual host/converter capabilities, with simulation distinguished from verified host/platform execution. Embedded refers to an integrated experience, not mandatory in-process execution. Normal run and debug use the same authoritative execution. Debug mode supports source-aware breakpoints at safe supported semantic boundaries, inspection and continuation. Interactions, rules, conditions, consequences or narrative transitions are candidate subjects, not guarantees for every construct. The engine owns suspension and continuation readiness. See [Public Engine API Contract](contracts/PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging), [State Contract](contracts/STATE_CONTRACT.md#debugger-suspension-integrity) and [ADR-00023](decisions/ADR-00023_SEMANTIC_BREAKPOINT_DEBUGGING_AND_ISOLATED_PLAYTESTING.md).

A test session identifies the executing authored information and configuration. Edits do not silently replace an active definition; apply changes through appropriate supported reinitialization or restart. Inspection is read-only, without independently advancing gameplay randomness or time. The engine establishes supported coherent boundaries and prevents unsafe continuation and reentrancy. Preserve unrelated instances, production services and persisted information; stop and release through supported lifecycle operations. No general-purpose JavaScript debugger or hot reload is established.

## Preparation and Host Integration

The author selects compatible engine release and explicit extensions, target, applicable host and resources. Creator orchestrates external Build Tool invocation through the same documented contracts as independent consumers; the tool validates, resolves required dependencies and prepares output from complete minified core and separately minified selected extension artifacts, with a separate encrypted canonical JSON definition. No mandatory per-game source compilation or bundling. Gameplay foundation is host-independent; complete distribution supplies or makes available compatible host, interface, applicable converter/loading capabilities and resources.

Creator presents authoritative progress, structured diagnostics, artifact information and outcome; uncertain communication does not establish success or failure, and requesting cancellation does not establish cancellation. Preserve prior successful output. Host-specific configuration does not replace authored presentation semantics. The host owns player interaction, presentation and platform services; applicable first-party host converters remain external. Successful conversion, playtesting, preparation and independently verified execution are distinct evidence. See [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md) and [Presentation Contract](contracts/PRESENTATION_CONTRACT.md).

## Architectural Boundaries and Deferrals

No concrete Creator framework, runtime, operating-system integration, dependency, editor design, grammar, project schema, transformation algorithm, source map, diagnostic schema, debugger interface, suspension implementation, host inventory, embedding technology, platform protocol, Build Tool invocation or packaging mechanism is selected. Advanced step-through debugging, conditional breakpoints, time-travel debugging, replay, arbitrary state mutation, hot reload, simultaneous synchronized editing, general reverse conversion, integrated source control, collaborative editing, asset creation, AI-assisted authoring, automatic deployment, publishing, installers and updates remain uncommitted. Preserve approved engine portability, offline capability, zero third-party engine runtime dependencies, licensing, security and authoritative integration constraints. Further material choices require applicable approval; architecture acceptance is not implementation authorization.

## Related Documentation

- [Creator Contract](contracts/CREATOR_CONTRACT.md)
- [Functional Requirements](../requirements/FUNCTIONAL_REQUIREMENTS.md#asterweave-creator)
- [Non-Functional Requirements](../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [System Architecture](SYSTEM_ARCHITECTURE.md)
- [Engine Architecture](ENGINE_ARCHITECTURE.md)
- [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md)
- [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md)
- [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md)
- [Decision Records](decisions/README.md)
- [DOC-00107](https://github.com/ja-sanborn/asterweave/issues/107)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
