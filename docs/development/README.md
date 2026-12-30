# Development Documentation

## Purpose

This directory contains documentation governing and supporting the development, verification and maintenance of Asterweave.

## Responsibilities

Maintain approved documentation covering:

- Project governance and issue management.
- Development and technical standards.
- Engineering processes and development workflows.
- Development environment and infrastructure.
- Verification and maintenance procedures.

## Boundaries

Product requirements belong in `docs/requirements/`. Product architecture, technical contracts and architectural decision records belong in their designated architecture documentation areas.

Repository-level contributor, community and security documents may remain at the repository root where justified.

Maintain substantive governing requirements in their respective authoritative documents rather than duplicating them in this README.

## Contents

| Document | Responsibility |
| --- | --- |
| [Issue Management](ISSUE_MANAGEMENT.md) | Authoritative issue taxonomy, lifecycle, development workflow and completion requirements. |
| [Git and Pull Request Workflow](GIT_WORKFLOW.md) | Authoritative Git branching, commit, development traceability, contribution review, pull request, integration and repository protection requirements. See the [subject index](git-workflow/README.md). |
| [Programming Language and Runtime Standards](LANGUAGE_RUNTIME_STANDARDS.md) | Authoritative programming language, runtime, portability, compatibility and dependency requirements. |
| [Development and Testing Infrastructure](DEVELOPMENT_INFRASTRUCTURE.md) | Authoritative approved development environment, operational commands, testing and dependency maintenance. See the [subject index](infrastructure/README.md). |
| [Documentation Standards](DOCUMENTATION_STANDARDS.md) | Authoritative documentation authority, organization, presentation, decision records, references, accountability, review, maintenance and verification requirements. See the [subject index](documentation/README.md). |
| [AI Contributor Guidelines](AI_CONTRIBUTOR_GUIDELINES.md) | Authoritative AI-specific operating modes, attribution, engineering behavior, verification, continuity and instruction security. |
| [Coding Standards](CODE_STYLE.md) | Authoritative source organization, coding conventions, source documentation, licensing notices, engineering quality, defensive coding, supporting formats, accountability, review and maintenance requirements. See the [subject index](coding/README.md). |
| [Versioning Standards](VERSIONING_STANDARDS.md) | Authoritative independent first-party version domains and semantic version conventions. |
| [Engineering Concepts](ENGINEERING_CONCEPTS.md) | Non-normative reference explaining established engineering concepts, principles and design patterns. |
| [Testing Standards](TESTING_STANDARDS.md) | Primary entry point for the authoritative Testing Standards, including testing foundations, organization, conventions, behavioral verification, reliability and coverage requirements. See the [subject index](testing/README.md). |
| [Testing Standards — Test Resources, Execution and Accountability](TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) | Companion authoritative Testing Standards document covering test data, fixtures, test doubles, security verification, execution, evidence, contributor accountability, maintenance, review and exceptions. |

The two Testing Standards documents collectively establish one authoritative testing standard. Consult both documents according to their applicable responsibilities.

Additional development documentation will be introduced through subsequent approved work.

## Related Documentation

- [Central Documentation Index](../../DOC_INDEX.md)
- [Documentation](../README.md)
- [Contributor Policy](../../CONTRIBUTING.md)
- [Code of Conduct](../../CODE_OF_CONDUCT.md)
- [Definition of Done](ISSUE_MANAGEMENT.md#definition-of-done)
- [Testing Directory](../../tests/README.md)
- [Shared Formatting Configuration](../../.editorconfig)
- [Security Policy](../../SECURITY.md)
- [AI Contributor Instructions](../../AGENTS.md)

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
