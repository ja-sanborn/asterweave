# Public Engine API Contract

This normative foundational contract governs public engine integration, structured communication, information access, lifecycle exposure and compatibility. It establishes the approved initial communication data contract below without prescribing concrete callable signatures or transport. The [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md) and [Presentation Contract](PRESENTATION_CONTRACT.md) govern consuming responsibilities; existing gameplay, state, definition and persistence contracts govern authoritative semantics. Consolidation: [DOC-00105 Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659).

## Contents

- [Public Integration and Structured Communication](#public-integration-and-structured-communication)
- [Semantic Interaction and Information Access](#semantic-interaction-and-information-access)
- [Presentation Information and Disclosure](#presentation-information-and-disclosure)
- [Lifecycle Operations and Failure Semantics](#lifecycle-operations-and-failure-semantics)
- [Development-Time Debugging](#development-time-debugging)
- [Contract Compatibility and Verification](#contract-compatibility-and-verification)
- [Host Independence and Presentation Data Exposure](#host-independence-and-presentation-data-exposure)
- [Initial Public Engine Integration](#initial-public-engine-integration)
- [Verification Expectations](#verification-expectations)
- [Related Documentation](#related-documentation)

## Public Integration and Structured Communication

**Public integration boundary.** All UI/UX and network-originated engine interactions shall pass through documented public engine interfaces.

**Structured communication.** Public gameplay requests, information queries, outcomes and applicable diagnostic information shall utilize documented JSON-compatible data representations.

**Serialization independence.** Communication through public engine interfaces shall not inherently require physical JSON files, serialization, deserialization or a particular transport mechanism.

**Canonical definition authority.** Game-specific content, rules, conditions, consequences and authored response information shall originate from the applicable canonical game definition and supported gameplay semantics.

**Authoritative evaluation.** The engine shall determine applicable gameplay outcomes through evaluation of authored definitions, authoritative gameplay state and validated interaction inputs.

**Response composition.** Engine responses shall make applicable authoritative outcomes, authored feedback and semantic gameplay information available to consuming applications.

**Presentation independence.** Engine responses shall not require a particular presentation technology, interaction method, interface layout or rendering mechanism.

**Host interpretation.** Hosts shall interpret supported engine response information and translate it into presentation appropriate to their respective interfaces without altering authoritative gameplay semantics.

**Semantic independence from narrative.** Hosts shall not be required to parse human-readable narrative or authored feedback to determine authoritative gameplay outcomes where applicable structured semantic information is available.

**Diagnostic distinction.** Engine-generated validation, lifecycle, compatibility and failure diagnostics shall remain distinguishable from authored gameplay response content.

**Common integration obligations.** First-party and independent hosts shall utilize the same applicable public engine contracts without privileged access or validation bypass.

**Encapsulation and validation.** Public engine interfaces shall enforce applicable input validation, operation conditions, information access and state integrity obligations without exposing uncontrolled access to protected implementation information.

**Explicit public status.** Only interfaces designated and documented as public integration interfaces shall establish supported public API obligations.

**Detailed design.** The initial data contract is established below. Exact callable signatures and diagnostic schemas for subsequent increments, public event representations, serialization mechanisms, transport adapters and presentation mapping mechanisms remain applicable subsequent design or implementation responsibilities.

Approval: [DOC-00105 Decision 1.1](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506459251).


## Semantic Interaction and Information Access

**Interaction independence.** Engine gameplay capabilities shall remain independent of particular physical input devices, command languages, interface controls and presentation technologies.

**Equivalent interactions.** Equivalent semantic gameplay requests under equivalent applicable gameplay conditions shall utilize the same authoritative gameplay behavior independently of their originating input methods.

**Supported capability access.** Public integration interfaces shall provide access to applicable core and first-party extension gameplay capabilities through documented semantic interaction contracts.

**Interaction information.** The engine shall make applicable gameplay interaction information available through documented interfaces sufficient to support host input interpretation and interaction presentation.

**Authoritative eligibility.** The engine shall determine applicable interaction eligibility, authored conditions and gameplay outcomes rather than rely upon host assertions that an interaction is permitted or will succeed.

**Interaction availability.** Information previously supplied to a host concerning applicable interactions shall not exempt subsequent gameplay requests from authoritative validation and evaluation against current applicable gameplay conditions.

**Accessibility independence.** Public gameplay interaction capabilities shall not unnecessarily restrict alternative accessible input methods or require particular sensory or physical interaction mechanisms.

Approval: [DOC-00105 Decision 1.3](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506544014).


## Presentation Information and Disclosure

**Presentation-independent information.** The engine shall expose applicable gameplay information through documented public contracts independently of particular rendering mechanisms, interface layouts and presentation technologies.

**Gameplay information access.** Public engine interfaces shall make applicable gameplay information available sufficiently to support independent host presentation without requiring access to private engine implementation details.

**Information disclosure.** Player-facing gameplay information shall respect applicable authored visibility, discovery, accessibility and narrative conditions as determined through authoritative engine behavior.

**Information reconciliation.** Public integration contracts shall support obtaining sufficient applicable authoritative gameplay information to establish or reconcile host presentation following relevant gameplay and lifecycle operations.

Approval: [DOC-00105 Decision 1.4](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506591735).


The approved [initial exploration semantics](GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation) govern the applicable Look and Move domain information, protected references, outcome and consequence distinctions, authored feedback and permitted disclosure. Public integration shall preserve these distinctions without exposing private definition/state access or inferring actor or destination authority; the approved initial public request and response contract and explicit presentation exposure are established below by DEV-00207. This is approved design, not an implemented public interface.

## Lifecycle Operations and Failure Semantics

**Lifecycle distinction.** Public integration contracts shall preserve the distinction between engine composition, game instance lifecycle, player sessions and application lifecycle.

**Lifecycle operation access.** The engine shall expose applicable creation, restart, persistence, restoration, conclusion and release capabilities through documented public integration contracts.

**Failure distinction.** Public integration and host behavior shall preserve applicable distinctions between resource acquisition failures, loading failures, validation failures, unsuccessful authored interactions, engine processing failures, physical storage failures and presentation failures.

Approval: [DOC-00105 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506635032).


## Development-Time Debugging

Authoritative execution shall support applicable breakpoint suspension and continuation through documented development-time integration capabilities.

Asterweave shall support applicable semantic breakpoint locations associated with meaningful authored constructs and supported authoritative execution boundaries.

The engine shall determine supported safe suspension and continuation boundaries, preserving authoritative gameplay semantics and state integrity.

Applicable documented integration shall support normal run and debug execution, breakpoint registration or equivalent configuration, supported suspension outcomes, read-only state inspection and controlled continuation for the intended test instance. Identify supported breakpoint correspondence and distinguish unsupported locations, suspension, failure, unsafe continuation and termination. Do not infer authoritative execution from narrative text. Development-time integration shall preserve the common public boundary, encapsulation, authoritative semantics, lifecycle and portability without requiring Creator or an active debugger during ordinary gameplay. Engine-controlled safe boundaries may be at supported coherent points associated with authored constructs; no suspension at every statement or processing stage is established. See the [State Contract](STATE_CONTRACT.md#debugger-suspension-integrity), [Conversion Contract](CONVERSION_CONTRACT.md#semantic-debugging-correspondence) and [Creator Contract](CREATOR_CONTRACT.md#playtesting-and-semantic-debugging).

Approval: [DOC-00107 Decision 1.5](https://github.com/ja-sanborn/asterweave/issues/107#issuecomment-7561870761).

## Contract Compatibility and Verification

**Integration documentation.** Public integration documentation shall establish applicable usage requirements, supported behavior, information semantics, compatibility requirements and failure conditions sufficiently to support independent integration.

**Independent integration.** Compatible independently developed hosts shall be capable of utilizing applicable supported engine capabilities without modifying engine source code or depending upon undocumented implementation details.

**Compatibility boundaries.** Execution-environment, public interface, engine capability, game definition, saved-game and host compatibility shall remain distinguishable according to their respective governing contracts.

**Distribution compatibility.** Applicable source and compiled engine distributions shall preserve their approved public integration obligations and gameplay semantics.

**Public contract stability.** Internal engine implementation changes shall not inherently require host modifications where applicable public integration contracts and observable gameplay semantics remain unchanged.

**Controlled interface evolution.** Changes affecting documented public integration contracts, supported behavior or compatibility shall be evaluated and documented according to applicable development and compatibility requirements.

**Compatibility failure handling.** Applicable incompatible interfaces, unsupported capabilities, execution limitations and incompatible gameplay information shall be identified and handled according to their governing contracts.

**Integration testability.** Public engine contracts shall support verification of applicable integration behavior, outcomes, validation and failure semantics independently of particular player-facing presentation technologies.

**Semantic equivalence verification.** Applicable integration verification shall demonstrate equivalent authoritative gameplay behavior across differing supported host interaction and presentation approaches under controlled equivalent gameplay conditions.

**Boundary verification.** Applicable integration verification shall demonstrate preservation of public interface boundaries, authoritative state ownership, instance isolation, host responsibility separation, persistence portability and failure integrity.

**Verification integrity.** Integration verification shall preserve applicable encapsulation, security, validation and state ownership requirements without introducing privileged production interfaces or unsupported validation bypasses.

**Verification standards.** Integration verification shall conform to applicable approved Testing Standards, Development and Testing Infrastructure, Programming Language and Runtime Standards and requirements-driven verification obligations.

**Detailed design.** Initial public API versioning and compatibility expressions are established below. Historical version support, deprecation policies, migration mechanisms, platform support matrices, integration test implementations and release-specific support commitments remain subsequent applicable responsibilities.

Approval: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454).


## Host Independence and Presentation Data Exposure

**Host independence.** The portable engine shall remain independent of host identities, host implementations, host converters and host-specific presentation semantics.

**Presentation data exposure.** Public engine interfaces shall make applicable authored presentation data available alongside or through association with authoritative gameplay information and outcomes, preserving applicable information disclosure and encapsulation requirements.

Approval: [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).


## Initial Public Engine Integration

Approved for [DEV-00207](https://github.com/ja-sanborn/asterweave/issues/207): [Decision 1](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8163679949); [Decision 2](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8163935622); [Decision 3](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164365971); [Decision 4](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164533872); [Decision 5](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164602629); [Decision 6](https://github.com/ja-sanborn/asterweave/issues/207#issuecomment-8164720050). This bounded development contract elaborates [ADR-00015](../decisions/ADR-00015_COMMON_PUBLIC_ENGINE_INTEGRATION_BOUNDARY.md) and [ADR-00016](../decisions/ADR-00016_HOST_OWNED_INTEGRATION_AND_PRESENTATION.md); see [ADR-00032](../decisions/ADR-00032_MINIMAL_PUBLIC_ENGINE_INTEGRATION.md). Design approval alone does not establish verification, release or platform support. The designated initial callable interface and concrete representations are specified below.

### Boundary and instance establishment

Only deliberately designated callable integration mechanisms and their documented data contracts are public. Existing exported definition, composition, state, lifecycle, processor, descriptor, notification and verification interfaces remain internal. Use a narrow boundary delegating to authoritative owners; no mandatory class hierarchy, universal dispatcher, global mutable registry, generalized injection, event bus or sandbox against arbitrary executable code. All applicable communication data are JSON-compatible in-memory records; callable association need not itself serialize. Physical parsing and normalization are DEV-00208, separate from definition acceptance. The approved [standalone plain JSON normalization contract](PLAIN_JSON_LOADING_CONTRACT.md) defines a separate loading operation; no loader export is added to the public engine module.

The engine accepts the canonical candidate definition authoritatively, selects trusted supported production descriptors according to accepted declarations, and creates a logical instance without establishing mutable state or initializing resources. Neither host claims of prior validation nor host-provided executable providers authorize acceptance. Reject malformed or incompatible establishment before publishing an instance. Explicit initialization establishes authoritative state before runtime composition; readiness follows successful establishment. Each public association addresses exactly one logical instance and survives restart without reviving retired execution participation, processors, subscriptions or derived information. No raw accepted definition, composition plan, lifecycle controller or state is exposed.

Lifecycle access uses established [lifecycle semantics](STATE_CONTRACT.md#initial-core-instance-lifecycle); the following table describes logical operations; concrete public invocation identities are specified below.

| Operation | Applicable lifecycle conditions |
| --- | --- |
| Establish | Accepted canonical definition and compatible required API/capabilities; returns logical association only on successful creation. |
| Status | Report condition, readiness and busy/participation without game-state inspection, including minimum terminal status after release. |
| Initialize | Created only; explicit establishment of authoritative state and runtime. |
| Gameplay and information queries | Ready only, with integrity and operation admission guards. |
| Restart | Ready or Concluded; retire prior execution and establish fresh participation within the same logical association. |
| Conclude | Ready; no-op from Concluded. |
| Release | Created, Ready, Concluded or Failed; no-op from Released. |

Preserve busy/reentrant rejection, nondestructive preflight rejection, fail-closed initialization/destructive restart/conclusion failures, terminal release even when cleanup fails, and distinction between success, no-op, rejection and failure. Failed initialization permits status and release only. Release unnecessary instance references and resources without affecting independent instances or shared protected resources. No post-game inspection, implicit repetition or automatic recovery. Definition acceptance and lifecycle outcomes have their own classifications, with protected validation, capability, compatibility and operational failure diagnostics; do not map them onto gameplay outcomes.

### Requests and outcomes

Use a record with explicit `identity` and operation-specific record `inputs`. Reject unexpected fields, malformed data and coercion. A malformed envelope that cannot identify an operation may receive Invalid; for identifiable interactions, preserve lifecycle/operation admission before capability and purpose-specific evaluation. Exact canonical string references are required; explicit null or empty target is not omission. No host actor, destination, substituted route or executable input.

| Identity | Inputs | Authority |
| --- | --- | --- |
| `look` | Empty record, or exactly `targetId` | Existing Look, independently declared; pure bounded surroundings or target observation. |
| `move` | Exactly `connectionId` | Existing Move, independently declared; no prior Look required. |
| `interaction-information` | Empty record | Foundational read-only query, no authored capability required. |
| `presentation-information` | Empty record, or exactly `targetId` | Foundational scoped read-only query, no authored capability required. |

Use stable semantic `classification` values `successful`, `unsuccessful`, `unavailable`, `invalid`, `unsupported`, `rejected`, and `engine-failure`. Keep `consequences` (including actual `placementChanges`), applicable `information`, optional authored `feedback`, and protected `diagnostics` distinct. A successful self-traversal has zero placement changes; Move reports selected connection and current location identities without automatic Look, undisclosed destinations or fabricated narrative. Look does not mutate state or publish an occurrence. Do not invent an unsuccessful exploration mechanic. Preserve the domain contract, not wholesale internal result pass-through; detach returned nested data, report only authorized actual consequences, omit absent authored information/feedback. Distinguish recoverable and unsafe integrity failures. Hidden, nonlocal and nonexistent references are indistinguishably Invalid under equivalent admission, with no protected input echo; permitted visible inaccessible acknowledgment and traversal restriction feedback follow domain rules. Sanitize diagnostics, excluding stack traces, raw exceptions, private component/subscriber identifiers and protected facts.

Notification publication/subscription and scoped delivery remain internal; protected delivery diagnostics are separate from established outcomes. External communication, presentation or notification delivery failure does not reverse or repeat a coherent established outcome. No public event API or automatic gameplay/delivery retry.

### Interaction information and reconciliation

The explicit `interaction-information` query is guarded throughout by current readiness, integrity and participation. Return `supportedInteractions` based on accepted declarations and current compatible runtime participation, not catalog or cached opportunities. Use deterministic documented ordering. With Look or Move participating, include current authoritative `locationId`. With Move participating include `moveConnections` (possibly empty), in canonical authored order: only visible outgoing connection identities, optional authored names, and `traversable` (false for visible restricted connections). Omit absent names. Never expose hidden/nonlocal connections, destination identities, unrestricted endpoint relationships, other roles, private state or traversal feedback. Without either spatial capability, supported interactions are empty for this increment and spatial fields absent; no player requirement. A valid Look-only game cannot have directional connections because these require Move. No Look descriptions or observable entity details in this query. Zero placement changes, no occurrence; use detached protected outcomes and sanitized diagnostics.

Consumers may explicitly reconcile after initialization, Move and restart; cached information is neither a guarantee nor standing permission. Revalidate each action against current authority. No polling, automatic gameplay action or synchronization framework is required.

### Presentation information and disclosure

Explicit `presentation-information` with empty inputs obtains applicable globally authored game-level configuration for any Ready usable instance, even nonspatial. With exact `targetId`, current compatible Look permits eligible acting player, current location, present visible accessible eligible entities and visible outgoing connections. Move independently permits only current location and visible outgoing connections, including traversal-restricted connections; without either no object-level spatial disclosure. The visible inaccessible rule overrides access: permitted acknowledgment only, Unavailable, no configuration. Hidden/nonlocal/nonexistent references are indistinguishably Invalid. No arbitrary canonical-object lookup or remote destination disclosure.

Return a bounded classified outcome, zero placement changes, applicable `information` containing `presentation` and eligible object `id` for object responses, and protected diagnostics. Omit absent configuration; retain explicit valid values; distinguish absence from rejection. Exclude recognized object-level `shortDescription` and `longDescription` (governed by Look); do not interpret arbitrary nested keys as recognized fields. Preserve conforming unfamiliar nested parameters without interpretation, loss, dereferencing or live references. The author is responsible for content appropriate to scope: opaque authored values may include spoilers or identifier-like strings, with no semantic filtering or automatic expansion. The host safely validates host-specific meaning, acquires resources and renders; engine does not execute presentation instructions or acquire resources. Pure read-only query, no occurrence, no automatic inclusion in other operations.

### Independent public API version

Expose protected JSON-compatible `apiVersion: "1.0.0"` before instance establishment. This is an initial development contract version; not an engine release, format version or support claim. Apply the previously approved [Semantic Versioning principle](https://github.com/ja-sanborn/asterweave/issues/200#issuecomment-7755046857): major permits and is required for breaking contractual changes; minor is backward compatible; revision (patch) fixes defects without changing the approved contract or intended semantics.

Optional establishment requirement `requiredApiVersion` contains required non-negative integer `major` and optional non-negative integer `minor` (minimum, default zero). Reject malformed/null/extra/coerced values including revision/patch. Omission is allowed but makes no compatibility assertion. Explicit compatibility requires equal major and available minor at least requested minimum; patch-independent. Reject mismatched major or insufficient minor with distinct structured compatibility diagnostics before establishing resources. Do not negotiate, migrate, automatically accept higher majors or repeat requirement per operation. Independently evaluate canonical format, authored definition, capability, host, runtime and lifecycle conditions. Author-defined `gameVersion` remains author-defined; no canonical schema change. No historical API adapters, cross-major support, release/deprecation schedules or broader Foundation release governance established.

### Illustrative independent consumer exchange

These are data examples; concrete callable signatures follow. An independent consumer reads version information, establishes a canonical in-memory candidate (optionally requiring the API), initializes explicitly, checks readiness, queries available interactions, sends supported actions, reconciles current information and releases the logical instance.

```json
{"apiVersion":"1.0.0"}
```

```json
{"requiredApiVersion":{"major":1,"minor":0}}
```

```json
{"identity":"interaction-information","inputs":{}}
```

```json
{"identity":"look","inputs":{"targetId":"entity-lamp"}}
```

```json
{"identity":"move","inputs":{"connectionId":"connection-east"}}
```

```json
{"identity":"presentation-information","inputs":{}}
```

A compatible consumer interprets structured classification and actual consequences rather than narrative; it may use a different input method with equivalent semantic request. Example identities must correspond to an accepted game's actual canonical references. The concrete callable signatures and public response representations below implement these approved fields and semantics.

### Designated callable interface and concrete representations

The supported development interface is the native ECMAScript module [src/publicEngine.js](../../../src/publicEngine.js), exporting exactly `getApiVersion()` and `establishGameInstance(definition[, options])`. No package distribution, package-root exports, public class or physical transport is established. Source-module consumers import these two functions only. `getApiVersion()` returns a protected `{ apiVersion: "1.0.0" }` record. Establishment options are omitted or a record containing only the optional `requiredApiVersion` record; explicit null or undefined values are invalid. The definition is a distinct canonical candidate, not wrapped in the options.

Establishment returns `{ status: "succeeded", diagnostics: [], invoke }` on acceptance and logical creation. The only non-data member, `invoke(request)`, is the supported synchronous callable association. Rejection returns `{ status: "rejected", diagnostics: [{ category, code, ... }] }` without an invocation. API requirement errors use category `validation` and code `invalid-api-requirement`, or category `compatibility` and code `incompatible-api-version`. Authoritative definition rejection uses code `definition-rejected` with the existing safe `category` (validation, capability, compatibility, resource or operational), `path` and fixed `reason`; unexpected logical creation rejection is `operational` / `instance-creation-failed`. The result does not expose protected definition data, descriptors, plans or private diagnostics.

Use exactly the `identity` and `inputs` data fields for all instance calls. Lifecycle identities are `status`, `initialize`, `restart`, `conclude` and `release`; each requires an empty input record. Lifecycle results have `status` (succeeded, no-op, rejected or failed), `condition` (created, ready, concluded, failed or released), Boolean `ready` and `busy`, `diagnostics` array and applicable fixed `reason`. Status succeeds for a logical instance without access to gameplay; busy status remains inspectable. Invalid lifecycle inputs reject with `invalid-request`; admission and retirement reasons include `operation-in-progress`, `invalid-condition`, `release-blocked`, `initialization-failure`, `retirement-failure` and `cleanup-failure`. Diagnostics expose only fixed failure codes, including applicable cleanup failure, not private component identities.

Semantic outcomes contain `classification`, `consequences: { placementChanges: number }` (actual count), `diagnostics: []` or fixed code records with applicable `integrity: "usable" | "unsafe"`, optional `information` and optional authored string `feedback`. Known identities use the established common processor. Unknown conforming identities are Unsupported after Ready/operation admission; invalid envelopes or purpose-specific inputs use Invalid. Codes include `invalid-request`, `invalid-inputs`, `unsupported-request`, `capability-unavailable`, `gameplay-unavailable`, `operation-in-progress` and applicable protected processing/commitment errors. An unidentifiable request uses Invalid, not a lifecycle or gameplay authorization. The initial production exploration does not invent a distinct Unsuccessful mechanic; all seven classifications remain part of the contract. Applicable notification delivery failures are represented separately as `delivery: { diagnostics: [{ code }] }` only when failures exist; internal subscriber identifiers and counts are not exposed. Successful actions remain established if external rendering fails.

Interaction query ordering is Look then Move for the participating identities, and canonical authored order for visible movement opportunities. A successful information query has zero placement changes. Absent applicable game-level configuration omits information; eligible object-level information always includes `id`, with `presentation` only when applicable. An explicitly authored empty object is preserved; a nonempty object containing only recognized descriptions has no alternate presentation parameters. Visible inaccessible object acknowledgment is `id`, optional `name`, and `accessible: false`, with Unavailable classification. Data is recursively protected and detached from authored inputs and authoritative state. The existing canonical data acceptance budgets remain fixed; a behavior projection may accommodate the additional response container without accepting deeper canonical definitions.

```js
import { getApiVersion, establishGameInstance } from './src/publicEngine.js';

const version = getApiVersion();
const result = establishGameInstance(canonicalDefinition, { requiredApiVersion: { major: 1 } });
if (result.status === 'succeeded') {
    const invoke = result.invoke;
    try {
        const initialized = invoke({ identity: 'initialize', inputs: {} });
        if (initialized.status === 'succeeded') {
            const current = invoke({ identity: 'interaction-information', inputs: {} });
            // A host uses current structured opportunities; the engine revalidates requests.
            // No automatic Look or Move is performed.
        }
    } finally {
        invoke({ identity: 'release', inputs: {} });
    }
}
```

The example uses an already supplied canonical definition; it is not a parser. See the executable independent [integration example](../../../samples/publicIntegration.js) and [contract-derived public-only tests](../../../tests/publicEngine.test.js). Actual verification and official support are established by applicable evidence, not by this documentation.

### Initial increment verification

Trace all 22 DEV-00207 acceptance criteria to public-only independent consumers and contract-derived tests. Cover authoritative acceptance and trusted composition, explicit initialization and lifecycle matrix (including busy, rejected, failed and idempotent release), stable logical association across restart, independent instances, malformed envelopes and admission precedence, all seven semantic classifications where applicable, disclosure-equivalent negative cases, zero-change/self-traversal and no implicit Look, both foundational queries across independent spatial/nonspatial capability combinations, deterministic order, stale opportunity rejection, detached nested data, unfamiliar presentation parameters and recognized-description exclusion, external failure containment, equivalence of semantic requests, API version omission/default/minor/major/malformed/revision independence and separate definition/capability acceptance. Verify portability, native modules, offline operation and zero third-party engine runtime dependencies. Do not create privileged production test interfaces or claim implementation evidence from this design.

## Verification Expectations

These objectives apply to subsequent authorized implementation; they do not establish implemented functionality, executed tests, release or official support. Verify through applicable public interfaces and approved testing standards; no dedicated test-only public API is established.

- V01 — Independent host integration without engine source modifications
- V02 — Common public contracts for first-party and independent hosts
- V03 — Structured JSON-compatible requests and responses without mandatory serialization
- V04 — Equivalent gameplay through different input methods
- V05 — Authored feedback and authoritative outcome preservation
- V06 — Presentation without competing gameplay logic
- V07 — Applicable player-facing information disclosure and state encapsulation
- V08 — Public interface validation and rejection of invalid requests
- V09 — Independent instance lifecycle and host session coordination
- V10 — Canonical saved-game exchange between compatible hosts
- V11 — Preservation of state following rejected restoration
- V12 — Separation of presentation, storage and gameplay failures
- V13 — Preservation of authoritative outcomes following applicable external failures
- V14 — Reconciliation of presentation with authoritative gameplay information
- V15 — Platform-service and third-party dependency independence
- V16 — Offline gameplay under applicable supported conditions
- V17 — Source and compiled engine integration compatibility
- V18 — Accurate compatibility diagnostics and evidence-based support claims
- V19 — Preserve unfamiliar conforming presentation parameters through authoring, conversion and loading.
- V20 — Expose applicable authored presentation data without host-specific engine interpretation.
- V21 — Demonstrate different host converters consuming the same canonical configuration.
- V22 — Integrate a new host and presentation parameter without engine or language grammar modifications.
- V23 — Demonstrate first-party converter reuse in applicable Creator and player-facing workflows.
- V24 — Preserve strict gameplay validation alongside extensible presentation data.
- V25 — Preserve gameplay integrity and applicable information disclosure when presentation conversion fails.

Approvals: [DOC-00105 Decision 1.6](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506687454); [DOC-00105 Decision 1.7](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506850168).

## Related Documentation

- [Creator Contract](CREATOR_CONTRACT.md)

- [Application Integration Architecture](../APPLICATION_INTEGRATION_ARCHITECTURE.md)
- [Technical Contracts](README.md)
- [Gameplay Interaction Contract](GAMEPLAY_INTERACTION_CONTRACT.md)
- [State Contract](STATE_CONTRACT.md)
- [Saved-Game Contract](SAVED_GAME_CONTRACT.md)
- [Game Definition Contract](GAME_DEFINITION_CONTRACT.md)
- [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md)
- [Functional Requirements](../../requirements/FUNCTIONAL_REQUIREMENTS.md)
- [Non-Functional Requirements](../../requirements/NON_FUNCTIONAL_REQUIREMENTS.md)
- [Language and Runtime Standards](../../development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Decision 1.8](https://github.com/ja-sanborn/asterweave/issues/105#issuecomment-7506907659)
- [Host Integration Contract](HOST_INTEGRATION_CONTRACT.md)
- [Presentation Contract](PRESENTATION_CONTRACT.md)
- [Testing Standards](../../development/TESTING_STANDARDS.md)
- [Development Infrastructure](../../development/DEVELOPMENT_INFRASTRUCTURE.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
