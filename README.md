# Metopa — Frontend

Metopa is a platform for publishing, discovering, and reading comics, manga,
webtoons, graphic novels, and other forms of visual storytelling.

This repository contains the web frontend of Metopa, developed as an independent
client-side rendered single-page application (SPA) designed to communicate with
the backend through a REST API.

The project prioritizes simplicity, maintainability, accessibility, and a
content-focused reading experience.

## Project Status

The Metopa frontend MVP is currently under development.

The backend MVP was completed on November 29, 2026, and is available in a
[separate repository](https://github.com/WardAndre/metopa).

The current frontend milestone is **M03 — HTTP and Authentication**.

| Milestone                              | Status      |
| -------------------------------------- | ----------- |
| M01 — Technical Foundation             | Completed   |
| M02 — Visual Foundation and Navigation | Completed   |
| M03 — HTTP and Authentication          | In progress |

M01 — Technical Foundation was completed on December 3, 2026.

M02 — Visual Foundation and Navigation was completed on December 9, 2026,
following the successful integration of the Shared UI branch through
[Pull Request #8](https://github.com/WardAndre/metopa-frontend/pull/8),
with merge commit `a76394f`.

Pull request validation and post-merge continuous integration completed
successfully.

The current development branch is `feature/http-client`, the first
implementation branch of M03.

| Reference                  | Current Status        |
| -------------------------- | --------------------- |
| Development branch         | `feature/http-client` |
| Validated code reference   | `dd04184`             |
| Code implementation        | Completed             |
| Local automated validation | Passed                |
| Real backend connectivity  | Validated             |
| Documentation              | Closure in progress   |
| Protected integration      | Pending               |
| Backend integration target | `backend-mvp-v0.1.0`  |

The four planned code increments have been implemented, locally validated,
committed, and pushed.

The shared HTTP infrastructure is operational and has been exercised against
the actual backend.

Permanent frontend authentication, session management, and feature-specific
API operations remain planned.

A backend security error response inconsistency was identified during
integration and requires an independent backend correction.

Detailed implementation progress is maintained in the
[Frontend MVP Roadmap](docs/ROADMAP.md).

### Implemented Capabilities

#### Technical Foundation

- React, TypeScript, and Vite application foundation.
- Reproducible dependency management.
- ESLint, Prettier, and EditorConfig configuration.
- Automated testing and coverage reporting.
- Integrated local validation workflow.
- GitHub Actions continuous integration.
- Protected pull request integration.

#### Visual Foundation and Navigation

- Declarative client-side routing through React Router.
- Main, Reader, and Management layouts.
- All thirteen planned MVP URL patterns.
- Shared navigation and unknown route handling.
- Responsive layout foundations.
- Route-specific document titles and navigation focus management.
- Keyboard-accessible skip links.
- Thirty-three shared design tokens.
- Semantic light and dark color palettes.
- Light, dark, and system theme preferences.
- Browser-local theme preference persistence.
- Dedicated dark reader presentation.
- Shared focus and interactive target sizing conventions.
- Initial forced-colors adaptations.
- Six reusable shared UI components.

#### HTTP Foundation

- Shared HTTP infrastructure using the native Fetch API.
- Relative API path validation.
- Vite development API proxy.
- Same-origin request credentials.
- Explicit redirect handling.
- Typed request options and custom headers.
- JSON request and response handling.
- Empty response handling.
- Native form-encoded and multipart request support.
- HTTP, transport, and unexpected response error normalization.
- Problem Details normalization.
- Native request cancellation.
- Dynamic CSRF header support.
- Automated HTTP infrastructure tests.
- Actual local backend connectivity and contract verification.

The HTTP infrastructure remains independent of React application composition,
shared UI components, session management, and feature-specific business logic.

### Shared UI Components

| Component        | Responsibility                                           |
| ---------------- | -------------------------------------------------------- |
| Button           | Native actions and interaction states.                   |
| Input            | Native input controls and accessible field feedback.     |
| Select           | Native selection controls and accessible field feedback. |
| LoadingIndicator | Accessible loading feedback.                             |
| ErrorState       | Operational failure feedback and recovery actions.       |
| EmptyState       | Empty content feedback and contextual actions.           |

These components consume the established design tokens, preserve native
HTML semantics, and require no additional dependencies.

Detailed component contracts, styling conventions, and accessibility
considerations are maintained in the
[Frontend Design System](docs/DESIGN_SYSTEM.md).

### Current Limitations

Feature-specific routes currently render temporary placeholders.

The shared UI components and HTTP infrastructure are implemented and
validated but are not yet consumed by functional feature screens.

The following responsibilities remain planned:

- Authentication, registration, and session management.
- CSRF token lifecycle management.
- Session-aware navigation and protected routes.
- Public discovery and work details.
- Functional reading.
- Personal library and reading progress.
- Creator work management and publication.
- Reporting and administrative moderation.
- Browser-based end-to-end testing.

Actual backend contract verification does not establish complete
functional frontend integration.

Routes intended for authenticated users and administrators do not yet
retrieve private resources or execute protected business operations.

The project has not established complete browser compatibility, assistive
technology compatibility, WCAG conformance, or production readiness.

## Technology Stack

| Technology            | Version or Reference |
| --------------------- | -------------------- |
| Node.js               | 22.23.5 LTS          |
| npm                   | 10.9.9               |
| React                 | 19.3.1               |
| React DOM             | 19.3.1               |
| React Router          | 8.5.3                |
| TypeScript            | 6.0.3                |
| Vite                  | 8.4.0                |
| CSS Modules           | Vite integration     |
| Fetch API             | Native browser API   |
| ESLint                | 10.16.0              |
| Prettier              | 3.10.1               |
| Vitest                | 5.1.2                |
| React Testing Library | 16.3.3               |
| jsdom                 | 31.0.1               |
| GitHub Actions        | GitHub-hosted CI     |

The application uses native CSS Custom Properties, `color-scheme`,
`light-dark()`, React Context, and browser APIs for theme management.

HTTP communication uses native browser capabilities, including Fetch,
Headers, AbortController, URLSearchParams, and FormData.

The project maintains three direct production dependencies and
twenty-one direct development dependencies.

The Design Tokens, Shared UI, and HTTP infrastructure implementations
introduce no additional npm dependencies.

No external UI library, CSS framework, form management library, animation
library, icon library, or HTTP client library has been introduced.

Dependency declarations are maintained in `package.json`, exact dependency
resolutions in `package-lock.json`, and the required Node.js version in `.nvmrc`.

Playwright remains planned for browser-based end-to-end testing during M03.

For detailed technology decisions and dependency information, see the
[Technology Stack](docs/TECH_STACK.md).

## Architecture

The frontend follows a simplified feature-based architecture, separating
application composition, feature-specific functionality, and reusable
shared infrastructure.

The current high-level source organization is:

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   ├── router/
│   ├── App.test.tsx
│   └── App.tsx
├── shared/
│   ├── api/
│   │   ├── httpClient.ts
│   │   ├── httpClient.test.ts
│   │   ├── httpError.ts
│   │   ├── httpError.test.ts
│   │   └── httpRequestOptions.test.ts
│   ├── styles/
│   ├── theme/
│   └── ui/
├── test/
│   └── setup.ts
├── index.css
└── main.tsx
```

| Location         | Responsibility                                 |
| ---------------- | ---------------------------------------------- |
| `app/`           | Application composition, routing, and layouts. |
| `shared/api/`    | Shared HTTP communication and error handling.  |
| `shared/styles/` | Global styling and design tokens.              |
| `shared/theme/`  | Shared theme contracts and behavior.           |
| `shared/ui/`     | Reusable interface components.                 |
| `test/`          | Shared automated test initialization.          |

Implementation files, component-specific styles, and automated tests remain
colocated according to their owning responsibilities.

The planned `features/` area will be introduced incrementally and will
contain the primary functional areas:

- `auth`
- `discovery`
- `reader`
- `library`
- `studio`
- `moderation`

Directories, dependencies, and abstractions are introduced only when
justified by actual implementation requirements.

### Application Composition

```text
App
└── ThemeProvider
    └── BrowserRouter
        └── AppRouter
            ├── MainLayout
            ├── ReaderLayout
            └── ManagementLayout
```

The Shared UI and HTTP infrastructure implementations preserve the
established application composition and routing structure.

The shared HTTP client does not require a React provider.

Session-related application composition will be introduced during the
authentication implementation.

### Shared HTTP Infrastructure

The shared HTTP client is maintained in `src/shared/api/httpClient.ts`.

It provides three public request functions:

| Function        | Responsibility                         |
| --------------- | -------------------------------------- |
| `httpRequest()` | Execute a request and return Response. |
| `httpJson<T>()` | Interpret a successful JSON response.  |
| `httpVoid()`    | Require a successful empty response.   |

Shared error representations are maintained in
`src/shared/api/httpError.ts`.

| Error                | Responsibility                       |
| -------------------- | ------------------------------------ |
| `HttpError`          | Unsuccessful HTTP response.          |
| `HttpTransportError` | Failure to complete a Fetch request. |
| `HttpResponseError`  | Unexpected successful HTTP response. |

Cancellation preserves its original reason rather than being normalized
into an ordinary HTTP or transport failure.

The HTTP infrastructure owns transport behavior rather than application
state, session lifecycle, navigation, or user-facing feedback.

Feature-specific API operations, business rules, and response models
remain within their corresponding feature boundaries.

The client does not introduce automatic retries, global interceptors,
response caching, or automatic session invalidation.

Shared UI components remain independent of HTTP communication.

Detailed request options and response contracts are maintained in
[API Integration](docs/API_INTEGRATION.md).

### Backend Boundary

The frontend is responsible for presentation, interaction, navigation,
client-side coordination, and API communication.

The backend remains authoritative for business rules, authentication,
authorization, resource ownership, and data persistence.

Frontend route protection does not replace backend authorization.

The frontend does not access PostgreSQL or backend file storage directly.

For detailed architectural responsibilities and dependency boundaries,
see the [Frontend Architecture](docs/ARCHITECTURE.md).

## Prerequisites

- Git.
- Node.js, as specified in `.nvmrc`.
- npm.
- A modern browser supporting the implemented CSS and browser capabilities.

A Node.js version manager such as NVM is recommended.

The established development environments include macOS Monterey on Intel
architecture and Linux-based continuous integration.

Frontend development, automated tests, and production builds can run
independently of the backend.

Actual API integration additionally requires an operational Metopa backend
and its corresponding infrastructure.

Backend prerequisites are documented in the
[backend repository](https://github.com/WardAndre/metopa).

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

The actual development server address is reported in the Vite terminal output.

### Local Backend Integration

The established backend integration reference is:

```text
backend-mvp-v0.1.0
```

The default local environment consists of:

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

Ensure Docker is operational when the backend uses its Spring Boot
Docker Compose integration to start PostgreSQL.

From the backend repository, start the backend according to its documented
local development configuration:

```bash
./mvnw spring-boot:run
```

From the frontend repository, start Vite using the expected development port:

```bash
nvm use
npm run dev -- --port 5173 --strictPort
```

The Vite development proxy forwards `/api` requests to
`http://localhost:8080` without rewriting the API prefix.

Verify connectivity through the proxy:

```bash
curl -i http://localhost:5173/api/works
```

A successful HTTP 200 response confirms connectivity through the
development proxy.

This verification does not establish complete functional frontend
integration.

The frontend development proxy is intended for local development and
does not constitute a production deployment configuration.

For additional integration instructions, see
[API Integration](docs/API_INTEGRATION.md).

### Inspecting the Application

Representative local routes:

| Application Area          | Path                |
| ------------------------- | ------------------- |
| Home                      | `/`                 |
| Login                     | `/login`            |
| Registration              | `/register`         |
| Personal Library          | `/library`          |
| Creator Studio            | `/studio`           |
| Administrative Moderation | `/admin/moderation` |
| Unknown Route             | `/unknown`          |

The public reader and creator preview can be inspected through:

```text
http://localhost:5173/works/example-work/read/example-installment
http://localhost:5173/studio/works/example-work/installments/example-installment/preview
```

These illustrative identifiers demonstrate frontend route matching rather
than retrieval of existing backend resources.

For the complete route reference, see
[Screen Mapping](docs/SCREEN_MAPPING.md).

### Production Build

Generate the production build:

```bash
npm run build
```

The generated static assets are available in `dist/`.

Preview the production build locally:

```bash
npm run preview
```

The preview server is intended for local validation rather than
production hosting.

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Starts the development server.                           |
| `npm run build`         | Validates TypeScript and generates the production build. |
| `npm run preview`       | Serves the production build locally.                     |
| `npm run lint`          | Runs ESLint.                                             |
| `npm run format`        | Formats supported files using Prettier.                  |
| `npm run format:check`  | Checks formatting without modifying files.               |
| `npm run typecheck`     | Validates TypeScript types.                              |
| `npm test`              | Runs Vitest in interactive watch mode locally.           |
| `npm run test:run`      | Runs all configured automated tests once.                |
| `npm run test:coverage` | Runs tests and generates coverage reports.               |
| `npm run check`         | Runs the complete local validation workflow.             |

## Code Quality and Testing

The project uses ESLint, Prettier, EditorConfig, TypeScript, Vitest,
React Testing Library, jsdom, and V8 coverage reporting.

Tests are colocated with their corresponding source files and prioritize
observable behavior.

Shared test initialization is maintained in `src/test/setup.ts`.

### Local Validation

Before finalizing a functional pull request, run:

```bash
npm run check
npm run test:coverage
```

The integrated validation workflow includes formatting, linting,
TypeScript validation, automated tests, and the production build.

Coverage reports are generated in `coverage/` and excluded from
version control.

No mandatory minimum coverage percentage is currently enforced.

### Current Validation Baseline

The consolidated local HTTP infrastructure validation was successfully
executed on December 11, 2026, against code reference `dd04184`.

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |     16 |
| Tests passed       |    146 |
| Tests failed       |      0 |
| HTTP tests         |     52 |
| Statement coverage | 99.37% |
| Branch coverage    | 99.25% |
| Function coverage  |   100% |
| Line coverage      | 99.37% |

Formatting, linting, TypeScript validation, automated tests, coverage
generation, and the production build completed successfully.

All 94 previously established automated tests remain passing.

The shared HTTP infrastructure introduced 52 additional automated tests.

Both HTTP implementation files achieved 100% coverage across the four
reported V8 metrics.

These results represent the validated code reference before subsequent
documentation changes.

The automated test suite covers application composition, layouts, routing,
navigation, theme management, shared UI components, accessibility-related
interactions, and shared HTTP behavior.

Coverage measurements do not establish complete functional correctness,
security, accessibility conformance, or production readiness.

### Manual Integration Validation

Real frontend and backend connectivity was validated during
December 10–11, 2026, against the established backend MVP reference.

The validation included:

- Direct backend requests and requests through the Vite development proxy.
- Real browser execution of the shared HTTP client.
- Public discovery retrieval.
- Account registration.
- Authentication and authenticated identity retrieval.
- Browser-managed session cookies.
- CSRF retrieval and header handling.
- Logout.
- Structured and unstructured error responses.
- Request cancellation.
- Browser network failure and recovery.
- Backend unavailability and recovery.

The backend security error response inconsistency identified during
this validation remains pending.

Manual integration evidence is distinct from mocked automated tests
and browser-based end-to-end testing.

The Shared UI manual browser validation remains documented in the
established testing history.

Playwright-based end-to-end testing remains planned for M03.

For detailed scenarios, historical baselines, coverage measurements,
manual validation evidence, and known limitations, see the
[Testing Strategy](docs/TESTING.md).

### Continuous Integration

The GitHub Actions workflow is maintained in
[`.github/workflows/frontend-ci.yml`](.github/workflows/frontend-ci.yml).

The `Frontend CI` workflow executes on pull requests targeting `main`,
pushes to `main`, and manual workflow dispatch.

The `Frontend Validation` job executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The workflow uses an Ubuntu runner and the Node.js version defined
in `.nvmrc`.

The current workflow does not require backend services or browser-based
end-to-end testing infrastructure.

The shared HTTP tests reuse the established CI configuration.

Remote validation of `feature/http-client` remains pending.

### Editor Configuration

Shared VS Code settings and recommended extensions are maintained
in `.vscode/`.

The recommended extensions are ESLint, Prettier, and GitHub Actions.

Visual Studio Code is recommended but not mandatory.

## Backend Integration

The frontend and backend are maintained in independent repositories.

| Reference          | Value                                                   |
| ------------------ | ------------------------------------------------------- |
| Backend repository | [WardAndre/metopa](https://github.com/WardAndre/metopa) |
| Backend MVP tag    | `backend-mvp-v0.1.0`                                    |
| Reference commit   | `4bfc47e`                                               |
| API prefix         | `/api`                                                  |
| Authentication     | HTTP session                                            |
| HTTP client        | Native Fetch API                                        |
| Local integration  | Vite development proxy                                  |

The established local communication flow is:

```text
Browser
    |
    v
Shared HTTP Client
    |
    v
Vite Development Proxy
    |
    v
Metopa REST API
    |
    +-- PostgreSQL
    |
    +-- Backend-managed file storage
```

The shared HTTP client uses relative API paths and same-origin request
credentials.

The browser and backend remain responsible for session cookie handling.

The frontend does not independently implement authentication services,
bearer token management, or authorization claims.

### Verified Backend Operations

The following operations were exercised during initial real integration:

| HTTP Operation          | Responsibility                  |
| ----------------------- | ------------------------------- |
| `GET /api/works`        | Public discovery.               |
| `GET /api/auth/csrf`    | CSRF token retrieval.           |
| `POST /api/users`       | Account registration.           |
| `POST /api/auth/login`  | Session authentication.         |
| `GET /api/auth/me`      | Current authenticated identity. |
| `POST /api/auth/logout` | Session termination.            |

These operations were validated through controlled HTTP requests and real
browser communication.

Their permanent frontend feature implementations remain planned.

The shared HTTP client supports caller-provided CSRF headers but does not
independently retrieve, refresh, or persist CSRF tokens.

Session lifecycle management will be introduced during
`feature/session-authentication`.

### Known Backend Contract Issue

Manual integration identified an inconsistency in the response returned
by a login request without valid CSRF information.

The backend rejected the request, but internal error processing converted
the initial HTTP 403 rejection into a final HTTP 401 response.

No CSRF bypass was identified in the investigated scenario.

The proposed independent backend maintenance branch is:

```text
fix/security-error-responses
```

The correction must preserve the existing security mechanisms while
establishing consistent error status and response representations.

The frontend HTTP client must preserve actual received HTTP statuses
rather than introduce artificial status rewriting.

The backend correction should be completed and validated before
permanent frontend session authentication implementation.

The original `backend-mvp-v0.1.0` tag must remain preserved.

Any resulting backend contract change must establish an explicitly
verified integration reference.

Detailed contracts, diagnostic evidence, and remaining verification
requirements are maintained in [API Integration](docs/API_INTEGRATION.md).

### Integration References

- [Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md).
- [Frontend API Integration Strategy](docs/API_INTEGRATION.md).

## Documentation

The detailed frontend MVP documentation is maintained in `docs/`.

| Document                                   | Responsibility                               |
| ------------------------------------------ | -------------------------------------------- |
| [Requirements](docs/REQUIREMENTS.md)       | Functional requirements and MVP scope.       |
| [User Journeys](docs/USER_JOURNEYS.md)     | User profiles and interaction flows.         |
| [Screen Mapping](docs/SCREEN_MAPPING.md)   | Screens, routes, and navigation.             |
| [Technology Stack](docs/TECH_STACK.md)     | Technologies and technical decisions.        |
| [Architecture](docs/ARCHITECTURE.md)       | Organization and dependency boundaries.      |
| [Design System](docs/DESIGN_SYSTEM.md)     | Visual foundations, themes, and components.  |
| [API Integration](docs/API_INTEGRATION.md) | HTTP contracts and backend integration.      |
| [Testing Strategy](docs/TESTING.md)        | Testing, coverage, and validation practices. |
| [Roadmap](docs/ROADMAP.md)                 | Milestones and implementation progress.      |

Each document is the primary reference for its corresponding responsibility.

The README provides a project-level overview rather than duplicating
detailed technical specifications, historical measurements, or
implementation checklists.

Documentation updates should:

- Remain proportional to implementation changes.
- Preserve relevant architectural decisions and historical evidence.
- Distinguish planned, implemented, validated, and integrated behavior.
- Record confirmed limitations and pending responsibilities.
- Reference specialized documents instead of duplicating their contents.

Backend contract corrections must not be described as completed until
their implementation and validation have been confirmed.

## Frontend MVP Roadmap

| Milestone                                   | Status      |
| ------------------------------------------- | ----------- |
| M01 — Technical Foundation                  | Completed   |
| M02 — Visual Foundation and Navigation      | Completed   |
| M03 — HTTP and Authentication               | In progress |
| M04 — Public Discovery                      | Planned     |
| M05 — Reading Experience                    | Planned     |
| M06 — Personal Library and Reading Progress | Planned     |
| M07 — Creator Work Management               | Planned     |
| M08 — Creator Publication                   | Planned     |
| M09 — Reporting and Moderation              | Planned     |
| M10 — MVP Stabilization                     | Planned     |

### Current Milestone

M03 — HTTP and Authentication introduces reliable backend communication,
session authentication, account registration, protected navigation, and
initial browser-based end-to-end testing.

| Development Branch               | Status                                        |
| -------------------------------- | --------------------------------------------- |
| `feature/http-client`            | Implementation validated; integration pending |
| `feature/session-authentication` | Planned                                       |
| `feature/user-registration`      | Planned                                       |
| `feature/protected-navigation`   | Planned                                       |
| `ci/e2e-foundation`              | Planned                                       |

The shared HTTP infrastructure implementation and initial real backend
integration are complete.

Documentation closure, consolidated validation following documentation
updates, protected pull request integration, and post-merge validation
remain pending.

### Next Development Activities

Following successful integration of `feature/http-client`:

1. Address the identified backend security response inconsistency through
   `fix/security-error-responses` in the backend repository.
2. Validate the backend correction and establish the updated integration
   reference.
3. Begin `feature/session-authentication` in the frontend repository.

The backend maintenance branch is independent of the planned frontend
development branch inventory and does not modify the approved MVP scope.

M03 remains in progress until all applicable milestone completion criteria
have been satisfied.

For detailed implementation planning, dependencies, historical progress,
and completion criteria, see the
[Frontend MVP Roadmap](docs/ROADMAP.md).

## Development Workflow

Development follows an incremental approach based on focused branches,
meaningful commits, pull requests, and automated validation.

- Create focused development branches from an updated `main`.
- Implement changes alongside relevant automated tests.
- Validate and review each coherent implementation increment.
- Commit and push meaningful progress regularly.
- Update affected documentation proportionally.
- Complete local validation before integration.
- Review pull requests and satisfy required remote validation.
- Merge through the protected pull request workflow.
- Synchronize local `main` and review post-merge CI results.

The project follows Conventional Commits using English commit messages.

Examples:

```text
feat: implement public work discovery
fix: prevent stale discovery responses
test: cover reader navigation boundaries
docs: document frontend architecture
refactor: simplify reading progress coordination
```

Daily commits and pushes are encouraged whenever meaningful progress exists,
including when implementation continues within the same development branch.

Pull request descriptions use English Markdown and generally include:

- Summary.
- Changes.
- Validation.
- Architecture Notes, when applicable.

Known limitations should be recorded when relevant.

### Cross-Repository Integration

Frontend and backend changes follow independent development workflows.

Backend changes must be justified by verified integration requirements
or identified backend defects.

Required backend corrections must be implemented, tested, documented,
reviewed, and integrated in the backend repository.

The frontend must not assume backend behavior that has not been
implemented or validated.

Backend contract changes require an explicitly documented integration
reference.

### Main Branch Protection

The `main` branch is protected by an active GitHub repository ruleset named
`Protect main`.

The established integration requirements include:

- Pull request integration.
- Successful `Frontend Validation` status check.
- Development branches up to date with `main`.
- Resolution of outstanding review conversations.
- Merge commit integration.
- Protection against force pushes and branch deletion.

The initial solo-development configuration does not require approval
from an additional reviewer.

Meaningful review remains necessary before integration.

Local validation does not replace the required remote status check.

Detailed protection and validation responsibilities are maintained in
the [Testing Strategy](docs/TESTING.md) and [Roadmap](docs/ROADMAP.md).

## Design Principles

Metopa follows an editorial minimalist direction, emphasizing visual
storytelling rather than interface decoration.

The design prioritizes:

- Content-first presentation.
- Clear visual hierarchy.
- Neutral colors and restrained accents.
- Consistent typography and spacing.
- Mobile-first responsive behavior.
- Native and accessible interface semantics.
- Light and dark themes.
- Minimal reading distractions.
- Preservation of original artwork colors and proportions.

The application supports system, light, and dark theme preferences.

Theme preferences are stored locally using `metopa.theme`.

The Reader Layout maintains a dedicated dark color-scheme context without
overwriting the selected application preference.

Account-synchronized preferences and live cross-tab synchronization
are not currently implemented.

Shared UI components consume semantic design tokens and adapt to the
active color scheme without requiring a direct ThemeProvider dependency.

Native HTML controls are preferred when they satisfy the applicable
interaction requirements.

Loading, error, and empty states provide explicit textual feedback.

CSS-based loading animation respects reduced-motion preferences.

Technical HTTP errors must be translated into appropriate contextual
interface feedback by the consuming feature.

The frontend targets WCAG 2.2 Level AA as an implementation and
validation objective, not as a claim of complete accessibility conformance.

The application relies on modern native CSS capabilities. Initial theme
presentation differences may occur before React applies a persisted
explicit preference.

For detailed visual conventions, component contracts, theme behavior,
and accessibility considerations, see the
[Frontend Design System](docs/DESIGN_SYSTEM.md).

## Language Conventions

Brazilian Portuguese (`pt-BR`) is used for user-facing interface content.

English is used for source code identifiers, routes, technical documentation,
automated test descriptions, commit messages, and pull request descriptions.

Backend response details and technical errors must be interpreted before
being presented to users.

Complete internationalization infrastructure is outside the initial
MVP scope.

## Versioning and Release Strategy

The frontend and backend maintain independent version references.

| Release Reference | Tag                   | Status  |
| ----------------- | --------------------- | ------- |
| Backend MVP       | `backend-mvp-v0.1.0`  | Created |
| Frontend MVP      | `frontend-mvp-v0.1.0` | Planned |

The backend MVP tag remains preserved as the original historical
backend release reference.

The compatible backend integration reference must be documented
whenever relevant contract changes are introduced.

The frontend MVP tag will be created after the approved requirements,
integration responsibilities, and applicable quality criteria have
been satisfied.

The compatible backend reference must be documented with the frontend
release.

MVP completion does not automatically establish production launch readiness.

Public production deployment remains outside the initial implementation
roadmap.
