# Infrastructure Tests

## Purpose

Verify the approved development configuration independently of product implementation.

## Responsibilities

The maintained principal cases exercise actual project configuration. They do not establish verified product behavior or comprehensive upstream conformance.

| Case | Verification Responsibility |
| --- | --- |
| C01 | Uses the approved stable Node.js LTS runtime. |
| C02 | Preserves the approved runtime selection configuration. |
| C03 | Maintains the approved private project manifest. |
| C04 | Maintains a consistent dependency-free project lockfile. |

Reconcile actual selected and completed cases, including applicable subtests, with the intended responsibilities. Use the canonical and focused procedures in [Development and Testing Infrastructure](../../docs/development/DEVELOPMENT_INFRASTRUCTURE.md).

## Boundaries

These are test-only resources. Do not introduce product functionality, shared production dependencies or speculative test hierarchies through infrastructure verification. Do not distribute test-only resources as product code.

Initial controlled bootstrap probes, the six retired native tooling cases T01–T06 and temporary workflow procedures are preserved as issue-specific verification evidence in [ARCH-00068](https://github.com/ja-sanborn/asterweave/issues/68). [Decision 85.10](https://github.com/ja-sanborn/asterweave/issues/85#issuecomment-7367029140) supersedes their recurring retention and execution requirements only for the retired resources and cases. Perform relevant tooling compatibility verification when material runtime or tooling changes warrant it.

## Contents

| Resource | Responsibility |
| --- | --- |
| [configuration.test.js](configuration.test.js) | Runtime, selector, manifest and lockfile verification. |

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Tests](../README.md)
- [Development and Testing Infrastructure](../../docs/development/DEVELOPMENT_INFRASTRUCTURE.md)
- [Testing Standards](../../docs/development/TESTING_STANDARDS.md)
- [Testing Standards — Test Resources, Execution and Accountability](../../docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md)
- [Coding Standards](../../docs/development/CODE_STYLE.md)
- [Project License](../../LICENSE)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| Unknown/Unknown/Unknown | AI |
| ChatGPT/GPT/6.2 | AI |
