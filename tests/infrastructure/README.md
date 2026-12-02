# Infrastructure Tests

## Purpose

Verify the approved development configuration and native testing facilities independently of product implementation.

## Responsibilities

The maintained principal cases exercise actual configuration and native tooling. They do not establish verified product behavior or comprehensive upstream conformance.

| Case | Verification Responsibility |
| --- | --- |
| C01 | Uses the approved stable Node.js LTS runtime. |
| C02 | Preserves the approved runtime selection configuration. |
| C03 | Maintains the approved private project manifest. |
| C04 | Maintains a consistent dependency-free project lockfile. |
| T01 | Imports and exercises a native ES module. |
| T02 | Observes asynchronous completion and expected rejection. |
| T03 | Preserves independently constructed mutable verification resources. |
| T04 | Observes native mock interactions and restores substituted behavior. |
| T05 | Controls native timers and calendar time without retaining substitutions. |
| T06 | Releases an independently owned temporary verification resource. |

Reconcile actual selected and completed cases, including applicable subtests, with the intended responsibilities. Use the canonical and focused procedures in [Development and Testing Infrastructure](../../docs/development/DEVELOPMENT_INFRASTRUCTURE.md).

## Boundaries

These are test-only resources. Do not introduce product functionality, shared production dependencies or speculative test hierarchies through infrastructure verification. The synthetic module is not distributed product code.

Initial controlled bootstrap probes and temporary workflow procedures are maintained as issue-specific verification evidence in [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68), not ordinary maintained test obligations.

## Contents

| Resource | Responsibility |
| --- | --- |
| [configuration.test.js](configuration.test.js) | Runtime, selector, manifest and lockfile verification. |
| [tooling.test.js](tooling.test.js) | Native ESM, asynchronous execution, independent resources, mocking, temporal control and lifecycle verification. |
| [joinWords.js](joinWords.js) | Synthetic test-only native ES module. |

## Related Documentation

- [Tests](../README.md)
- [Development and Testing Infrastructure](../../docs/development/DEVELOPMENT_INFRASTRUCTURE.md)
- [Testing Standards](../../docs/development/TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](../../docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Coding Standards](../../docs/development/CODE_STYLE.md)
- [Project License](../../LICENSE)
