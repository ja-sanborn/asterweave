# ADR-00005 — Declarative Gameplay Model

**Status:** Accepted

**Approval Date:** 2026-12-07

**Approval Reference:** [DOC-00101 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499938976); [DOC-00101 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500287072).

Recorded by AI Agent: ChatGPT/GPT/6.2

## Context

Asterweave must support genre-independent interactive fiction and equivalent gameplay behavior across input and presentation methods. The maintainer emphasized that authored JSON configuration determines game-specific behavior: for example, an authored exit condition evaluated against current game state determines whether traversal can occur. The core must provide reusable semantic capabilities, protect authoritative state and remain independently usable without optional extensions. Prior engine-wide decisions establish modular responsibilities, event-oriented collaboration and controlled authoritative state ownership.

## Decision

Adopt declarative, definition-driven gameplay supported by reusable authoritative engine capabilities (Option C). The authored definition governs game-specific content, conditions, rules and consequences; the engine supplies supported semantic behavior, evaluation, coordination and integrity enforcement. Composable world capabilities, coordinated domain behavior and integrated narrative support the same model. Outcomes and event collaboration preserve authoritative semantics; intentional variation and lifecycle participation follow documented expectations. The [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md) and [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md) govern the applicable provisions.

## Alternatives Considered

| Alternative | Principal trade-offs |
| --- | --- |
| Engine-prescribed gameplay | Simple predefined mechanics and predictable implementation, but embeds game-specific assumptions and limits creative flexibility. |
| Fully authored execution model | Maximum author control, but shifts reusable mechanics into authored configuration, increasing repetition and complexity. |
| Declarative gameplay with reusable semantic actions | Balances author control, genre independence and consistent behavior; requires careful semantic boundaries, validation and documented rule resolution. |

Related alternatives concerning rigid versus generic world concepts, centralized versus independent coordination, isolated narrative, event-driven execution and unrestricted execution-dependent behavior are recorded in the corresponding approved issue decisions.

## Rationale

The approved model preserves the author's control over the game without requiring authors to recreate reusable engine mechanics in JSON. Equivalent interactions share authoritative semantics, and cohesive domain responsibilities can collaborate without competing rule systems or state ownership. Explicit validation and controlled consequences protect gameplay integrity; defined behavioral ordering and intentional variability preserve predictability.

## Consequences

The engine needs supported declarative capabilities, coherent action semantics and controlled collaboration. Authors may configure game-specific conditions and consequences within applicable semantic and integrity boundaries. Hosts present rather than determine authoritative results. Validation, cross-domain consistency, diagnostic distinctions and documented ordering need deliberate treatment. The model does not prescribe concrete schemas, parsers, state stores, entity hierarchies, rule algorithms, event buses, random-number algorithms, turn systems or lifecycle state machines. State, game definition and public interface mechanisms remain subsequent design responsibilities.

Acceptance establishes architectural direction, not implementation, integration, verification, release or subsequent story activation.

## Related Decisions and Documentation

- [DOC-00101 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499938976) — approved gameplay design provisions.
- [DOC-00101 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499985556) — approved gameplay design provisions.
- [DOC-00101 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500021637) — approved gameplay design provisions.
- [DOC-00101 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500051312) — approved gameplay design provisions.
- [DOC-00101 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500162237) — approved gameplay design provisions.
- [DOC-00101 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500202546) — approved gameplay design provisions.
- [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909) — approved gameplay design provisions.
- [DOC-00101 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500287072) — approved contract and ADR disposition.
- [ADR-00001 — Modular Engine-Centered System Architecture](ADR-00001_MODULAR_ENGINE_CENTERED_SYSTEM_ARCHITECTURE.md)
- [ADR-00002 — Modular Core and Extension Architecture](ADR-00002_MODULAR_CORE_AND_EXTENSION_ARCHITECTURE.md)
- [ADR-00003 — Event-Oriented Engine Collaboration](ADR-00003_EVENT_ORIENTED_ENGINE_COLLABORATION.md)
- [ADR-00004 — Engine Lifecycle and Authoritative State Ownership](ADR-00004_ENGINE_LIFECYCLE_AND_AUTHORITATIVE_STATE_OWNERSHIP.md)
- [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md)
- [Gameplay Interaction Contract](../contracts/GAMEPLAY_INTERACTION_CONTRACT.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Decision Records](README.md)

No previous accepted ADR or requirement is superseded. ADR-00003 and ADR-00004 are elaborated for gameplay; their established authority remains unchanged. Unapproved alternatives are not governing decisions.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
