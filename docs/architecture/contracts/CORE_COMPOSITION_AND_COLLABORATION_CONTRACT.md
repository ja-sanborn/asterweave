# Core Composition and Collaboration Contract

## Purpose and Authority

This normative internal contract elaborates the [Engine Architecture](../ENGINE_ARCHITECTURE.md) for the bounded DEV-00201 increment. Approved [Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823112095), [Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823156959) and [Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/201#issuecomment-7823197099) govern this detail. Preserve the [Game Definition](GAME_DEFINITION_CONTRACT.md), [Gameplay Interaction](GAMEPLAY_INTERACTION_CONTRACT.md), [State](STATE_CONTRACT.md) and [Engine Extension](ENGINE_EXTENSION_CONTRACT.md) contracts. Approval establishes requirements, not verified implementation, integration, release, or public API.

## Capability Composition

Distinguish available, explicitly required, and participating capabilities. Physical inclusion of the complete core does not require runtime participation of every capability. Use stable case-sensitive internal string identifiers independent of source organization, exactly one available provider per capability identifier, explicit dependency identities and exact internal interface contract revision matching. Internal revision tokens do not version authored identifiers, individual components or releases. The existing canonical unversioned `look` and `move` declarations remain independent; this increment implements neither gameplay action.

Supply internal descriptors and construction interfaces explicitly. Resolve necessary direct and transitive dependencies without unrelated participation, global registration, import-time initialization or service location. Validate the entire composition plan before constructing any component. Construct dependencies before dependents, with stable ordering independent of import or descriptor order, once per participating capability per composition. Supply only declared dependency interfaces. Composition readiness is distinct from game-instance readiness.

| Condition | Required disposition |
| --- | --- |
| Unsupported required capability | Reject with identifying diagnostic |
| Known but unavailable capability | Reject |
| Missing or incompatible dependency | Reject with identifying diagnostic |
| Ambiguous provider | Reject |
| Circular mandatory dependency | Reject with diagnostic identifying the cycle |
| Initialization failure | Reject and contain acquired resources |
| Unrelated unselected capability | Permit otherwise valid composition |

## Controlled Collaboration

Use narrow behavioral interfaces for requests and authoritative decisions by the responsible component. Use Observer for notification of established occurrences where multiple independent participants need delivery. A notification or subscriber return value does not grant protected access, authorize mutation or determine an authoritative decision. Additional behavior requires an appropriately authorized behavioral interface.

Establish participation explicitly per collaboration scope. Separate publication, subscription and ownership interfaces; publishers and subscribers need not know concrete counterparts. Permit zero or multiple participants, reject duplicate identities and unintended duplicate callbacks for the same notification, and permit controlled unsubscription. Deliver synchronously once per applicable subscriber in explicit local configuration order, not incidental registration or import order. No universal priority, queued messaging or asynchronous subscribers. Use immutable detached contract-appropriate notification data.

Reject nested publication and subscription changes in the same scope during active delivery, preserving stable participants. Independent scopes remain isolated. This is not a universal gameplay reentrancy policy. Contain individual synchronous subscriber failures and deliver to remaining independent participants. Return structured diagnostics identifying failed participants separately from established authoritative outcomes. Do not expose sensitive implementation information, retry automatically or silently suppress failures. Clear delivery-in-progress status on conclusion including exceptional circumstances. Notification failure does not retroactively invalidate a valid established outcome.

## Composition Resource Ownership

Each composition owns the established component instances, applicable subscriptions and owned resources. Mutable resources shall not be unintentionally shared. Reusable code, stateless behavior and protected immutable resources may be shared where appropriate; borrowed resources remain with their original owner. Components must not release or mutate other owners' resources.

Account for partially acquired resources as initialization proceeds. On initialization failure, release acquired owned resources in reverse initialization order; continue cleanup despite individual release failures, preserving original initialization failure and separate cleanup diagnostics. Never expose failed composition as ready.

Provide explicit controlled release of composition-owned components and subscriptions, without duplicate cleanup on repeated release. Released compositions are not ready and cannot support new participation. Reject release of affected collaboration scope during active delivery without compromising other resources or compositions. Individual game-instance lifecycle remains deferred.

## Internal Implementation Interfaces

The internal `planComposition(descriptors, required)` operation validates trusted explicit descriptors and snapshots the plan without construction. Each descriptor contains a nonempty string `id`, nonempty interface `revision`, a `dependencies` array of id/revision pairs, and a synchronous `create` factory or null for a known unavailable capability. Duplicate required identifiers and malformed or ambiguous catalogs reject. The plan exposes frozen required and participating identifiers; independent `initialize()` calls construct independent compositions. Ordinary string ordering breaks ties deterministically; traversal is dependency-first. The plan exposes no provider inventory to participating components.

A factory receives a frozen record of only required method interfaces and an `own(release, canRelease)` function to register each acquired resource immediately. The optional synchronous side-effect-free guard determines whether normal release is permissible. Factories return plain records of callable methods (use closures or bound methods); each interface is guarded against use after composition becomes inactive. Factories and cleanup callbacks are synchronous trusted internal implementation, not authored code. Cleanup uses directly held owned resources, not new behavioral requests through inactive component interfaces. A ready result exposes root interfaces only, readiness and release; no dynamic capability lookup. Composition errors carry a diagnostic code, capability id and applicable contextual details; cleanup failures identify the owned capability without arbitrary exception content.

`createNotificationScope()` provides distinct publisher, subscriber and owner interfaces for a purpose-specific notification channel. Subscribe with a unique identity, explicit unique nonnegative integer delivery position and synchronous callback; the returned removal operation is idempotent before release and cannot remove later participation using the same identity. Publication snapshots JSON-compatible data (finite numbers, strings, booleans, null, dense arrays and plain data objects) without accessor invocation or prototype inheritance; unsupported data and cycles reject before delivery. Payloads must already contain only contract-appropriate information. Delivery returns counts and identifying diagnostics. Asynchronous callback returns are unsupported and reported as delivery failures; no queued execution is promised. Owner release and its preflight guard can be registered as composition-owned resources. No universal event bus, authored code or host-facing API is established.

DEV-00205 uses established explicit narrow behavioral collaboration for semantic eligibility and coordination, and the scope-owned synchronous Observer for applicable established gameplay occurrences. No subscription grants mutation or protected access authority. Delivery remains within the interaction guard, follows configured local ordering and reports failures separately from coherent authoritative results. See [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing).

## Integration and Verification

DEV-00202 integrates the independently usable plan resolver with authoritative canonical definition acceptance; DEV-00203 establishes authoritative state and DEV-00204 integrates instance lifecycle. Complete semantic behavior, optional extensions, release artifacts and public integration remain deferred.

Representative execution uses the established read-only canonical object-model operation with illustrative internal capabilities, direct and transitive dependencies, omission of unrelated capability, a request and decision and independently configured notification recipients. Sample capability ids are not authored gameplay declarations or implemented Look/Move semantics.

Verify all 14 [DEV-00201 acceptance criteria](https://github.com/ja-sanborn/asterweave/issues/201) through independent positive, rejection, deterministic ordering, isolation, ownership, failure, cleanup, regression and portable-runtime checks, using approved native testing and automated verification. Separate branch, prospective integration and integrated evidence.

## Related Documentation

- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [ADR-00024 — Explicit Core Capability Composition](../decisions/ADR-00024_EXPLICIT_CORE_CAPABILITY_COMPOSITION.md)
- [ADR-00025 — Scoped Synchronous Core Collaboration](../decisions/ADR-00025_SCOPED_SYNCHRONOUS_CORE_COLLABORATION.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
