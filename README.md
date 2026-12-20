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
[separate repository](https://github.com/WardAndre/metopa). Its corrected
integration reference, `backend-mvp-v0.1.1`, was established on
December 15, 2026.

The current frontend milestone is **M03 — HTTP and Authentication**.

| Milestone                              | Status                       |
| -------------------------------------- | ---------------------------- |
| M01 — Technical Foundation             | Completed — December 3, 2026 |
| M02 — Visual Foundation and Navigation | Completed — December 9, 2026 |
| M03 — HTTP and Authentication          | In progress                  |

M02 was completed following the integration of the Shared UI branch through
[Pull Request #8](https://github.com/WardAndre/metopa-frontend/pull/8),
with merge commit `a76394f`.

The HTTP Client branch was integrated on December 12, 2026, through
[Pull Request #9](https://github.com/WardAndre/metopa-frontend/pull/9),
with merge commit `28a8fba`. Required pull request validation and
post-merge continuous integration completed successfully.

The independent backend security response correction was subsequently
integrated through [Backend Pull Request #41](https://github.com/WardAndre/metopa/pull/41)
at `2c9134e`, preserving the original backend MVP tag.

The current development branch is `feature/session-authentication`, the
second frontend implementation branch of M03.

| Reference                  | Current Status                                   |
| -------------------------- | ------------------------------------------------ |
| Development branch         | `feature/session-authentication`                 |
| Validated code reference   | `078cd5e`                                        |
| Integrated main reference  | `28a8fba`                                        |
| Code implementation        | Completed — nine increments committed and pushed |
| Local automated validation | Passed — 267 tests in 24 files                   |
| Real backend integration   | Validated                                        |
| Documentation              | Closure in progress                              |
| Protected integration      | Pending                                          |
| Backend integration target | `backend-mvp-v0.1.1`                             |

The shared HTTP infrastructure, permanent session authentication, functional
login page, layout authentication controls, and session recovery mechanisms
have been implemented and validated locally. These authentication capabilities
describe the current development branch before protected integration.

Account registration, protected navigation, and browser-based end-to-end
testing remain planned M03 responsibilities.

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

#### Session Authentication

- Shared CSRF retrieval and validation using backend-defined header metadata.
- Fresh CSRF headers before login and logout mutations.
- Feature-owned authentication API operations using the shared HTTP client.
- Application-level session initialization and authenticated identity retrieval.
- Explicit checking, authenticated, unauthenticated, and indeterminate
  error states.
- Coordinated login, logout, and session revalidation with native cancellation.
- Functional login page using accessible native form controls and contextual
  submission feedback.
- Authentication controls, current username, and logout actions in the
  Main and Management layouts.
- Explicit recovery from uncertain session state.
- Authenticated-session revalidation when the document becomes visible.
- Browser-managed session cookies without persistent frontend authentication
  credentials or CSRF tokens.
- Automated session API, provider lifecycle, and presentation tests.
- Real browser validation using the corrected backend reference.

Authentication state remains independent of theme preferences. The application
distinguishes authoritative unauthenticated identity from an inability to
determine identity after an unexpected server, response, or transport failure.

Session revalidation does not use periodic polling or cross-tab broadcast
messaging. The existing backend remains authoritative for authentication
and authorization.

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
HTML semantics, and require no additional dependencies. Applicable shared
controls and feedback components are now used by the functional authentication
interface.

Detailed component contracts, styling conventions, and accessibility
considerations are maintained in the
[Frontend Design System](docs/DESIGN_SYSTEM.md).

### Current Limitations

The login route now renders a functional authentication page.
Other feature-specific routes retain their existing placeholder scope.

The following responsibilities remain planned:

- Functional account registration and duplicate-account feedback.
- Session-aware navigation, protected routes, and administrative access handling.
- Public discovery and work details.
- Functional reading.
- Personal library and reading progress.
- Creator work management and publication.
- Reporting and administrative moderation.
- Browser-based end-to-end testing.

Permanent login and logout, session initialization, fresh CSRF retrieval before
session mutations, and session recovery have been implemented. Outstanding
validation boundaries include exact server-side session timeout,
exhaustive obsolete-token and logout-without-CSRF browser behavior,
production session cookie policy, and full cross-browser compatibility.

Visibility-triggered revalidation does not guarantee instantaneous session
synchronization between tabs or immediate detection while an application
tab remains visible.

The current authenticated identity contains a username, not administrative
role or authority information. Routes intended for authenticated users and
administrators do not yet retrieve private resources or execute protected
business operations.

Actual backend contract verification does not independently establish complete
functional frontend integration.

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

The Design Tokens, Shared UI, HTTP Client, and Session Authentication
implementations introduce no additional npm dependencies.

Authentication uses React Context and Hooks, the existing Fetch client,
native Headers, URLSearchParams, AbortController, and the Page Visibility
API. No global state library, separate HTTP provider, or token-based
authentication framework is required.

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
│   │   ├── AuthProvider.tsx
│   │   ├── AuthProvider.test.tsx
│   │   ├── AuthProvider.operations.test.tsx
│   │   ├── AuthProvider.refresh.test.tsx
│   │   ├── AuthProvider.visibility.test.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeProvider.test.tsx
│   ├── router/
│   ├── App.test.tsx
│   └── App.tsx
├── features/
│   └── auth/
│       ├── api/
│       │   ├── authApi.ts
│       │   └── authApi.test.ts
│       ├── components/
│       │   ├── AuthControls.tsx
│       │   ├── AuthControls.module.css
│       │   └── AuthControls.test.tsx
│       ├── pages/
│       │   ├── LoginPage.tsx
│       │   ├── LoginPage.module.css
│       │   └── LoginPage.test.tsx
│       └── authContext.ts
├── shared/
│   ├── api/
│   │   ├── csrf.ts
│   │   ├── csrf.test.ts
│   │   ├── httpClient.ts
│   │   ├── httpClient.test.ts
│   │   ├── httpError.ts
│   │   ├── httpError.test.ts
│   │   └── httpRequestOptions.test.ts
│   ├── styles/
│   ├── theme/
│   └── ui/
├── test/
│   ├── AuthContextFixture.tsx
│   └── setup.ts
├── index.css
└── main.tsx
```

| Location         | Responsibility                                                 |
| ---------------- | -------------------------------------------------------------- |
| `app/`           | Application composition, providers, routing, and layouts.      |
| `features/auth/` | Authentication API contracts, context, and interface.          |
| `shared/api/`    | Shared HTTP communication, error handling, and CSRF retrieval. |
| `shared/styles/` | Global styling and design tokens.                              |
| `shared/theme/`  | Shared theme contracts and behavior.                           |
| `shared/ui/`     | Reusable interface components.                                 |
| `test/`          | Shared test initialization and reusable test fixtures.         |

Implementation files, component-specific styles, and automated tests remain
colocated according to their owning responsibilities.

The `features/auth/` area is implemented. The remaining planned feature
areas will be introduced incrementally:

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
    └── AuthProvider
        └── BrowserRouter
            └── AppRouter
                ├── MainLayout
                ├── ReaderLayout
                └── ManagementLayout
```

AuthProvider is mounted at application level, preserving session state
across ordinary route and layout transitions. ThemeProvider remains
independent of authentication state.

The login route is functional; MainLayout and ManagementLayout integrate
authentication controls. ReaderLayout remains independent of those controls.

The shared HTTP client does not require a React provider. The
Session Authentication implementation extends application composition
without introducing a global transport provider or modifying
the established SPA rendering strategy.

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

### Authentication and Session Lifecycle

The shared CSRF helper in `src/shared/api/csrf.ts` retrieves fresh token
metadata, validates the backend-defined header name and token, and
constructs native Headers. It remains independent of React and
does not persist or cache the token.

The feature-owned `authApi.ts` implements identity retrieval, native
form-encoded login, and logout using the established shared HTTP functions.
Login and logout request a fresh CSRF header before submitting the mutation.
Identity responses are validated at runtime before being returned to
the provider.

The feature-owned `authContext.ts` exposes `useAuth()`, typed session
state, and session operations. AuthProvider coordinates initialization,
login, logout, explicit session revalidation, and visibility-based
revalidation.

| Session State   | Meaning                                                        |
| --------------- | -------------------------------------------------------------- |
| Checking        | Initial identity is being determined.                          |
| Authenticated   | Backend identity has been confirmed.                           |
| Unauthenticated | Backend identity retrieval confirmed no authenticated session. |
| Error           | Identity could not be determined reliably.                     |

The provider separately tracks idle, logging-in, logging-out, and
refreshing operations. Session operations are serialized, obsolete
results are ignored, and pending requests are cancelled during cleanup.

Login establishes authenticated state only after the current identity
has been successfully retrieved. Successful logout clears identity.
A forbidden logout preserves the previously confirmed authenticated
state. During identity retrieval, an authoritative HTTP 401 establishes
an unauthenticated state; other unexpected failures produce an
indeterminate error rather than a presumed logout.

The login page and layout authentication controls consume the context
and expose contextual feedback and recovery. An idle authenticated
session is also revalidated when its document becomes visible.
Explicit revalidation is available when identity is indeterminate.

The transport layer does not automatically retry mutations, translate
security statuses, redirect to login, or maintain global session state.
Protected navigation remains a separate planned implementation.

Detailed lifecycle responsibilities are maintained in
[Frontend Architecture](docs/ARCHITECTURE.md) and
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

Frontend tooling, automated tests, and production builds can run
independently of the backend. The application shell can render without
backend services, but successful session authentication requires a reachable
compatible backend. Unavailable identity is represented as an
indeterminate session rather than confirmed logout.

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
backend-mvp-v0.1.1
2c9134eda8ed9c37f007ae32a0af984dcb7648db
```

The default local integration targets are:

| Service                     | Address                 |
| --------------------------- | ----------------------- |
| Frontend development server | `http://127.0.0.1:5173` |
| Backend application         | `http://127.0.0.1:8080` |
| PostgreSQL                  | `localhost:5432`        |
| Vite proxy target           | `http://localhost:8080` |

Ensure Docker is operational when the backend uses its Spring Boot
Docker Compose integration to start PostgreSQL.

From the backend repository, confirm the compatible revision and start
the backend according to its documented local development configuration:

```bash
./mvnw spring-boot:run
```

The backend's required database, storage, and runtime configuration must
already be available. For the recorded manual Session Authentication
validation using the executable JAR, existing test database, and temporary
storage, follow the documented environment procedure in
[Technology Stack](docs/TECH_STACK.md) and [Testing Strategy](docs/TESTING.md).
That procedure is separate from ordinary backend development startup.

From the frontend repository, start Vite with explicit loopback binding
and the expected development port:

```bash
nvm use
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

The Vite development proxy forwards `/api` requests to
`http://localhost:8080` without rewriting the API prefix.

Use the same frontend origin consistently when validating browser sessions.
Switching between localhost and 127.0.0.1 may change the browser cookie
context.

Verify connectivity through the proxy:

```bash
curl -sS -o /dev/null -w 'Frontend: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/

curl -sS -o /dev/null -w 'Identity: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/api/auth/me

curl -sS -o /dev/null -w 'CSRF: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/api/auth/csrf

curl -sS -o /dev/null -w 'Public works: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/api/works
```

Without an authenticated cookie, the expected statuses are HTTP 200 for
the frontend root, CSRF retrieval, and public work collection, and HTTP 401
for identity retrieval. The identity HTTP 401 is expected before
authentication and does not indicate a connectivity failure.

To validate authentication, use a frontend revision containing Session
Authentication. Open `http://127.0.0.1:5173/login` with an existing valid
local test account. Frontend registration remains planned; use the documented
backend account operation if a dedicated local account is required.
Verify confirmed identity and logout through the actual interface.

Stop the development processes when no longer needed. Preserve ordinary
development data and do not remove database volumes or unrelated file
storage as part of routine frontend validation.

The frontend development proxy is intended for local development and
does not constitute a production deployment configuration.

For additional integration instructions, see
[API Integration](docs/API_INTEGRATION.md).

### Inspecting the Application

Representative local routes:

| Application Area          | Path                | Current Implementation                        |
| ------------------------- | ------------------- | --------------------------------------------- |
| Home                      | `/`                 | Application shell and authentication controls |
| Login                     | `/login`            | Functional login and recovery                 |
| Registration              | `/register`         | Placeholder                                   |
| Personal Library          | `/library`          | Placeholder                                   |
| Creator Studio            | `/studio`           | Placeholder                                   |
| Administrative Moderation | `/admin/moderation` | Placeholder                                   |
| Unknown Route             | `/unknown`          | Unknown route fallback                        |

The presence of a private or administrative route does not independently
establish protected navigation or access to backend resources.

The public reader and creator preview can be inspected through:

```text
http://127.0.0.1:5173/works/example-work/read/example-installment
http://127.0.0.1:5173/studio/works/example-work/installments/example-installment/preview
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
`src/test/AuthContextFixture.tsx` supplies controlled authentication
context values to applicable presentation tests.

### Local Validation

During implementation, run the new tests and affected regression tests,
TypeScript validation, and relevant targeted lint checks. For example:

```bash
npm run test:run -- src/app/providers/AuthProvider.visibility.test.tsx
npm run typecheck
npx eslint src/app/providers/AuthProvider.tsx src/app/providers/AuthProvider.visibility.test.tsx
```

Focused validation supports incremental development without requiring the
entire test suite after every coherent change.

Before finalizing a functional pull request, run:

```bash
npm run check
npm run test:coverage
```

The integrated validation workflow includes formatting, linting,
TypeScript validation, automated tests, and the production build.

Documentation-only changes following successful code validation can be
checked incrementally through project formatting and Git diff review.
Consolidate the final applicable documentation validation before committing
and submitting the final revision. Required remote validation still
executes against the submitted revision.

Coverage reports are generated in `coverage/` and excluded from
version control.

No mandatory minimum coverage percentage is currently enforced.

### Current Validation Baseline

The consolidated local Session Authentication validation was successfully
executed on December 20, 2026, against code reference `078cd5e`. The historical
HTTP Client code baseline was validated on December 11, 2026, at `dd04184`.

| Metric             | HTTP Client Baseline | Session Authentication |
| ------------------ | -------------------: | ---------------------: |
| Test files passed  |                   16 |                     24 |
| Tests passed       |                  146 |                    267 |
| Tests failed       |                    0 |                      0 |
| Statement coverage |               99.37% |                 98.20% |
| Branch coverage    |               99.25% |                 97.15% |
| Function coverage  |                 100% |                   100% |
| Line coverage      |               99.37% |                 98.19% |

Formatting, linting, TypeScript validation, automated tests, coverage
generation, and the production build completed successfully.
Both the ordinary and coverage executions passed all 267 tests.

The branch introduces 121 additional tests and eight additional test files
relative to the integrated HTTP Client baseline.

| Test Scope                          | Tests |
| ----------------------------------- | ----: |
| Application, layouts, and routing   |    40 |
| Theme infrastructure                |    21 |
| Shared UI                           |    39 |
| Shared HTTP and CSRF infrastructure |    69 |
| Authentication API                  |    20 |
| Authentication provider             |    54 |
| Authentication presentation         |    24 |
| Total                               |   267 |

The shared API infrastructure (including CSRF), authentication API and
context, and all six initial shared UI components achieved 100% coverage
across the four reported V8 metrics.

Additional defensive authentication paths, together with the existing
application entry point and Management Layout coverage findings, remain
documented. No artificial tests or mandatory minimum coverage threshold
were introduced.

The latest production build reported 122 transformed modules, 9.40 kB CSS
(1.97 kB gzip), and 275.95 kB JavaScript (87.05 kB gzip). The functional
authentication implementation now consumes applicable shared UI and HTTP
infrastructure in the production application tree. Detailed historical
build comparisons remain in [Technology Stack](docs/TECH_STACK.md).

These results represent the validated code reference before subsequent
documentation changes. Coverage and build measurements do not establish
complete functional correctness, security, accessibility conformance,
performance, or production readiness.

### Manual Integration Validation

Initial frontend and backend connectivity was validated during
December 10–11, 2026, against `backend-mvp-v0.1.0`. This exercised actual
shared HTTP behavior, public work retrieval, direct API registration,
authentication, CSRF transmission, browser-managed session cookies,
cancellation, and network and backend failure classification and recovery.

The identified backend security response inconsistency was subsequently
corrected and validated in `backend-mvp-v0.1.1`.

Session Authentication real integration was performed during December
18–20, 2026, against the corrected backend JAR, through the actual frontend
application and Vite development proxy. The environment used the existing
test database, temporary backend storage, and a local test account.

Confirmed application behavior includes:

- Successful and rejected login with contextual feedback.
- Authenticated identity initialization and session continuity after reload.
- Logout and subsequent HTTP 401 identity rejection.
- Two tabs sharing the same browser session: logout in one tab detected
  when the other becomes visible.
- Indeterminate session state during backend interruption and explicit
  recovery after connectivity is restored.
- No periodic identity requests observed in the dedicated polling check.

The cross-tab observation confirms visibility-triggered revalidation,
not instantaneous cross-tab synchronization or a measured idle timeout.
The recorded later failure-recovery exercise does not independently
establish a particular intermediary HTTP failure status.

Manual integration evidence is distinct from mocked automated tests and
automated browser-based end-to-end testing. The temporary Shared UI browser
review remains documented in the established testing history.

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

The shared HTTP, CSRF, authentication API, provider, and presentation
tests reuse the established CI configuration.

HTTP Client PR #9 and its resulting main branch validation completed
successfully.

Required remote validation of the final `feature/session-authentication`
revision remains pending until the documentation and pull request
closure responsibilities are completed.

### Editor Configuration

Shared VS Code settings and recommended extensions are maintained
in `.vscode/`.

The recommended extensions are ESLint, Prettier, and GitHub Actions.

Visual Studio Code is recommended but not mandatory.

## Backend Integration

The frontend and backend are maintained in independent repositories.

| Reference                       | Value                                                   |
| ------------------------------- | ------------------------------------------------------- |
| Backend repository              | [WardAndre/metopa](https://github.com/WardAndre/metopa) |
| Current backend integration tag | `backend-mvp-v0.1.1`                                    |
| Reference commit                | `2c9134e`                                               |
| Historical MVP tag              | `backend-mvp-v0.1.0` — preserved                        |
| API prefix                      | `/api`                                                  |
| Authentication                  | HTTP session                                            |
| HTTP client                     | Native Fetch API                                        |
| Local integration               | Vite development proxy                                  |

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

The frontend implements client-side authentication orchestration rather
than independently issuing credentials, implementing external
authentication services, managing bearer tokens, or assigning authorization
claims.

### Verified Backend Operations

The following operations were exercised during initial real integration.
The authentication operations now have permanent feature consumers:

| HTTP Operation          | Responsibility                  | Frontend Integration                                        |
| ----------------------- | ------------------------------- | ----------------------------------------------------------- |
| `GET /api/works`        | Public discovery.               | HTTP connectivity verified; discovery screen planned.       |
| `GET /api/auth/csrf`    | CSRF token retrieval.           | Shared CSRF helper implemented and validated.               |
| `POST /api/users`       | Account registration.           | Direct API behavior verified; registration screen planned.  |
| `POST /api/auth/login`  | Session authentication.         | Functional login implemented and validated.                 |
| `GET /api/auth/me`      | Current authenticated identity. | Initialization, confirmation, and revalidation implemented. |
| `POST /api/auth/logout` | Session termination.            | Functional logout implemented and validated.                |

The shared HTTP client accepts caller-provided CSRF headers but does not
independently retrieve, refresh, or persist tokens. Session-specific
coordination is implemented by the shared CSRF helper, authentication
API, and application-level provider.

Applicable session operations were validated against the corrected backend
reference through the actual frontend application.

### Backend Security Response Correction

Manual integration against `backend-mvp-v0.1.0` identified an inconsistency
in the response returned by a login request without valid CSRF information.

The backend rejected the request, but internal error processing converted
the initial HTTP 403 rejection into a final HTTP 401 response.

No CSRF bypass was identified in the investigated scenario.

The independent backend branch `fix/security-error-responses` was
integrated on December 15, 2026, through
[Backend Pull Request #41](https://github.com/WardAndre/metopa/pull/41),
with merge commit `2c9134e` and published tag `backend-mvp-v0.1.1`.

The correction was validated with 504 passing backend tests, zero failures,
errors, or skipped tests, successful pre-merge and post-merge CI, and actual
HTTP requests to the executable JAR. The intended 401/403 distinction
was confirmed while preserving session authentication, authorization,
and CSRF protection.

The original `backend-mvp-v0.1.0` tag remains unchanged.

Session Authentication was subsequently implemented using the corrected
reference. The frontend continues to preserve actual received HTTP statuses
rather than introducing status rewriting or weakening security behavior.

Administrative authority representation, registration conflicts,
exhaustive CSRF lifecycle validation, and production cookie policies
remain separate contract and deployment responsibilities.

Detailed contracts, diagnostic evidence, and remaining verification
requirements are maintained in [API Integration](docs/API_INTEGRATION.md).

### Integration References

- [Original Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Current Backend Integration Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.1).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.1/docs/API.md).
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

| Development Branch               | Status                                                              |
| -------------------------------- | ------------------------------------------------------------------- |
| `feature/http-client`            | Completed and integrated — PR #9                                    |
| `feature/session-authentication` | Implementation and local validation complete; documentation closure |
| `feature/user-registration`      | Planned                                                             |
| `feature/protected-navigation`   | Planned                                                             |
| `ci/e2e-foundation`              | Planned                                                             |

The independent backend security response correction was completed after
HTTP Client integration and before Session Authentication implementation.

M01 and M02 are formally complete. Nine of the 36 planned frontend
branches are integrated; the current Session Authentication branch is
not counted as completed until protected integration and post-merge
validation have been confirmed.

Branch and milestone counts describe organizational progress rather than
equivalent units of implementation effort or functional completion.

### Next Development Activities

Complete the current Session Authentication documentation closure,
applicable final local checks, documentation commit and push, pull
request review, and required remote validation. Integrate the branch
through the protected workflow and review main branch CI.

Following successful integration of `feature/session-authentication`:

1. Begin `feature/user-registration` in the frontend repository, reusing
   the established shared HTTP, CSRF, and form control infrastructure.
2. Implement `feature/protected-navigation`, evaluating the administrative
   identity and authorization contract before corresponding access handling.
3. Establish `ci/e2e-foundation` with a verified compatible backend
   reference, controlled accounts, isolated database and storage resources,
   and initial browser-based authentication scenarios.

The completed backend maintenance branch is independent of the planned
frontend branch inventory and does not modify the approved MVP scope.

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
- Validate and review each coherent implementation increment using focused tests,
  type checking, and applicable lint and formatting checks.
- Commit and push meaningful progress regularly.
- Update affected documentation proportionally.
- Complete consolidated local validation before integration; avoid redundant
  full-suite executions for individual documentation edits.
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

Account-synchronized theme preferences and live theme preference
synchronization between tabs are not currently implemented.

Authentication independently supports visibility-triggered identity
revalidation; it does not use continuous background polling or
immediate cross-tab messaging.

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

| Release Reference     | Tag                   | Status                                  |
| --------------------- | --------------------- | --------------------------------------- |
| Backend MVP           | `backend-mvp-v0.1.0`  | Created — historical reference          |
| Corrected Backend MVP | `backend-mvp-v0.1.1`  | Created — current integration reference |
| Frontend MVP          | `frontend-mvp-v0.1.0` | Planned                                 |

The original backend MVP tag remains preserved at `4bfc47e`. The
corrected backend MVP tag was published on December 15, 2026, at
`2c9134e`.

The integrated frontend branch references and current Session Authentication
code reference do not constitute frontend release tags.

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
