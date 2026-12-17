# Architecture

## Purpose

This directory contains architectural and technical design documentation for Asterweave.

## Responsibilities

Maintain approved documentation describing:

- System architecture and architectural principles.
- Component responsibilities and system boundaries.
- Integration, data and state architecture.
- Applicable technical and implementation designs.
- Supporting architectural diagrams and resources.

Maintain normative technical contracts and enduring architectural decision records in their designated subdirectories.

## Boundaries

Product requirements belong in `docs/requirements/`. Development standards and engineering processes belong in `docs/development/`.

Architectural documentation must remain consistent with approved requirements and applicable technical standards.

Directory placement does not establish precedence between architectural documents, technical contracts and other authoritative requirements.

## Contents

| Document or Directory | Responsibility |
| --- | --- |
| [System Architecture](SYSTEM_ARCHITECTURE.md) | Approved product-level architecture, component responsibilities and system boundaries. |
| [Engine Architecture](ENGINE_ARCHITECTURE.md) | Approved foundational engine organization, composition, collaboration, lifecycle and integrity. |
| [Gameplay Architecture](GAMEPLAY_ARCHITECTURE.md) | Approved foundational gameplay model, world semantics, coordination, narrative and behavioral boundaries. |
| [State Architecture](STATE_ARCHITECTURE.md) | Approved foundational state, lifecycle, integrity, reproducibility and persistence architecture. |
| [Game Definition Architecture](GAME_DEFINITION_ARCHITECTURE.md) | Approved canonical object model, validation, compatibility and unified loading architecture. |
| [Authoring Language Architecture](AUTHORING_LANGUAGE_ARCHITECTURE.md) | Approved structured declarative language, semantic conversion and integrated loading boundaries. |
| [Application Integration Architecture](APPLICATION_INTEGRATION_ARCHITECTURE.md) | Approved public integration, host responsibilities and presentation converter architecture. |
| [Build Tool Architecture](BUILD_TOOL_ARCHITECTURE.md) | Approved standalone game preparation, release artifact consumption and build lifecycle. |
| [Distribution Architecture](DISTRIBUTION_ARCHITECTURE.md) | Approved gameplay foundation, complete distribution, resource, recovery and compatibility boundaries. |
| [Creator Architecture](CREATOR_ARCHITECTURE.md) | Approved progressive IDE, authoring, validation, testing and external preparation architecture. |
| [Core Composition and Collaboration Contract](contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md) | Approved bounded internal capability composition and collaboration. |
| [Technical Contracts](contracts/README.md) | Normative technical specifications and contracts. |
| [Decision Records](decisions/README.md) | Enduring architectural and technical decision records. |

Additional subsystem architecture documentation will be introduced through subsequent approved work.

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Documentation](../README.md)
- [Requirements](../requirements/README.md)
- [Programming Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Source Code](../../src/README.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
