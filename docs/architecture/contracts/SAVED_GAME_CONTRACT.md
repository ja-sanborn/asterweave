# Asterweave Saved-Game Contract

## Purpose and Authority

This contract establishes approved foundational obligations for canonical JSON differential saved-game information, production, compatibility, validation and restoration under the [State Architecture](../STATE_ARCHITECTURE.md). The [State Contract](STATE_CONTRACT.md) governs live authoritative state. No concrete schema, storage interface or implementation is established by this document.

## Contents

- [Canonical Saved-Game Representation](#canonical-saved-game-representation)
- [Differential Persistence](#differential-persistence)
- [Compatibility and Definition Association](#compatibility-and-definition-association)
- [Random and Time Continuation](#random-and-time-continuation)
- [Saved-Game Production](#saved-game-production)
- [Validation and Restoration](#validation-and-restoration)
- [Security and Integration Boundaries](#security-and-integration-boundaries)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## Canonical Saved-Game Representation

Logical categories do not require a particular JSON hierarchy or mandatory fields for every game. A game not using gameplay-affecting randomness need not persist unnecessary random-generator information.

| Information category | Purpose |
| --- | --- |
| Representation identification | Identify applicable saved-game format semantics. |
| Game definition association | Identify the applicable authored game definition and compatibility requirements. |
| Engine compatibility | Establish applicable engine and capability requirements. |
| World state | Preserve mutable world properties and relationships. |
| Gameplay variables | Preserve applicable author-defined and engine-managed values. |
| Narrative progression | Preserve applicable objectives, dialogue and story progression. |
| Randomness and time | Preserve applicable gameplay continuation conditions. |
| Extension state | Preserve information required by participating first-party extensions. |

| Information | Disposition |
| --- | --- |
| Authoritative gameplay information | Preserve as required for restoration. |
| Applicable compatibility information | Preserve or identify. |
| Reconstructible derived information | May be omitted. |
| Temporary evaluation information | Normally excluded. |
| Event subscriber objects | Excluded as runtime implementation objects. |
| Executable functions and closures | Excluded. |
| Physical memory references | Excluded. |
| Host interface preferences | Outside canonical gameplay state. |
| Physical storage paths | Not required for engine restoration. |
| Complete authored game definition | Not required to be embedded. |

The engine shall produce saved-game information conforming to the applicable canonical JSON saved-game contract.

Saved-game representations shall contain sufficient applicable authoritative gameplay information to reestablish the gameplay conditions they represent.

Applicable mutable properties, relationships, gameplay variables and narrative progression shall be represented where necessary for gameplay restoration.

Applicable gameplay-affecting random and time information shall be preserved sufficiently to reestablish the continuation behavior represented by the saved gameplay state.

Saved-game representations shall include applicable first-party extension gameplay information necessary to restore supported extension behavior.

Saved-game information shall preserve applicable gameplay identities and references independently of physical memory addresses and runtime object identities.

Saved-game representations shall not require serialization of executable functions, runtime collaborators, event subscriptions or other implementation objects as executable information.

Derived and transient information may be omitted where its omission does not prevent restoration of applicable gameplay conditions or continuation behavior.

Canonical saved-game information shall not require host-specific presentation state, physical storage paths or platform-specific resources unrelated to authoritative gameplay restoration.

Saved-game representations shall remain usable across compatible hosts without requiring host-specific changes to their authoritative gameplay information.

Saved-game representations shall remain distinct from live authoritative gameplay state such that modification of a previously produced representation does not independently modify the live state of a game instance.

Saved-game portability shall not require access to Creator, the original authoring environment or the original host application.

Approval: [DOC-00102 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501291764).

## Differential Persistence

Differential persistence is relative to reconstructible authored defaults rather than earlier saves or historical changes. The following edge cases are illustrative; runtime creation or removal is not independently established as a capability.

| Gameplay condition | Persistence behavior |
| --- | --- |
| Value equals its authored default | Omit |
| Value differs from its authored default | Preserve the current value |
| Previously changed value returns to its default | Omit |
| Runtime-created gameplay entity, where supported | Preserve information necessary for restoration |
| Authored entity removed during gameplay, where supported | Preserve its removal explicitly |
| Relationship removed during gameplay | Preserve the difference |
| Explicit null, false or zero differs from the default | Preserve the explicit value |
| Randomly initialized information that cannot be reconstructed | Preserve sufficient information for restoration |

Omission differs from explicit removal. Required metadata and continuation information remain necessary. Host physical storage optimizations are permissible if the host delivers a complete conforming representation.

Saved-game representations shall omit applicable gameplay information whose current authoritative value is equivalent to its reconstructible authored initial or default value.

Saved-game representations shall preserve applicable authoritative gameplay differences necessary to restore the represented gameplay conditions.

Gameplay information that has returned to its applicable reconstructible authored default condition shall not require continued persistence as a gameplay difference.

Saved-game representations shall distinguish omitted default information from explicit values, removals and other applicable changes that affect reconstructed gameplay semantics.

Applicable runtime-created or removed gameplay information shall be represented sufficiently to preserve its intended gameplay meaning where those capabilities are supported.

Applicable initialization information that cannot be reliably reconstructed from compatible authored definitions and engine semantics shall be preserved sufficiently to establish the intended restoration baseline or gameplay conditions.

Each canonical saved-game representation shall contain or identify sufficient applicable information to restore its represented gameplay conditions without requiring earlier saved-game representations.

Differential persistence shall preserve required representation identification, definition association, compatibility and gameplay continuation information independently of the omission of unchanged gameplay defaults.

Approval: [DOC-00102 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501340840).

## Compatibility and Definition Association

Compatibility includes saved representation interpretability, applicable definition, required engine capabilities, extension compatibility, preservation of gameplay semantics and applicable execution-environment compatibility. Exact version numbering and identifiers remain deferred. Automated migration is deferred; indefinite backward compatibility, historical engine compatibility and multiple-version maintenance are not required.

Saved-game representations shall contain or identify sufficient information to determine their applicable authored game definition and compatibility requirements.

Saved-game representation semantics shall be identifiable sufficiently to determine whether the engine supports their interpretation.

The engine shall identify unsupported saved-game representations and unsatisfied applicable definition, capability or extension compatibility requirements before accepting saved information as authoritative gameplay state.

Compatibility determination shall address applicable gameplay semantics in addition to saved-game representation validity.

Saved-game information shall not be accepted solely on the basis of matching version identifiers, successful JSON parsing or successful physical retrieval.

Changes affecting saved-game representation or compatibility semantics shall be evaluated and documented according to applicable compatibility and development requirements.

Approval: [DOC-00102 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501291764).

## Random and Time Continuation

See [Randomness, Time and Reproducibility](STATE_CONTRACT.md#randomness-time-and-reproducibility) for controlled state and continuation semantics.

Saved-game representations shall preserve sufficient applicable random and time information to reestablish the continuation behavior represented by the saved gameplay state.

Producing a saved-game representation shall not independently advance gameplay-affecting random progression or gameplay time.

Restoration shall reestablish applicable random and time conditions according to approved saved-game compatibility and restoration contracts.

Approval: [DOC-00102 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501218733).

## Saved-Game Production

Successful engine production does not establish successful physical storage.

Producing a saved-game representation shall not independently modify authoritative gameplay state or compromise applicable state invariants.

Saved-game production shall represent a coherent authoritative gameplay condition and shall not expose unintended partial authoritative changes as a completed saved-game representation.

A failed saved-game production operation shall not be represented as successful and shall not compromise existing authoritative gameplay state.

Approval: [DOC-00102 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501291764). Approval: [DOC-00102 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501340840).

## Validation and Restoration

Restoration establishes a compatible baseline, validates saved information, reconstructs intended conditions, validates invariants and establishes accepted state. These are logical responsibilities rather than a required pipeline. No unrestricted external object merge into engine internals. Validation includes applicable representation, structural, type, value, identity, reference, relationship, capability, differential, semantic, extension and invariant requirements. Unacceptable saves must not destroy or alter a valid playthrough.

| Failure condition | Required behavior |
| --- | --- |
| Malformed JSON | Reject |
| Unsupported saved-game representation | Reject |
| Missing or incompatible baseline | Reject |
| Invalid saved difference | Reject |
| Invalid reconstructed relationships | Reject |
| Required extension unavailable | Reject |
| Failure before restored state is established | Prevent unintended partial restoration |
| Notification failure after coherent restoration | Apply Decision 1.3 failure semantics |
| Host fails to store saved game | Host handles physical storage failure |

Externally supplied saved-game information shall be treated as untrusted until applicable representation, compatibility and semantic validity requirements have been established.

Saved-game validation shall address applicable structural, type, value, identity, reference, relationship and capability requirements.

Differential saved-game information shall be validated against its applicable compatible restoration baseline.

The engine shall reject saved-game information whose applicable baseline cannot be established or whose represented gameplay semantics cannot be restored compatibly.

Saved-game restoration shall reconstruct applicable gameplay conditions without unintentionally retaining mutable gameplay information from the preceding execution of an existing instance.

Reconstructed gameplay information shall satisfy applicable authoritative state invariants before being accepted as established gameplay state.

Restoration shall reestablish applicable core and extension gameplay information, relationships, variables, progression and random and time-dependent continuation conditions represented by the saved game.

Restoration shall not require replaying historical gameplay interactions or unintentionally repeat gameplay consequences associated with the creation of the saved state.

Applicable derived information, runtime collaborators and event participation shall be reestablished or reconciled without retaining obsolete information or duplicating subscriptions.

Rejection of invalid, incompatible or otherwise unacceptable saved-game information shall leave the existing authoritative gameplay state of the affected instance unchanged.

Failed restoration prior to establishment of accepted restored gameplay state shall not leave unintended partial reconstructed changes established as authoritative gameplay state.

Applicable restoration outcomes and subsequent notification failures shall be distinguished according to the approved consistency and failure-integrity contracts.

Restoration shall preserve authored definition protection and shall not compromise the authoritative gameplay state or lifecycle responsibilities of independent game instances.

Approval: [DOC-00102 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501340840).

## Security and Integration Boundaries

The engine determines authoritative differences, produces, validates and reconstructs saved gameplay state, and communicates persistence outcomes. Host storage, retrieval, save slots if supported, optional storage encryption and physical storage failure handling remain outside engine responsibility. Autosave scheduling, if supported, is external under applicable authored policy. JSON syntax is not a security guarantee.

| Security consideration | Disposition |
| --- | --- |
| Externally supplied saved data | Untrusted until validated |
| Saved-game executable code | Not supported |
| Mandatory saved-game encryption | Not required |
| Optional host-managed encryption | Permissible outside the engine's canonical representation boundary |
| Digital signatures | Not established |
| Anti-cheat protection | Not established |
| Tamper-proof local saved games | Not guaranteed |
| Structural and semantic validation | Required |

Optional host encryption does not exempt canonical JSON information from validation.

Mandatory encryption of canonical saved-game information shall not be required for supported persistence and restoration.

Saved-game information shall be interpreted as data through supported restoration semantics and shall not authorize arbitrary executable behavior or bypass applicable state ownership and mutation boundaries.

Saved-game production, validation and restoration shall conform to applicable defensive coding, resource safety, encapsulation and information protection requirements.

The engine shall provide applicable saved-game production, validation and restoration outcomes through documented contracts without exposing uncontrolled mutable access to authoritative gameplay state.

Physical storage, retrieval, storage scheduling and storage failure handling shall remain external responsibilities, distinct from successful engine production or restoration of canonical saved-game information.

Approval: [DOC-00102 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501291764). Approval: [DOC-00102 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501340840).

## Verification Expectations

Future authorized implementation verification addresses the following objectives; no test implementation or execution evidence is established.

- Decision 1.6: Demonstrate production of valid canonical JSON saved-game information; sufficient representation of applicable core and extension gameplay state; preservation of gameplay identities, relationships, progression and continuation conditions; portability across compatible hosts; independence from internal state representations and physical storage technologies; identification of unsupported representations and incompatible gameplay requirements; nonmutating saved-game production; and independence of previously produced saved-game information from live mutable state. The approved differential refinement additionally requires omission of unchanged default gameplay state while preserving restorable changes. No particular serialization or testing implementation is prescribed.
- Decision 1.7: Demonstrate omission of unchanged authored defaults and values returned to defaults; correct preservation of explicit values, removals and applicable runtime-created information; restoration using a compatible baseline without earlier saves; equivalent applicable gameplay conditions before saving and after restoration; preservation of random, time and extension continuation information; rejection of malformed, incompatible or semantically invalid saved data; preservation of existing authoritative state following rejected restoration; and accurate distinction between engine persistence outcomes and physical storage outcomes.

See the [State Contract verification expectations](STATE_CONTRACT.md#verification-expectations) for applicable random and time continuation verification.

## Related Documentation

- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [State Architecture](../STATE_ARCHITECTURE.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [Defensive Coding and Security](../../development/coding/DEFENSIVE_CODING.md)
- [State Contract](STATE_CONTRACT.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
