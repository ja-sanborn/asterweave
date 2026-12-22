# Gameplay Interaction Contract

## Contents

- [Purpose and Applicability](#purpose-and-applicability)
- [Interaction Semantics](#interaction-semantics)
- [World Semantics and Entity References](#world-semantics-and-entity-references)
- [Action Evaluation and Coordination](#action-evaluation-and-coordination)
- [Rules, Conditions and Consequences](#rules-conditions-and-consequences)
- [Narrative Interactions and Progression](#narrative-interactions-and-progression)
- [Outcomes, Events and Diagnostics](#outcomes-events-and-diagnostics)
- [Failure Handling and State Integrity](#failure-handling-and-state-integrity)
- [Determinism and Ordering](#determinism-and-ordering)
- [Lifecycle Participation](#lifecycle-participation)
- [Initial common interaction processing](#initial-common-interaction-processing)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Purpose and Applicability

This foundational contract defines approved authoritative gameplay behavior and obligations for the applicable engine components and first-party extension participants, and the semantic information available to applicable consumers. It elaborates [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md), [Engine Architecture](../ENGINE_ARCHITECTURE.md), the [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md) and approved product requirements. It does not establish concrete public APIs, payload formats, schemas, event delivery mechanisms or execution algorithms. Detailed state and host integration obligations remain governed by their responsible architecture and contracts. Approval: [DOC-00101 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500287072).

## Interaction Semantics

The engine shall interpret validated game definitions and evaluate applicable authored conditions against authoritative gameplay state and applicable interaction inputs.

Equivalent semantic interactions shall utilize the same authoritative gameplay behavior independently of their originating input method or presentation.

Approval: [DOC-00101 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499938976).

## World Semantics and Entity References

The engine shall determine applicable location, presence, visibility, accessibility and interaction eligibility using supported semantics, authored definitions and authoritative gameplay state.

Containment, possession, connections and other applicable relationships shall maintain consistent authoritative meanings and preserve applicable integrity constraints.

World elements shall have identifiable references sufficient to support applicable interaction, relationship resolution and state-management responsibilities.

Approval: [DOC-00101 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7499985556).

## Action Evaluation and Coordination

Gameplay action processing shall evaluate applicable action capabilities, interaction inputs, authored conditions and authoritative gameplay state before permitting the corresponding behavior.

Gameplay actions shall support interactions involving multiple applicable entities, relationships and gameplay responsibilities while preserving their authoritative semantics.

Gameplay coordination shall ensure that authorized consequences involving multiple participating responsibilities preserve applicable consistency and state integrity requirements.

Gameplay actions that primarily obtain information shall be distinguished from actions that modify authoritative gameplay state wherever that distinction is material. Information access shall not implicitly authorize state mutation.

Gameplay coordination shall produce authoritative outcomes that accurately represent evaluated behavior and applicable consequences independently of host presentation.

**Initial Look and Move semantics.** Look shall constitute one semantic action supporting inspection of surroundings and specific entities. Look shall provide applicable descriptions and semantic information according to supported visibility, accessibility, eligibility and information disclosure requirements, without modifying authoritative gameplay state. Move shall constitute one semantic action supporting navigation through available connections and authorized player-location changes. Neither capability shall inherently require the other. Separate Observe and Examine semantic actions shall not be introduced within the initial gameplay increment. Additional capabilities and semantic actions, including deeper examination, shall be introduced through subsequent approved development work. Capability identifiers and semantic actions shall remain independent of host-specific command syntax and presentation technologies. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md#capability-declarations) governs canonical capability identifiers and declaration semantics.

Approval: [DEV-00200 Decision 4.2](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755216909); [DEV-00206](https://github.com/ja-sanborn/asterweave/issues/206).

Approval: [DOC-00101 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500021637).

## Rules, Conditions and Consequences

The engine shall provide reusable condition evaluation and effect capabilities according to their established authoritative semantics.

Condition evaluation shall not independently modify authoritative gameplay state. Applicable state changes shall occur through authorized gameplay behavior.

Applicable authored conditions and engine integrity constraints shall be satisfied before permitting the behavior they govern.

Semantic actions shall preserve their inherent authoritative meanings while permitting explicitly supported configuration, customization and augmentation.

The engine shall distinguish inherent semantic behavior, configurable default behavior and additional authored consequences. Any supported replacement or suppression of configurable behavior shall preserve applicable semantic and integrity obligations.

Authors shall be capable of defining applicable consequences for successful, unsuccessful and unavailable gameplay interactions through supported declarative capabilities.

Unsuccessful authored gameplay interactions shall not inherently constitute engine failures and may produce explicitly authorized authored consequences.

Where multiple rules or consequences apply, their applicability, combination, ordering and conflict resolution shall follow documented semantics rather than incidental implementation ordering.

Unsupported, invalid or conflicting authored behavior shall be handled through applicable validation and failure contracts without compromising authoritative gameplay state.

Approval: [DOC-00101 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500051312).

## Narrative Interactions and Progression

Narrative availability and progression shall be capable of depending on applicable authored conditions, authoritative gameplay state and interaction inputs.

Authored narrative and dialogue interactions shall be capable of producing authorized gameplay consequences affecting applicable world elements, relationships, properties and progression information.

World interactions shall be capable of influencing applicable dialogue, choices, objectives and narrative progression through supported authored behavior.

Authored choices shall utilize applicable semantic gameplay interaction responsibilities independently of whether they occur within dialogue, narrative or other gameplay contexts.

Objective satisfaction and authored game completion shall be determined through evaluation of applicable authored conditions rather than independently imposed engine objectives or completion rules.

Applicable narrative content, dialogue choices, progression information and outcomes shall be accessible through documented engine contracts independently of presentation technology.

Approval: [DOC-00101 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500162237).

## Outcomes, Events and Diagnostics

Asterweave shall distinguish applicable gameplay requests, information queries, authoritative outcomes, event notifications and diagnostics according to their semantic responsibilities.

Gameplay interaction processing shall provide authoritative outcomes that accurately represent the evaluated interaction and its applicable consequences.

Gameplay outcomes shall distinguish successful interactions, unsuccessful authored interactions, unavailable interactions, invalid or unsupported requests and applicable engine failures.

Unsuccessful or unavailable authored gameplay interactions shall not inherently constitute engine failures.

Applicable authored consequences shall be associated with their intended gameplay circumstances and shall not be triggered merely because an invalid request or engine failure occurred.

Gameplay outcomes shall make applicable semantic information and authored feedback available through documented contracts independently of host presentation.

Event notifications shall accurately represent the occurrences they describe and shall not represent unsuccessful or incomplete behavior as successfully completed.

Event publication, receipt or subscription shall not independently authorize gameplay state mutation or access to protected information.

Gameplay reactions to events shall participate through applicable authorized behavior, rule evaluation, coordination and state-management boundaries.

Applicable event ordering, participation, visibility, reentrancy and failure behavior shall follow documented contracts and shall not introduce unintended variation into authoritative gameplay semantics.

Diagnostics shall provide interpretable information appropriate to the applicable consumer and failure while preserving encapsulation and information protection boundaries.

First-party extensions shall participate in applicable gameplay communication and event collaboration through approved contracts while preserving authoritative semantics, validation and state integrity.

Approval: [DOC-00101 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500202546).

## Failure Handling and State Integrity

Applicable failures in event processing, consequence processing or participant collaboration shall preserve authoritative gameplay state integrity and instance isolation.

Recoverable gameplay operation failures shall permit continued engine use in accordance with applicable contracts; failures shall not silently establish invalid or inconsistent authoritative state.

Applicable validation and failure obligations in the [rules, conditions and consequences](#rules-conditions-and-consequences) and [outcomes, events and diagnostics](#outcomes-events-and-diagnostics) sections apply together with authoritative state ownership and consistency requirements.

Approval: [DOC-00101 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500202546).

## Determinism and Ordering

Equivalent applicable game definitions, gameplay state, semantic interaction inputs, random or time-dependent conditions and behaviorally significant ordering should produce equivalent authoritative gameplay outcomes.

Equivalent gameplay interactions shall not produce unintended behavioral variation attributable to input methods, host presentation, compatible execution environments or incidental implementation circumstances.

Intentional randomness shall be permitted through supported gameplay capabilities and shall follow documented authoritative semantics.

Applicable time-dependent gameplay behavior shall follow defined semantics and authored conditions rather than depend unintentionally upon execution speed, presentation timing or environmental circumstances.

Applicable gameplay operations, rule evaluation, consequences and event collaboration shall follow documented ordering semantics wherever ordering affects authoritative gameplay behavior.

Gameplay behavior shall not depend unintentionally upon module import order, component discovery, extension registration, event subscriber ordering or undocumented timing dependencies.

Gameplay coordination shall preserve applicable consistency requirements when multiple operations, rules, consequences or participants influence authoritative gameplay behavior.

Compilation, minification and normalization shall preserve applicable authoritative gameplay semantics and deterministic behavior expectations.

Approval: [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909).

## Lifecycle Participation

Gameplay participation shall be permitted only when applicable engine composition and game instance readiness conditions have been satisfied.

Restarting a game instance shall reestablish applicable gameplay behavior from authored initial conditions without unintentionally retaining gameplay information or collaboration state from the preceding execution.

Restoration from accepted compatible saved-game information shall preserve applicable gameplay semantics and progression represented by the restored state.

Authored game completion shall be determined by applicable authored conditions and shall remain distinct from game instance conclusion, resource release and host application termination.

Concluded or released game instances shall cease applicable active gameplay participation in accordance with the approved engine lifecycle and collaboration contracts.

See [Gameplay Architecture — Gameplay Lifecycle](../GAMEPLAY_ARCHITECTURE.md#gameplay-lifecycle) and [Engine Architecture](../ENGINE_ARCHITECTURE.md) for governing responsibility boundaries.

Approval: [DOC-00101 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/101#issuecomment-7500247909).

## Initial common interaction processing

The DEV-00205 increment establishes independently usable semantic processing using actual accepted definitions, composition, state and lifecycle. Trusted internal verification participants demonstrate spatial and nonspatial behavior; they do not establish production actions, authored condition/effect schemas or public APIs. Actual Look and Move remain DEV-00206 and public integration DEV-00207.

### Request and participation

Identify semantic actions and queries explicitly with purpose-specific inputs, references, roles and required capabilities. Use exact canonical identifiers, current accepted definitions and relevant composition participation; neither an authored declaration nor an initialized dependency independently authorizes unrelated behavior. Foundational queries require no unrelated gameplay declaration, but remain subject to explicit authorization and disclosure. Reject malformed, unsupported, unavailable and lifecycle-ineligible requests without unintended consequences.

Guard the entire synchronous interaction through notification delivery, rejecting competing same-instance operations and stale execution/operation interfaces. Authorized narrow internal collaboration may participate within the guard. Release operation access upon completion and preserve failed integrity conditions. Independent instances remain independent.

### Delegated eligibility and consequences

Common processing coordinates explicit domain responsibilities; domain semantics and eligibility remain with responsible participants. Evaluate current conditions using read-only protected information, without mutation or competing authority. No universal dispatcher, policy framework or domain-specific hierarchy is required.

Prepare applicable circumstance-specific consequences before committing them through the established state owner. Initial mutable facts remain entity placement; use its atomic multi-entity batch and reject conflicting proposed changes. Successful and valid unsuccessful or unavailable interactions may establish only explicitly supported consequences associated with their respective circumstances. Pure queries, invalid or unsupported requests, capability admission or lifecycle rejection and pre-commit engine failure do not authorize mutations. Preserve coherent state, or prevent unsafe continuation where integrity cannot be established.

### Outcomes and notifications

| Semantic classification | Meaning |
| --- | --- |
| Successful | Supported behavior established |
| Unsuccessful | Valid attempt did not accomplish its intended objective |
| Unavailable | Supported behavior unavailable under applicable conditions |
| Invalid | Invalid inputs or references |
| Unsupported | Semantic behavior unrecognized or unimplemented |
| Rejected | Lifecycle or operation participation prohibits processing |
| Engine failure | Internal processing or integrity failure prevents normal completion |

Communicate actual committed consequences, applicable semantic information, authored feedback and protected diagnostics separately; do not synthesize authored feedback. Return detached protected information, not authoritative references or executable capabilities. Preserve disclosure even in diagnostics, including protection against revealing ineligible entity existence. Distinguish recoverable failures from failed integrity. Concrete public representation is deferred.

Publish applicable established occurrences after authoritative establishment, outside private state preparation and commitment but inside interaction participation. Pure information queries, invalid/unsupported requests, capability or lifecycle rejection and unestablished occurrences do not generate gameplay notifications. A supported unsuccessful or unavailable interaction may establish an occurrence without mutation. Reuse scoped synchronous notification delivery of detached immutable permitted data, in explicit local order, with separate delivery diagnostics and no automatic retry or mutation authority. A notification failure does not invalidate an established coherent outcome. Retire execution-owned scopes and prevent cross-instance interference.

Approval: [Decision 1](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969768877); [Decision 2](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969800393); [Decision 3](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969831601); [Decision 4](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969862935); [Decision 5](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969896496); [Decision 6](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969937898); [Decision 7](https://github.com/ja-sanborn/asterweave/issues/205#issuecomment-7969979060). See [ADR-00029](../decisions/ADR-00029_DELEGATED_INTERACTION_PARTICIPATION.md) and [ADR-00030](../decisions/ADR-00030_COHERENT_INTERACTION_OUTCOMES.md).

## Related Documentation

- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [State Architecture](../STATE_ARCHITECTURE.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [ADR-00005 — Declarative Gameplay Model](../decisions/ADR-00005_DECLARATIVE_GAMEPLAY_MODEL.md)
- [Technical Contracts](README.md)
- [Central Documentation Index](../../../DOC_INDEX.md)
- [DOC-00101](https://github.com/ja-sanborn/asterweave/issues/101)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
