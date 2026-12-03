# Frontend Technology Stack

## 1. Purpose

This document defines the technology stack, development tools,
technical decisions, and dependency management strategy for
the Metopa frontend MVP.

The selected technologies prioritize simplicity, maintainability,
testability, accessibility, and independent frontend evolution.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Frontend Architecture](./ARCHITECTURE.md).

## 2. Technology Selection Principles

Technology selection follows these principles:

- Prefer established technologies with active ecosystems.
- Minimize unnecessary production dependencies.
- Prefer native browser capabilities when sufficient.
- Avoid premature architectural complexity.
- Maintain clear separation between frontend and backend.
- Support incremental development.
- Support automated testing and reproducible builds.
- Preserve responsive and accessible interface development.
- Avoid mandatory paid services during MVP development.
- Introduce additional technologies only when justified by
  actual project requirements.

Technology adoption must be driven by project needs rather
than popularity or speculative future requirements.

## 3. Architectural Context

Metopa is maintained in two independent repositories.

| Repository                  | Responsibility                                 |
| --------------------------- | ---------------------------------------------- |
| `WardAndre/metopa`          | Backend application and business capabilities. |
| `WardAndre/metopa-frontend` | Web frontend and user interaction.             |

The repositories are designed to communicate through a REST API.

The frontend and backend maintain independent:

- Source code.
- Dependency management.
- Build processes.
- Automated validation.
- Continuous integration workflows.
- Versioning.
- Release histories.

This organization follows a polyrepo approach.

A monorepo, Git submodules, and shared build orchestration
are not required for the frontend MVP.

### 3.1. Backend Reference

The frontend MVP targets the completed backend MVP.

- Repository: https://github.com/WardAndre/metopa
- Reference tag: `backend-mvp-v0.1.0`
- Reference commit: `4bfc47e`

The backend technology stack includes:

| Technology      | Baseline Version |
| --------------- | ---------------- |
| Java            | 25 LTS           |
| Spring Boot     | 4.1.1            |
| Spring Modulith | 2.1.1            |
| PostgreSQL      | 18.6             |
| Maven           | 3.9.16           |

The backend remains responsible for business rules,
authentication, authorization, persistence, publication,
moderation, and storage management.

The frontend must not access the database directly.

Backend implementation details should not create unnecessary
coupling within the frontend application.

## 4. Frontend Stack Overview

### 4.1. Application Technologies

| Technology            | Responsibility                                   | Status    |
| --------------------- | ------------------------------------------------ | --------- |
| React                 | Component-based user interface.                  | Installed |
| TypeScript            | Static typing and development-time validation.   | Installed |
| Vite                  | Development server and production build.         | Installed |
| React Router          | Client-side routing and navigation.              | Planned   |
| CSS Modules           | Component-scoped styling.                        | Planned   |
| CSS Custom Properties | Shared design tokens and theme values.           | Planned   |
| Fetch API             | HTTP communication with the backend.             | Planned   |
| React Context         | Shared application state where appropriate.      | Planned   |
| Web Storage API       | Non-sensitive user preferences when appropriate. | Planned   |

### 4.2. Development and Quality Tools

| Technology                 | Responsibility                                  | Status      |
| -------------------------- | ----------------------------------------------- | ----------- |
| Node.js                    | Development tooling runtime.                    | Installed   |
| npm                        | Package management and task execution.          | Installed   |
| ESLint                     | Static code analysis.                           | Installed   |
| Prettier                   | Consistent code formatting.                     | Installed   |
| EditorConfig               | Shared editor conventions.                      | Configured  |
| VS Code                    | Primary development editor.                     | Configured  |
| Git                        | Source code version control.                    | Operational |
| GitHub                     | Repository hosting and pull requests.           | Operational |
| GitHub Actions             | Automated continuous integration.               | Operational |
| GitHub repository rulesets | Branch protection and integration requirements. | Active      |

### 4.3. Testing Technologies

| Technology                 | Responsibility                             | Status     |
| -------------------------- | ------------------------------------------ | ---------- |
| Vitest                     | Automated unit and component testing.      | Installed  |
| React Testing Library      | Behavior-oriented React component testing. | Installed  |
| Testing Library DOM        | DOM queries and testing utilities.         | Installed  |
| Testing Library jest-dom   | DOM-specific test assertions.              | Installed  |
| Testing Library user-event | User interaction simulation.               | Installed  |
| jsdom                      | DOM testing environment.                   | Installed  |
| Coverage V8                | Code coverage measurement and reporting.   | Configured |
| Playwright                 | Browser-based end-to-end testing.          | Planned    |

Installed and configured technologies have been introduced
during the initial technical foundation branches.

GitHub Actions was implemented in `ci/frontend-validation`
and successfully validated through Pull Request #4.

The continuous integration branch has been merged into `main`,
and the workflow has successfully executed on the default branch.

The `Protect main` repository ruleset is active and requires
the `Frontend Validation` status check before pull request integration.

The first protected pull request integration remains part of
the final Technical Foundation validation.

Planned technologies will be introduced when required by
the implementation roadmap.

## 5. Established Version Baseline

The following versions represent the resolved development
environment after the `chore/frontend-tooling` branch.

They are a project baseline rather than a statement about
the latest versions available upstream.

No npm dependencies were added or updated by the initial
continuous integration implementation.

Repository branch protection is configured through GitHub
repository settings and does not require additional npm dependencies.

### 5.1. Runtime and Application

| Technology        | Version |
| ----------------- | ------- |
| Node.js           | 22.23.5 |
| npm               | 10.9.9  |
| React             | 19.3.1  |
| React DOM         | 19.3.1  |
| TypeScript        | 6.0.3   |
| Vite              | 8.4.0   |
| Vite React Plugin | 6.3.0   |

### 5.2. Type Definitions

| Package            | Version |
| ------------------ | ------- |
| `@types/node`      | 22.20.7 |
| `@types/react`     | 19.3.3  |
| `@types/react-dom` | 19.3.0  |

### 5.3. Code Quality

| Package                       | Version |
| ----------------------------- | ------- |
| `eslint`                      | 10.16.0 |
| `@eslint/js`                  | 10.0.1  |
| `typescript-eslint`           | 8.74.0  |
| `eslint-plugin-react-hooks`   | 7.1.1   |
| `eslint-plugin-react-refresh` | 0.5.8   |
| `eslint-config-prettier`      | 10.1.9  |
| `prettier`                    | 3.10.1  |
| `globals`                     | 17.14.0 |

### 5.4. Automated Testing

| Package                       | Version |
| ----------------------------- | ------- |
| `vitest`                      | 5.1.2   |
| `@vitest/coverage-v8`         | 5.1.2   |
| `@testing-library/react`      | 16.3.3  |
| `@testing-library/dom`        | 10.4.2  |
| `@testing-library/jest-dom`   | 8.0.0   |
| `@testing-library/user-event` | 14.6.13 |
| `jsdom`                       | 31.0.1  |

The authoritative dependency declarations are maintained in
`package.json`.

The resolved dependency tree is maintained in
`package-lock.json`.

Versions for planned dependencies will be selected and
validated when those dependencies are introduced.

## 6. Application Rendering Strategy

### 6.1. Client-Side Rendering

The frontend MVP is implemented as a Single-Page Application
(SPA) using Client-Side Rendering (CSR).

React renders the user interface in the browser.

Vite provides the development environment and generates
static production assets.

Client-side navigation will be provided through React Router.

Backend communication will occur through REST API requests.

This approach was selected because it:

- Provides a straightforward application architecture.
- Avoids introducing a separate frontend application server.
- Maintains a clear boundary between frontend and backend.
- Supports independent frontend builds and releases.
- Is appropriate for the planned interactive user journeys.
- Reduces initial infrastructure complexity.
- Allows static asset hosting in a future deployment.

### 6.2. Server-Side Rendering

Server-Side Rendering (SSR) is not included in the initial MVP.

The current frontend requirements do not justify introducing
an additional server-side rendering runtime.

SSR could be reconsidered if future requirements establish
a clear need for:

- Improved search engine indexing.
- Server-rendered public metadata.
- Different initial rendering performance characteristics.
- Server-side content generation.

Client-side rendering does not eliminate security risks.

Security must still be addressed through backend authorization,
safe frontend rendering, session protection, dependency management,
and appropriate deployment configuration.

### 6.3. Static Production Assets

The production build generates static frontend assets in `dist/`.

These assets do not require a Node.js application server
to execute the React application in the user's browser.

A future hosting environment must support:

- Static asset delivery.
- HTTPS.
- Client-side routing fallback.
- Appropriate security headers.
- Backend API connectivity.
- Correct session and cookie handling.

The production hosting provider and deployment configuration
are not defined by this document.

## 7. React

React is the selected user interface library.

It supports the component-based implementation of:

- Public discovery.
- Work details.
- Reading interfaces.
- Authentication forms.
- Personal library.
- Creator Studio.
- Installment management.
- Administrative moderation.

The application uses functional components and React Hooks.

React components should prioritize:

- Clear responsibilities.
- Composition.
- Predictable rendering.
- Accessible semantic markup.
- Reusable behavior when justified.
- Explicit data flow.

React Strict Mode remains enabled during development.

Class components are not required for the initial application.

React-specific abstractions should not be introduced before
a corresponding implementation need exists.

## 8. TypeScript

TypeScript is used throughout the frontend application.

Its responsibilities include:

- Defining component properties.
- Representing backend request and response contracts.
- Representing application state.
- Modeling supported domain values.
- Supporting refactoring.
- Detecting type-related errors during development.

Strict TypeScript validation should remain enabled.

Unnecessary use of `any` should be avoided.

External data must not be considered trustworthy solely
because a TypeScript type has been declared.

TypeScript types do not provide runtime validation of
backend responses.

Runtime checks should be introduced where required by
the integration contract and observed reliability needs.

The project does not initially require an external
schema-validation library.

## 9. Vite

Vite is responsible for frontend development and production
build generation.

Its responsibilities include:

- Local development server.
- Hot Module Replacement.
- React development integration.
- Module transformation.
- CSS processing.
- Static asset processing.
- Production bundling.

The React integration is provided by `@vitejs/plugin-react`.

Vite and Vitest share the configuration maintained in
`vite.config.ts`.

Development and testing configuration should remain simple
and should not introduce unnecessary production dependencies.

A development API proxy will be introduced when backend
integration begins.

The development proxy is not a production security boundary.

## 10. Routing and Navigation

React Router is the selected client-side routing library.

It will be introduced during the visual foundation and
navigation milestone.

The initial implementation will use declarative routing.

Routing responsibilities include:

- Public routes.
- Authentication routes.
- Authenticated routes.
- Creator Studio routes.
- Administrative routes.
- Shared application layouts.
- Dynamic resource identifiers.
- URL search parameters.
- Unknown route handling.
- Authentication-related navigation continuity.

The route structure is defined in the
[Screen Mapping](./SCREEN_MAPPING.md).

Frontend route protection improves user experience but
does not replace backend authorization.

More advanced routing capabilities should only be introduced
when justified by implementation requirements.

No additional server-side routing framework is required.

## 11. Styling Strategy

### 11.1. Native CSS

The frontend uses native CSS as its styling foundation.

The styling strategy prioritizes:

- Semantic HTML.
- CSS cascade and inheritance.
- CSS Flexbox.
- CSS Grid.
- Responsive media queries.
- CSS Custom Properties.
- Component-scoped styles.

Native CSS provides sufficient capabilities for the
initial frontend MVP.

### 11.2. CSS Modules

CSS Modules are selected for component-specific styling.

They provide local class-name scoping and reduce
unintentional style collisions.

Component styles should remain colocated with the
corresponding component where appropriate.

Example:

```text
WorkCard.tsx
WorkCard.module.css
WorkCard.test.tsx
```

Shared styles should not be duplicated across independent
components.

### 11.3. Design Tokens

CSS Custom Properties will represent shared design values,
including:

- Colors.
- Typography.
- Spacing.
- Border radii.
- Borders.
- Theme values.
- Other shared presentation values when required.

Design tokens will be introduced incrementally.

The visual conventions are defined in the
[Design System](./DESIGN_SYSTEM.md).

### 11.4. Theme Management

The application will support light and dark themes.

The initial theme should respect the user's system preference.

An explicit user theme preference may be persisted through
the browser's Web Storage API.

Theme persistence must not include authentication
credentials, session identifiers, or sensitive information.

The reader may use a reading-specific dark presentation
while preserving the original appearance of published artwork.

### 11.5. UI Component Strategy

The frontend will introduce reusable UI components
incrementally.

An external UI component framework is not required for
the initial MVP.

Shared components should be introduced when repeated
interaction patterns or common accessibility responsibilities
justify their existence.

An icon library may be considered when an actual interface
requirement emerges.

Lucide is a possible candidate, but it is not currently
an installed or mandatory dependency.

## 12. HTTP Communication

### 12.1. Fetch API

The native Fetch API is selected for backend communication.

It provides the initial capabilities required for:

- REST API requests.
- JSON request and response handling.
- Form submissions.
- Multipart file uploads.
- Cookie-based session requests.
- Request cancellation.
- HTTP status inspection.

An external HTTP client is not required for the initial MVP.

### 12.2. Shared HTTP Infrastructure

A lightweight shared HTTP client will be introduced to
centralize common request behavior.

Its responsibilities may include:

- API base path handling.
- Request construction.
- Response parsing.
- HTTP status handling.
- CSRF header handling.
- Appropriate error normalization.
- Request cancellation support.

Feature-specific API operations should remain within their
corresponding feature boundaries.

The shared HTTP client must not become a centralized
implementation of every business operation.

Backend error responses must be evaluated explicitly.

The Fetch API does not automatically reject every
unsuccessful HTTP status.

### 12.3. File Uploads

Cover and page image uploads will use the browser's
native `FormData` capabilities.

Multipart boundaries must be generated by the browser.

The frontend must not manually construct multipart
boundaries or unnecessarily encode uploaded images as Base64.

The initial upload interface should communicate operation
status and file-level progress where applicable.

Standard Fetch requests do not provide a straightforward,
portable upload-byte progress event equivalent to
`XMLHttpRequest.upload`.

Precise upload-byte progress is not required for the
initial MVP.

An alternative upload mechanism may be considered if
a validated requirement emerges.

### 12.4. Image Delivery

Published artwork will be retrieved using appropriate
backend content endpoints.

Image elements should reference image resources directly
where applicable.

The frontend should avoid loading every image into
application state or converting image content to Base64
without a justified requirement.

Progressive loading and selective preloading should
support the reading experience.

Public and creator-restricted content must use their
appropriate access contexts.

Detailed API behavior is defined in
[API Integration](./API_INTEGRATION.md).

## 13. Application State Management

### 13.1. Local Component State

React local state is the default state management approach.

It is appropriate for:

- Form input.
- Contextual interface state.
- Loading indicators.
- Dialog visibility.
- Selected resources.
- Local interaction state.

State should remain close to the components that own
its responsibility.

### 13.2. Shared Application State

React Context may be used when state must be shared
across multiple application areas.

Initial candidates include:

- Authentication session state.
- Theme preferences.

Context should not be introduced for every feature
or treated as a universal application data store.

### 13.3. URL State

URL search parameters should represent shareable
navigation state where appropriate.

Public discovery is expected to use URL state for:

- Title search.
- Genre filtering.
- Current result page.

This supports refresh, browser history, and navigation
continuity.

### 13.4. Backend-Owned State

The backend remains authoritative for:

- User identity.
- Authentication and authorization.
- Work metadata.
- Publication state.
- Personal library membership.
- Reading progress.
- Moderation state.

Frontend state represents the information required
to display and interact with backend resources.

It must not independently redefine backend business state.

### 13.5. External State Management Libraries

Redux, Zustand, and other external global state
management libraries are not required for the initial MVP.

An external server-state management library is also
not initially required.

TanStack Query or an equivalent library may be reconsidered
if the application develops substantial requirements for:

- Shared request caching.
- Cache invalidation.
- Request deduplication.
- Background synchronization.
- Complex asynchronous data coordination.

Additional state management infrastructure must be
introduced only when the existing approach becomes
insufficient.

## 14. Authentication and Security Technologies

The frontend will integrate with the backend's existing
session-based authentication model.

Authentication will not be implemented through an independent
frontend authentication service.

### 14.1. Session Handling

The frontend must:

- Use the backend authentication endpoints.
- Retrieve the authenticated user identity.
- Represent the current session state.
- Handle logout.
- Handle expired sessions.
- Respect backend authorization decisions.

Session cookies remain managed by the browser and backend.

The frontend must not copy session identifiers into
browser storage.

### 14.2. CSRF Protection

The frontend must respect the backend CSRF protection
mechanism.

Protected mutation requests must include the appropriate
CSRF information according to the backend contract.

CSRF handling will be centralized where appropriate
within the shared HTTP infrastructure.

CSRF tokens must not be treated as substitutes for
authentication or authorization.

### 14.3. Browser Storage

Browser storage may be used for non-sensitive
presentation preferences.

It must not be used to persist:

- User passwords.
- Session identifiers.
- Authentication credentials.
- Sensitive administrative information.
- Private backend resource data without justification.

### 14.4. Frontend Environment Variables

Frontend environment variables may be used for
non-sensitive application configuration.

Values exposed to client-side code must be considered
public.

Database credentials, private API keys, and backend
secrets must never be included in the frontend build.

### 14.5. Authentication Alternatives

JWT-based authentication, OAuth-based authentication,
and external identity providers are not introduced
by the frontend MVP.

The selected approach preserves the authentication
contract already established by the backend.

Any future authentication architecture change must
be coordinated with backend development.

## 15. Development Runtime and Package Management

### 15.1. Node.js

Node.js provides the runtime for frontend development
tooling.

The established project baseline is Node.js 22.23.5.

The exact development runtime version is maintained
in `.nvmrc`.

The supported Node.js version range is declared
in `package.json`:

```json
{
  "engines": {
    "node": "^22.23.5"
  }
}
```

The Node.js runtime version must be reviewed before
introducing dependencies with different runtime
requirements.

Node.js is required for the development and build
toolchain.

It is not required in the end user's browser.

### 15.2. npm

npm is the selected package manager.

The project uses:

- `package.json` for dependency declarations and scripts.
- `package-lock.json` for resolved dependency versions.
- `npm install` for intentional dependency changes.
- `npm ci` for clean, reproducible dependency installations.

The lockfile must remain versioned.

The frontend CI workflow uses `npm ci` on a GitHub-hosted
Linux runner. The first successful execution validated clean
dependency installation using the committed lockfile.

Alternative package managers are not required for
the frontend MVP.

### 15.3. Node Version Management

NVM is recommended for managing the local
Node.js version.

Typical environment initialization:

```bash
nvm install
nvm use
npm ci
```

Developers using another version manager should
use a runtime compatible with the project configuration.

Global installation of frontend development tools
is not required.

Project-local dependencies and npm scripts should
be preferred.

The CI workflow uses `actions/setup-node@v7` with
`node-version-file: .nvmrc` to select the project runtime.

The workflow reports Node.js and npm versions in its logs.

The actual remote version output has not been separately
recorded in this document.

### 15.4. Dependency Version Strategy

Existing application dependencies use the version ranges
established during project initialization.

Newly introduced formatting and testing dependencies
use exact versions.

Exact resolved versions are maintained through
`package-lock.json`.

Vitest and its coverage provider should be updated
together using compatible versions.

Dependency changes should be intentional, reviewed,
and validated.

The project should not automatically introduce
breaking upgrades without evaluating their impact.

Forced dependency resolution should not be used
to conceal unresolved compatibility problems.

## 16. Development Environment

### 16.1. Validated Local Environment

The initial frontend foundation was developed and
validated using the following environment:

| Component        | Environment           |
| ---------------- | --------------------- |
| Operating system | macOS Monterey 12.7.6 |
| Architecture     | Intel x86_64          |
| Computer         | MacBook Air           |
| Memory           | 8 GB                  |
| Node.js          | 22.23.5               |
| npm              | 10.9.9                |
| Editor           | Visual Studio Code    |
| Terminal         | iTerm2                |

This environment represents a validated development
baseline rather than a mandatory hardware requirement.

### 16.2. Validated Continuous Integration Environment

The first successful frontend CI execution was recorded on
December 2, 2026, through Pull Request #4.

| Component               | Configuration              |
| ----------------------- | -------------------------- |
| Execution environment   | GitHub-hosted Linux runner |
| Runner label            | `ubuntu-24.04`             |
| Node.js version source  | `.nvmrc`                   |
| Dependency installation | `npm ci`                   |
| Dependency cache        | npm                        |
| Workflow                | `Frontend CI`              |
| Validation job          | `Frontend Validation`      |

The clean installation, automated tests, coverage generation,
and production build completed successfully.

The configured runtime version source is known, but the exact
remote Node.js and npm version output has not been separately
recorded. The runner architecture was not independently confirmed
from the available execution evidence.

The initial Linux validation complements the established local
macOS baseline. It does not establish compatibility with every
operating system or future dependency version.

The subsequent CI execution following the documentation update
in Pull Request #4 also completed successfully.

After the pull request was merged, the workflow successfully
executed on `main`.

The validated Linux environment therefore supports both
pull request validation and default branch validation.

The `Frontend Validation` job is now configured as a required
status check for integration into the protected main branch.

The detailed repository protection configuration is maintained
in Section 19.

### 16.3. Compatibility Considerations

The application and initial development tools have been
validated on the existing Intel-based macOS environment.

However, operating system and runtime support may
change as dependencies evolve.

Future upgrades must consider:

- Node.js support.
- Operating system compatibility.
- Native dependency compatibility.
- Browser testing requirements.
- Available memory and storage.

The project must not indefinitely retain unsupported
or insecure dependency versions solely to preserve
compatibility with older hardware.

A development environment migration may be required
in the future.

### 16.4. Local Service Configuration

The planned local integration environment consists of:

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend development server and backend application
run independently.

PostgreSQL remains managed through the backend
development environment.

The frontend does not require a separate database.

Public frontend development may proceed without running
the backend until API-dependent functionality is introduced.

## 17. Code Quality Tools

### 17.1. ESLint

ESLint provides static code analysis.

The configuration uses the ESLint flat configuration
format.

It includes support for:

- JavaScript recommendations.
- TypeScript recommendations.
- React Hooks rules.
- React Refresh integration.

ESLint configuration is maintained in `eslint.config.js`.

Generated build and coverage directories are excluded
from static analysis.

### 17.2. Prettier

Prettier provides consistent source code formatting.

Formatting configuration is maintained in
`.prettierrc.json`.

Excluded files are defined in `.prettierignore`.

The established conventions include:

| Setting                          | Value                  |
| -------------------------------- | ---------------------- |
| Indentation                      | 2 spaces               |
| JavaScript and TypeScript quotes | Single                 |
| JSX quotes                       | Double                 |
| Semicolons                       | Omitted where possible |
| Trailing commas                  | All supported contexts |
| Print width                      | 100 characters         |
| End of line                      | LF                     |

Prettier and ESLint operate independently.

`eslint-config-prettier` disables conflicting formatting
rules in ESLint.

Prettier is not executed as an ESLint rule.

### 17.3. EditorConfig

EditorConfig establishes basic conventions across
compatible editors.

The configuration includes:

- UTF-8 encoding.
- LF line endings.
- Space-based indentation.
- Two-space indentation.
- Final newline insertion.
- Appropriate trailing whitespace handling.

EditorConfig does not replace Prettier.

### 17.4. Visual Studio Code

Visual Studio Code is the primary development editor.

Shared project settings are maintained in:

- `.vscode/settings.json`.
- `.vscode/extensions.json`.

Recommended extensions:

| Extension      | Identifier                     | Recorded Local Version |
| -------------- | ------------------------------ | ---------------------- |
| ESLint         | `dbaeumer.vscode-eslint`       | 3.0.34                 |
| Prettier       | `esbenp.prettier-vscode`       | 12.4.0                 |
| GitHub Actions | `github.vscode-github-actions` | 0.32.3                 |

These versions were recorded in the local `Metopa Frontend`
VS Code profile. The extension recommendations do not pin
extension versions.

The GitHub Actions extension provides workflow-specific editing,
validation, contextual documentation, and execution monitoring.

Its default configuration is retained. No additional shared
workspace settings are required for this extension.

Prettier remains responsible for formatting. The GitHub Actions
extension does not replace remote workflow execution and is not
required to run continuous integration.

The project does not require developers to use VS Code.

Formatting and quality validation remain available
through npm scripts.

Personal editor preferences should not be unnecessarily
committed to the repository.

## 18. Automated Testing Stack

### 18.1. Vitest

Vitest is the selected automated test runner.

It supports the frontend's Vite-based development
environment and TypeScript source code.

The initial testing infrastructure uses:

- Explicit imports of testing functions.
- Colocated test files.
- Shared test initialization.
- DOM-based component testing.
- V8 code coverage.

Test files follow the `.test.ts` and `.test.tsx`
naming conventions.

The configured test discovery also supports
`.spec.ts` and `.spec.tsx` files.

### 18.2. React Testing Library

React Testing Library supports behavior-oriented
component testing.

Tests should prioritize observable behavior rather than
internal component implementation details.

Supporting packages provide:

- DOM queries.
- DOM-specific assertions.
- User interaction simulation.

### 18.3. jsdom

jsdom provides the DOM environment for the initial
automated component tests.

It allows tests to execute without launching a real browser.

jsdom does not replace real browser testing.

Visual layout, browser-specific behavior, and complete
application integration require appropriate additional
validation.

### 18.4. Coverage V8

The V8 coverage provider measures source code coverage
during automated test execution.

Supported reporting formats:

- Text output in the terminal.
- HTML report.
- LCOV report.

Generated HTML and LCOV reports are stored in `coverage/`.

The CI workflow executes `npm run test:coverage` to run the
configured test suite and generate coverage in a single operation.

Text coverage results and the Vitest test summary are available
in GitHub Actions. HTML and LCOV reports are generated in the
runner but are not uploaded as persistent workflow artifacts.

Coverage calculations include production source files
that have not yet been exercised by automated tests.

No mandatory coverage threshold is established
during the initial technical foundation.

Coverage is a quality indicator rather than an isolated
implementation objective.

### 18.5. Playwright

Playwright is selected for future end-to-end testing.

It will be introduced after the initial application
navigation and authentication foundations are available.

Planned responsibilities include:

- Real browser interaction.
- Public discovery validation.
- Reading workflow validation.
- Authentication workflow validation.
- Creator Studio workflow validation.
- Administrative moderation validation.
- Frontend and backend integration validation.

The initial E2E environment will prioritize Chromium.

Additional browser coverage may be introduced as the
application evolves.

A Linux-based continuous integration environment will
be preferred for the initial E2E infrastructure because
modern Playwright browser support may be limited on
the existing macOS Monterey development environment.

The specific Playwright version will be selected and
validated when introduced.

Detailed testing conventions are maintained in the
[Testing Strategy](./TESTING.md).

## 19. Continuous Integration

GitHub Actions provides the frontend continuous integration
infrastructure.

The workflow was implemented through the dedicated
`ci/frontend-validation` branch and successfully validated
through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

The pull request has been merged, and the workflow has
successfully executed on `main`.

The continuous integration infrastructure is operational and
is integrated with the active main branch protection ruleset.

### 19.1. Workflow Configuration

The workflow is maintained in
[`frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

| Configuration                   | Value                   |
| ------------------------------- | ----------------------- |
| Workflow name                   | `Frontend CI`           |
| Job identifier                  | `validate`              |
| Job name                        | `Frontend Validation`   |
| Runner                          | `ubuntu-24.04`          |
| Timeout                         | 20 minutes              |
| Repository checkout             | `actions/checkout@v7`   |
| Node.js setup                   | `actions/setup-node@v7` |
| Node.js version source          | `.nvmrc`                |
| Dependency cache                | npm                     |
| Dependency installation         | `npm ci`                |
| Repository permissions          | `contents: read`        |
| Checkout credential persistence | Disabled                |

The explicit runner label avoids relying on the moving
`ubuntu-latest` alias. Runner images may still receive updates.

The npm cache improves package retrieval without replacing
clean dependency installation or caching `node_modules`.

### 19.2. Workflow Triggers and Concurrency

The workflow is configured to execute on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Pushes to development branches without an associated pull request
do not independently trigger the workflow.

Draft pull requests may be used for early validation.

The workflow is present on the default branch, allowing
authorized repository users to initiate manual workflow dispatch.

Concurrency groups are based on the workflow name and Git reference.

Earlier executions within the same group may be cancelled when
a newer execution is triggered.

### 19.3. Validation Pipeline

The workflow executes the following steps:

1. Repository checkout.
2. Node.js environment setup.
3. Node.js and npm version reporting.
4. Clean dependency installation using `npm ci`.
5. Formatting validation.
6. ESLint validation.
7. TypeScript validation.
8. Automated test execution and V8 coverage generation.
9. Production build validation.

The application validation commands are:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The workflow executes individual validation steps to make
failures easier to identify. The coverage-enabled test command
avoids executing the same test suite twice.

The existing `npm run check` command remains the integrated
local validation workflow.

Local validation complements continuous integration but
does not replace the required GitHub Actions status check.

### 19.4. Security and Infrastructure Boundaries

The workflow follows the principle of least privilege, using
read-only repository contents permission and disabling checkout
credential persistence.

The initial workflow does not require application-specific
secrets, deployment permissions, or production infrastructure.

Actions are referenced by their major version tags. Pinning
external actions to immutable commit SHAs may be evaluated as
an additional supply chain security improvement.

The frontend CI workflow remains independent from the backend
CI workflow. The initial unit and component tests do not require
a running backend, PostgreSQL, backend file storage, or Playwright.

Backend services will only be required when automated tests
depend on real backend integration.

The initial CI workflow does not include deployment.

### 19.5. Reporting and Initial Validation

The first successful workflow execution was recorded on
December 2, 2026, through Pull Request #4.

The complete workflow finished in 21 seconds and the
`Frontend Validation` job finished in 17 seconds.

The automated test results, coverage metrics, and production
asset sizes matched the local baseline. The dependency
installation step reported zero known vulnerabilities at the
time of execution.

Text coverage results and the Vitest test summary are available
in GitHub Actions. HTML and LCOV reports are not uploaded as
persistent artifacts in the initial configuration.

Detailed historical results are maintained in Section 24 and
in the [Testing Strategy](./TESTING.md).

### 19.6. Current Integration Status

The continuous integration workflow has been implemented,
merged, and successfully validated through pull requests
and execution on `main`.

The recorded integration stages are:

| Stage                                      | Status     |
| ------------------------------------------ | ---------- |
| Initial local validation                   | Passed     |
| Initial pull request CI execution          | Passed     |
| Local validation after documentation edits | Passed     |
| Final pull request CI execution            | Passed     |
| Pull Request #4 integration into `main`    | Merged     |
| CI execution following integration         | Passed     |
| Main branch protection configuration       | Active     |
| Required validation status check           | Configured |

Individual execution times and detailed coverage measurements
for subsequent successful CI runs have not been separately
recorded in this document.

The technical infrastructure established during M01 is operational.

The remaining milestone closure responsibilities are:

- Complete the final technical documentation update.
- Validate the protected pull request integration workflow.
- Integrate the final documentation changes into `main`.
- Confirm formal completion of M01 — Technical Foundation.

The final documentation update is maintained in
`docs/technical-foundation-completion`.

This additional documentation branch does not introduce
application features or modify the established technology stack.

Playwright and real backend E2E integration remain planned for
M03 — HTTP and Authentication.

### 19.7. Main Branch Protection

The frontend repository uses an active GitHub branch ruleset
to protect its default branch.

Branch protection complements the automated validation
implemented through GitHub Actions.

The workflow is responsible for executing validation.

The repository ruleset is responsible for enforcing the
configured integration requirements.

#### 19.7.1. Ruleset Configuration

| Configuration       | Value          |
| ------------------- | -------------- |
| Ruleset name        | `Protect main` |
| Ruleset type        | Branch ruleset |
| Enforcement status  | Active         |
| Target branches     | Default branch |
| Protected branch    | `main`         |
| Bypass list         | None           |
| Active branch rules | 4              |

The ruleset was configured after Pull Request #4 was merged
and the workflow successfully executed on `main`.

The ruleset targets the repository's default branch rather
than all development branches.

No bypass actors are configured.

Repository administrators retain the ability to manage
repository settings according to their permissions, but
no administrator bypass has been configured for this ruleset.

The configuration is maintained through GitHub repository
settings rather than through an application dependency
or a GitHub Actions workflow file.

#### 19.7.2. Active Branch Rules

The following four branch rules are enabled:

| Rule                                  | Responsibility                                |
| ------------------------------------- | --------------------------------------------- |
| Restrict deletions                    | Prevent deletion of the protected branch.     |
| Require a pull request before merging | Require integration through pull requests.    |
| Require status checks to pass         | Enforce the required frontend validation job. |
| Block force pushes                    | Protect the established branch history.       |

These rules protect the default branch without unnecessarily
restricting development on ordinary feature, maintenance,
testing, and documentation branches.

The remaining branch rules are not enabled by the
initial protection configuration.

#### 19.7.3. Pull Request Configuration

| Configuration                         | Value    |
| ------------------------------------- | -------- |
| Required approvals                    | 0        |
| Dismiss stale approvals               | Disabled |
| Required review from specific teams   | Disabled |
| Code Owners review required           | Disabled |
| Approval of most recent push required | Disabled |
| Conversation resolution required      | Enabled  |
| Allowed merge method                  | Merge    |
| Squash merge                          | Disabled |
| Rebase merge                          | Disabled |
| Linear history required               | Disabled |

The initial repository workflow supports solo development.

An additional reviewer approval is therefore not required.

The absence of a mandatory reviewer approval does not eliminate
the responsibility to review pull request changes.

Outstanding pull request review conversations must be resolved
before integration.

Merge commits remain the selected integration strategy to
preserve individual development commits.

Linear history is not required because it would conflict with
the selected merge commit strategy.

#### 19.7.4. Required Status Check

The active ruleset requires the status check produced by the
frontend validation job.

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Workflow                                         | `Frontend CI`         |
| Job identifier                                   | `validate`            |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require status checks to pass                    | Enabled               |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The required status check was selected from the checks
available in the GitHub repository after successful
workflow execution.

It corresponds to the job configured in
[`frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

The required validation includes:

- Clean dependency installation.
- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated test execution.
- Code coverage generation.
- Production build validation.

The active ruleset does not establish a mandatory
minimum coverage percentage.

No separate coverage threshold, browser-based E2E check,
deployment check, or external quality platform is required
by the initial protection configuration.

The required check must apply to the latest applicable
pull request revision before integration.

#### 19.7.5. Branch Synchronization

Development branches must be up to date with `main`
before pull request integration.

This requirement reduces the risk of integrating changes
that were validated against an outdated target branch.

If `main` changes during development, the affected development
branch must be updated before merging.

Any required validation resulting from the branch update
must complete successfully.

The additional CI execution cost is appropriate for the
initial focused and predominantly sequential development workflow.

The current CI infrastructure is intentionally lightweight
and does not require backend services.

#### 19.7.6. Protection Boundaries

The active ruleset is intended to prevent:

- Direct updates to `main` outside the required pull request workflow.
- Integration without satisfying the required status check.
- Integration from an outdated development branch.
- Integration with unresolved review conversations.
- Force pushes to `main`.
- Deletion of `main`.

Development branches remain available for ordinary development,
testing, documentation updates, and frequent commits and pushes.

Local validation does not override repository-level
integration requirements.

Protection rules must not be temporarily disabled solely
to bypass failed validation.

Changes to repository protection must be intentional,
reviewed, and aligned with project requirements.

#### 19.7.7. Protected Integration Validation

The `Protect main` ruleset has been created and its
active status confirmed.

The first practical validation of the protected integration
workflow will use the `docs/technical-foundation-completion`
development branch.

The validation should confirm:

- Normal development branch creation and updates.
- Pull request creation targeting the protected `main` branch.
- Visibility of the required `Frontend Validation` status check.
- Successful execution of the required validation.
- Satisfaction of the configured pull request requirements.
- Successful integration using the configured merge method.

The active configuration and its successful practical use
are distinct validation responsibilities.

The ruleset configuration has been established, while the
first protected pull request integration remains part of
the final M01 completion process.

Destructive operations are not required to validate
the ordinary protected development workflow.

### 19.8. Repository Governance and Future Evolution

The frontend repository uses GitHub Actions and GitHub
repository rulesets as complementary infrastructure.

The established protection strategy does not introduce:

- Additional npm dependencies.
- Additional application runtime requirements.
- External paid code quality services.
- External repository governance platforms.
- Production deployment infrastructure.

The current ruleset is intentionally limited to the
requirements of the Technical Foundation milestone.

Potential future protection improvements include:

- Required browser-based end-to-end validation.
- Additional security-related validation.
- Mandatory coverage thresholds when justified.
- Additional reviewer requirements.
- Code ownership conventions.

These responsibilities are not currently mandatory.

Additional protection requirements should only be introduced
when the corresponding infrastructure is operational and
provides a meaningful quality or security benefit.

Repository governance should evolve alongside the
application and its actual development requirements.

Detailed quality gates and pull request validation
requirements are maintained in the
[Testing Strategy](./TESTING.md).

Milestone completion requirements are maintained in the
[Frontend Roadmap](./ROADMAP.md).

## 20. Development Commands

The following scripts are available after the initial
technical foundation implementation:

| Command                 | Responsibility                                      |
| ----------------------- | --------------------------------------------------- |
| `npm run dev`           | Start the development server.                       |
| `npm run build`         | Validate TypeScript and generate production assets. |
| `npm run preview`       | Serve the production build locally.                 |
| `npm run lint`          | Execute ESLint.                                     |
| `npm run format`        | Format supported project files.                     |
| `npm run format:check`  | Validate formatting.                                |
| `npm run typecheck`     | Validate TypeScript types.                          |
| `npm test`              | Run tests in watch mode during local development.   |
| `npm run test:run`      | Execute automated tests once.                       |
| `npm run test:coverage` | Execute tests and generate coverage reports.        |
| `npm run check`         | Execute the integrated local validation workflow.   |

The integrated validation workflow executes:

```mermaid
flowchart TD
    Format["Formatting Validation"] --> Lint["Static Analysis"]
    Lint --> Types["TypeScript Validation"]
    Types --> Tests["Automated Tests"]
    Tests --> Build["Production Build"]
```

The workflow stops when an operation fails.

Coverage generation remains available through a
separate command for local use.

The CI workflow uses the coverage-enabled command instead of
executing `npm run test:run` separately. This preserves the
existing local scripts and avoids duplicate CI test execution.

Successful local validation does not independently satisfy
the repository's required remote status check.

Future end-to-end testing scripts will be introduced
when Playwright is configured.

## 21. Backend Integration and Deployment Boundaries

### 21.1. Local Development

The planned local architecture consists of a Vite
development server communicating with the backend.

```mermaid
flowchart LR
    Browser["Browser"] --> Frontend["Vite Development Server"]
    Frontend --> Backend["Metopa REST API"]
    Backend --> Database[("PostgreSQL")]
    Backend --> Storage["Backend File Storage"]
```

The development API proxy will provide an appropriate
local integration mechanism.

The frontend must not directly access backend storage
or database infrastructure.

### 21.2. Planned Production Architecture

The preferred initial production architecture uses
static frontend assets and backend API routing under
the same public origin where practical.

```mermaid
flowchart TD
    Browser["Browser"] --> Origin["Public HTTPS Origin"]
    Origin --> Static["Static Frontend Assets"]
    Origin --> API["Metopa REST API"]
    API --> Database[("PostgreSQL")]
    API --> Storage["Backend File Storage"]
```

This architecture is intended to simplify browser
integration with the existing session-based backend.

The exact production hosting and reverse proxy
configuration remain outside the current implementation
scope.

Client-side routing fallback must not intercept
backend API routes or incorrectly replace backend
error responses with frontend HTML.

### 21.3. Infrastructure Constraints

The MVP does not initially require:

- A dedicated frontend application server.
- A Backend for Frontend service.
- A frontend database.
- An external authentication service.
- A distributed frontend cache.
- Mandatory paid cloud services.
- A dedicated image transformation service.
- A separate search engine.

Infrastructure components may be introduced later
when actual requirements justify their cost and complexity.

## 22. Alternatives Evaluated

### 22.1. Next.js

Next.js is not selected for the initial MVP.

Its additional framework capabilities are not required
by the current client-side application architecture.

It may be reconsidered if server-side rendering,
static generation, or other framework-specific
capabilities become necessary.

This decision does not imply that Next.js is inherently
less secure than a client-side React application.

### 22.2. Angular and Vue

Angular and Vue are viable frontend technologies.

React was selected as the application library
during frontend planning.

Maintaining a single selected frontend technology
avoids unnecessary framework complexity.

### 22.3. Redux and Zustand

External global state management libraries are
not initially required.

React local state and Context provide the planned
initial state management capabilities.

### 22.4. TanStack Query

An external server-state management library is
not initially required.

The MVP will begin with a lightweight HTTP
infrastructure and feature-owned asynchronous state.

This decision may be revisited if data coordination
becomes substantially more complex.

### 22.5. Axios

Axios is not selected for the initial MVP.

The native Fetch API provides the required HTTP
communication capabilities.

An external HTTP client may be considered if future
requirements cannot be addressed appropriately through
the native implementation.

### 22.6. Tailwind CSS

Tailwind CSS is not selected for the initial
styling strategy.

Native CSS, CSS Modules, and CSS Custom Properties
provide the intended styling foundation.

### 22.7. External UI Frameworks

Frameworks such as Bootstrap and Material UI are
not required for the initial MVP.

The frontend will establish a minimal, content-focused
design system using reusable application components.

### 22.8. CSS-in-JS Libraries

Runtime CSS-in-JS libraries are not required.

CSS Modules provide component-level style scoping
without introducing an additional runtime styling layer.

### 22.9. Jest

Jest is not selected as the primary test runner.

Vitest was selected to align the automated testing
infrastructure with the existing Vite environment.

Testing Library jest-dom remains compatible with
the selected Vitest setup.

### 22.10. Cypress

Cypress is not selected for the initial E2E infrastructure.

Playwright is the planned browser automation tool.

Maintaining multiple E2E frameworks is not justified
by the current MVP scope.

### 22.11. External Search Engines

Elasticsearch and similar search infrastructure are
not required for frontend discovery.

The frontend will consume the title search, genre filtering,
and pagination capabilities provided by the backend.

Search implementation remains a backend responsibility.

### 22.12. Monorepo Tooling

Nx, Turborepo, and equivalent monorepo orchestration
tools are not required.

The frontend and backend are intentionally maintained
in independent repositories.

## 23. Dependency Governance

Additional dependencies should be evaluated according
to the following criteria:

1. A clearly identified project requirement.
2. Compatibility with the established runtime.
3. Compatibility with the existing dependency tree.
4. Maintenance and security considerations.
5. Production bundle impact where applicable.
6. Licensing suitability.
7. Testability.
8. Long-term maintenance cost.
9. Availability of an appropriate native alternative.

Development dependencies should remain separated
from runtime dependencies.

Dependency installation and upgrades must be followed
by appropriate local validation.

Security audit findings should be evaluated rather
than automatically resolved through potentially
breaking upgrades.

A successful security audit is not a guarantee that
the application is free of security vulnerabilities.

## 24. Initial Technical Validation Baseline

The first two frontend foundation branches established
and validated the following capabilities:

- Dependency installation.
- Local development server.
- React rendering.
- React interactivity before template cleanup.
- TypeScript validation.
- ESLint validation.
- Prettier formatting.
- Automated component testing.
- V8 coverage generation.
- Production build.
- Integrated local validation workflow.

### 24.1. Local Foundation Baseline

Initial automated test results:

| Metric             | Result |
| ------------------ | -----: |
| Test files         |      1 |
| Automated tests    |      2 |
| Passed tests       |      2 |
| Failed tests       |      0 |
| Statement coverage |    50% |
| Branch coverage    |   100% |
| Function coverage  |   100% |
| Line coverage      |    50% |

Initial production build reference:

| Artifact          |      Size |
| ----------------- | --------: |
| HTML              |   0.39 kB |
| HTML (gzip)       |   0.26 kB |
| CSS               |   0.31 kB |
| CSS (gzip)        |   0.20 kB |
| JavaScript        | 219.15 kB |
| JavaScript (gzip) |  68.55 kB |

The initial testing and formatting infrastructure preserved
the production JavaScript and CSS artifact filenames.

The latest recorded local npm audit for this baseline
reported zero known vulnerabilities.

### 24.2. First Remote CI Baseline

The first successful frontend CI execution validated a clean
installation and the existing application in the GitHub-hosted
Linux environment.

| Reference                           | Value                    |
| ----------------------------------- | ------------------------ |
| Date                                | December 2, 2026         |
| Pull request                        | #4                       |
| Branch                              | `ci/frontend-validation` |
| Workflow                            | `Frontend CI`            |
| Job                                 | `Frontend Validation`    |
| Workflow result                     | Success                  |
| Workflow duration                   | 21 seconds               |
| Job duration                        | 17 seconds               |
| Dependency installation             | Successful               |
| Reported dependency vulnerabilities | 0                        |

### 24.3. Local and Remote Comparison

The following comparison uses the local validation performed
on the CI branch and its first successful remote execution.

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

The generated CSS and JavaScript artifact filenames also match:

- `index-CvAa_uh8.css`
- `index-ZZHtJv34.js`

Matching reported filenames and sizes do not independently
establish byte-for-byte equality of all production artifacts.

The available evidence does not separately establish the actual
remote Node.js and npm versions or runner architecture.

The configured runtime source remains `.nvmrc`.

These measurements describe the initial application rather than
production performance guarantees or mandatory future limits.

Build durations from different execution environments should not
be interpreted as a controlled performance benchmark.

The recorded audit results do not establish the absence of all
security vulnerabilities.

### 24.4. Subsequent CI Integration Validation

After the first successful CI execution, the technical
documentation was updated to reflect the implemented
continuous integration infrastructure.

The final local validation of Pull Request #4 completed
successfully.

Recorded results:

| Metric                    | Result |
| ------------------------- | -----: |
| Test files passed         |      1 |
| Automated tests passed    |      2 |
| Automated tests failed    |      0 |
| Transformed modules       |     16 |
| Production build duration | 262 ms |

The generated production asset filenames and reported
sizes remained unchanged.

The subsequent pull request CI execution also completed
successfully.

After Pull Request #4 was merged, the continuous integration
workflow successfully executed on `main`.

These subsequent executions confirm successful validation
at additional integration boundaries.

Their individual execution times, detailed coverage metrics,
and dependency audit results have not been separately recorded.

The first remote CI execution remains the documented
historical baseline for detailed cross-environment comparison.

### 24.5. Repository Protection Baseline

After successful CI execution on `main`, the frontend
repository protection infrastructure was established.

| Capability                         | Status                    |
| ---------------------------------- | ------------------------- |
| Continuous integration workflow    | Operational               |
| Pull request validation            | Validated                 |
| Default branch validation          | Validated                 |
| Repository branch ruleset          | Active                    |
| Required pull request integration  | Configured                |
| Required frontend validation check | Configured                |
| Required branch synchronization    | Configured                |
| Required conversation resolution   | Configured                |
| Force push protection              | Configured                |
| Branch deletion protection         | Configured                |
| Merge commit integration           | Configured                |
| First protected PR integration     | Pending milestone closure |

The repository protection baseline establishes the
configured integration requirements.

Successful ordinary CI execution before the ruleset
was activated does not independently establish that the
first protected pull request integration has been validated.

The final Technical Foundation documentation pull request
provides the remaining protected integration validation.

No destructive branch operations are required to establish
the ordinary development workflow baseline.

## 25. Technology Evolution

The technology stack will evolve incrementally according
to the [Frontend Roadmap](./ROADMAP.md).

New technologies must not be introduced solely in
anticipation of hypothetical future requirements.

Changes to the selected stack should document:

- The problem being addressed.
- The limitations of the existing approach.
- Alternatives considered.
- The selected solution.
- Compatibility implications.
- Architectural implications.
- Testing and validation requirements.

The established continuous integration and repository
protection infrastructure must remain aligned with the
application's development and validation requirements.

Additional quality gates should be introduced only when
the corresponding validation infrastructure is sufficiently
reliable and provides meaningful project benefits.

The approved stack provides an initial foundation
rather than an irreversible technology constraint.

The primary objective remains delivering a reliable,
maintainable, accessible, and content-focused
frontend application for Metopa.
