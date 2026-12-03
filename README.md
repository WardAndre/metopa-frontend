# Metopa — Frontend

Metopa is a platform for publishing, discovering, and reading comics, manga, webtoons, graphic novels, and other forms of visual storytelling.

This repository contains the web frontend of Metopa, developed as an independent single-page application (SPA) designed to communicate with the backend through a REST API.

## Project Status

The Metopa frontend MVP is currently under development.

The backend MVP was completed on November 29, 2026, and is available in a separate repository.

The frontend currently targets the backend reference tag `backend-mvp-v0.1.0`.

Frontend development is currently in the closing phase of M01 — Technical Foundation.

All four originally planned Technical Foundation development branches have been completed and merged into `main`.

The initial continuous integration workflow was implemented and successfully validated through Pull Request #4.

Following the integration of Pull Request #4, continuous integration execution on `main` was also successfully validated.

The `main` branch is protected by an active GitHub repository ruleset named `Protect main`.

The Technical Foundation infrastructure is established. Formal milestone completion depends on integrating the final documentation update through the protected pull request workflow.

### Established Capabilities

- Independent frontend repository.
- React, TypeScript, and Vite application foundation.
- Node.js and npm development environment.
- Reproducible dependency management through a committed lockfile.
- ESLint and Prettier configuration.
- EditorConfig and shared editor conventions.
- Automated unit and component testing infrastructure.
- V8 code coverage reporting.
- Integrated local validation workflow.
- Frontend MVP planning documentation.
- GitHub Actions continuous integration workflow.
- Successful continuous integration execution on Linux.
- Successful continuous integration execution through pull requests.
- Successful continuous integration execution on `main`.
- Shared GitHub Actions extension recommendation for VS Code.
- Active main branch protection.
- Required pull request integration.
- Required frontend validation status check.
- Protection against force pushes and branch deletion.

### Next Steps

- Complete the Technical Foundation documentation update.
- Validate the first pull request under the active branch protection ruleset.
- Confirm formal completion of the Technical Foundation milestone.
- Begin M02 — Visual Foundation and Navigation.
- Introduce application composition, shared layouts, and client-side routing.
- Establish design tokens and theme management.
- Introduce reusable interface components.
- Implement backend HTTP integration and authentication.
- Establish browser-based end-to-end testing.
- Deliver functional capabilities incrementally.

The first planned development branch of M02 is `feature/application-shell`.

The detailed implementation sequence is available in the [Frontend MVP Roadmap](docs/ROADMAP.md).

## Technology Stack

### Established Technologies

| Technology            | Version or Reference |
| --------------------- | -------------------- |
| Node.js               | 22.23.5 LTS          |
| npm                   | 10.9.9               |
| React                 | 19.3.1               |
| React DOM             | 19.3.1               |
| TypeScript            | 6.0.3                |
| Vite                  | 8.4.0                |
| ESLint                | 10.16.0              |
| Prettier              | 3.10.1               |
| Vitest                | 5.1.2                |
| React Testing Library | 16.3.3               |
| jsdom                 | 31.0.1               |
| GitHub Actions        | GitHub-hosted CI     |

These versions represent the established technical foundation baseline rather than a statement about the latest available upstream versions.

Dependency declarations are maintained in `package.json`, while exact resolved dependency versions are maintained in `package-lock.json`.

The required Node.js development version is defined in `.nvmrc`.

Continuous integration configuration is maintained in `.github/workflows/frontend-ci.yml`.

Main branch protection is managed through GitHub repository rulesets.

### Planned Technologies and Capabilities

| Technology or Capability | Responsibility                                      |
| ------------------------ | --------------------------------------------------- |
| React Router             | Client-side routing and navigation.                 |
| CSS Modules              | Component-scoped styling.                           |
| CSS Custom Properties    | Shared design tokens and theme values.              |
| Fetch API                | Native HTTP communication with the backend.         |
| React Context            | Shared session and theme state where appropriate.   |
| Web Storage API          | Persistence of non-sensitive interface preferences. |
| Playwright               | Browser-based end-to-end testing.                   |

These technologies and capabilities will be introduced incrementally according to the implementation roadmap.

Additional dependencies should only be introduced when justified by actual project requirements.

For detailed technology decisions, development tools, dependency management, and evaluated alternatives, see the [Technology Stack](docs/TECH_STACK.md).

## Architecture

The frontend is designed as a client-side rendered single-page application (SPA).

The planned architecture follows a simplified feature-based approach, prioritizing:

- Simplicity and maintainability.
- Separation of responsibilities.
- High cohesion and low coupling.
- Incremental development.
- Testability.
- Responsive and accessible interfaces.
- Independent frontend and backend evolution.

### Planned Application Organization

The planned frontend architecture is organized into three primary areas.

| Area       | Responsibility                                            |
| ---------- | --------------------------------------------------------- |
| `app`      | Application composition, routing, layouts, and providers. |
| `features` | Feature-specific behavior and user-facing capabilities.   |
| `shared`   | Reusable infrastructure, components, and utilities.       |

The six primary planned features are:

- `auth`
- `discovery`
- `reader`
- `library`
- `studio`
- `moderation`

The architecture will be introduced incrementally as corresponding implementation responsibilities emerge.

Directories and abstractions should not be created solely to anticipate hypothetical future requirements.

### Architectural Boundaries

The frontend is responsible for user interaction, presentation, navigation, and communication with the backend API.

The backend remains authoritative for business rules, authentication, authorization, resource ownership, publication state, moderation, and data persistence.

The frontend must not access the backend database or physical file storage directly.

Frontend route protection improves usability but does not replace backend authorization.

For detailed architectural principles, source organization, and dependency boundaries, see the [Frontend Architecture](docs/ARCHITECTURE.md).

## Prerequisites

- Git.
- Node.js, as specified in `.nvmrc`.
- npm.

A Node.js version manager such as NVM is recommended.

A running backend instance will be required when API-dependent functionality is introduced.

The frontend does not require a separate database.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/WardAndre/metopa-frontend.git
cd metopa-frontend
```

Select the required Node.js version:

```bash
nvm install
nvm use
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

The application is available by default at:

http://localhost:5173

The current application foundation can run independently of the backend.

### Production Build

Generate the production build:

```bash
npm run build
```

The generated static assets are available in the `dist/` directory.

Preview the production build locally:

```bash
npm run preview
```

The preview server is intended for local validation and is not a production hosting solution.

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Starts the development server.                           |
| `npm run build`         | Validates TypeScript and generates the production build. |
| `npm run preview`       | Serves the production build locally.                     |
| `npm run lint`          | Runs ESLint.                                             |
| `npm run format`        | Formats supported project files using Prettier.          |
| `npm run format:check`  | Checks formatting without modifying files.               |
| `npm run typecheck`     | Validates TypeScript types.                              |
| `npm test`              | Runs Vitest in interactive watch mode locally.           |
| `npm run test:run`      | Runs all configured automated tests once.                |
| `npm run test:coverage` | Runs automated tests and generates coverage reports.     |
| `npm run check`         | Runs the complete local validation workflow.             |

Additional scripts will be introduced when required by future implementation milestones.

## Code Quality and Testing

The project uses a dedicated development toolchain to maintain code consistency, reliability, testability, and maintainability.

### Code Quality

- ESLint for static code analysis.
- Prettier for consistent code formatting.
- EditorConfig for shared editor conventions.
- TypeScript for static type validation.
- Shared VS Code settings and extension recommendations.

ESLint and Prettier operate independently, with `eslint-config-prettier` preventing conflicting formatting rules.

The project maintains shared configuration files to support consistent development across compatible environments.

Using Visual Studio Code is recommended but not mandatory.

### Recommended VS Code Extensions

The project recommends the following extensions:

| Extension      | Identifier                     | Responsibility                                          |
| -------------- | ------------------------------ | ------------------------------------------------------- |
| ESLint         | `dbaeumer.vscode-eslint`       | Static code analysis and editor diagnostics.            |
| Prettier       | `esbenp.prettier-vscode`       | Consistent source code and documentation formatting.    |
| GitHub Actions | `github.vscode-github-actions` | Workflow editing, validation, and execution monitoring. |

Extension recommendations are maintained in `.vscode/extensions.json`.

Shared editor settings are maintained in `.vscode/settings.json`.

The GitHub Actions extension complements Prettier by providing workflow-specific validation and contextual development assistance.

No project-specific GitHub Actions extension settings are required.

These extensions provide development support but are not required for application execution, automated testing, or continuous integration.

### Automated Testing

The established testing infrastructure consists of:

- Vitest as the test runner.
- React Testing Library for behavior-oriented component testing.
- Testing Library DOM for DOM queries.
- Testing Library jest-dom for DOM-specific assertions.
- Testing Library user-event for user interaction simulation.
- jsdom as the DOM testing environment.
- V8 as the code coverage provider.

Tests are colocated with their corresponding source files using the `.test.ts` or `.test.tsx` naming convention.

The configured test discovery also supports `.spec.ts` and `.spec.tsx` files.

Shared test initialization is maintained in `src/test/setup.ts`.

Tests should prioritize observable behavior rather than unnecessary coupling to implementation details.

The initial automated test suite has been successfully executed in both the local macOS development environment and the Linux-based continuous integration environment.

### Local Validation

Before finalizing a functional pull request, run:

```bash
npm run check
```

This command executes the following validation steps:

1. Formatting validation.
2. Static code analysis.
3. TypeScript validation.
4. Automated test execution.
5. Production build validation.

The workflow stops when a validation step fails.

During active development, focused validation may be used according to the scope of the change.

Documentation-only branches may consolidate formatting and validation into a single final review rather than execute the complete workflow after every individual document change.

Local validation complements continuous integration but does not replace the required remote validation.

### Code Coverage

To generate code coverage reports, run:

```bash
npm run test:coverage
```

Coverage results are displayed in the terminal. HTML and LCOV reports are generated in the `coverage/` directory.

- HTML report: `coverage/index.html`.
- LCOV report: `coverage/lcov.info`.

Generated coverage reports are excluded from version control.

Code coverage is used as a quality indicator rather than an isolated implementation objective.

No mandatory coverage threshold is currently enforced.

The continuous integration workflow executes the coverage-enabled test command to validate the automated test suite and generate coverage reports in a single operation.

### End-to-End Testing

Playwright is the selected framework for future browser-based end-to-end testing.

The planned E2E environment will include:

- The actual frontend application.
- An explicitly versioned Metopa backend.
- An isolated PostgreSQL test database.
- Isolated backend file storage.
- Controlled test accounts and resources.
- Chromium as the initial automated browser target.

The E2E infrastructure will be introduced during M03 — HTTP and Authentication.

The existing continuous integration workflow does not currently execute browser-based end-to-end tests.

### Continuous Integration

GitHub Actions provides the frontend continuous integration infrastructure.

The workflow is maintained in:

[`.github/workflows/frontend-ci.yml`](.github/workflows/frontend-ci.yml)

The frontend maintains an independent validation workflow within its own repository.

The initial workflow does not require the backend application, PostgreSQL, backend file storage, or browser-based end-to-end testing infrastructure.

#### Workflow Configuration

| Configuration           | Value                   |
| ----------------------- | ----------------------- |
| Workflow name           | `Frontend CI`           |
| Job identifier          | `validate`              |
| Job name                | `Frontend Validation`   |
| Runner                  | `ubuntu-24.04`          |
| Timeout                 | 20 minutes              |
| Repository checkout     | `actions/checkout@v7`   |
| Node.js setup           | `actions/setup-node@v7` |
| Node.js version         | Defined in `.nvmrc`     |
| Dependency cache        | npm                     |
| Dependency installation | `npm ci`                |
| Repository permissions  | `contents: read`        |

The explicitly selected Ubuntu runner reduces unexpected changes associated with moving operating system aliases.

The Node.js version is obtained directly from `.nvmrc`, maintaining a shared runtime version reference between local development and continuous integration.

Dependencies are installed using `npm ci`, preserving the dependency resolution established by the committed lockfile.

The npm cache improves dependency retrieval efficiency without replacing clean dependency installation.

#### Workflow Triggers

The workflow is configured to execute on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Pushes to development branches without an associated pull request do not independently trigger the workflow.

Draft pull requests may be used when early continuous integration feedback is useful.

The workflow is present on the repository's default branch, enabling manual workflow dispatch for authorized repository users.

#### Workflow Security

The workflow follows the principle of least privilege.

The initial configuration includes:

- Read-only repository contents permission.
- Disabled persistence of checkout credentials.
- No application-specific secrets.
- No deployment permissions.
- No production infrastructure access.

GitHub Actions are initially referenced using major version tags.

Pinning actions to immutable commit SHAs may be evaluated as an additional supply chain security improvement.

#### Workflow Concurrency

The workflow uses a concurrency group based on the workflow name and Git reference.

Earlier executions within the same concurrency group may be cancelled when a newer execution is triggered.

This reduces unnecessary validation of superseded revisions and redundant CI resource consumption.

#### Validation Pipeline

The workflow executes the following steps:

1. Repository checkout.
2. Node.js environment configuration.
3. Node.js and npm version reporting.
4. Clean dependency installation.
5. Formatting validation.
6. ESLint validation.
7. TypeScript validation.
8. Automated test execution and coverage generation.
9. Production build validation.

The individual validation steps improve failure visibility and troubleshooting.

The application validation commands executed by the workflow are:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The workflow uses `npm run test:coverage` to execute automated tests and generate coverage reports in a single operation.

The ordinary test command is not executed separately, avoiding duplicate test execution.

The production build independently validates TypeScript, preserving type validation when the build command is executed outside the CI workflow.

#### Continuous Integration Reports

The current workflow provides:

- Individual validation step results.
- Automated test execution logs.
- Text-based V8 coverage results.
- Vitest test summaries in GitHub Actions.
- Production build output.
- Dependency installation diagnostics.

HTML and LCOV coverage reports are generated during workflow execution but are not uploaded as persistent workflow artifacts.

The initial workflow does not introduce an external code quality or coverage reporting service.

#### Initial CI Baseline

The first successful continuous integration execution was recorded on December 2, 2026, through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

The workflow completed successfully in the GitHub-hosted Linux environment.

| Metric                              |     Result |
| ----------------------------------- | ---------: |
| Workflow duration                   | 21 seconds |
| Validation job duration             | 17 seconds |
| Test files passed                   |          1 |
| Automated tests passed              |          2 |
| Automated tests failed              |          0 |
| Statement coverage                  |        50% |
| Branch coverage                     |       100% |
| Function coverage                   |       100% |
| Line coverage                       |        50% |
| Reported dependency vulnerabilities |          0 |
| Transformed modules                 |         16 |
| Production build duration           |      74 ms |

The dependency installation step reported zero known vulnerabilities at the time of execution.

This result represents the dependency audit information available during the recorded installation and does not establish the absence of all security vulnerabilities.

#### Local and CI Validation Baseline

The first successful Linux execution reproduced the automated test results, code coverage metrics, and generated production asset sizes previously recorded in the local development environment.

| Metric                    | Local (macOS) | CI (Linux) |
| ------------------------- | ------------: | ---------: |
| Test files passed         |             1 |          1 |
| Automated tests passed    |             2 |          2 |
| Automated tests failed    |             0 |          0 |
| Statement coverage        |           50% |        50% |
| Branch coverage           |          100% |       100% |
| Function coverage         |          100% |       100% |
| Line coverage             |           50% |        50% |
| Transformed modules       |            16 |         16 |
| HTML                      |       0.39 kB |    0.39 kB |
| HTML (gzip)               |       0.26 kB |    0.26 kB |
| CSS                       |       0.31 kB |    0.31 kB |
| CSS (gzip)                |       0.20 kB |    0.20 kB |
| JavaScript                |     219.15 kB |  219.15 kB |
| JavaScript (gzip)         |      68.55 kB |   68.55 kB |
| Production build duration |        347 ms |      74 ms |

The generated CSS and JavaScript artifact filenames were also preserved:

- `index-CvAa_uh8.css`
- `index-ZZHtJv34.js`

The successful remote dependency installation and matching validation results establish an initial cross-environment technical baseline.

These measurements represent historical execution results rather than mandatory performance or coverage targets.

Build durations recorded on different execution environments should not be interpreted as a controlled performance benchmark.

#### CI Integration History

The initial continuous integration implementation was completed through the `ci/frontend-validation` development branch.

The workflow was validated during the following integration stages:

| Validation Stage                           | Result |
| ------------------------------------------ | ------ |
| Initial local validation                   | Passed |
| Initial pull request CI execution          | Passed |
| Local validation after documentation edits | Passed |
| Final pull request CI execution            | Passed |
| Pull Request #4 integration into `main`    | Merged |
| CI execution following integration         | Passed |

The final local validation of Pull Request #4 also confirmed that the documentation changes did not alter application behavior or generated production asset filenames and sizes.

The continuous integration workflow is now operational on the repository's default branch.

The recorded timing and coverage metrics in the initial CI baseline refer specifically to the first documented remote execution.

Subsequent successful workflow executions are recorded as validation outcomes without attributing unverified individual timing or coverage measurements to those executions.

#### Required Validation Status Check

The `Frontend Validation` job is configured as a required status check through the active `Protect main` ruleset.

| Configuration         | Value                 |
| --------------------- | --------------------- |
| Workflow              | `Frontend CI`         |
| Required status check | `Frontend Validation` |
| Status check source   | GitHub Actions        |
| Target branch         | `main`                |
| Enforcement           | Active                |

Pull requests targeting `main` must satisfy the required status check before integration.

Branches must also be up to date with `main` before merging.

The configured status check provides an automated quality gate for formatting, static analysis, TypeScript validation, automated tests, coverage generation, and production builds.

Coverage generation is required as part of the validation job, but no minimum coverage percentage is currently enforced.

The status check does not replace meaningful code review, functional acceptance criteria, manual validation, or verified backend integration.

#### Current Integration Status

The continuous integration infrastructure has been implemented, merged, and successfully validated through pull requests and execution on `main`.

Main branch protection has been configured and activated.

The remaining Technical Foundation responsibilities are limited to:

- Final documentation updates.
- Validation of the protected pull request integration workflow.
- Integration of the final Technical Foundation documentation changes.
- Formal confirmation of milestone completion.

The final documentation branch is `docs/technical-foundation-completion`.

This branch provides the first opportunity to validate the established pull request workflow under the active repository ruleset.

Browser-based end-to-end validation will be integrated incrementally as the corresponding infrastructure and functional scenarios become available.

For detailed testing conventions, quality gates, E2E scenarios, and completion criteria, see the [Testing Strategy](docs/TESTING.md).

## Backend Integration

The frontend and backend are maintained in independent repositories.

| Reference          | Value                                                   |
| ------------------ | ------------------------------------------------------- |
| Backend repository | [WardAndre/metopa](https://github.com/WardAndre/metopa) |
| Backend MVP tag    | `backend-mvp-v0.1.0`                                    |
| Reference commit   | `4bfc47e`                                               |
| API prefix         | `/api`                                                  |
| Authentication     | HTTP session                                            |

The backend provides the REST API, business rules, authentication, authorization, resource ownership, publication, moderation, and data persistence.

The frontend will use the native Fetch API and shared HTTP infrastructure to communicate with the backend.

The existing backend session-based authentication and CSRF protection mechanisms will be preserved.

### Planned Local Integration Environment

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

A Vite development proxy will be introduced during the HTTP integration milestone to support relative API requests.

PostgreSQL and backend file storage remain managed by the backend application.

The frontend does not directly access these infrastructure components.

### API Documentation

The backend API documentation is the authoritative reference for implemented HTTP contracts.

- [Metopa Backend Repository](https://github.com/WardAndre/metopa).
- [Metopa Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Metopa API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md).
- [Frontend API Integration Strategy](docs/API_INTEGRATION.md).

Backend integration will be introduced incrementally during frontend MVP development.

Contract details must be verified before implementing dependent frontend functionality.

Backend contract changes, when necessary, must be implemented and reviewed independently in the backend repository.

The original backend MVP reference must remain preserved.

## Documentation

The frontend MVP planning, architectural decisions, technical conventions, and implementation roadmap are documented in the `docs/` directory.

| Document                                   | Description                                                                                               |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| [Requirements](docs/REQUIREMENTS.md)       | Functional and non-functional requirements, MVP scope, and acceptance criteria.                           |
| [User Journeys](docs/USER_JOURNEYS.md)     | User profiles, capabilities, interaction flows, and requirement traceability.                             |
| [Screen Mapping](docs/SCREEN_MAPPING.md)   | Primary screens, auxiliary interfaces, application routes, and navigation.                                |
| [Technology Stack](docs/TECH_STACK.md)     | Selected technologies, technical decisions, development tools, and dependency strategy.                   |
| [Architecture](docs/ARCHITECTURE.md)       | Feature-based organization, dependency boundaries, state management, and architectural principles.        |
| [Design System](docs/DESIGN_SYSTEM.md)     | Visual identity, design tokens, themes, responsive behavior, and accessibility principles.                |
| [API Integration](docs/API_INTEGRATION.md) | Backend API contracts, HTTP communication, authentication, resource management, and integration strategy. |
| [Testing Strategy](docs/TESTING.md)        | Automated testing, code coverage, end-to-end testing, continuous integration, and quality standards.      |
| [Roadmap](docs/ROADMAP.md)                 | Implementation milestones, development branches, dependencies, and release criteria.                      |

### MVP Planning Overview

| Planning Element                   | Total |
| ---------------------------------- | ----: |
| Technical planning documents       |     9 |
| Functional requirements            |    70 |
| User profiles                      |     4 |
| Primary user journeys              |    11 |
| Primary screens                    |    11 |
| Proposed auxiliary interfaces      |     9 |
| Shared application layouts         |     3 |
| Primary frontend features          |     6 |
| Documented backend HTTP operations |    38 |
| Planned E2E scenario groups        |    15 |
| Implementation milestones          |    10 |

These documents establish the frontend MVP implementation reference.

Planned capabilities must not be interpreted as already implemented functionality.

The documentation will evolve alongside the application and verified backend integration contracts.

## Frontend MVP Roadmap

Frontend development is organized into ten implementation milestones.

| Milestone                                   | Status      |
| ------------------------------------------- | ----------- |
| M01 — Technical Foundation                  | In progress |
| M02 — Visual Foundation and Navigation      | Planned     |
| M03 — HTTP and Authentication               | Planned     |
| M04 — Public Discovery                      | Planned     |
| M05 — Reading Experience                    | Planned     |
| M06 — Personal Library and Reading Progress | Planned     |
| M07 — Creator Work Management               | Planned     |
| M08 — Creator Publication                   | Planned     |
| M09 — Reporting and Moderation              | Planned     |
| M10 — MVP Stabilization                     | Planned     |

### Current Milestone Progress

The Technical Foundation milestone was originally organized into four development branches.

All four originally planned development branches have been completed and merged into `main`.

An additional documentation branch was introduced to record the established branch protection configuration and validate the protected integration workflow.

| Branch                                 | Status      |
| -------------------------------------- | ----------- |
| `chore/frontend-bootstrap`             | Completed   |
| `chore/frontend-tooling`               | Completed   |
| `docs/frontend-planning`               | Completed   |
| `ci/frontend-validation`               | Completed   |
| `docs/technical-foundation-completion` | In progress |

The additional documentation branch does not expand the approved functional scope of the frontend MVP.

The Technical Foundation infrastructure has been established, including:

- Application bootstrap.
- Development environment.
- Reproducible dependency management.
- Code quality infrastructure.
- Automated testing infrastructure.
- Code coverage reporting.
- Integrated local validation.
- Technical planning documentation.
- Operational continuous integration.
- Validated continuous integration execution on `main`.
- Active main branch protection.
- Required frontend validation status check.

Formal milestone completion requires the final documentation changes to be validated and integrated through the protected pull request workflow.

### Technical Foundation Completion Criteria

- [x] Independent frontend repository established.
- [x] Application bootstrap completed.
- [x] Development environment established.
- [x] Dependency management and lockfile established.
- [x] Code quality infrastructure operational.
- [x] Automated testing infrastructure operational.
- [x] Coverage reporting operational.
- [x] Production build validated.
- [x] Integrated local validation operational.
- [x] Frontend planning documentation established.
- [x] Continuous integration workflow operational.
- [x] Clean dependency installation validated in CI.
- [x] Pull request CI execution validated.
- [x] Continuous integration execution on `main` validated.
- [x] All originally planned Technical Foundation branches merged.
- [x] Main branch protection ruleset created and activated.
- [x] Required frontend validation status check configured.
- [ ] Final documentation update validated.
- [ ] Protected pull request integration workflow validated.
- [ ] Final Technical Foundation documentation changes merged.
- [ ] Formal Technical Foundation completion confirmed.

These criteria distinguish established technical infrastructure from the remaining milestone closure activities.

### Next Implementation Milestone

The next implementation milestone is:

**M02 — Visual Foundation and Navigation**

The planned development branches are:

| Branch                      | Responsibility                                           |
| --------------------------- | -------------------------------------------------------- |
| `feature/application-shell` | Establish application composition, routing, and layouts. |
| `feature/design-tokens`     | Establish shared styles, design tokens, and themes.      |
| `feature/shared-ui`         | Introduce initial reusable interface components.         |

M02 begins after the Technical Foundation milestone has been formally completed.

The frontend is developed incrementally through focused branches and pull requests.

Milestone completion depends on applicable functional acceptance criteria, verified backend integration, automated validation, and technical quality requirements.

No fixed delivery dates are established.

The planned frontend MVP release tag is `frontend-mvp-v0.1.0`.

For detailed milestones, development branches, dependencies, requirement traceability, and completion criteria, see the [Frontend MVP Roadmap](docs/ROADMAP.md).

## Development Workflow

Development follows an incremental approach based on focused branches, meaningful commits, pull requests, and automated validation.

### Branch Strategy

| Branch Prefix | Responsibility                                            |
| ------------- | --------------------------------------------------------- |
| `feature/`    | New functional capabilities.                              |
| `fix/`        | Functional or technical corrections.                      |
| `refactor/`   | Internal restructuring without intended behavior changes. |
| `test/`       | Testing improvements and regression coverage.             |
| `docs/`       | Documentation changes.                                    |
| `chore/`      | Maintenance and development tooling.                      |
| `ci/`         | Continuous integration infrastructure.                    |
| `perf/`       | Justified performance improvements.                       |

Branches should remain focused on a coherent implementation responsibility.

The `main` branch is reserved for validated and reviewed integration changes.

Development changes must be implemented through focused development branches rather than direct updates to `main`.

### Commit Conventions

The project follows Conventional Commits.

Examples:

```text
feat: implement public work discovery
fix: prevent stale discovery responses
test: cover reader navigation boundaries
docs: document frontend architecture
chore: configure frontend development tooling
ci: establish frontend validation workflow
refactor: simplify reading progress coordination
perf: reduce unnecessary reader image requests
```

Commit messages use English and should describe meaningful, coherent changes.

Frequent commits and pushes are encouraged when development produces relevant progress.

A development branch may contain multiple related commits when each commit represents a meaningful implementation change.

### Pull Requests

Pull requests should remain focused, reviewable, and aligned with the implementation roadmap.

Pull request descriptions use English Markdown and generally include:

- Summary.
- Changes.
- Validation.
- Architecture Notes, when applicable.

Additional sections may document known limitations, screenshots, backend integration implications, or other relevant information.

Validation claims must reflect checks that were actually executed.

Draft pull requests may be used to validate infrastructure, obtain early continuous integration feedback, and prepare changes before final review.

Pull requests must satisfy the active repository ruleset before integration into `main`.

### Integration Workflow

The general development workflow is:

1. Update the local `main` branch.
2. Create a focused development branch.
3. Implement the selected responsibility.
4. Add or update relevant tests.
5. Update affected documentation.
6. Execute appropriate local validation.
7. Review the Git diff.
8. Commit and push the changes.
9. Create a pull request.
10. Review the changes and validation results.
11. Resolve outstanding pull request review conversations.
12. Confirm the development branch is up to date with `main`.
13. Confirm the required continuous integration status check passes.
14. Confirm the pull request is ready for integration.
15. Merge the pull request using a merge commit.
16. Update the local `main` branch.
17. Review the continuous integration result following integration into `main`.

The project prioritizes frequent, manageable integration changes rather than large pull requests containing unrelated responsibilities.

If additional commits are introduced during pull request review, the required validation must apply to the latest applicable revision before integration.

### Continuous Integration Requirements

Pull requests targeting `main` must satisfy the required `Frontend Validation` status check.

Validation failures must be investigated and resolved rather than ignored.

Local validation does not replace the execution of configured GitHub Actions checks.

New commits pushed to an open pull request trigger additional continuous integration validation under the configured workflow events.

When the target branch changes, the development branch must be brought up to date before integration.

Any new validation required by this update must complete successfully.

Documentation-only pull requests remain subject to the same required remote validation.

The repository does not currently require a separate coverage percentage check or browser-based end-to-end validation check.

Additional required checks may be introduced when the corresponding infrastructure becomes operational and sufficiently stable.

### Main Branch Protection

The `main` branch is protected by an active GitHub repository branch ruleset.

The ruleset was created after Pull Request #4 was merged and the continuous integration workflow was successfully validated on `main`.

#### Ruleset Configuration

| Configuration       | Value          |
| ------------------- | -------------- |
| Ruleset name        | `Protect main` |
| Ruleset type        | Branch ruleset |
| Enforcement status  | Active         |
| Target branches     | Default branch |
| Protected branch    | `main`         |
| Bypass list         | None           |
| Active branch rules | 4              |

The ruleset targets the repository's default branch rather than all development branches.

No actors are configured to bypass the established protection rules.

The repository ruleset is managed through GitHub repository settings.

It is independent of the continuous integration workflow configuration maintained in the source repository.

#### Active Branch Rules

The following four branch rules are enabled:

| Rule                                  | Responsibility                                |
| ------------------------------------- | --------------------------------------------- |
| Restrict deletions                    | Prevent deletion of the protected branch.     |
| Require a pull request before merging | Require reviewed pull request integration.    |
| Require status checks to pass         | Enforce the required frontend validation job. |
| Block force pushes                    | Protect the established branch history.       |

The remaining branch rules are not enabled by the initial protection configuration.

#### Pull Request Requirements

| Configuration                         | Value    |
| ------------------------------------- | -------- |
| Pull request required                 | Yes      |
| Required approvals                    | 0        |
| Code Owners approval required         | No       |
| Approval of most recent push required | No       |
| Conversation resolution required      | Yes      |
| Allowed merge method                  | Merge    |
| Squash merge                          | Disabled |
| Rebase merge                          | Disabled |
| Linear history required               | No       |

The project is initially maintained by a single developer.

The initial solo-development workflow therefore does not require approval from an additional reviewer.

This does not eliminate the responsibility to review changes before integration.

Pull request review conversations must be resolved before merging.

Merge commits preserve the existing development commit history and the relationship between development branches and pull requests.

Linear history is not required because the selected integration strategy permits merge commits.

#### Required Status Check Configuration

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Require status checks to pass                    | Enabled               |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The required check corresponds to the validation job defined in `.github/workflows/frontend-ci.yml`.

The `Frontend CI` workflow must provide the successful `Frontend Validation` status for the applicable pull request revision.

Requiring the development branch to be up to date reduces the risk of integrating changes that were validated against an outdated version of `main`.

#### Protection Boundaries

The active ruleset is intended to prevent:

- Direct updates to `main` outside the required pull request workflow.
- Pull request integration without satisfying the required status check.
- Pull request integration from an outdated development branch.
- Pull request integration with unresolved review conversations.
- Force pushes to `main`.
- Deletion of `main`.

The ruleset continues to permit ordinary development activities on non-targeted branches.

Development branches may contain multiple commits and may receive frequent pushes.

Changes to repository ruleset configuration must be intentional and reviewed.

Protection rules must not be temporarily disabled solely to bypass failed validation or unresolved integration requirements.

Branch protection does not replace meaningful pull request review.

#### Protection Validation

The `Protect main` ruleset has been created and its active status confirmed.

The first practical validation of the protected integration workflow will use the `docs/technical-foundation-completion` branch.

This validation should confirm that:

- A development branch can be created and updated normally.
- A pull request can target the protected `main` branch.
- The `Frontend Validation` status check is displayed as required.
- The required validation completes successfully.
- The pull request satisfies the applicable protection requirements.
- Integration succeeds using the configured merge method.

Destructive operations such as branch deletion or force pushes are not required to validate the ordinary development workflow.

The protected pull request validation will provide the final integration evidence for the Technical Foundation milestone.

#### Future Protection Evolution

The branch protection configuration may evolve as the project introduces additional infrastructure, maintainers, and quality requirements.

Potential future considerations include:

- Required browser-based end-to-end validation.
- Additional security-related checks.
- Coverage thresholds when justified.
- Additional reviewer requirements.
- Code ownership conventions.

These capabilities are not mandatory under the current Technical Foundation configuration.

Additional protection requirements should be introduced only when they provide meaningful quality or security benefits.

## Design Principles

Metopa aims to provide a minimal, accessible, and content-focused experience.

The interface follows an editorial minimalist direction and should support visual storytelling without competing with the artistic content published by creators.

The design principles include:

- Content-first presentation.
- Clear visual hierarchy.
- Neutral color foundations.
- Restrained use of accent colors.
- Light and dark themes.
- System theme preference.
- Consistent interaction patterns.
- Mobile-first responsive behavior.
- Accessible interface components.
- Minimal visual distractions during reading.
- Preservation of original artwork colors and proportions.

The frontend targets WCAG 2.2 Level AA accessibility requirements.

This target guides implementation and validation and does not represent an existing claim of complete accessibility conformance.

The design system will evolve incrementally alongside implemented features.

For detailed visual foundations, design tokens, typography, themes, styling conventions, and accessibility considerations, see the [Frontend Design System](docs/DESIGN_SYSTEM.md).

## Language Conventions

The frontend MVP uses Brazilian Portuguese (`pt-BR`) for user-facing interface content.

English is used for:

- Source code identifiers.
- Component and function names.
- Route identifiers.
- Technical documentation.
- Automated test descriptions.
- Commit messages.
- Pull request descriptions.

A complete internationalization infrastructure is outside the initial MVP scope.

## Versioning and Release Strategy

The frontend and backend maintain independent version references.

The current backend integration baseline is:

- Tag: `backend-mvp-v0.1.0`.
- Commit: `4bfc47e`.

The planned frontend MVP release reference is:

- Tag: `frontend-mvp-v0.1.0`.

The frontend release tag will be created after the approved MVP requirements, integration responsibilities, and applicable quality criteria have been satisfied.

The compatible backend reference must be documented when the frontend MVP is released.

The original backend MVP tag will remain preserved as a historical reference.

MVP completion does not automatically establish public production launch readiness.

Production hosting, operational infrastructure, and launch preparation remain outside the initial frontend implementation roadmap.
