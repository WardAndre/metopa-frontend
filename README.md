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
[separate repository](https://github.com/WardAndre/metopa). Its original
release and subsequent corrected integration references remain preserved.

The current backend integration reference, `backend-mvp-v0.1.4`, was
established on December 27, 2026, following the independent effective
current-user roles extension. It preserves the earlier security response,
password encoding, and explicit SameSite cookie corrections.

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
at `2c9134e` on December 15, publishing `backend-mvp-v0.1.1` and
preserving the original backend MVP tag.

Session Authentication was integrated through
[Pull Request #10](https://github.com/WardAndre/metopa-frontend/pull/10),
with merge commit `492103f`, following documentation commit `c9dd16c`.
Required checks, local main synchronization, and post-merge CI
were confirmed.

Registration contract verification identified a password encoding
incompatibility in the backend. The independent correction was integrated
through [Backend Pull Request #42](https://github.com/WardAndre/metopa/pull/42)
at `61c312a` on December 22, 2026, with 522 passing backend tests and
successful pre-merge and post-merge CI. Both earlier tags remain unchanged.

User Registration was integrated through
[Pull Request #11](https://github.com/WardAndre/metopa-frontend/pull/11),
with merge commit `04a9398`, following documentation commit `c52790f`.
Required checks, local main synchronization, and post-merge CI passed.
Functional registration was validated with 381 frontend tests.

The independent backend session cookie hardening was integrated through
[Backend Pull Request #43](https://github.com/WardAndre/metopa/pull/43)
at `0f14fdf` on December 26, publishing `backend-mvp-v0.1.3` with
524 passing backend tests.

Protected Navigation contract verification then identified the absence of
effective roles in the current-user response. The independent extension
was integrated through
[Backend Pull Request #44](https://github.com/WardAndre/metopa/pull/44)
at `fd21ac0` on December 27, publishing `backend-mvp-v0.1.4` with
530 passing backend tests. Both backend branches passed pre-merge and
post-merge CI and operational JAR validation.

The current development branch is `feature/protected-navigation`, the
fourth frontend implementation branch of M03.

Documentation snapshot: December 29, 2026.

| Reference                    | Current Status                                   |
| ---------------------------- | ------------------------------------------------ |
| Development branch           | `feature/protected-navigation`                   |
| Validated code reference     | `4bf1b2a`                                        |
| Integrated main reference    | `04a9398`                                        |
| Code implementation          | Completed — four increments committed and pushed |
| Local automated validation   | Passed — 546 tests in 31 files                   |
| Real backend integration     | Validated                                        |
| Documentation                | Closure in progress                              |
| Protected integration        | Pending                                          |
| Backend integration target   | `backend-mvp-v0.1.4`                             |
| Next planned frontend branch | `ci/e2e-foundation`                              |

The shared HTTP infrastructure, session authentication, and account
registration are integrated. Authentication-required navigation,
safe internal return destinations, effective role validation,
role-aware administrative navigation, and access-denied feedback
have been implemented and validated locally and through the actual
backend. The branch remains in documentation closure before
protected integration; it is not yet counted as completed.

Registration still requires explicit login and authoritative identity
confirmation. The backend remains authoritative for authentication,
authorization, resource ownership and business rules. The next planned
M03 responsibility is automated browser-based end-to-end infrastructure.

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

#### User Registration

- Feature-owned account registration API using JSON and fresh backend-defined
  CSRF headers.
- Runtime validation of the returned account UUID.
- Pure registration form validation aligned with the verified backend contract.
- Required username, email, display name, password, and local password confirmation.
- Exact password preservation, including leading and trailing spaces,
  multibyte and supplementary Unicode characters, and special characters.
- Backend-aligned password length validation of 12–128 UTF-16 code units,
  without an encoder-specific byte limit, extra complexity requirements,
  normalization, or truncation.
- Functional, accessible registration form with field feedback and focus
  on the first invalid field.
- Coordinated local submission, duplicate submission prevention, and native
  request cancellation on unmount.
- Contextual validation, generic duplicate-account conflict, CSRF rejection,
  and unexpected or uncertain registration outcome feedback.
- Confirmed account creation feedback and navigation to explicit login
  without automatic authentication.
- Contextual registration and login links using existing route patterns and
  shared authentication controls.
- Automated API, validation, page, routing, and authentication control tests.
- Real browser validation using the updated backend integration reference.

The backend remains authoritative for field validation, uniqueness, account
creation, password encoding, and role assignment. The frontend registration
request contains only the four contract fields; password confirmation remains
local. Both password inputs are cleared on valid submission, and identifying
fields remain available after a failed attempt. A failed or cancelled
request is not necessarily proof that no account was created.

Registration introduces no separate role selection, persistent credentials,
automatic login, or automatic mutation retry.

#### Protected Navigation

- Runtime validation of the effective roles in the current authenticated identity.
- Authentication-required routes with session checking and contextual recovery.
- Protected-route redirects to login only after confirmed unauthenticated state.
- Safe internal return destinations preserving eligible path, query, and fragment.
- Return destination continuity across login and registration forms and links.
- Explicit ADMIN role protection for administrative moderation.
- Role-aware administrative navigation in the shared Main and Management layouts.
- Contextual access-denied feedback without terminating a valid session.
- Reconciliation of protected access after identity revalidation.
- Preservation of public home, work details and public reading.
- Focus handling and controlled route, layout, API and navigation tests.
- Actual browser and backend verification of selected administrative access outcomes.

The four versioned implementation increments are:

| Commit    | Responsibility                                            |
| --------- | --------------------------------------------------------- |
| `98f1a4c` | Effective roles in current user identity                  |
| `3c67856` | Authentication-required application routes                |
| `b007ba0` | Safe return destinations across authentication flows      |
| `4bf1b2a` | Role-based administrative route protection and navigation |

Role checks and conditional links improve navigation behavior. They do not
grant backend resource access, infer roles from usernames, or replace
server-side authorization. The existing thirteen route patterns, three
layouts, shared HTTP and CSRF infrastructure, theme state, and frontend
dependency inventory are preserved.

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
controls and feedback components are used by the functional authentication
and registration interfaces.

Detailed component contracts, styling conventions, and accessibility
considerations are maintained in the
[Frontend Design System](docs/DESIGN_SYSTEM.md).

### Current Limitations

The login and registration routes now render functional account-access
interfaces. Other feature-specific routes retain their existing placeholder
scope.

The following responsibilities remain planned:

- Public discovery and work details.
- Functional reading.
- Personal library and reading progress.
- Creator work management and publication.
- Reporting and administrative moderation.
- Browser-based end-to-end testing.

Permanent login and logout, session initialization, fresh CSRF retrieval before
session mutations, session recovery, registration, and protected navigation
are implemented.
Outstanding validation boundaries include exact server-side session timeout,
exhaustive obsolete-token and logout-without-CSRF browser behavior, and
complete registration email and Unicode validation parity. The backend
remains authoritative for account validation.

The registration-page HTTP 400 and 403 rejection paths and uncertain outcomes
after mutation transmission have controlled automated coverage; the current
manual browser exercise did not independently reproduce these live scenarios.
Cancellation does not guarantee server-side rollback.

Visibility-triggered revalidation does not guarantee instantaneous session
synchronization between tabs or immediate detection while an application
tab remains visible.

Explicit SameSite=Lax was configured and verified in backend v0.1.3
and is preserved in v0.1.4. Local HTTP observations do not establish
production HTTPS, Secure cookie configuration, security headers, or
deployment readiness.

The current authenticated identity includes effective roles from the
backend. Protected routes and administrative navigation use those roles,
but still present resource-specific placeholders until their functional
milestones are implemented. The real administrative endpoint validation
does not establish all moderation, ownership, or resource-specific
authorization scenarios. Access-denied presentation does not synthesize
an HTTP status or automatically log out the user.

Actual backend contract verification and manual integration do not independently
establish comprehensive functional frontend integration or automated browser E2E
coverage.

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

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations introduce no
additional npm dependencies.

Authentication uses React Context and Hooks, the existing Fetch client,
native Headers, URLSearchParams, AbortController, and the Page Visibility
API. No global state library, separate HTTP provider, or token-based
authentication framework is required.

Registration reuses the existing React Hooks, native form controls,
Fetch-based HTTP infrastructure, dynamic CSRF helper, and pure TypeScript
validation. Password encoding and its dependencies remain backend-only.

Protected Navigation reuses declarative React Router, React Context and
Hooks, runtime TypeScript validation and existing UI. No external role
management library, additional route framework, persistent authority
store or global redirect interceptor is required.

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
│   │   ├── AppRouter.tsx
│   │   ├── AppRouter.test.tsx
│   │   ├── RequireAuthentication.tsx
│   │   ├── RequireAuthentication.test.tsx
│   │   ├── RequireRole.tsx
│   │   ├── RequireRole.test.tsx
│   │   └── AuthenticationReturnNavigation.test.tsx
│   ├── App.test.tsx
│   └── App.tsx
├── features/
│   └── auth/
│       ├── api/
│       │   ├── authApi.ts
│       │   ├── authApi.test.ts
│       │   ├── registrationApi.ts
│       │   └── registrationApi.test.ts
│       ├── components/
│       │   ├── AuthControls.tsx
│       │   ├── AuthControls.module.css
│       │   └── AuthControls.test.tsx
│       ├── navigation/
│       │   ├── returnDestination.ts
│       │   └── returnDestination.test.ts
│       ├── pages/
│       │   ├── AccessDeniedPage.tsx
│       │   ├── LoginPage.tsx
│       │   ├── LoginPage.module.css
│       │   ├── LoginPage.test.tsx
│       │   ├── RegistrationPage.tsx
│       │   ├── RegistrationPage.module.css
│       │   └── RegistrationPage.test.tsx
│       ├── validation/
│       │   ├── registrationValidation.ts
│       │   └── registrationValidation.test.ts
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

| Location         | Responsibility                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `app/`           | Application composition, providers, routing, and layouts.                                        |
| `features/auth/` | Identity, authentication and registration APIs, context, navigation, validation, and interfaces. |
| `shared/api/`    | Shared HTTP communication, error handling, and CSRF retrieval.                                   |
| `shared/styles/` | Global styling and design tokens.                                                                |
| `shared/theme/`  | Shared theme contracts and behavior.                                                             |
| `shared/ui/`     | Reusable interface components.                                                                   |
| `test/`          | Shared test initialization and reusable test fixtures.                                           |

Implementation files, component-specific styles, and automated tests remain
colocated according to their owning responsibilities.

The `features/auth/` area contains the implemented session authentication
and registration responsibilities, effective identity roles, safe return
validation and access-denied presentation. Route guards belong to the
application router. The remaining planned feature areas will be introduced
incrementally:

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

The login and registration routes are functional; MainLayout and
ManagementLayout integrate authentication controls. ReaderLayout remains
independent of those controls.

AppRouter composes nested authentication and role guards at the
applicable route boundaries. Public routes remain available without
confirmed authentication. Authenticated routes mount their protected
layouts only after confirmed identity; the administrative layout
also requires the explicit ADMIN role. The protected preview retains
the Reader layout once access is confirmed.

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
the provider. The current identity model includes a nonblank username and
a required array of effective USER and ADMIN roles. Unknown or duplicate
roles and malformed responses are rejected; an empty role array does not
grant role-dependent access, and no additional roles are inferred.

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
Protected navigation and role-aware links consume the existing context
without changing that transport boundary.

Detailed lifecycle responsibilities are maintained in
[Frontend Architecture](docs/ARCHITECTURE.md) and
[API Integration](docs/API_INTEGRATION.md).

### Account Registration

The feature-owned `src/features/auth/api/registrationApi.ts` implements
`registerUser(request, signal?)` using the established shared HTTP client
and fresh CSRF retrieval before POST `/api/users`. The request contains
only `username`, `email`, `displayName`, and `password`. The backend
returns HTTP 201 and a JSON account UUID; the shared JSON client verifies
successful HTTP and JSON behavior, and the feature validates the returned
UUID shape.

The pure `src/features/auth/validation/registrationValidation.ts` module
validates required fields, identification normalization and length boundaries,
basic email structure, password length and nonblank requirements, and exact
password confirmation. The module does not transform the transmitted
password or claim exhaustive equivalence to backend Jakarta validation.

| Field                 | Contract                                                                              |
| --------------------- | ------------------------------------------------------------------------------------- |
| Username              | Required, 3–50 UTF-16 code units after applicable normalization.                      |
| Email                 | Required, valid format, maximum 254 UTF-16 code units after applicable normalization. |
| Display name          | Required, maximum 100 UTF-16 code units after applicable trim.                        |
| Password              | Nonblank, 12–128 UTF-16 code units, exact original value preserved.                   |
| Password confirmation | Frontend-only, required and exact equality with password.                             |

Username and email are normalized by the backend using Java trim and
lowercase conversion; display name uses trim. The password is transmitted
exactly as entered. UTF-16 code unit length is not equivalent to UTF-8
byte length, code point count, or grapheme count.

RegistrationPage consumes the existing session state model. It displays
session checking or contextual recovery when applicable, redirects a
confirmed authenticated user to the home page, and renders the registration
form for an unauthenticated user.

The page owns its independent submission state and AbortController.
Duplicate submissions and obsolete completion are prevented locally; the
AuthProvider and its login, logout, and revalidation operation model remain
unchanged. The page distinguishes confirmed successful creation from
unexpected or indeterminate outcomes and does not replay mutations.

After confirmed creation, the existing `/login` route receives a minimal
navigation success flag, `{ registrationSucceeded: true }`, to present
the registration confirmation. An eligible safe return destination can
coexist with the confirmation flag. The identifier and credentials are
not carried in navigation state. Account creation does not authenticate the
user; explicit login and backend identity confirmation remain required.

The existing thirteen route patterns, layouts, theme infrastructure, and
shared UI boundaries remain unchanged.

Detailed implementation responsibilities and HTTP contracts are maintained
in [Frontend Architecture](docs/ARCHITECTURE.md) and
[API Integration](docs/API_INTEGRATION.md).

### Protected Navigation and Authorization

Authentication and administrative navigation reuse the existing session
provider and declarative React Router configuration.

| Module                                    | Responsibility                                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------- |
| `RequireAuthentication.tsx`               | Confirmed authentication, loading/recovery, safe login redirect and protected outlet. |
| `RequireRole.tsx`                         | Explicit effective-role check after authentication.                                   |
| `returnDestination.ts`                    | Pure validation of eligible internal destinations and transient navigation state.     |
| `AccessDeniedPage.tsx`                    | Contextual forbidden-access feedback and navigation to public content.                |
| AppRouter, MainLayout, ManagementLayout   | Guard composition and role-aware navigation.                                          |
| LoginPage, RegistrationPage, AuthControls | Preservation of eligible destinations through account-access interactions.            |

The authentication guard distinguishes checking, authenticated,
unauthenticated and indeterminate identity. It does not mount protected
content until confirmed identity is available, and supports explicit
recovery rather than treating an uncertain session as logout. Confirmed
content may remain visible during revalidation until its result is known.

| Protected route                                             | Required frontend access |
| ----------------------------------------------------------- | ------------------------ |
| `/library`                                                  | Authenticated            |
| `/studio`                                                   | Authenticated            |
| `/studio/works/new`                                         | Authenticated            |
| `/studio/works/:workId`                                     | Authenticated            |
| `/studio/works/:workId/edit`                                | Authenticated            |
| `/studio/works/:workId/installments/:installmentId`         | Authenticated            |
| `/studio/works/:workId/installments/:installmentId/preview` | Authenticated            |
| `/admin/moderation`                                         | Authenticated with ADMIN |

The safe return destination helper accepts only eligible internal
protected routes and preserves path, query and fragment. Unsafe external,
ambiguous or unknown destinations, authentication forms and API paths
are rejected. Navigation state is client-controlled, transient and
non-authoritative. It must not contain credentials, tokens, or
authorization claims. Direct login or invalid return state falls back
to home. Account creation does not authenticate the user.

The role guard evaluates only the confirmed effective roles. Returning to
an administrative destination after regular-user login still applies
the ADMIN requirement; the application provides denial feedback at the
requested route without terminating that user's session. Revalidation
of identity can remove access when authentication or a required role
is no longer confirmed. Public routes remain available.

These guards do not enforce protected backend data access; each backend
operation must independently authorize the session and resource.
The moderation interface itself remains planned for M09.

See [Frontend Architecture](docs/ARCHITECTURE.md) and
[API Integration](docs/API_INTEGRATION.md) for detailed responsibilities
and contracts.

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
backend services, but successful registration and session authentication
require a reachable compatible backend. Unavailable identity is represented as an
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
backend-mvp-v0.1.4
fd21ac09269271a8c7d859e2c9ba340e94405d3f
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

From the backend repository, verify that the checked-out revision is
the intended integration reference:

```bash
git status --short --branch
git rev-parse HEAD 'backend-mvp-v0.1.4^{commit}'
```

For reproduction of this baseline, both printed commit hashes should
match the pinned reference above. Keep the backend working tree clean
and avoid changing unrelated development data. Start the backend
according to its documented local development configuration:

```bash
./mvnw spring-boot:run
```

The backend's required database, storage, and runtime configuration must
already be available. For the recorded manual Session Authentication,
User Registration, and Protected Navigation validation using the executable
JAR, existing test database, and temporary storage, follow the documented
environment procedure in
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

To validate registration and authentication, use a frontend revision
containing the corresponding implementation and the matching backend contract. Open
`http://127.0.0.1:5173/register` and create a dedicated local test
account using unique identification fields and a valid password. Do not
use real or reused production credentials for the test.

Confirm that successful registration navigates to login and presents
account creation feedback without authenticating the user. Enter the
test credentials explicitly at `http://127.0.0.1:5173/login`.
Verify confirmed identity and logout through the actual interface.
An existing valid local account can also be used to exercise login.

To validate Protected Navigation in the actual application, begin with
a fresh anonymous browser session and open:

```text
http://127.0.0.1:5173/library?page=2#favorites
```

Confirm redirection to login and return to the original eligible
destination after successful identity confirmation. Repeat with
`/admin/moderation` using separate disposable regular and administrator
test identities. A regular user should receive contextual access-denied
feedback without logout; an administrator should reach the authorized
placeholder and see administrative navigation. Public work and reader
routes remain available. For administrative testing, use the existing
controlled backend test-account procedure; never assign ADMIN through
public registration or change production data.

Independently of visible links, the verified administrative collection
endpoint is `GET /api/admin/moderation/reports?page=0&size=10`:
anonymous requests receive HTTP 401, USER receives HTTP 403, and ADMIN
receives HTTP 200. Verify that a denied regular user's subsequent
identity request remains successful. Use the same browser origin and
separate appropriate session contexts. A public registration account
does not become an administrator.

The recorded isolated JAR procedure, test-account preparation, and
manual checks are documented in [Testing Strategy](docs/TESTING.md).
They are not automated E2E fixtures.

Check applicable request statuses in browser developer tools without
copying passwords, session identifiers, or CSRF values into documentation,
logs, or screenshots shared outside the local environment.

Stop the development processes when no longer needed. Preserve ordinary
development data and do not remove database volumes or unrelated file
storage as part of routine frontend validation.

The frontend development proxy is intended for local development and
does not constitute a production deployment configuration.

For additional integration instructions, see
[API Integration](docs/API_INTEGRATION.md).

### Inspecting the Application

Representative local routes:

| Application Area          | Path                | Current Implementation                         |
| ------------------------- | ------------------- | ---------------------------------------------- |
| Home                      | `/`                 | Application shell and authentication controls  |
| Login                     | `/login`            | Functional login and recovery                  |
| Registration              | `/register`         | Functional account registration and recovery   |
| Personal Library          | `/library`          | Authenticated placeholder                      |
| Creator Studio            | `/studio`           | Authenticated placeholder                      |
| Administrative Moderation | `/admin/moderation` | ADMIN-only placeholder; access-denied feedback |
| Unknown Route             | `/unknown`          | Unknown route fallback                         |

Authentication and role guards are implemented, but the protected
placeholders do not imply access to real backend resources or completion
of their planned functional screens.

The public reader and creator preview can be inspected through:

```text
http://127.0.0.1:5173/works/example-work/read/example-installment
http://127.0.0.1:5173/studio/works/example-work/installments/example-installment/preview
```

The public reader remains accessible without authentication. The
creator preview requires confirmed authentication. These illustrative
identifiers demonstrate frontend route matching rather than retrieval
of existing backend resources.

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
npm run test:run -- src/features/auth/pages/RegistrationPage.test.tsx
npm run typecheck
npx eslint src/features/auth/pages/RegistrationPage.tsx src/features/auth/pages/RegistrationPage.test.tsx
```

For route and authentication return changes, additional focused examples are:

```bash
npm run test:run -- src/app/router/RequireAuthentication.test.tsx
npm run test:run -- src/app/router/RequireRole.test.tsx
npm run test:run -- src/features/auth/navigation/returnDestination.test.ts
npm run test:run -- src/app/router/AuthenticationReturnNavigation.test.tsx
npm run typecheck
npx eslint src/app/router src/features/auth/navigation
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

The consolidated local Protected Navigation validation was successfully
executed on December 29, 2026, against code reference `4bf1b2a`.
The historical User Registration code baseline was validated on
December 24 at `f9941f8`, Session Authentication on December 20
at `078cd5e`, and HTTP Client on December 11 at `dd04184`.

| Metric             | HTTP Client Baseline | Session Authentication | User Registration | Protected Navigation |
| ------------------ | -------------------: | ---------------------: | ----------------: | -------------------: |
| Test files passed  |                   16 |                     24 |                27 |                   31 |
| Tests passed       |                  146 |                    267 |               381 |                  546 |
| Tests failed       |                    0 |                      0 |                 0 |                    0 |
| Statement coverage |               99.37% |                 98.20% |            98.47% |               98.67% |
| Branch coverage    |               99.25% |                 97.15% |            97.39% |               97.94% |
| Function coverage  |                 100% |                   100% |              100% |                 100% |
| Line coverage      |               99.37% |                 98.19% |            98.44% |               98.65% |

Formatting, linting, TypeScript validation, automated tests, coverage
generation, and the production build completed successfully before
documentation changes. Both ordinary and coverage-enabled executions
passed all 546 tests. Vitest elapsed time was 38.44 s and 42.00 s,
respectively. These recorded local timings are not performance benchmarks.

The branch adds 165 tests and four new test files compared with
User Registration: 13 authentication guard tests, 77 pure return
destination tests, 19 authentication return integration tests, and
13 role guard tests. Four existing suites add 43 tests: authApi (+14),
AppRouter (+21), MainLayout (+4), and ManagementLayout (+4).

| Test Scope                                   | Test Files | Passing Tests |
| -------------------------------------------- | ---------: | ------------: |
| Application, layouts, routing and guards     |          8 |           122 |
| Theme infrastructure                         |          2 |            21 |
| Shared UI                                    |          6 |            39 |
| Shared HTTP and CSRF infrastructure          |          4 |            69 |
| Authentication and registration APIs         |          2 |            64 |
| Authentication provider                      |          4 |            54 |
| Authentication and registration presentation |          3 |            52 |
| Registration form validation                 |          1 |            48 |
| Authentication return destination validation |          1 |            77 |
| **Total**                                    |     **31** |       **546** |

Shared API infrastructure (including CSRF), authentication API and
context, registration API and validation, all six initial shared UI
components, both route guards, return destination validation,
AccessDeniedPage and AppRouter achieved 100% coverage across the
four reported V8 metrics. ManagementLayout branch coverage increased
to 87.50%. RegistrationPage achieved 98.70% statements, 95.55%
branches, 100% functions and 98.63% lines. Current uncovered source-line
references, including the application entry point, authentication
provider and presentation findings, remain documented in
[Testing Strategy](docs/TESTING.md). No artificial coverage exclusion
or mandatory threshold was introduced.

| Build metric        | User Registration | Protected Navigation |
| ------------------- | ----------------: | -------------------: |
| Vite                |             8.4.0 |                8.4.0 |
| Transformed modules |               126 |                  132 |
| HTML (gzip)         |           0.26 kB |              0.26 kB |
| CSS                 |           9.40 kB |             10.04 kB |
| CSS (gzip)          |           1.97 kB |              2.12 kB |
| JavaScript          |         281.76 kB |            285.60 kB |
| JavaScript (gzip)   |          88.45 kB |             89.32 kB |
| Build duration      |            513 ms |               473 ms |

HTML remains 0.39 kB before compression. The additional 0.87 kB
of rounded gzip JavaScript reflects the combined functional integration,
not the isolated cost of a module or a measured runtime performance
difference. Historical build comparisons remain in
[Technology Stack](docs/TECH_STACK.md).

The current implementation branch was synchronized and clean at
`4bf1b2a` before documentation changes. Final documentation formatting,
diff review, documentation commit and remote validation remain separate
closure responsibilities. Dependency counts and configuration are
unchanged; no fresh dependency audit was recorded in this validation.

These results represent the validated code reference before subsequent
documentation changes. Coverage and build measurements do not establish
complete functional correctness, security, accessibility conformance,
performance, production readiness, or automated browser E2E coverage.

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

User Registration real integration was performed during December 23–24,
2026, using the `backend-mvp-v0.1.2` executable JAR, the existing local
`metopa_test` database, temporary storage, loopback listeners, and Vite
development proxy.

Confirmed application behavior includes:

- Anonymous identity HTTP 401 and CSRF retrieval HTTP 200.
- Valid registration (HTTP 201), confirmation at login, and no automatic
  authentication.
- Explicit login and identity HTTP 200, followed by logout and anonymous
  identity HTTP 401.
- Required fields, invalid lengths, exact password confirmation, and focus
  feedback; 129 ASCII password characters rejected without truncation or
  mutation transmission.
- Duplicate username and email conflicts (HTTP 409), including normalized
  username conflict, generic feedback, and no automatic retry.
- Successful registration and login with 128 ASCII characters and 128
  multibyte characters (256 UTF-8 bytes); incorrect variants rejected.
- Exact leading and trailing password whitespace preserved; stripped
  variants rejected.
- Backend unavailability before CSRF retrieval: no registration POST,
  contextual feedback, cleared passwords, retained identification values,
  and a recovered form after explicit retry.
- Contextual session recovery following backend interruption and restoration.

The observed session cookie was HttpOnly and session rotation was verified.
The explicit SameSite attribute was absent in the inspected Set-Cookie
header during that historical exercise; the subsequent independent
backend correction was completed through PR #43 and verified in v0.1.3. These local browser observations do not establish a CSRF
bypass or external interception of credentials.

New live registration-page HTTP 400 and 403 failures and post-transmission
ambiguous failure scenarios were not independently induced in this exercise.
Their controlled test coverage is documented separately. Current manual data
and local accounts are not isolated deterministic E2E fixtures.

Protected Navigation real integration was performed during December 28–29,
2026, using the `backend-mvp-v0.1.4` executable JAR, existing
`metopa_test` database, separate temporary storage, loopback proxy,
and disposable regular and administrative test identities. Backend
JAR packaging succeeded; the 530 tests belong to the previously
validated backend reference and were not rerun by frontend packaging.

Confirmed application behavior includes:

- Frontend root HTTP 200, anonymous identity HTTP 401, CSRF HTTP 200.
- Public routes available without confirmed authentication.
- Anonymous direct access to all eight protected route families redirects
  to login.
- Restoration of eligible destinations, including search and fragment,
  after explicit login; account creation retains an eligible destination
  without automatic authentication.
- Regular-user denial and administrator access to the administrative
  route, with appropriate navigation links and reload persistence.
- Shared-session tab visibility revalidation after logout in another tab,
  removing protected content and redirecting to login.
- Actual administrative endpoint authorization through
  `GET /api/admin/moderation/reports?page=0&size=10`.

| Session             | Actual administrative HTTP result |
| ------------------- | --------------------------------: |
| Anonymous           |                               401 |
| Authenticated USER  |                               403 |
| Authenticated ADMIN |                               200 |

After regular-user denial, identity still returned HTTP 200.
Frontend access-denied presentation is separate from the actual
backend result and does not synthesize a response or terminate the
session.

A brief checking transition and duplicate anonymous identity requests
were observed during direct page navigation in development. The precise
cause was not isolated; subsequent in-app navigation was smooth without
new identity requests or repeated redirects. This does not establish
periodic polling, a redirect loop, or a production performance defect.
Unsafe return destinations are covered by controlled automated tests.
The real scenarios do not establish exhaustive resource authorization,
immediate role changes, session expiry timing or a production cookie
and transport policy.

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

The shared HTTP, CSRF, authentication API, provider, presentation,
registration API, form validation, registration page, route guards and
return navigation tests reuse the established CI configuration.

HTTP Client PR #9, Session Authentication PR #10, and User Registration
PR #11 completed required checks and their resulting main branch
validation successfully.

Required remote validation of the final `feature/protected-navigation`
revision remains pending until the documentation and pull request
closure responsibilities are completed.

### Editor Configuration

Shared VS Code settings and recommended extensions are maintained
in `.vscode/`.

The recommended extensions are ESLint, Prettier, and GitHub Actions.

Visual Studio Code is recommended but not mandatory.

## Backend Integration

The frontend and backend are maintained in independent repositories.

| Reference                          | Value                                                   |
| ---------------------------------- | ------------------------------------------------------- |
| Backend repository                 | [WardAndre/metopa](https://github.com/WardAndre/metopa) |
| Current backend integration tag    | `backend-mvp-v0.1.4`                                    |
| Reference commit                   | `fd21ac0`                                               |
| Backend validation baseline        | 530 passing tests                                       |
| Historical MVP tag                 | `backend-mvp-v0.1.0` — preserved                        |
| Historical security correction tag | `backend-mvp-v0.1.1` — preserved                        |
| Historical password correction tag | `backend-mvp-v0.1.2` — preserved                        |
| Historical SameSite correction tag | `backend-mvp-v0.1.3` — preserved                        |
| API prefix                         | `/api`                                                  |
| Authentication                     | HTTP session                                            |
| HTTP client                        | Native Fetch API                                        |
| Local integration                  | Vite development proxy                                  |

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

The following operations were exercised during initial and subsequent real
integration. The authentication and registration operations now have
permanent feature consumers:

| HTTP Operation                      | Responsibility                    | Frontend Integration                                                         |
| ----------------------------------- | --------------------------------- | ---------------------------------------------------------------------------- |
| `GET /api/works`                    | Public discovery.                 | HTTP connectivity verified; discovery screen planned.                        |
| `GET /api/auth/csrf`                | CSRF token retrieval.             | Shared CSRF helper implemented and validated.                                |
| `POST /api/users`                   | Account registration.             | Functional registration implemented, validated and integrated.               |
| `POST /api/auth/login`              | Session authentication.           | Functional login implemented and validated.                                  |
| `GET /api/auth/me`                  | Current authenticated identity.   | Identity and effective roles, initialization, confirmation and revalidation. |
| `POST /api/auth/logout`             | Session termination.              | Functional logout implemented and validated.                                 |
| `GET /api/admin/moderation/reports` | Administrative report collection. | Real authorization 401/403/200 verified; feature consumer planned for M09.   |

The shared HTTP client accepts caller-provided CSRF headers but does not
independently retrieve, refresh, or persist tokens. Session-specific
coordination is implemented by the shared CSRF helper, authentication
API, and application-level provider. Registration uses the same CSRF
helper through the registration API and owns submission coordination
within the page.

Applicable session and registration operations were validated against
their corresponding corrected backend references through the actual
frontend application.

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

The corrected reference was used by the integrated Session Authentication
branch. Subsequent registration validation against `backend-mvp-v0.1.2`
continues to consume the preserved security response contract.

The effective administrative identity representation was later extended
in v0.1.4; the original corrected security status contract remains
preserved. Exhaustive CSRF lifecycle validation and production cookie
policies remain separate verification and deployment responsibilities.

### Backend Password Encoding Correction

During User Registration contract verification, the inspected backend
validation policy permitted nonblank passwords of 12–128 UTF-16 code
units, but the existing BCrypt encoder rejected passwords exceeding
72 UTF-8 bytes. Controlled evaluation reproduced this incompatibility
for ASCII and multibyte inputs.

Frontend registration implementation was paused rather than introducing
a frontend-specific byte limit that would narrow the accepted contract.
The independent backend branch `fix/password-encoding` was integrated
on December 22, 2026, through
[Backend Pull Request #42](https://github.com/WardAndre/metopa/pull/42),
with merge commit `61c312a` and published tag `backend-mvp-v0.1.2`.

The backend now uses DelegatingPasswordEncoder with Argon2id as the
default for new passwords and retains BCrypt verification for existing
credentials. The backend-only Bouncy Castle dependency
`bcprov-jdk18on:1.87` supports this correction. No migrations, forced
password resets, destructive updates, or automatic upgrades of legacy
hashes were introduced.

The public registration contract remains unchanged:

- POST `/api/users` accepts JSON with username, email, displayName, and password.
- Registration requires valid CSRF information and the associated session
  cookie, but not prior authentication.
- Successful creation returns HTTP 201 and a UUID in the `id` field.
- HTTP 400 indicates invalid data, HTTP 403 indicates a rejected request
  such as invalid CSRF, and HTTP 409 indicates a generic account conflict.
- A new account receives the regular USER role; the client does not choose
  or assign authorization claims.
- Passwords are preserved exactly, with no BCrypt byte limit, trim,
  normalization, or extra complexity rule imposed by the frontend.

The backend correction added 18 tests, increasing the suite from 504
to 522 passing tests, with zero failures, errors, or skipped tests.
Pre-merge and post-merge CI and actual JAR validation succeeded.
Operational validation confirmed 128-character ASCII and multibyte
passwords, rejection of incorrect credentials differing after the
72-byte boundary, correct login and session identity, legacy BCrypt
verification without hash modification, and correct HTTP 401 and 403
behavior.

Both preceding tags remain unchanged. Registration resumed against
the updated published reference without adding frontend dependencies
or modifying the public request and response schema.

### Backend Session Cookie Hardening

During User Registration and authentication browser validation, the
session cookie was observed without an explicit SameSite attribute in
the Set-Cookie response. HttpOnly and session rotation were verified.
This is a configuration hardening finding, not a demonstrated CSRF
bypass or session compromise.

The independent backend branch `fix/session-cookie-samesite` was
integrated on December 26, 2026, through
[Backend Pull Request #43](https://github.com/WardAndre/metopa/pull/43),
with merge commit `0f14fdfb5982feb7699fe1228b4c701c9e34163a`
and published tag `backend-mvp-v0.1.3`.

The backend uses the native configuration property:

```properties
server.servlet.session.cookie.same-site=lax
```

The test configuration was relocated to
`src/test/resources/config/application.properties`, and two new real
HTTP integration tests were added. All 524 backend tests passed with
zero failures, errors or skipped tests. Required pre-merge and
post-merge CI and executable JAR validation passed. Actual headers
confirmed SameSite=Lax; HttpOnly, session rotation, authentication,
authorization, CSRF and logout behavior were preserved. No dependency,
migration, HTTP contract change or frontend source change was required.

The browser manages the backend-issued session cookie. Frontend code
must not rewrite it, persist authentication credentials, or replace
server-side protection. Login and registration credentials are visible
in the submitting browser's own developer tools by design; that alone
does not demonstrate external exposure. Production requires HTTPS,
an appropriate Secure cookie policy, and separate deployment security
validation. The local HTTP loopback environment is not a production
security configuration.

### Backend Effective Current User Roles

Protected Navigation contract verification established that the v0.1.3
current-user response contained only the username. The frontend needed
the backend-confirmed effective roles to present appropriate
administrative navigation without inventing privileges.

The independent backend branch `feature/current-user-roles` was
integrated on December 27, 2026, through
[Backend Pull Request #44](https://github.com/WardAndre/metopa/pull/44),
with merge commit `fd21ac09269271a8c7d859e2c9ba340e94405d3f`
and published tag `backend-mvp-v0.1.4`.

GET /api/auth/me returns HTTP 200 for confirmed authentication, for example:

```json
{
  "username": "reader",
  "roles": ["USER"]
}
```

```json
{
  "username": "moderator",
  "roles": ["USER", "ADMIN"]
}
```

The roles are derived from effective Spring Security authorities,
not inferred from the username or assigned by the frontend. The backend
exposes a non-null array, deterministic USER then ADMIN ordering,
without duplicates or unknown authorities; it does not infer absent
roles. Unauthenticated identity still returns HTTP 401.

All 530 backend tests passed, with no failures, errors or skipped
tests. Required pre-merge and post-merge CI and actual JAR validation
passed. Regular-user administrative access returned HTTP 403;
administrator access returned HTTP 200; the regular user's session
remained authenticated following denial. Existing authentication,
session rotation, SameSite=Lax, HttpOnly, CSRF, and logout were
preserved. No new backend dependency or migration was required.
Protected Navigation resumed against the verified v0.1.4 reference,
validating the effective identity array within the existing frontend
API and context.

The current frontend reference does not independently enforce backend
authorization or implement the planned functional moderation report interface. Detailed contract and validation information
remain in [API Integration](docs/API_INTEGRATION.md) and
[Frontend MVP Roadmap](docs/ROADMAP.md).

### Integration References

- [Original Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Historical Security Correction Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.1).
- [Historical Password Encoding Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.2).
- [Historical SameSite Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.3).
- [Current Backend Integration Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.4).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/API.md).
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
| `feature/session-authentication` | Completed and integrated — PR #10                                   |
| `feature/user-registration`      | Completed and integrated — PR #11                                   |
| `feature/protected-navigation`   | Implementation and local validation complete; documentation closure |
| `ci/e2e-foundation`              | Planned                                                             |

The independent backend security response correction was completed after
HTTP Client integration and before Session Authentication implementation.
The password encoding correction was completed during registration
contract verification and before registration implementation resumed.
Explicit SameSite policy was completed after registration integration;
the effective-role extension was implemented during Protected Navigation
contract verification.

M01 and M02 are formally complete. Eleven of the 36 fixed planned
frontend branches through M09 are integrated (approximately 30.6%).
Three of the five M03 branches are integrated. Protected Navigation
is not counted as completed until protected integration and post-merge
validation have been confirmed. Candidate M10 stabilization branches
remain conditional and excluded from this inventory.

Branch and milestone counts describe organizational progress rather than
equivalent units of implementation effort or functional completion.
The four completed independent backend changes are not additional
frontend branches.

### Next Development Activities

Complete the current Protected Navigation documentation closure,
applicable final local checks, documentation commit and push, pull
request review, and required remote validation. Integrate the branch
through the protected workflow, synchronize local main, and review
post-merge CI.

The next planned frontend branch, after successful integration of
`feature/protected-navigation`, is `ci/e2e-foundation`.

Its responsibilities include:

1. Reviewing Playwright and browser/runtime compatibility for the
   existing development environment and preferred Linux CI execution.
2. Pinning a verified compatible backend revision; v0.1.4 is the current
   integration reference.
3. Establishing controlled accounts, isolated PostgreSQL and file storage
   resources, and frontend/backend readiness checks.
4. Implementing initial automated browser registration, authentication,
   protected navigation and applicable role-access boundary scenarios.
5. Integrating browser-based validation with CI and reviewing outstanding
   applicable CSRF and session expiry verification boundaries.
6. Completing the E2E branch's validation, documentation and protected
   integration, then formally reviewing the M03 completion criteria.

Playwright is not installed and a dependency version is not yet established.
The manual browser observations and current 546 Vitest tests do not
replace automated E2E tests.

The approved MVP scope and planned frontend branch inventory remain
unchanged. M03 remains in progress until all applicable milestone
completion criteria have been satisfied. M04 — Public Discovery follows
formal M03 completion.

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

| Release Reference                    | Tag                   | Status                                     |
| ------------------------------------ | --------------------- | ------------------------------------------ |
| Backend MVP                          | `backend-mvp-v0.1.0`  | Created — historical reference             |
| Backend Security Response Correction | `backend-mvp-v0.1.1`  | Created — historical integration reference |
| Backend Password Encoding Correction | `backend-mvp-v0.1.2`  | Created — historical integration reference |
| Backend Session Cookie Hardening     | `backend-mvp-v0.1.3`  | Created — historical integration reference |
| Backend Effective Current User Roles | `backend-mvp-v0.1.4`  | Created — current integration reference    |
| Frontend MVP                         | `frontend-mvp-v0.1.0` | Planned                                    |

The original backend MVP tag remains preserved at `4bfc47e`.
The security response correction was published on December 15, 2026,
at `2c9134e`; the password encoding correction was published on
December 22 at `61c312a`. The SameSite correction was published on
December 26 at `0f14fdf`, and effective current-user roles on
December 27 at `fd21ac0`. All previous backend tags remain preserved.

The integrated frontend branch references and current Protected Navigation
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
