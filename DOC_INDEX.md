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
| [Guides](docs/guides/README.md) | Instructional documentation for applicable audiences, including the [Developer Integration Guide](docs/guides/DEVELOPER_INTEGRATION_GUIDE.md). |

Directory organization does not imply that corresponding product documentation or functionality has been implemented. Consult each directory's README for its responsibilities and available documentation.

## Essential Documentation

This catalog describes governing responsibilities; it is not a universal required-reading list. Consult the applicable documents for the activity.

| Document or Section | Responsibility |
| --- | --- |
| [Asterweave Product Overview](docs/requirements/PRODUCT_OVERVIEW.md) | Approved high-level product vision, objectives, audiences, scope, capabilities and foundational requirements. |
| [Asterweave Functional Requirements](docs/requirements/FUNCTIONAL_REQUIREMENTS.md) | Approved foundational capabilities and responsibility boundaries. |
| [Asterweave Non-Functional Requirements](docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md) | Approved product quality expectations and constraints. |
| [Asterweave System Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md) | Approved product-level architecture, component responsibilities, relationships, information flows and execution boundaries. |
| [Asterweave Engine Architecture](docs/architecture/ENGINE_ARCHITECTURE.md) | Approved foundational engine organization, collaboration, lifecycle and integrity boundaries. |
| [Asterweave Gameplay Architecture](docs/architecture/GAMEPLAY_ARCHITECTURE.md) | Approved foundational gameplay model, semantic interactions and domain responsibilities. |
| [Asterweave State Architecture](docs/architecture/STATE_ARCHITECTURE.md) | Approved foundational state, isolation, consistency, reproducibility and persistence architecture. |
| [Asterweave Game Definition Architecture](docs/architecture/GAME_DEFINITION_ARCHITECTURE.md) | Approved canonical definition model, validation, compatibility and loading architecture. |
| [Asterweave Authoring Language Architecture](docs/architecture/AUTHORING_LANGUAGE_ARCHITECTURE.md) | Approved structured declarative language and conversion architecture. |
| [Asterweave Application Integration Architecture](docs/architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md) | Approved public integration, host responsibilities and presentation converter architecture. |
| [Asterweave Build Tool Architecture](docs/architecture/BUILD_TOOL_ARCHITECTURE.md) | Approved standalone game preparation, release artifact consumption and build lifecycle. |
| [Asterweave Distribution Architecture](docs/architecture/DISTRIBUTION_ARCHITECTURE.md) | Approved gameplay foundation, complete distribution, resource, recovery and compatibility boundaries. |
| [Asterweave Creator Architecture](docs/architecture/CREATOR_ARCHITECTURE.md) | Approved progressive IDE, authoring, validation, testing and external preparation architecture. |
| [Core Composition and Collaboration Contract](docs/architecture/contracts/CORE_COMPOSITION_AND_COLLABORATION_CONTRACT.md) | Normative internal capability composition, notification and resource ownership. |
| [Gameplay Interaction Contract](docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md) | Normative foundational gameplay behavior and collaboration obligations. |
| [State Contract](docs/architecture/contracts/STATE_CONTRACT.md) | Normative state ownership, access, mutation, integrity, lifecycle and reproducibility obligations. |
| [Saved-Game Contract](docs/architecture/contracts/SAVED_GAME_CONTRACT.md) | Normative differential persistence, compatibility, validation and restoration obligations. |
| [Game Definition Contract](docs/architecture/contracts/GAME_DEFINITION_CONTRACT.md) | Normative canonical definition, validity and compatibility obligations. |
| [Game Definition Loading Contract](docs/architecture/contracts/GAME_DEFINITION_LOADING_CONTRACT.md) | Normative normalization, loading and diagnostic obligations. |
| [Plain JSON Loading Contract](docs/architecture/contracts/PLAIN_JSON_LOADING_CONTRACT.md) | Normative initial plain JSON recovery, representation integrity, safeguards and outcomes. |
| [Authoring Language Contract](docs/architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md) | Normative language semantics, coverage and authoring obligations. |
| [Conversion Contract](docs/architecture/contracts/CONVERSION_CONTRACT.md) | Normative translation, validation, diagnostics and integration obligations. |
| [Versioning Standards](docs/development/VERSIONING_STANDARDS.md) | Independent first-party version domains and compatibility boundaries. |
| [Public Engine API Contract](docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md) | Foundational and initial public integration, structured requests/outcomes, lifecycle, scoped information, independent API versioning and verification obligations. |
| [Host Integration Contract](docs/architecture/contracts/HOST_INTEGRATION_CONTRACT.md) | Foundational host coordination, services, security, session and persistence obligations. |
| [Presentation Contract](docs/architecture/contracts/PRESENTATION_CONTRACT.md) | Foundational presentation and host converter obligations. |
| [Build Tool Contract](docs/architecture/contracts/BUILD_TOOL_CONTRACT.md) | Foundational invocation, selection, preparation, validation, diagnostic and outcome obligations. |
| [Distribution Contract](docs/architecture/contracts/DISTRIBUTION_CONTRACT.md) | Foundational artifact, distribution completeness, recovery and execution obligations. |
| [Creator Contract](docs/architecture/contracts/CREATOR_CONTRACT.md) | Foundational Creator project, authoring, diagnostics, testing and preparation integration obligations. |
| [Engine Extension Contract](docs/architecture/contracts/ENGINE_EXTENSION_CONTRACT.md) | Normative first-party extension participation obligations. |
| [Contributor Policy](CONTRIBUTING.md) | Authoritative contributor participation, responsibilities, accountability, licensing practices and community communication. |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Authoritative community conduct, confidential reporting and moderation requirements. |
| [Issue Management](docs/development/ISSUE_MANAGEMENT.md) | Authoritative issue management, development lifecycle and completion requirements. |
| [Issue Classification Model](docs/development/ISSUE_MANAGEMENT.md#issue-classification-model) | Approved issue classifications. |
| [Identifier and Title Conventions](docs/development/ISSUE_MANAGEMENT.md#identifier-and-title-conventions) | Approved issue identification and naming conventions. |
| [Label Catalog and Assignment Rules](docs/development/ISSUE_MANAGEMENT.md#label-catalog-and-assignment-rules) | Approved labels and assignment requirements. |
| [Issue Lifecycle and Native Statuses](docs/development/ISSUE_MANAGEMENT.md#issue-lifecycle-and-native-statuses) | Approved issue lifecycle and native workflow statuses. |
| [Activation and Backlog Management](docs/development/ISSUE_MANAGEMENT.md#activation-and-backlog-management) | Issue activation and backlog management requirements. |
| [Definition of Done](docs/development/ISSUE_MANAGEMENT.md#definition-of-done) | Repository-wide completion requirements for applicable development work. |
| [Git and Pull Request Workflow](docs/development/GIT_WORKFLOW.md) | Authoritative Git branching, commit, development traceability, pull request, contribution review, approval, integration and repository protection requirements. See the [subject index](docs/development/git-workflow/README.md). |
| [Epic Completion and Closure](docs/development/ISSUE_MANAGEMENT.md#epic-completion-and-closure) | Epic completion and closure requirements. |
| [Theme Completion and Closure](docs/development/ISSUE_MANAGEMENT.md#theme-completion-and-closure) | Theme progress, completion and lifecycle requirements. |
| [Programming Language and Runtime Standards](docs/development/LANGUAGE_RUNTIME_STANDARDS.md) | Authoritative language, runtime, portability, compatibility and dependency requirements. |
| [Development and Testing Infrastructure](docs/development/DEVELOPMENT_INFRASTRUCTURE.md) | Authoritative operational development environment, configuration, testing, automated verification, quality verification and dependency maintenance. See the [subject index](docs/development/infrastructure/README.md). |
| [Documentation Standards](docs/development/DOCUMENTATION_STANDARDS.md) | Authoritative documentation authority, organization, presentation, decision records, references, accountability, review, maintenance and verification requirements. See the [subject index](docs/development/documentation/README.md). |
| [Coding Standards](docs/development/CODE_STYLE.md) | Authoritative source organization, naming, formatting, language conventions, source documentation, licensing, engineering quality, defensive coding, supporting formats, accountability, review and maintenance requirements. See the [subject index](docs/development/coding/README.md). |
| [Testing Standards](docs/development/TESTING_STANDARDS.md) | Primary entry point for the authoritative Testing Standards, including testing foundations, organization, conventions, behavioral verification, reliability and coverage requirements. See the [subject index](docs/development/testing/README.md). |
| [Testing Standards — Test Resources, Execution and Accountability](docs/development/TESTING_STANDARDS_RESOURCES_AND_EXECUTION.md) | Companion authoritative Testing Standards document covering test data, fixtures, test doubles, security verification, execution, evidence, contributor accountability, maintenance, review and exceptions. |
| [Security Policy](SECURITY.md) | Authoritative vulnerability reporting, coordinated disclosure, contributor security, information protection and incident response requirements. |
| [AI Contributor Instructions](AGENTS.md) | Operational instructions for AI contributors. |
| [AI Contributor Guidelines](docs/development/AI_CONTRIBUTOR_GUIDELINES.md) | Authoritative AI-specific contribution, operational, attribution, verification and continuity requirements. |

## Informative Product Reference

[Asterweave Product Glossary](docs/requirements/GLOSSARY.md) explains established product terminology without establishing additional requirements.

## Informative Engineering Reference

[Engineering Concepts](docs/development/ENGINEERING_CONCEPTS.md) explains established engineering principles and design patterns. It supports contributor understanding but does not establish governing requirements or mandatory reading.

## Reading Paths

Start with the [project README](README.md), [Contributor Policy](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Security Policy](SECURITY.md) and [license](LICENSE) for essential participation and authority. AI contributors additionally begin with [AGENTS.md](AGENTS.md) and the [AI Contributor Guidelines](docs/development/AI_CONTRIBUTOR_GUIDELINES.md). Maintainers apply the same governing requirements with their reserved approval responsibilities.

| Activity | Direct starting points |
| --- | --- |
| Community participation | [Community communication](CONTRIBUTING.md#community-support-and-communication), [Discussions](https://github.com/ja-sanborn/asterweave/discussions), [Code of Conduct](CODE_OF_CONDUCT.md). |
| Defects and proposals | [Issue classification](docs/development/ISSUE_MANAGEMENT.md#issue-classification-model), [intake and triage](docs/development/ISSUE_MANAGEMENT.md#issue-intake-and-triage), [community submission and promotion](docs/development/ISSUE_MANAGEMENT.md#community-submission-and-promotion-principles), [issue chooser](https://github.com/ja-sanborn/asterweave/issues/new/choose). Report vulnerabilities privately under [Security Policy](SECURITY.md#reporting-a-vulnerability). |
| Requirements and design | [Product Overview](docs/requirements/PRODUCT_OVERVIEW.md), [Functional Requirements](docs/requirements/FUNCTIONAL_REQUIREMENTS.md), [Non-Functional Requirements](docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md), [Product Glossary](docs/requirements/GLOSSARY.md), [System Architecture](docs/architecture/SYSTEM_ARCHITECTURE.md), [Decision Records](docs/architecture/decisions/README.md). |
| Engine, gameplay and state design | [Engine Architecture](docs/architecture/ENGINE_ARCHITECTURE.md), [Gameplay Architecture](docs/architecture/GAMEPLAY_ARCHITECTURE.md), [State Architecture](docs/architecture/STATE_ARCHITECTURE.md), [Gameplay Interaction Contract](docs/architecture/contracts/GAMEPLAY_INTERACTION_CONTRACT.md), [State Contract](docs/architecture/contracts/STATE_CONTRACT.md), [Saved-Game Contract](docs/architecture/contracts/SAVED_GAME_CONTRACT.md), [Engine Extension Contract](docs/architecture/contracts/ENGINE_EXTENSION_CONTRACT.md). |
| Game definitions and authoring | [Game Definition Architecture](docs/architecture/GAME_DEFINITION_ARCHITECTURE.md), [Game Definition Contract](docs/architecture/contracts/GAME_DEFINITION_CONTRACT.md), [Game Definition Loading Contract](docs/architecture/contracts/GAME_DEFINITION_LOADING_CONTRACT.md), [Authoring Language Architecture](docs/architecture/AUTHORING_LANGUAGE_ARCHITECTURE.md), [Authoring Language Contract](docs/architecture/contracts/AUTHORING_LANGUAGE_CONTRACT.md), [Conversion Contract](docs/architecture/contracts/CONVERSION_CONTRACT.md). |
| Application integration and presentation | [Application Integration Architecture](docs/architecture/APPLICATION_INTEGRATION_ARCHITECTURE.md), [Public Engine API Contract](docs/architecture/contracts/PUBLIC_ENGINE_API_CONTRACT.md), [Host Integration Contract](docs/architecture/contracts/HOST_INTEGRATION_CONTRACT.md), [Presentation Contract](docs/architecture/contracts/PRESENTATION_CONTRACT.md). |
| Game preparation and distribution | [Build Tool Architecture](docs/architecture/BUILD_TOOL_ARCHITECTURE.md), [Distribution Architecture](docs/architecture/DISTRIBUTION_ARCHITECTURE.md), [Build Tool Contract](docs/architecture/contracts/BUILD_TOOL_CONTRACT.md), [Distribution Contract](docs/architecture/contracts/DISTRIBUTION_CONTRACT.md). |
| Creator design | [Creator Architecture](docs/architecture/CREATOR_ARCHITECTURE.md), [Creator Contract](docs/architecture/contracts/CREATOR_CONTRACT.md). |
| Design authority and approval | [Activation and backlog management](docs/development/ISSUE_MANAGEMENT.md#activation-and-backlog-management), [critical decisions and scope amendments](docs/development/ISSUE_MANAGEMENT.md#critical-decisions-and-scope-amendments), [documentation authority](docs/development/DOCUMENTATION_STANDARDS.md#authority-precedence-and-conflict-resolution), [decision documentation](docs/development/documentation/DECISIONS_AND_STATUS.md#technical-decision-documentation), applicable issues and requirements/contracts. |
| Development planning | [Development Roadmap](docs/planning/DEVELOPMENT_ROADMAP.md), [Planning](docs/planning/README.md), [activation and backlog management](docs/development/ISSUE_MANAGEMENT.md#activation-and-backlog-management), [epic relationships, dependencies and sequencing](docs/development/ISSUE_MANAGEMENT.md#epic-relationships-dependencies-and-sequencing). |
| Documentation | [Documentation organization](docs/development/documentation/ORGANIZATION_AND_METADATA.md#documentation-organization-and-placement), [Markdown formatting](docs/development/documentation/PRESENTATION.md#markdown-formatting-and-readability), [reference verification](docs/development/documentation/REFERENCES_AND_NAVIGATION.md#reference-maintenance-and-verification), [documentation validation](docs/development/documentation/VALIDATION_AND_VERIFICATION.md#documentation-validation-and-verification), applicable directory README. |
| Code and testing | [Language and Runtime Standards](docs/development/LANGUAGE_RUNTIME_STANDARDS.md), [Coding subject index](docs/development/coding/README.md), [Testing subject index](docs/development/testing/README.md), [canonical commands](docs/development/infrastructure/COMMANDS_AND_QUALITY_CHECKS.md#canonical-development-and-verification-commands), [automated verification](docs/development/infrastructure/AUTOMATED_VERIFICATION.md), [source](src/README.md) and [tests](tests/README.md) responsibilities. |
| Review and integration | [Governance and maintainer approval](docs/development/git-workflow/GOVERNANCE_AND_APPROVAL.md#governance-review-and-maintainer-approval), [PR preparation](docs/development/git-workflow/PULL_REQUESTS.md#pull-request-initiation-and-documentation), [contribution review](docs/development/git-workflow/CONTRIBUTION_REVIEW.md#contribution-review), [merge authority](docs/development/git-workflow/INTEGRATION_AND_CONFLICTS.md#merge-authority-and-integration-strategy), [PR template](.github/pull_request_template.md). |
| Verification and completion | [Evidence requirements](docs/development/ISSUE_MANAGEMENT.md#progress-reporting-and-verification-evidence), [Definition of Done](docs/development/ISSUE_MANAGEMENT.md#definition-of-done), [story completion](docs/development/ISSUE_MANAGEMENT.md#story-completion-cancellation-and-reopening), [epic closure](docs/development/ISSUE_MANAGEMENT.md#epic-completion-and-closure), [Theme closure](docs/development/ISSUE_MANAGEMENT.md#theme-completion-and-closure). |

These starting points do not limit the governing requirements. Follow all applicable authoritative requirements, approved decisions and dependencies; retrieve additional sections when necessary. AI contributors follow the [context discovery and continuity requirements](docs/development/AI_CONTRIBUTOR_GUIDELINES.md#context-management-and-development-continuity).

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
| [Pull Request Template](.github/pull_request_template.md) | Canonical operational template for authorized development pull requests, contribution review and applicable verification evidence. |
| [Source Code](src/README.md) | Source code organization and responsibilities. |
| [Tests](tests/README.md) | Test resource organization and responsibilities. |
| [Samples](samples/README.md) | Instructional samples, sample game definitions, illustrative integrations and associated resources. |
| `demos/` — Approved location | Complete executable demonstration games and associated resources. Directory navigation will be added when the resources are established. |
| [GitHub Issues](https://github.com/ja-sanborn/asterweave/issues) | Authoritative development backlog, approved issue scope, decisions and verification evidence. |
| [GitHub Discussions](https://github.com/ja-sanborn/asterweave/discussions) | General community questions, assistance, exploratory ideas and project-related conversations. |

## Maintaining Documentation Navigation

Maintain documentation navigation as approved project requirements, documentation and repository organization evolve.

Update affected directory indexes and central references when documentation is introduced, relocated, renamed or retired. Verify affected links and preserve the authority and substantive requirements of referenced documents.

Follow the applicable [Documentation Standards](docs/development/DOCUMENTATION_STANDARDS.md), [maintenance requirements](docs/development/ISSUE_MANAGEMENT.md#maintenance-and-evolution) and [AI contributor instructions](AGENTS.md).

## Contributors

| Contributor | Type |
| --- | --- |
| JA Sanborn | Human |
| ChatGPT/GPT/6.2 | AI |
