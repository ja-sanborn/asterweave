# Samples

## Purpose

This directory contains samples, examples and demonstration resources illustrating the use of Asterweave and its supported capabilities.

## Responsibilities

Maintain approved demonstration resources, including:

- Sample game definitions and demonstration games.
- Example integrations.
- Illustrative source code.
- Associated demonstration resources and sample-specific instructions.

Samples should accurately identify the capabilities they demonstrate and relevant compatibility requirements.

Apply the applicable [Coding Standards](../docs/development/CODE_STYLE.md) to first-party sample source code and supporting implementation resources. Preserve the intended illustrative purpose, meaningful content and applicable specialized representations of demonstration resources.

## Boundaries

Samples do not independently establish product requirements, technical contracts or verified engine behavior.

Production implementation belongs in `src/`. Test-only fixtures and verification resources belong in `tests/`.

Preserve applicable licensing and attribution requirements. Do not commit private game content, local saves or generated distributions.

## Contents

### Planned plain JSON loading

[DEV-00208](https://github.com/ja-sanborn/asterweave/issues/208) will establish representative directly authored plain JSON and usage examples based on the [Plain JSON Loading Contract](../docs/architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md). Demonstrate the standalone recovery operation followed by the existing public establishment interface; keep malformed and resource-limit fixtures in `tests/`. The complete executable reference game remains DEV-00209. No new executable sample is asserted by this design documentation.

### Initial public engine integration

[publicIntegration.js](publicIntegration.js) demonstrates an independent consumer using only the designated public module: version discovery, engine-owned definition acceptance, explicit initialization, Look, scoped presentation query, Move, current interaction-information reconciliation and release. [explorationDefinition.js](explorationDefinition.js) supplies canonical in-memory authored data; not a physical JSON loading or complete demonstration game. The remaining examples that import internal modules are implementation-oriented illustrations, not supported public integration paths. See the [concrete public contract](../docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md#designated-callable-interface-and-concrete-representations). No host technology or mandatory physical serialization is prescribed.

### Foundational game definitions

- [Spatial definition](spatialDefinition.js): a world, two locations, a directional connection, player, character and an object with container participation.
- [Non-spatial definition](nonSpatialDefinition.js): a character with no spatial organization or spatial capability declaration.

These predecessor in-memory definitions demonstrate the [canonical game definition contract](../docs/architecture/contracts/GAME_DEFINITION_CONTRACT.md#foundational-canonical-structure) and [DEV-00200](https://github.com/ja-sanborn/asterweave/issues/200). They are illustrative data, not playable games or evidence of actual capability execution. DEV-00202 uses them to verify canonical acceptance with test-only providers; they require compatible actual providers before acceptance in gameplay.

```js
import { createSpatialDefinition } from './spatialDefinition.js';
import { findObjectById, resolveReference } from '../src/gameDefinition.js';

const definition = createSpatialDefinition();
const connection = findObjectById(definition, 'Enter');
const destination = resolveReference(
    definition,
    connection.roleConfig.connection.toLocationId,
    'location'
);
```

The root declares game identity and revision separately from format compatibility and required capabilities. The optional minor format version denotes a minimum and defaults semantically to zero; the model does not calculate compatibility or insert defaults. The examples use illustrative version declarations, not an established supported format release. Object identifiers are case-sensitive ASCII identifiers unique within one definition; the game identifier has an independent namespace. Look and Move use independent unversioned identifiers (`look` and `move`); declaration does not activate behavior.

Authored objects appear once in a unified array. Explicit roles (`world`, `location`, `connection`, `player`, `character`, `object`, `container`) are not inheritance or runtime components. Name and presentation are independent of identity. Properties and initial conditions are distinct; fixed role configuration holds relationships such as a location's optional world and a directional connection's endpoints. Applicable initial location is authored in initial conditions, not changed by gameplay. Presentation is preserved without interpretation. Unneeded fields and roles can be omitted.

The internal model functions return original canonical objects, not a translated model. Collection results are new arrays in authored order; selecting a role uses explicit membership only. Identity lookup and reference resolution return `undefined` when no unique compatible target exists because it is absent or has the wrong expected role; duplicate matching identifiers throw `RangeError` even when an expected role is supplied. Malformed operation arguments or required inspected shapes throw `TypeError`. Reference callers supply identifiers from known reference-bearing fields and the applicable target role. Arbitrary data strings are not interpreted as references.

No index is cached, so deliberate authoring-time changes are reflected by subsequent queries. The operations do not mutate data, but references are not protected against caller mutation. Do not treat returned objects as accepted or mutable gameplay state. Comprehensive structural and semantic validation, compatibility, acceptance and ownership protection belong to DEV-00202; authoritative mutable state belongs to DEV-00203. Loading, composition, lifecycle, actions and host rendering remain outside this increment. See [automated verification](../tests/gameDefinition.test.js).

### Internal reference composition

[coreComposition.js](coreComposition.js) supplies an illustrative composition using a read-only canonical reference query, explicit dependency closure and two independent notification recipients. Call `createReferenceComposition()`, request an object identity through `composition.interfaces.decision.request('Gate')`, inspect the separate decision/delivery and observer outcomes, then call `composition.release()`. Sample identities are not authored capability declarations, Look/Move functionality or a playable game.

### Internal authoritative placement

Use a minimal accepted in-memory definition and the internal state interfaces without creating a ready instance or providing a gameplay action implementation:

```js
import { acceptGameDefinition } from '../src/gameDefinitionValidation.js';
import { createGameplayState } from '../src/gameplayState.js';

const accepted = acceptGameDefinition({
    gameId: 'Example', gameVersion: 'draft', formatVersion: { major: 1 },
    requiredCapabilities: [], objects: [
        { id: 'Hall', roles: ['location'] },
        { id: 'Garden', roles: ['location'] },
        { id: 'Visitor', roles: ['player'], initialConditions: { locationId: 'Hall' } },
    ],
});
const state = createGameplayState(accepted);
const result = state.mutation.relocateEntities([
    { entityId: 'Visitor', locationId: 'Garden' },
]);
const occupants = state.inspection.getLocationOccupants('Garden');
```

The representative result is `committed`, with `Visitor` in the derived Garden membership. This structural change is not a Move action or a playable game. The original accepted definition retains the authored Hall placement. Independently initialized states remain isolated. Supply mutation and integrity-owner capabilities only to intended engine collaborators; immutable inspection results cannot change authoritative state. An unsafe state permits diagnostic status, not normal gameplay inspection or mutation. See [internal interfaces](../src/README.md), [State Contract](../docs/architecture/contracts/STATE_CONTRACT.md) and [verification](../tests/gameplayState.test.js).

### Internal game instance lifecycle

Reuse an actual accepted in-memory definition (such as the minimal example above without required capabilities) with the internal lifecycle controller:

```js
import { createGameInstance } from '../src/gameInstance.js';

const created = createGameInstance(accepted);
if (created.status === 'succeeded') {
    const instance = created.instance;
    const initialized = instance.initialize();
    if (initialized.status === 'succeeded') {
        const gameplay = instance.getGameplay();
        gameplay.mutation.relocateEntities([{ entityId: 'Visitor', locationId: 'Garden' }]);
        const restarted = instance.restart();
        if (restarted.status === 'succeeded') {
            const fresh = instance.getGameplay();
            // Visitor is back in Hall; gameplay is now obsolete.
            // Obtain fresh interfaces rather than reusing the preceding ones.
            fresh.inspection.getEntityLocation('Visitor');
            instance.conclude();
        }
    }
    const released = instance.release();
    // Inspect released.status and applicable diagnostics before claiming cleanup.
}
```

The logical instance is initially not ready. Initialization creates independent runtime state and composition; restart retires the preceding execution, resets placement and establishes new guarded gameplay methods. Conclusion ends active participation; release is independent and terminal. Failed instances cannot resume gameplay; resource-release preflight may reject nondestructively. These are internal structural operations, not a playable game or a public engine API. See [lifecycle semantics](../docs/architecture/contracts/STATE_CONTRACT.md#initial-core-instance-lifecycle), [internal interfaces](../src/README.md) and [verification](../tests/gameInstance.test.js).

## Internal semantic interaction processing

Representative usage (trusted internal verification behavior, not an authored capability):

```js
import { acceptGameDefinition } from '../src/gameDefinitionValidation.js';
import { createGameInstance } from '../src/gameInstance.js';
import { createInteractionProcessor } from '../src/gameplayInteraction.js';

const accepted = acceptGameDefinition({
    gameId: 'Example', gameVersion: 'draft', formatVersion: { major: 1 },
    requiredCapabilities: [],
    objects: [{ id: 'Token', roles: ['object'], name: 'Token' }],
});
if (accepted.accepted) {
    const creation = createGameInstance(accepted);
    if (creation.status === 'succeeded') {
        const instance = creation.instance;
        if (instance.initialize().status === 'succeeded') {
            const query = createInteractionProcessor(instance, {
                identity: 'fixture-query', kind: 'query',
                validate: (inputs, context) => Object.keys(inputs).length === 1 &&
                    context.resolve(inputs.id, 'object') !== undefined,
                evaluate: (inputs, context) => ({
                    classification: 'successful',
                    information: { name: context.resolve(inputs.id).name },
                }),
            });
            query({ identity: 'fixture-query', inputs: { id: 'Token' } });
        }
        instance.release();
    }
}
```

The query demonstrates real common processing with no spatial roles or authored capability declarations. It returns a protected successful outcome with zero placement changes and the explicitly permitted name. It cannot publish a gameplay occurrence. See the [executable verification fixtures](../tests/gameplayInteraction.test.js) for declared synthetic collaborators, atomic changes, unsuccessful outcomes, notification failure, reentrancy and isolation. The example identity is not a production gameplay action. Production Look and Move use the same processing boundary; public integration remains separate.

## Initial exploration example

[explorationDefinition.js](explorationDefinition.js) constructs a fresh in-memory authored world with visible, inaccessible and hidden entities, independent directional connections, a traversal restriction, a self-connection and cross-world traversal. The no-capability nonspatial example remains valid without a player or location. A definition declaring either exploration action requires exactly one placed player.

```js
import { createExplorationDefinition } from './samples/explorationDefinition.js';
import { acceptGameDefinition } from './src/gameDefinitionValidation.js';
import { createGameInstance } from './src/gameInstance.js';
import { createExplorationDescriptors, createLookProcessor, createMoveProcessor }
    from './src/spatialExploration.js';

const accepted = acceptGameDefinition(createExplorationDefinition(), createExplorationDescriptors());
const { instance } = createGameInstance(accepted);
instance.initialize();
const look = createLookProcessor(instance);
const move = createMoveProcessor(instance);
look({ identity: 'look', inputs: {} });
look({ identity: 'look', inputs: { targetId: 'Lantern' } });
move({ identity: 'move', inputs: { connectionId: 'Gate' } });
move({ identity: 'move', inputs: { connectionId: 'Door' } });
look({ identity: 'look', inputs: {} });
instance.restart();
createLookProcessor(instance)({ identity: 'look', inputs: {} });
instance.release();
```

Surroundings Look discloses Study, Lantern, a limited Cabinet acknowledgment and visible outgoing connections without destination references. Specific Lantern inspection includes brass material; Cabinet inspection is Unavailable. Gate Move is Unavailable with authored feedback; Door Move succeeds and establishes Garden placement. The subsequent Look observes Garden and restart restores Study. See the [executable verification](../tests/spatialExploration.test.js) and [exploration contract](../docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md#initial-world-observation-and-navigation). These internal requests do not establish public API signatures, JSON loading or command parsing.

## Related Documentation

- [Central Documentation Index](../DOC_INDEX.md)
- [Source Code](../src/README.md)
- [Tests](../tests/README.md)
- [Guides](../docs/guides/README.md)
- [Coding Standards](../docs/development/CODE_STYLE.md)
- [License](../LICENSE)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
