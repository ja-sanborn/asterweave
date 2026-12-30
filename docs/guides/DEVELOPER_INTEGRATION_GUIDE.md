# Developer Integration Guide

## Scope and prerequisites

Use the repository source in a compatible native ECMAScript module environment. The approved development and verification runtime is Node.js 26.x LTS; this is not a general platform support claim. See [Language and Runtime Standards](../development/LANGUAGE_RUNTIME_STANDARDS.md). The core requires no third-party runtime dependencies. No installation package or official release is implied.

## Establish and run an instance

Import `getApiVersion` and `establishGameInstance` from [publicEngine.js](../../src/publicEngine.js). Read `getApiVersion()` and optionally require API compatibility at establishment with `{ requiredApiVersion: { major: 1, minor: 0 } }`. The initial API is 1.0.0; definition format 1.0 is an independent compatibility target.

Supply a canonical JSON-compatible candidate directly or import `normalizePlainJson` from [plainJsonLoading.js](../../src/plainJsonLoading.js) and pass caller-supplied primitive JSON text. Check `status === 'succeeded'` before using the recovered `definition`. Recovery does not imply semantic validity or acceptance; the loader neither acquires files nor initializes an instance.

Call `establishGameInstance(candidate, options)`. Check the structured status and diagnostics; only successful establishment provides the instance-bound `invoke`. Establishment accepts the definition and plans trusted composition, but does not establish readiness. Invoke `{ identity: 'initialize', inputs: {} }` explicitly and inspect the result.

Use `status`, `interaction-information` and `presentation-information` inquiries. For independently declared and available capabilities, send `{ identity: 'look', inputs: {} }` for surroundings, or supply `targetId` for targeted Look; send `{ identity: 'move', inputs: { connectionId } }` for explicit traversal. Use scoped returned information, not guessed private identities. Inspect structured classifications, diagnostics and permitted feedback; do not assume rejection or delivery failure implies state change, and do not replay a committed action after a host failure. Reconcile current scoped information after activity.

Use the documented lifecycle operations for restart, conclusion and release. Release the instance in a finally block, including unsuccessful initialization. Keep physical resource acquisition, presentation and platform services in the host.

## Examples and contracts

- [Direct candidate integration](../../samples/publicIntegration.js)
- [Plain JSON text integration](../../samples/plainJsonIntegration.js)
- [Sample inventory](../../samples/README.md)
- [Public Engine API Contract](../architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md)
- [Plain JSON Loading Contract](../architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md)
- [Game Definition Contract](../architecture/contracts/GAME_DEFINITION_CONTRACT.md)

These examples demonstrate bounded source-level integration, not a complete game or general platform certification.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
