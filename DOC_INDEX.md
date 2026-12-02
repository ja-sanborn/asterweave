# Documentation Index

This is the central documentation index for the Asterweave Interactive Fiction Engine. It provides navigation to project documentation and relevant repository resources for human and AI contributors.

Governing requirements are maintained in their respective authoritative documents. This index provides navigation and does not establish additional requirements or implementation authorization. [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) are the authoritative project backlog.

## Documentation Organization

See [Documentation](docs/README.md) for the responsibilities and organization of the documentation directory.

| Directory | Purpose |
| --- | --- |
| [Development](docs/development/README.md) | Project governance, development standards, engineering processes and infrastructure documentation. |
| [Requirements](docs/requirements/README.md) | Product vision, scope and requirements. |
| [Architecture](docs/architecture/README.md) | System architecture and technical design documentation. |
| [Technical Contracts](docs/architecture/contracts/README.md) | Normative technical specifications and contracts. |
| [Decision Records](docs/architecture/decisions/README.md) | Enduring architectural and technical decision records. |
| [Planning](docs/planning/README.md) | Development roadmap and high-level project planning. |
| [Guides](docs/guides/README.md) | Instructional documentation for applicable audiences. |

Directory organization does not imply that corresponding product documentation or functionality has been implemented. Consult each directory's README for its responsibilities and available documentation.

## Essential Documentation

| Document or Section | Responsibility |
| --- | --- |
| [Contributor Policy](CONTRIBUTING.md) | Authoritative contributor participation, responsibilities, accountability, licensing practices and community communication. |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Authoritative community conduct, confidential reporting and moderation requirements. |
| [Issue Management](docs/development/ISSUE_MANAGEMENT.md) | Authoritative issue management, development lifecycle and completion requirements. |
| [Issue Classification Model](docs/development/ISSUE_MANAGEMENT.md#issue-classification-model) | Approved issue classifications. |
| [Identifier and Title Conventions](docs/development/ISSUE_MANAGEMENT.md#identifier-and-title-conventions) | Approved issue identification and naming conventions. |
| [Label Catalog and Assignment Rules](docs/development/ISSUE_MANAGEMENT.md#label-catalog-and-assignment-rules) | Approved labels and assignment requirements. |
| [Issue Lifecycle and Native Statuses](docs/development/ISSUE_MANAGEMENT.md#issue-lifecycle-and-native-statuses) | Approved issue lifecycle and native workflow statuses. |
| [Activation and Backlog Management](docs/development/ISSUE_MANAGEMENT.md#activation-and-backlog-management) | Issue activation and backlog management requirements. |
| [Definition of Done](docs/development/ISSUE_MANAGEMENT.md#definition-of-done) | Repository-wide completion requirements for applicable development work. |
| [Git and Pull Request Workflow](docs/development/GIT_WORKFLOW.md) | Authoritative Git branching, commit, development traceability, pull request, contribution review, approval, integration and repository protection requirements. |
| [Epic Completion and Closure](docs/development/ISSUE_MANAGEMENT.md#epic-completion-and-closure) | Epic completion and closure requirements. |
| [Programming Language and Runtime Standards](docs/development/LANGUAGE_RUNTIME_STANDARDS.md) | Authoritative language, runtime, portability, compatibility and dependency requirements. |
| [Development and Testing Infrastructure](docs/development/DEVELOPMENT_INFRASTRUCTURE.md) | Authoritative operational development environment, configuration, testing, quality verification and dependency maintenance. |
| [Continuous Integration](docs/development/CONTINUOUS_INTEGRATION.md) | Authoritative CI configuration, execution, security, verification, troubleshooting and maintenance requirements. |
| [Documentation Standards](docs/development/DOCUMENTATION_STANDARDS.md) | Authoritative documentation authority, organization, presentation, decision records, references, accountability, review, maintenance and verification requirements. |
| [Coding Standards](docs/development/CODE_STYLE.md) | Authoritative source organization, naming, formatting, language conventions, source documentation, licensing, engineering quality, defensive coding, supporting formats, accountability, review and maintenance requirements. |
| [Testing Standards](docs/development/TESTING_STANDARDS.md) | Primary entry point for the authoritative Testing Standards, including testing foundations, organization, conventions, behavioral verification, reliability and coverage requirements. |
| [Testing Standards — Test Resources, Execution and Accountability](docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) | Companion authoritative Testing Standards document covering test data, fixtures, test doubles, security verification, execution, evidence, contributor accountability, maintenance, review and exceptions. |
| [Security Policy](SECURITY.md) | Authoritative vulnerability reporting, coordinated disclosure, contributor security, information protection and incident response requirements. |
| [AI Contributor Instructions](AGENTS.md) | Operational instructions for AI contributors. |

## Reading Paths

| Audience | Recommended Starting Points |
| --- | --- |
| Community participants | Project README, Contributor Policy, Code of Conduct, and applicable community communication resources. |
| Human contributors | Contributor Policy, Code of Conduct, Issue Management, Git and Pull Request Workflow, Programming Language and Runtime Standards, Documentation Standards, Coding Standards, both Testing Standards documents, [Development and Testing Infrastructure](docs/development/DEVELOPMENT_INFRASTRUCTURE.md), [Continuous Integration](docs/development/CONTINUOUS_INTEGRATION.md), Security Policy, and applicable GitHub issues. |
| AI contributors | AI Contributor Instructions, Contributor Policy, Code of Conduct, Issue Management, Git and Pull Request Workflow, Documentation Standards, Coding Standards, both Testing Standards documents, [Development and Testing Infrastructure](docs/development/DEVELOPMENT_INFRASTRUCTURE.md), [Continuous Integration](docs/development/CONTINUOUS_INTEGRATION.md), applicable authoritative documentation, and applicable GitHub issues. |
| Maintainers | Contributor Policy, Code of Conduct, Issue Management, Definition of Done, Git and Pull Request Workflow, Documentation Standards, Coding Standards, both Testing Standards documents, [Development and Testing Infrastructure](docs/development/DEVELOPMENT_INFRASTRUCTURE.md), [Continuous Integration](docs/development/CONTINUOUS_INTEGRATION.md), Security Policy, and applicable issue requirements and verification evidence. |

These reading paths provide initial guidance. Consult all authoritative documentation applicable to the work being performed.

## Repository Resources

| Resource | Purpose |
| --- | --- |
| [Project README](README.md) | Project introduction. |
| [License](LICENSE) | Governing project licensing terms. |
| [Authors](AUTHORS.md) | Creator attribution and contributor acknowledgment. |
| [Notice](NOTICE) | Project attribution and licensing notices. |
| [Shared Formatting Configuration](.editorconfig) | Editor-independent representation of applicable approved formatting requirements. |
| [Runtime Selector](.nvmrc) | Approved Node.js major release-line selector. |
| [Project Manifest](package.json) | Private project identity, compatibility and canonical commands. |
| [Dependency Lockfile](package-lock.json) | Generated resolved project dependency configuration. |
| [Dependabot Configuration](.github/dependabot.yml) | Approved npm version-update monitoring. |
| [Continuous Integration Workflow](.github/workflows/ci.yml) | Approved automated repository verification configuration. |
| [Pull Request Template](.github/pull_request_template.md) | Canonical operational template for authorized development pull requests, contribution review and applicable verification evidence. |
| [Source Code](src/README.md) | Source code organization and responsibilities. |
| [Tests](tests/README.md) | Test resource organization and responsibilities. |
| [Samples](samples/README.md) | Samples, examples and demonstration resources. |
| [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) | Authoritative development backlog, approved issue scope, decisions and verification evidence. |
| [GitHub Discussions](https://github.com/ja-sanborn/asterweave/discussions) | General community questions, assistance, exploratory ideas and project-related conversations. |

## Maintaining Documentation Navigation

Maintain documentation navigation as approved project requirements, documentation and repository organization evolve.

Update affected directory indexes and central references when documentation is introduced, relocated, renamed or retired. Verify affected links and preserve the authority and substantive requirements of referenced documents.

Follow the applicable [Documentation Standards](docs/development/DOCUMENTATION_STANDARDS.md), [maintenance requirements](docs/development/ISSUE_MANAGEMENT.md#maintenance-and-evolution) and [AI contributor instructions](AGENTS.md).
