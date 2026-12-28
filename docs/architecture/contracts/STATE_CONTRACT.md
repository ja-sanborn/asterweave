# Asterweave State Contract

## Purpose and Authority

This contract establishes approved foundational state obligations for the engine and applicable participants under the [State Architecture](../STATE_ARCHITECTURE.md). It defines behavioral guarantees rather than concrete interfaces or representations. Persistence-specific obligations belong to the [Saved-Game Contract](SAVED_GAME_CONTRACT.md). Approval does not establish implementation or verification.

## Contents

- [State Ownership and Representation](#state-ownership-and-representation)
- [Inspection, Access and Mutation](#inspection-access-and-mutation)
- [Consistency and Failure Integrity](#consistency-and-failure-integrity)
- [Instance Lifecycle and Isolation](#instance-lifecycle-and-isolation)
- [Randomness, Time and Reproducibility](#randomness-time-and-reproducibility)
- [Debugger Suspension Integrity](#debugger-suspension-integrity)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)
- [Contributors](#contributors)

## State Ownership and Representation

See [State Model and Authoritative Ownership](../STATE_ARCHITECTURE.md#state-model-and-authoritative-ownership) for information categories and rationale.

Each authoritative gameplay fact shall have an unambiguous authoritative ownership responsibility within its game instance.

Multiple representations of applicable gameplay information shall not establish independently competing authorities for the same gameplay fact.

Changes to mutable gameplay properties, relationships, variables and progression shall not modify the authored game definition.

First-party extensions shall maintain applicable authoritative gameplay information within the established engine-owned state, isolation and persistence boundaries.

Derived representations shall remain consistent with their applicable authoritative sources when used to determine gameplay behavior or communicate current gameplay conditions.

Transient processing information shall not independently establish authoritative gameplay facts.

External representations of gameplay information, including saved-game data and host-maintained copies, shall not independently establish or modify live authoritative gameplay state.

Approval: [DOC-00102 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501077680).

### Initial placement scope

For DEV-00203, each independent state shall own applicable entity placement keyed by canonical identity. Initialize supported player, character, object and container placement from validated `initialConditions.locationId`, preserving permitted absence and the protected definition. Location membership and entity presence shall derive from that same authority. Do not require spatial participation for unrelated definitions, change definition-only properties, or introduce possession, containment, additional scalar properties or generalized editing. Approval: [DEV-00203 Decision 1](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879371256); [DEV-00203 Decision 6](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879484025).

## Inspection, Access and Mutation

| Interaction | Purpose | Authoritative mutation permitted? |
| --- | --- | --- |
| Inspection | Obtain supported gameplay information | No |
| Condition evaluation | Determine applicable gameplay conditions | No |
| Gameplay operation | Perform supported gameplay behavior | Yes, when validated and authorized |
| Authored consequence | Apply supported game-specific effects | Yes, through controlled behavior |
| Event notification | Communicate an occurrence or outcome | Not independently |
| Lifecycle operation | Initialize, restart or restore state | Yes, within applicable lifecycle contracts |

| Protection concern | Disposition |
| --- | --- |
| Direct external state mutation | Prohibited |
| Indirect mutation through returned references | Prohibited |
| Validated authored state changes | Supported |
| Extension-specific state ownership | Supported |
| Diagnostic access | Permitted within protection boundaries |
| Player-facing information disclosure | Governed by applicable gameplay and integration semantics |
| Protection against hostile executable code in the same environment | Not guaranteed |

An authored action requesting information can have authorized consequences, unlike pure inspection. Returned inventory information cannot independently change authoritative possession.

State inspection operations shall not modify authoritative gameplay state or consume gameplay-affecting random state.

Condition evaluation shall not independently authorize or establish authoritative gameplay changes.

Information returned through supported interfaces shall not expose uncontrolled mutable access to protected engine information, including through nested references or shared mutable structures.

Applicable information access contracts shall define the meaning, validity and lifetime of returned information where these characteristics affect correct usage.

Authoritative state mutation shall occur only through supported engine behavior that satisfies applicable validation, ownership, authorization and consistency requirements.

External mutation requests and externally supplied values shall be validated before being accepted as authoritative gameplay information.

Components requiring changes to authoritative information owned by another component shall participate through applicable supported behavior or coordination contracts rather than bypassing established ownership boundaries.

First-party extensions shall access and modify applicable gameplay information only through their established ownership responsibilities and documented engine collaboration contracts.

Gameplay variables, mutable properties and relationships shall remain subject to applicable authored definitions, supported capabilities and engine integrity constraints when inspected or modified.

Event publication, receipt, subscription or notification shall not independently grant state access or mutation authority.

Invalid, unsupported or unauthorized state access and mutation requests shall be handled according to applicable failure contracts without compromising protected authoritative information.

State access for verification, diagnostics or integration shall preserve applicable encapsulation, ownership and integrity boundaries.

Approval: [DOC-00102 Decision 1.2](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501113245).

For this increment, separate inspection and mutation capabilities shall be explicitly supplied and purpose-specific. Structured inspection results shall be immutable and detached, including nested references. Mutations shall enforce canonical identity, supported roles, destination references, value and relationship constraints. The underlying mutable representation shall remain private. Notifications shall not confer access authority. Approval: [DEV-00203 Decision 2](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879405496).

## Consistency and Failure Integrity

Illustrative outcome distinctions:

| Outcome | Expected behavior |
| --- | --- |
| Successful unlock | Apply the authorized state changes and consequences. |
| Authored unsuccessful attempt | The door remains locked, but an authorized consequence may increase an alert variable. |
| Invalid request | Reject the request without unauthorized gameplay changes. |
| Engine processing failure | Protect state integrity and communicate the failure. |
| Notification failure after established outcome | Preserve the valid established outcome and handle the notification failure separately, where applicable. |

A supported authored failure may intentionally change state; it is not an engine failure. Notification failure after a coherent outcome is handled separately where applicable.

Applicable state invariants shall be defined by governing engine semantics, validated authored definitions and supported first-party extension contracts.

Authoritative state changes shall preserve applicable identity, reference, relationship, value and progression constraints.

Operations affecting multiple authoritative ownership responsibilities shall coordinate applicable changes so that interdependent consequences establish a coherent authoritative outcome.

Interdependent changes shall not be exposed through supported interfaces as independently established authoritative outcomes when doing so would violate applicable state invariants or operation semantics.

Applicable intermediate processing information shall not be represented as an established authoritative gameplay outcome.

Where supported gameplay semantics permit multiple stages or partial outcomes, each established outcome shall preserve applicable invariants and accurately represent its completed consequences.

Invalid, unsupported or unauthorized operations shall not establish unauthorized gameplay state changes.

An unsuccessful authored gameplay interaction may establish applicable authorized consequences and shall not inherently require reversal of those consequences.

Failure to complete an interdependent unit of authoritative state changes shall not leave unintended partial changes from that unit established as authoritative state.

Gameplay outcomes and applicable state notifications shall accurately represent established authoritative consequences and shall not misrepresent incomplete or failed changes as successful.

A subsequent notification or external integration failure shall not independently invalidate an already established coherent gameplay outcome.

First-party extensions participating in coordinated state changes shall preserve applicable shared invariants, ownership responsibilities and failure-integrity guarantees.

Applicable ordering and reentrancy behavior shall prevent unintended interference with coordinated state changes and shall conform to established gameplay and collaboration contracts.

Following a recoverable operation failure, the affected game instance shall remain in a valid condition suitable for continued supported gameplay.

When authoritative state integrity cannot be established following a failure, the affected game instance shall prevent unsafe continuation and communicate an applicable failure outcome.

State-management failures affecting one game instance shall not compromise the authoritative state integrity of independent game instances.

Approval: [DOC-00102 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501151525).

For declared initial exploration, accepted definitions establish the sole placed player under the [Game Definition Contract](GAME_DEFINITION_CONTRACT.md#capability-declarations). Spatial presence remains derived from authoritative placement; authored eligibility and feedback are immutable definition information. Look is read-only and Move authorizes only applicable player placement through the existing commitment boundary; a successful self-traversal changes no placement. See [initial exploration semantics](GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation). Approval: DEV-00206 [Decision 1](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128493331), [Decision 2](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128522358), [Decision 5](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128616232) and [Decision 6](https://github.com/ja-sanborn/asterweave/issues/206#issuecomment-8128648979).

### Initial commitment and integrity boundary

Validate and prepare interdependent placement changes privately before committing a coherent outcome. Reject conflicting or reentrant mutation during preparation and commitment. Do not invoke integrations or notification subscribers within this boundary; any subsequent applicable notification failure shall not invalidate a coherent committed outcome. Recoverable rejection shall preserve validity. If integrity cannot be established, mark the affected state unsafe and reject subsequent normal inspection and authoritative mutation; permit controlled diagnostic status without exposing untrustworthy gameplay facts. Independent states shall remain unaffected. Do not automatically reset or reconstruct state. Approval: [DEV-00203 Decision 3](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879432595); [DEV-00203 Decision 4](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879443165).

## Instance Lifecycle and Isolation

Restart and failure responsibilities:

| Information | Restart responsibility |
| --- | --- |
| Authored definition | Preserve |
| Required engine capabilities | Preserve applicable composition |
| Mutable entity properties | Reestablish initial conditions |
| Gameplay variables | Reestablish initial conditions |
| Narrative progression | Reset to applicable authored initial conditions |
| Extension gameplay state | Reinitialize |
| Derived information | Invalidate or reestablish as applicable |
| Event subscriptions | Reconcile without duplication |
| Randomness and time | Apply Decision 1.5 semantics |
| Previously produced saved games | No implicit modification or deletion |
| Other game instances | No interference |

| Scenario | Required behavior |
| --- | --- |
| Invalid initial state | Do not establish readiness. |
| Extension initialization fails | Contain failure and clean up applicable acquired resources. |
| Restart fails | Preserve integrity or prevent unsafe continuation. |
| Authored ending reached | Do not automatically destroy the instance. |
| Instance concluded | End applicable active gameplay participation. |
| Instance released | Release applicable instance-owned resources. |
| Shared resource still required elsewhere | Preserve its legitimate availability. |
| Lifecycle failure in another instance | Maintain unaffected instance integrity. |

No universal requirement to restore exact previous state after every failed restart is established. Restoration rejection has stronger guarantees in the [Saved-Game Contract](SAVED_GAME_CONTRACT.md).

Creation of an independent game instance shall establish its applicable authoritative gameplay state from validated authored definitions and initial conditions, or through approved restoration behavior.

Applicable core and first-party extension initialization responsibilities shall be satisfied before a game instance is represented as ready for gameplay.

Failed initialization shall not establish an invalid ready game instance and shall contain the failure and relinquish unnecessary acquired resources according to applicable lifecycle contracts.

Independent game instances shall not unintentionally share mutable authoritative gameplay information, including mutable extension gameplay information.

Operations performed within one game instance shall not modify authoritative gameplay state or interfere with applicable gameplay behavior in another independent game instance.

Shared resources shall preserve applicable definition protection, state ownership, instance isolation and resource lifecycle requirements.

Applicable instance-specific derived information, mutable caches, temporary processing information and event participation shall be scoped to prevent unintended cross-instance interference.

Restart shall reestablish applicable authored initial gameplay conditions, including mutable properties, relationships, gameplay variables, progression information and applicable extension gameplay state.

Restart shall invalidate or reestablish applicable derived information and reconcile instance-specific runtime participation without unintentionally retaining obsolete gameplay information or duplicating subscriptions.

Restart shall not independently modify authored definitions, previously produced saved-game representations or the authoritative gameplay state of unrelated instances.

Failed restart shall not establish an invalid ready game instance and shall conform to applicable consistency, failure containment and recovery guarantees.

Authored game completion shall not independently require game instance conclusion, destruction of authoritative gameplay state or termination of the consuming application.

Concluded game instances shall cease applicable active gameplay participation while preserving information and resources required for any remaining supported lifecycle operations.

Released game instances shall cease gameplay participation and relinquish unnecessary instance-owned resources, references and subscriptions without compromising unrelated instances or legitimately shared resources.

Requests for state access, mutation and lifecycle operations shall respect the applicable lifecycle condition of the affected game instance.

Invalid, repeated or failed lifecycle requests shall be handled according to documented lifecycle and failure semantics without compromising authoritative state integrity or independent instances.

Applicable lifecycle outcomes and readiness information shall be available through documented contracts without exposing uncontrolled access to internal state.

Approval: [DOC-00102 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501183832).

The initial state capability shall establish independently usable state from the authoritative acceptance boundary, with no readiness or restart orchestration. Structural mutation validity remains distinct from downstream semantic eligibility, interaction notification and public API responsibilities. Approval: [DEV-00203 Decision 5](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879470662).

### Initial Core Instance Lifecycle

For the initial core increment, creation and initialization are separate steps of establishing an independent instance. Creation requires an authentic successful definition acceptance result and binds its protected definition and compatible composition plan to a logical instance; no mutable gameplay state or runtime composition is acquired until explicit initialization. Establish independently owned authoritative state before initializing the runtime composition. Readiness requires successful initialization of applicable collaborators, state and integrity.

| Operation | Created | Ready | Concluded | Failed | Released |
| --- | --- | --- | --- | --- | --- |
| Initialize | Allowed | Rejected | Rejected | Rejected | Rejected |
| Gameplay participation | Rejected | Allowed | Rejected | Rejected | Rejected |
| Restart | Rejected | Allowed | Allowed | Rejected | Rejected |
| Conclude | Rejected | Allowed | No-op | Rejected | Rejected |
| Release | Allowed | Allowed | Allowed | Allowed | No-op |

These are logical conditions, not required enum values or a formal state-machine framework. Reject conflicting or reentrant lifecycle requests; suspend gameplay during transitions. Restart keeps logical instance identity, retires the preceding execution, then initializes fresh authored state and runtime collaborators. Conclusion retires gameplay-only resources, retaining the accepted definition, plan and logical identity required for restart or release. Release is terminal; no prior conclusion is required.

| Failure | Required outcome |
| --- | --- |
| Invalid or conflicting request | Reject without changing the established condition. |
| Nondestructive resource-release preflight rejection | Reject and preserve the preceding condition; never reinstate unsafe gameplay. |
| Initialization failure or destructive restart failure | Contain and clean up applicable resources; fail closed. |
| Unestablished authoritative integrity | Prohibit gameplay; mark failed. |
| Conclusion cleanup failure | Continue applicable cleanup; mark failed and report diagnostics. |
| Release cleanup failure | End participation; remain terminally released; report failure, not successful cleanup. |

Failed instances permit release, not initialization, restart, conclusion or gameplay. No automatic repair or universal rollback is promised. Distinguish successful operations, rejection and failure via protected structured outcomes.

Reuse existing state and composition interfaces. Share protected accepted definitions, immutable composition plans and compatible stateless functionality; scope initialized compositions, state, collaborators, derived information and subscriptions to each execution. Use established composition ownership registration, release guards and reverse-order cleanup. Guard lifecycle-managed gameplay participation by readiness, integrity, operation conditions and execution identity. Retired execution interfaces cannot revive on restart; detached immutable observations remain historical data only. Relinquish unnecessary instance-owned resources and references; never release legitimately shared borrowed resources or interfere with unrelated instances.

Current authoritative mutable gameplay information remains entity placement. No post-game inspection, shared initialized composition manager, generic dependency injection, object pooling, public API signatures, completion evaluation, persistence, extension participation or host lifecycle is established by this increment.

Approval: [DEV-00204 Decisions 1–4](https://github.com/ja-sanborn/asterweave/issues/204) and [ADR-00028](../decisions/ADR-00028_CONTROLLED_GAME_INSTANCE_LIFECYCLE.md).

### Initial interaction participation and consequence boundary

DEV-00205 extends controlled current-execution participation across the complete synchronous interaction, including notification delivery. Scoped authorized internal access expires on operation completion; reject conflicting lifecycle and independent gameplay requests while active. Prevent unsafe continuation at the existing state owner and lifecycle condition; clearing the operation guard never clears failed integrity. Preserve independent instances. Coordinate authorized placement changes through the existing atomic state-owner boundary, preserving prior coherent state on recoverable rejection. No new mutable fact, transaction framework or rollback capability is introduced. See the [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing). Approval: [DEV-00205 Decisions 2 and 5](https://github.com/ja-sanborn/asterweave/issues/205).

## Randomness, Time and Reproducibility

| Concern | Responsibility |
| --- | --- |
| Gameplay-affecting randomness | Controlled by applicable engine behavior |
| Random progression state | Instance-specific |
| Initial random conditions | Established through documented initialization semantics |
| First-party extensions | Participate through controlled randomness boundaries |
| Inspection | Does not advance gameplay-affecting random state |
| Restart | Reestablish random conditions according to applicable initialization semantics |
| Restoration | Preserve applicable random continuation conditions |
| Presentation-only randomness | Outside authoritative gameplay state |

| Operation | Expected behavior |
| --- | --- |
| Pure state inspection | No advancement of random progression or gameplay time. |
| Successful gameplay action | Apply applicable authorized random and time effects. |
| Authored unsuccessful action | May intentionally consume randomness or advance gameplay time. |
| Invalid request | No unauthorized advancement. |
| Recoverable processing failure | Preserve applicable consistency and defined continuation semantics. |
| Save operation | Does not independently advance gameplay-affecting randomness or time. |
| Restoration | Reestablish applicable continuation conditions. |

| Guarantee | Disposition |
| --- | --- |
| Reproducibility under equivalent applicable conditions | Supported |
| Intentional gameplay randomness | Supported |
| Instance-isolated random progression | Required where applicable |
| Preservation of applicable random and time continuation during restoration | Required |
| Identical outcomes across every new playthrough | Not required |
| Identical outcomes following every restart | Not required |
| Cryptographically secure gameplay randomness | Not established |
| Mandatory turn-based gameplay | Not established |
| Mandatory real-time simulation | Not established |
| Complete gameplay replay | Deferred |
| Bit-for-bit identical internal execution | Not required |

For saved random and time continuation see [Random and Time Continuation](SAVED_GAME_CONTRACT.md#random-and-time-continuation).

Equivalent applicable game definitions, authoritative gameplay state, semantic interaction inputs, random conditions, time conditions and behaviorally significant ordering should produce equivalent authoritative gameplay outcomes.

Gameplay-affecting randomness shall be obtained and applied through supported engine behavior according to documented semantics.

Applicable random progression state shall remain isolated between independent game instances.

Random behavior shall not depend unintentionally upon presentation activity, unrelated instance operations, incidental execution timing or undocumented environmental influences.

Applicable initialization and restart contracts shall establish the random conditions required for the intended gameplay behavior.

Randomness used by participating first-party extensions shall preserve applicable authoritative state ownership, instance isolation and reproducibility requirements.

Pure inspection operations shall not advance gameplay-affecting random progression or gameplay time.

Time-dependent gameplay behavior shall follow documented semantics establishing the applicable meaning and advancement of gameplay time.

Gameplay time shall not advance solely as an unintended consequence of host execution speed, presentation timing or environmental clock progression.

External time or randomness information that intentionally influences gameplay shall participate through supported and validated input boundaries.

Applicable gameplay-affecting random and time information shall be maintained according to established authoritative state ownership and mutation contracts.

Changes to applicable random progression and gameplay time shall preserve the consistency and logical atomicity requirements of interdependent gameplay consequences.

Unsuccessful authored gameplay interactions may establish authorized random or time-dependent consequences according to applicable gameplay semantics.

Invalid requests and engine failures shall not establish unauthorized random or time-dependent state changes.

Behaviorally significant ordering of random and time-dependent operations shall follow documented gameplay and collaboration semantics.

Compilation, minification and supported execution environments shall preserve applicable randomness, time and reproducibility semantics.

Reproducible verification of applicable gameplay behavior shall be possible under controlled equivalent conditions without compromising state encapsulation or introducing unauthorized mutation capabilities.

Approval: [DOC-00102 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/102#issuecomment-7501218733).

## Debugger Suspension Integrity

State inspection and debugger observation shall not independently modify authoritative gameplay state or advance gameplay-affecting randomness or time.

Breakpoint suspension and continuation shall preserve applicable authoritative state invariants, operation integrity, ordering, reentrancy and failure containment requirements.

Supported suspension and continuation shall retain coherent authoritative state and established outcome semantics; interdependent incomplete changes shall not be exposed as established authoritative outcomes. Prevent incompatible and unsafe reentrant operations. Preserve instance isolation and applicable authoritative randomness and time conditions; inspection and debugger activity shall not introduce unintended gameplay effects. Applicable time-dependent behavior shall define suspension and continuation consistent with authoritative time semantics; no universal clock-freezing mechanism is prescribed. Stop or release through supported lifecycle behavior without compromising independent instances. See [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md#development-time-debugging) and [Creator Contract](CREATOR_CONTRACT.md#playtesting-and-semantic-debugging).

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Verification Expectations

Future authorized implementation verification addresses the following objectives; no test implementation or execution evidence is established.

- Decision 1.2: Future verification shall address nonmutating inspection, protection against internal mutation through returned references, intended changes from authorized operations, and prevention of ownership bypass by unsupported requests. No particular test-suite structure or implementation is established.
- Decision 1.3: Demonstrate preservation of applicable invariants during single-component and cross-component operations; protection against unintended partial authoritative changes; correct handling of intentionally unsuccessful authored interactions and explicitly supported partial outcomes; accurate outcomes and notifications following successful or failed state changes; continued usability after recoverable failures and prevention of unsafe continuation after unrecoverable integrity failures; and failure containment across independent instances and participating extensions. These are behavioral objectives, not prescribed testing implementations.
- Decision 1.4: Demonstrate multiple independent instances operating from the same authored definition; isolation of mutable gameplay state, extension state and instance-specific event participation; valid initial state and rejection of invalid readiness conditions; correct restart without obsolete gameplay information or duplicate subscriptions; distinction between authored completion, conclusion and release; resource cleanup without interference with unrelated instances; and containment of initialization, restart and lifecycle failures. No mandatory testing mechanisms, garbage-collection timing or numerical memory limits are established.
- Decision 1.5: Demonstrate equivalent gameplay outcomes under controlled equivalent conditions; isolation of gameplay-affecting randomness and time between instances; independence from unintended host timing and presentation influences; nonmutating inspection and saved-game production; consistency of random and time-dependent consequences; correct restoration of applicable continuation conditions; and preservation of applicable semantics across first-party extensions and compiled engine distributions. No mandatory test-only APIs or specific randomness and time testing mechanisms.

For DEV-00203, verification shall demonstrate initialization (including permitted absent placement), derived membership, definition preservation, immutable inspection results, controlled mutation and rejection, coordinated multi-entity placement commitment and rejection after a valid proposed change, recoverable and unsafe-continuation outcomes, and independent state isolation. Verify independently of lifecycle, gameplay actions, loaders, hosts and extensions. A coordinated placement verification is not a group-movement gameplay action. Approval: [DEV-00203 Decision 6](https://github.com/ja-sanborn/asterweave/issues/203#issuecomment-7879484025).

The [initial public integration design](PUBLIC_ENGINE_API_CONTRACT.md#boundary-and-instance-establishment) preserves explicit creation and initialization, admission, failure containment and cleanup. Stable logical public association across restart does not preserve execution-scoped access. Status and terminal release reporting do not grant gameplay-state inspection. This elaborates public exposure without changing the approved lifecycle matrix.

## Related Documentation

- [Creator Contract](CREATOR_CONTRACT.md)

- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [State Architecture](../STATE_ARCHITECTURE.md)
- [Engine Architecture](../ENGINE_ARCHITECTURE.md)
- [Gameplay Architecture](../GAMEPLAY_ARCHITECTURE.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Engine Extension Contract](ENGINE_EXTENSION_CONTRACT.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [Defensive Coding and Security](../../development/coding/DEFENSIVE_CODING.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
