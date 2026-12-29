# Plain JSON Loading Contract

This normative detailed contract elaborates the [Game Definition Loading Contract](GAME_DEFINITION_LOADING_CONTRACT.md) for the initial plain JSON representation only. It specifies approved DEV-00208 behavior. Implementation availability and actual verification or release claims require applicable revision-specific evidence. The [Game Definition Contract](GAME_DEFINITION_CONTRACT.md) remains authoritative for canonical validity and acceptance.

## Contents

- [Interface and responsibility](#interface-and-responsibility)
- [Representation integrity](#representation-integrity)
- [Resource safeguards](#resource-safeguards)
- [Outcomes and diagnostics](#outcomes-and-diagnostics)
- [Usage and verification](#usage-and-verification)
- [Contributors](#contributors)

## Interface and Responsibility

The standalone source module [plainJsonLoading.js](../../../src/plainJsonLoading.js) exports the supported synchronous `normalizePlainJson(jsonText)` operation. The supplied primitive string identifies the expected plain JSON representation by selection of this operation. Reject other input types without coercion, including boxed strings, already materialized objects, byte buffers and omitted input. No physical file access, decoding of bytes, implicit format detection, conversion, decryption or engine dependency is required. Native ECMAScript JSON syntax applies; do not strip a BOM, repair malformed text or silently transform content.

Use native `JSON.parse()` as the syntax and value/object recovery authority. A bounded lexical integrity mechanism examines the supplied representation without establishing a competing parser or semantic translation model. Preserve applicable decoded strings, keys, arrays, values and authored structure without applying a reviver that substitutes, discards or interprets authored information. Successful recovery makes the candidate directly available; it does not establish canonical schema validity. In particular, a syntactically valid supported scalar, array or null may recover successfully and subsequently be rejected by the authoritative engine boundary. Do not introduce competing canonical shape, identity, role, relationship, capability, compatibility or presentation validation.

Consumers submit the candidate to `establishGameInstance(definition[, options])` in the [Public Engine API Contract](PUBLIC_ENGINE_API_CONTRACT.md#designated-callable-interface-and-concrete-representations) when establishment is desired. A successful establishment is not readiness; initialization is separate. Preserve direct object acceptance and API version independence. The loader neither imports nor invokes the engine, owns gameplay state nor retains caller candidates across attempts. Future encrypted recovery may reuse this operation for recovered JSON text, and future unified orchestration may delegate to it; no new representation, format negotiation or universal interface is established here.

Approval: [DEV-00208 Decision 1](https://github.com/ja-sanborn/asterweave/issues/208#issuecomment-8188179616).

## Representation Integrity

**Duplicate names.** Reject repeated property names within any individual serialized JSON object. Compare decoded names by exact case-sensitive equality, including equivalent escape sequences; do not fold case or normalize Unicode. Identical names in independent scopes and names differing in case remain permitted. Include all nested unfamiliar presentation configuration. Do not keep the first or last occurrence as a successful repair. Duplicate canonical gameplay identities or other invalid authored semantics remain engine-owned validation concerns.

| JSON fragment | Representation-integrity expectation |
| --- | --- |
| `{"id":"a","id":"b"}` | Reject duplicate name. |
| `{"id":"a","\u0069d":"b"}` | Reject decoded-equivalent duplicate name. |
| `{"id":"a","ID":"b"}` | Distinct names. |
| `[{"id":"a"},{"id":"b"}]` | Separate object scopes. |

Approval: [DEV-00208 Decision 2](https://github.com/ja-sanborn/asterweave/issues/208#issuecomment-8188213079).

**Recoverable numeric fidelity.** Compare each authored numeric token's mathematical decimal value with the ordinary shortest round-trip decimal representation of its recovered native ECMAScript Number, ignoring equivalent coefficient, trailing fractional zeros and exponent spelling. Use bounded decimal-token normalization/comparison, not arbitrary-precision gameplay arithmetic or exponent expansion into enormous strings. Preserve signed zero as a native signed zero, including equivalent authored zero spellings. Nonzero underflow must not be confused with authored zero. Reject non-finite overflow, nonzero underflow and decimal round-trip mismatch as representation failures. This policy preserves recoverable decimal information, not exact binary representation or exact decimal arithmetic during gameplay. Do not impose a separate safe-integer threshold or substitute strings, BigInt or special types.

| JSON token | Expected recovery |
| --- | --- |
| `42`, `0.1`, `1.00`, `1e2` | Native numbers; equivalent decimal value. |
| `-0`, `-0.0e2` | Native negative zero (verify using `Object.is(value, -0)`). |
| `9007199254740993` | Reject precision loss. |
| `0.10000000000000001` | Reject precision loss. |
| `1e309` | Reject overflow. |
| `1e-400` | Reject nonzero underflow. |

Apply these constraints throughout the candidate, including opaque presentation. Native direct-object acceptance has no source token to inspect: the pre-existing finite Number domain and engine validation remain unchanged.

Approval: [DEV-00208 Decision 3](https://github.com/ja-sanborn/asterweave/issues/208#issuecomment-8188296930).

## Resource Safeguards

The following fixed, inclusive representation-specific budgets apply independently of authoritative canonical acceptance.

| Normalization resource | Maximum |
| --- | ---: |
| Complete supplied text length | 64,000,000 UTF-16 code units |
| Serialized container depth | 128 |
| Serialized data values and property names | 200,000 |
| Aggregate decoded strings and names | 16,000,000 UTF-16 code units |
| Individual raw numeric token length | 1,024 UTF-16 code units |

Count complete source length before any lexical examination or native parsing, including whitespace and escape sequences. Count the root container as depth one; count each serialized value and each object name toward the entry budget, including array elements as values. Sum decoded UTF-16 code units of all string values and names, including duplicate occurrences before rejection. Count the full numeric token spelling (sign, decimal and exponent). Verify these budgets during bounded lexical inspection before native whole-object recovery; terminate when a budget would be exceeded. Do not accumulate unbounded collections, use unbounded recursion, expand exponents or perform uncontrolled repeated work. The lexical guard must bound native parsing even on malformed inputs; recognizing malformed syntax must not bypass applicable guards.

The [canonical acceptance safeguards](GAME_DEFINITION_CONTRACT.md#definition-acceptance-and-integrity) are unchanged: depth 64, entry count 100,000 and aggregate string units 8,000,000. Normalization limits provide representation headroom; an otherwise recovered candidate can still fail authoritative acceptance. The source allowance accounts for JSON escapes (up to six source code units per encoded UTF-16 code unit), formatting and structural overhead; it is not a promise every possible spelling of an acceptable candidate fits the limits.

Limits are fixed for this increment. Physical acquisition, byte decoding, streaming, asynchronous recovery, configurable budgets and host-specific protections remain deferred. The supplied-string bound cannot limit memory already allocated by a caller. These are defensive safeguards, not comprehensive denial-of-service protection or specified latency/memory guarantees.

Approval: [DEV-00208 Decision 4](https://github.com/ja-sanborn/asterweave/issues/208#issuecomment-8188346558).

## Outcomes and Diagnostics

Return a documented JSON-compatible result envelope. The envelope and diagnostics are protected; the recovered candidate is a fresh native data value, not an authoritative protected engine definition:
- `{ status: "succeeded", definition, diagnostics: [] }` on supported representation recovery (candidate can be any recovered native JSON value).
- `{ status: "rejected", diagnostics: [{ category, code }] }` for expected input, syntax, representation or resource rejection.
- `{ status: "failed", diagnostics: [{ category: "operational", code: "normalization-failed" }] }` for a contained unexpected operational failure.

Failures never expose a usable or partial candidate. Diagnostics use stable machine-readable categories and codes. An applicable diagnostic may include a safe zero-based UTF-16 `offset` into the supplied text when reliably known; no raw authored names/values, source excerpt, raw exception, stack or unrestricted cause. Absence of an offset does not imply that source information was inspected. No mandatory logging side effects.

| Category | Code | Condition |
| --- | --- | --- |
| representation | invalid-input | Input not a primitive string. |
| parsing | malformed-json | Native syntax rejection. |
| representation | duplicate-property | Decoded duplicate name within its object. |
| representation | numeric-precision-loss | Decimal round-trip mismatch. |
| representation | numeric-overflow | Non-finite recovered number. |
| representation | numeric-underflow | Nonzero authored value recovered as zero. |
| resource | source-length-limit | Complete source exceeds budget. |
| resource | container-depth-limit | Serialized depth exceeds budget. |
| resource | entry-limit | Values/names exceed budget. |
| resource | string-data-limit | Decoded strings/names exceed budget. |
| resource | numeric-token-limit | Raw numeric token exceeds budget. |
| operational | normalization-failed | Unexpected contained processing failure. |

Process input type and source length first. Enforce other resource limits during lexical inspection; a limit may terminate processing without complete syntax assessment. For inputs within the budgets, native syntax rejection takes precedence over representation-integrity findings. Do not publish a success until syntax and all applicable representation-integrity checks succeed; for multiple representation findings report the first in lexical source order. Resolve simultaneous resource findings in lexical inspection order: check a container's depth before its entry, count a string or numeric token's entry before its decoded-string or token-length budget, and apply each budget as the corresponding token is encountered. Distinguish expected rejections from unexpected operational failures; do not mislabel raw runtime failures as malformed JSON. Host-level inability to continue or allocate memory cannot be guaranteed recoverable.

Engine establishment/validation/compatibility/lifecycle results remain independent and unchanged. The loader does not acquire or mutate an instance. Recoverable failures permit subsequent attempts without resetting engine or application state.

## Usage and Verification

The following illustrates the supported source interface. See the [independent executable integration example](../../../samples/plainJsonIntegration.js) and [representative authored JSON](../../../samples/plainJsonDefinition.json). The consumer supplies JSON text separately from any required engine API version.

```javascript
import { normalizePlainJson } from './src/plainJsonLoading.js';
import { establishGameInstance } from './src/publicEngine.js';

const normalized = normalizePlainJson(jsonText);
if (normalized.status === 'succeeded') {
    const established = establishGameInstance(normalized.definition);
    if (established.status === 'succeeded') {
        try {
            const initialized = established.invoke({ identity: 'initialize', inputs: {} });
            if (initialized.status === 'succeeded' && initialized.ready) {
                // The consumer may now issue supported gameplay requests.
            }
        } finally {
            established.invoke({ identity: 'release', inputs: {} });
        }
    }
}
```

The [contract-derived tests](../../../tests/plainJsonLoading.test.js) address DEV-00208 AC1–AC19 through approved native testing infrastructure:

- Recover representative authored JSON and compare canonical content and authoritative outcomes against independently constructed equivalent data. Preserve identities, references, initial conditions, capabilities, compatibility and opaque presentation, including exploration configuration.
- Exercise primitive input rejection, malformed syntax, independent object scopes, escape-equivalent duplicate names, numeric examples above, and safe handling of unfamiliar presentation.
- Verify inclusive and over-limit conditions for each fixed budget, source escape accounting, lexical processing termination and recovery. Demonstrate separately a normalization resource failure and a normalization-success candidate rejected by engine canonical resource safeguards.
- Test success vs unsupported representation vs syntactically valid invalid canonical candidate via the documented public engine interface; retain the already materialized direct path. Verify no partial candidate or authoritative state changes on normalization failure and subsequent successful attempts.
- Inspect module dependency direction and absence of custom general parsing, unrelated loading, physical acquisition and third-party runtime dependencies. Exercise actual native Node execution with network permission denied, separately from static dependency inspection; record revision-specific results and avoid broader offline-host/platform certification claims.
- Maintain representative public loading examples and test-only fixtures in their respective approved locations; do not substitute the downstream DEV-00209 reference game or integrated capability-milestone demonstration for this story's own verification.

No implementation, activation, PR, integration, official support or release authorization is conferred by this document.

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
