# Source Code

## Purpose

This directory contains the first-party product source code for the Asterweave Interactive Fiction Engine and its associated applications.

## Responsibilities

Maintain source code and associated implementation resources for approved Asterweave components, including:

- The interactive fiction engine.
- Creator.
- Official host implementations.
- Other approved first-party product components.

Application-specific markup, styling, configuration and supporting resources may accompany their associated implementations.

Follow the applicable [Coding Standards](../docs/development/CODE_STYLE.md) and [shared formatting configuration](../.editorconfig) when organizing, writing, documenting, reviewing and maintaining source code and associated implementation resources.

## Boundaries

Preserve engine platform independence in accordance with the approved programming language and runtime standards.

Maintain test implementations and test-specific resources in `tests/`, demonstration resources in `samples/`, and project documentation in `docs/`.

Do not introduce unapproved architectural structures, technologies or dependencies.

## Contents

[publicEngine.js](publicEngine.js) is the deliberately designated public engine module. Its only exports are `getApiVersion()` and `establishGameInstance(definition[, options])`; successful establishment returns an instance-bound `invoke(request)` callable. All other engine source exports remain internal. The independent [plainJsonLoading.js](plainJsonLoading.js) module exposes `normalizePlainJson(jsonText)` outside the portable core and has no engine or platform imports. The [Plain JSON Loading Contract](../docs/architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md) governs primitive string input, native JSON recovery, bounded duplicate-name and numeric fidelity inspection, structured outcomes and resource safeguards. It does not add public engine exports. Consumers explicitly submit a recovered candidate to the public engine boundary; see the [plain JSON integration sample](../samples/plainJsonIntegration.js) and [contract-derived tests](../tests/plainJsonLoading.test.js). The [concrete public contract](../docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#designated-callable-interface-and-concrete-representations) governs strict JSON-compatible messages, protected outcomes, lifecycle, information access and API version 1.0.0. [integrationInformation.js](integrationInformation.js) supplies internal scoped foundational queries using the existing interaction and spatial authority. See the [independent sample](../samples/publicIntegration.js) and [public integration tests](../tests/publicEngine.test.js).

[gameDefinition.js](gameDefinition.js) provides internal, portable operations for the foundational canonical game object model. Pass directly constructed JSON-compatible definitions to `getObjects`, `findObjectById`, `hasRole`, `selectObjectsByRole` and `resolveReference`. See the [reference definitions and usage boundaries](../samples/README.md#foundational-game-definitions). These exports are internal implementation interfaces, not a supported public engine API.

[coreComposition.js](coreComposition.js) provides explicit internal plan validation, dependency-first initialization and composition-owned resource release. [notificationScope.js](notificationScope.js) provides purpose-specific synchronous Observer interfaces. Both are internal interfaces governed by the [Core Composition and Collaboration Contract](../docs/architecture/contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md), not a supported public engine API.

[gameDefinitionValidation.js](gameDefinitionValidation.js) provides internal authoritative canonical acceptance via `acceptGameDefinition(input, descriptors)`. A successful result contains a protected canonical definition and a validated composition plan, not a ready game instance. Rejections provide a structured diagnostic with category, path and reason; diagnostics avoid echoing arbitrary authored values. The trusted catalog is supplied independently of authored data. Without suitable actual providers, definitions requiring Look or Move are rejected. Test-only providers are not gameplay implementations. [definitionData.js](definitionData.js) supplies bounded canonical snapshots and defensive data checks. See [approved validation and integrity requirements](../docs/architecture/contracts/GAME_DEFINITION_CONTRACT.md#authoritative-validation). These are not public engine APIs.

[gameplayState.js](gameplayState.js) establishes instance-owned placement through `createGameplayState(accepted)`, requiring the authentic successful acceptance outcome (the acceptance module tracks its own outcomes weakly without retaining gameplay state). Supply `inspection`, `mutation` and `integrity` capabilities separately to intended engine collaborators. Inspection offers `getEntityLocation`, `getLocationOccupants` and `getPlacements`; absent placement returns `undefined`, invalid or unsupported inspection identities throw `RangeError`, and unsafe state rejects normal inspection. Structured results are immutable detached snapshots in authored order. `relocateEntities` accepts a nonempty array of unique `{ entityId, locationId }` data requests; it returns immutable `committed`, `rejected` or `unsafe` status with a fixed reason for noncommitment. Preparation does not modify established state. Only trusted integrity owners receive `preventContinuation` (irreversible), with `getStatus` for controlled diagnostic access. No instance readiness, semantic traversal, external callbacks or notification publication is implied; later collaboration may notify after commitment. The internal boundary does not sandbox hostile executable JavaScript. See the [State Contract](../docs/architecture/contracts/STATE_CONTRACT.md), [state example](../samples/README.md#internal-authoritative-placement) and [state verification](../tests/gameplayState.test.js).

[gameInstance.js](gameInstance.js) provides the internal lifecycle controller. `createGameInstance(accepted)` returns a frozen `succeeded` result with an instance or a `rejected` result with a fixed reason. The controller provides `getStatus()` (condition, readiness and busy status), `initialize()`, `restart()`, `conclude()` and `release()`; lifecycle operations return immutable `succeeded`, `no-op`, `rejected` or `failed` outcomes, including condition, readiness and applicable fixed reason and composition diagnostics. See the [initial lifecycle contract](../docs/architecture/contracts/STATE_CONTRACT.md#initial-core-instance-lifecycle) for eligibility and failure behavior.

On readiness, `getGameplay()` provides frozen execution-bound inspection, mutation and selected composition root methods. Distribute only the appropriate narrow interface to intended trusted internal collaborators; `getIntegrityOwner()` separately provides execution-bound integrity reporting. The lifecycle boundary rejects stale, unavailable or interfering participation (fixed errors for unavailable gameplay access and nested calls); state and composition methods retain their established behavior. The internal lifecycle controller rejects reentrant transitions during synchronous participation. Detached historical observations remain usable as data; no retired gameplay interface revives. Capability methods remain subject to their trusted contracts; this does not sandbox arbitrary executable providers. Conclusion retires runtime resources, retaining the accepted definition and plan for restart; release drops remaining references. See [representative usage](../samples/README.md#internal-game-instance-lifecycle) and [lifecycle verification](../tests/gameInstance.test.js). This internal controller is not the designated public API; the public boundary delegates to it. Saved-game and broader host lifecycle facilities remain outside the initial implementation.

[gameplayInteraction.js](gameplayInteraction.js) supplies common internal processing. On a ready execution, `createInteractionProcessor(instance, specification)` binds one explicit trusted semantic behavior. Requests are protected in-memory data records with `identity` and `inputs`; specification declares `identity`, `kind` (query/action), `validate(inputs, context)`, `evaluate(inputs, context)` and optional `requiredCapabilities`, `collaboratorMethods`, `consequenceOutcomes`, `occurrenceOutcomes`. Validators return true or false; evaluators return a protected proposal with a supported semantic classification and optional placement changes, permitted information, authored feedback and occurrence identity. Evaluation context exposes revocable read-only inspection, canonical reference resolution and explicitly selected trusted read-only collaborator methods, not mutation or publication. These are internal engine contracts, not authored callbacks or public signatures.

Lifecycle `getInteractionParticipation()` binds a trusted synchronous whole-operation callback to the current execution and revokes its access at completion. Only the coordinator receives scoped mutation/publication interfaces; `getInteractionNotifications()` supplies execution-bound subscription only. Conflicting operations and stale participation reject. The processor validates and snapshots candidate data, checks declarations and selected roots, delegates validation/evaluation, prepares protected outcomes and commits applicable placement batches through the existing state owner. Reports actual changed-placement count, not private identities, and separately reports permitted information, feedback and diagnostics. Publication of explicitly supported established occurrences happens after coherent outcome establishment; delivery diagnostics do not invalidate outcomes. Read-only participant methods obey trusted contracts, not an executable-code sandbox. Restart requires a fresh processor and subscriptions. See the [contract](../docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-common-interaction-processing), [example](../samples/README.md#internal-semantic-interaction-processing) and [verification](../tests/gameplayInteraction.test.js). Production Look and Move and the initial foundational public information queries use this processor; additional public APIs, authored rule evaluation and additional mutable facts remain deferred.

### Initial world observation and navigation

The initial spatial exploration implementation establishes production Look and Move over the existing accepted-definition, composition, lifecycle, placement and interaction interfaces. The [canonical validation additions](../docs/architecture/contracts/GAME_DEFINITION_CONTRACT.md#initial-exploration-configuration) and [initial exploration contract](../docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation) govern the intended implementation. Existing verification-only participants and structural placement interfaces do not establish those production actions. [spatialExploration.js](spatialExploration.js) supplies `createExplorationDescriptors()` for explicit trusted composition and `createLookProcessor(instance)` / `createMoveProcessor(instance)` for execution-bound semantic requests. Look uses `{ identity: 'look', inputs: {} }` for surroundings or `inputs: { targetId }` for targeted inspection; Move uses `{ identity: 'move', inputs: { connectionId } }`. These are internal implementation interfaces, not public API commitments. The provider methods evaluate scoped read-only definition/state observations; the common processor owns commitment and publication. Surroundings information separates location, entities and connections; specific inspection returns a bounded projection. Move success returns connectionId and locationId, plus actual placement-change count independently. See [sample](../samples/README.md#initial-exploration-example) and [tests](../tests/spatialExploration.test.js). Restart requires new processors. Public integration uses the documented [initial public engine contract](../docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#initial-public-engine-integration). These implementation interfaces remain internal.

## Related Documentation

- [Central Documentation Index](../DOC_INDEX.md)
- [Programming Language and Runtime Standards](../docs/development/LANGUAGE_RUNTIME_STANDARDS.md)
- [Coding Standards](../docs/development/CODE_STYLE.md)
- [Architecture](../docs/architecture/README.md)
- [Tests](../tests/README.md)
- [AI Contributor Instructions](../AGENTS.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
