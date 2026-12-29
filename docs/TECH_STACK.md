# Frontend Technology Stack

## 1. Purpose and Technology Principles

This document defines the technology stack, development environment, dependency
management strategy, technical decisions, and production build baselines for
the Metopa frontend MVP.

The selected technologies prioritize simplicity, maintainability, testability,
accessibility, and independent frontend evolution.

Technology selection follows these principles:

- Prefer established technologies with active ecosystems.
- Prefer native browser capabilities when sufficient.
- Minimize unnecessary production dependencies.
- Avoid premature architectural complexity.
- Maintain independent frontend and backend applications.
- Support incremental development and reproducible builds.
- Evaluate runtime compatibility, maintenance, and security implications.
- Avoid mandatory paid services during MVP development.
- Introduce technologies only when justified by actual requirements.
- Preserve the ability to evolve the development environment.

This document is the primary reference for technology versions, dependency
decisions, development tooling, compatibility considerations, and production
bundle measurements.

Detailed architectural responsibilities, HTTP contracts, test scenarios,
validation evidence, and implementation planning remain in their corresponding
documents.

Related documentation:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

### 1.1. Current Implementation Status

M01 — Technical Foundation was completed on December 3, 2026.

M02 — Visual Foundation and Navigation was completed on December 9, 2026.

Development is currently progressing through M03 — HTTP and Authentication.

| Development Branch               | Status                                                               |
| -------------------------------- | -------------------------------------------------------------------- |
| `feature/application-shell`      | Completed and integrated — PR #6                                     |
| `feature/design-tokens`          | Completed and integrated — PR #7                                     |
| `feature/shared-ui`              | Completed and integrated — PR #8                                     |
| `feature/http-client`            | Completed and integrated — PR #9                                     |
| `feature/session-authentication` | Completed and integrated — PR #10                                    |
| `feature/user-registration`      | Completed and integrated — PR #11                                    |
| `feature/protected-navigation`   | Implementation and local validation completed; documentation closure |

| Implementation         | Pull Request | Merge Commit |
| ---------------------- | ------------ | ------------ |
| Application Shell      | #6           | `3fa7fa5`    |
| Design Tokens          | #7           | `f8ee835`    |
| Shared UI              | #8           | `a76394f`    |
| HTTP Client            | #9           | `28a8fba`    |
| Session Authentication | #10          | `492103f`    |
| User Registration      | #11          | `04a9398`    |

Design Tokens, Shared UI, and HTTP Client were integrated on December 8,
9, and 12, 2026, respectively. Required pull request validation and
post-merge continuous integration completed successfully for these
integrated branches. Session Authentication was subsequently integrated
through PR #10 at `492103f`, with successful pre-merge and post-merge
validation.

The historical validated Session Authentication code reference is:

```text
078cd5e feat: revalidate authenticated sessions on tab visibility changes
```

The historical validated User Registration code reference is:

```text
f9941f8 feat: integrate registration routing and login navigation
```

User Registration was integrated through PR #11 at `04a9398`, including
documentation commit `c52790f`, with successful required checks and
post-merge CI. The current Protected Navigation branch is based on that
merge reference. Its validated implementation reference is:

```text
4bf1b2a feat: implement role-based administrative route protection and navigation
```

The four implementation increments were committed and pushed; the branch
is undergoing documentation closure before protected integration.

The current technology foundation includes:

- React and React DOM, TypeScript, Vite, and declarative React Router.
- Native CSS and CSS Modules, with thirty-three shared design tokens.
- Native light and dark color-scheme resolution, React-based theme
  management, and browser-local theme preference persistence.
- Three shared application layouts and six general-purpose shared UI components.
- Native accessible form controls and reduced-motion-aware loading feedback.
- Native Fetch-based HTTP communication and structured error representations.
- JSON, form-encoded, and multipart request support and native cancellation.
- Vite development API proxy and real backend connectivity.
- Shared CSRF header retrieval and runtime validation.
- Feature-owned authentication API operations and typed React authentication context.
- Application-level AuthProvider with initialization, login, logout, explicit
  revalidation, operation coordination, and visibility-based revalidation.
- A functional login page and authentication controls integrated into the
  Main and Management layouts.
- Browser-managed backend session cookies, without frontend credential persistence.
- Feature-owned registration API, runtime account identifier validation,
  and pure registration form validation.
- Functional registration page using native shared form controls, local
  operation state, AbortController, and explicit navigation to login.
- Runtime validation of effective current user roles, using the existing session context.
- Authentication-required routes and explicit role-gated administration.
- Internal return destinations validated against the protected-route allowlist,
  preserving pathname, search and fragment across login and registration.
- Role-aware navigation and contextual access-denied, loading and recovery states.
- Automated component, provider, layout, routing, authentication,
  registration, return navigation, validation, and HTTP tests.
- Independent frontend continuous integration.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations introduce no additional production or development dependencies.

The HTTP Client implementation introduced the development API proxy in
the existing Vite configuration. Session Authentication, User
Registration, and Protected Navigation preserve that configuration, the shared HTTP client,
the package manifest, lockfile, npm scripts, test and coverage
configuration, and CI workflow.

Application composition, guest-oriented routes, and layout presentation
were incrementally extended to integrate authentication, registration,
and protected navigation.

Initial real backend integration on December 10–11, 2026, identified a
backend security response inconsistency involving HTTP 401 and HTTP 403.
The independent backend correction was integrated on December 15 through
PR #41 and published as `backend-mvp-v0.1.1`.

Session Authentication was validated with that corrected backend reference
through the packaged JAR, real browser requests, and consolidated
automated frontend validation on December 20, 2026.

Registration contract verification subsequently identified a backend
password policy and encoder mismatch. The independent backend
`fix/password-encoding` correction was integrated on December 22, 2026,
through PR #42 at `61c312a` and published as `backend-mvp-v0.1.2`.
Registration uses that verified baseline. The backend adopts Argon2id
for new passwords while retaining BCrypt verification of legacy hashes.
No new frontend dependency, password transformation, or runtime migration
was required.

After registration integration, backend PR #43 at `0f14fdf` established
explicit SameSite=Lax for the existing session cookie and published
`backend-mvp-v0.1.3` on December 26, 2026. Protected Navigation contract
verification then identified the absence of role information in the
current-user response. Backend PR #44 independently introduced effective
roles in `GET /api/auth/me`, publishing `backend-mvp-v0.1.4` at
`fd21ac0` on December 27, 2026. The frontend resumed development
against that verified reference. Both backend changes preserve the
existing session and CSRF model.

The current suite contains 546 passing automated tests across 31 test files,
compared with 381 tests across 27 files at the integrated User Registration
baseline, 267 across 24 at Session Authentication, and 146 across 16 at
HTTP Client. Consolidated protected navigation validation passed on
December 29, 2026, after operational integration on December 28–29.
Detailed evidence and limitations remain in [Testing Strategy](./TESTING.md).

Protected navigation and administrative navigation are implemented and
validated within the current route inventory. Resource-specific functional
interfaces, further backend operations, and automated browser-based
end-to-end testing remain planned. Backend authorization remains
authoritative; frontend role checks do not grant access to resources.

Protected Navigation documentation closure, final formatting and diff
review, documentation commit and push, pull request integration,
and post-merge validation remain pending.

## 2. System Context and Rendering Strategy

### 2.1. Independent Repositories

Metopa follows a polyrepo approach.

| Repository                  | Responsibility                 |
| --------------------------- | ------------------------------ |
| `WardAndre/metopa`          | Backend and business services. |
| `WardAndre/metopa-frontend` | Web frontend.                  |

The applications maintain independent source code, dependency management,
builds, automated validation, continuous integration, versioning, and releases.

Their integration boundary is the REST API.

A monorepo, Git submodules, and shared build orchestration are not required.

The implemented Vite development proxy does not alter this repository
organization.

It provides local HTTP connectivity rather than introducing a shared
application runtime or additional backend service.

### 2.2. Backend Reference

The current frontend integration reference is the corrected backend MVP.

| Reference            | Value                                             |
| -------------------- | ------------------------------------------------- |
| Repository           | `WardAndre/metopa`                                |
| Tag                  | `backend-mvp-v0.1.4`                              |
| Commit               | `fd21ac0`                                         |
| Backend pull request | #44                                               |
| Integration date     | December 27, 2026                                 |
| Backend tests        | 530 passed; no failures, errors, or skipped tests |

Backend technology baseline:

| Technology      | Version |
| --------------- | ------- |
| Java            | 25 LTS  |
| Spring Boot     | 4.1.1   |
| Spring Modulith | 2.1.1   |
| PostgreSQL      | 18.6    |
| Maven           | 3.9.16  |

References:

- [Backend Repository](https://github.com/WardAndre/metopa).
- [Original Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Session Authentication Backend Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.1).
- [User Registration Backend Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.2).
- [Explicit SameSite Backend Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.3).
- [Current Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.4).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/API.md).

The backend remains authoritative for business rules, authentication,
authorization, persistence, publication, moderation, and storage management.

The frontend must not access PostgreSQL or backend file storage directly.

The Application Shell, Design Tokens, and Shared UI implementations required
no changes to the initial backend reference. Initial shared HTTP connectivity
was successfully exercised against `4bfc47e` (`backend-mvp-v0.1.0`).
A development account was created through the existing API, representing a
local database change rather than a technology or source code change.

The independently integrated `fix/security-error-responses` branch corrected
the security status representation while preserving session authentication,
CSRF protection, and existing authorization requirements.

The backend correction was validated with 504 passing automated tests,
successful pre-merge and post-merge CI, and real HTTP requests to the
packaged JAR. The original MVP tag remains unchanged.

Session Authentication subsequently used backend commit
`2c9134eda8ed9c37f007ae32a0af984dcb7648db`, verified against the corrected
tag, without requiring additional backend source, dependency, or versioned
configuration changes. Local integration used the existing test database,
temporary backend storage, and a test account.

The backend password encoder correction subsequently adopted Argon2id
through DelegatingPasswordEncoder and added the backend-only dependency
`org.bouncycastle:bcprov-jdk18on:1.87`. BCrypt verification remains
available for existing credentials. The backend's public registration
contract and persistence schema remain unchanged.

User Registration used backend commit
`61c312a15fb705f4f146350e146e3a85676cfe9b`, verified against the
published `backend-mvp-v0.1.2` tag. The independent backend correction
passed 522 automated tests, successful pre-merge and post-merge CI, and
real JAR validation. The previous two backend tags remain preserved.

The frontend's dependency inventory is independent of backend
dependencies, including Bouncy Castle and the password encoder.
The backend correction is described in Section 6.7.

The independent SameSite correction and current-user roles extension
were implemented without new backend dependencies or database migrations.

| Backend tag          | Merge commit | PR  | Validated backend tests | Integration responsibility   |
| -------------------- | ------------ | --- | ----------------------- | ---------------------------- |
| `backend-mvp-v0.1.0` | `4bfc47e`    | —   | 495                     | Original backend MVP         |
| `backend-mvp-v0.1.1` | `2c9134e`    | #41 | 504                     | Security response semantics  |
| `backend-mvp-v0.1.2` | `61c312a`    | #42 | 522                     | Argon2id password encoding   |
| `backend-mvp-v0.1.3` | `0f14fdf`    | #43 | 524                     | Explicit SameSite=Lax        |
| `backend-mvp-v0.1.4` | `fd21ac0`    | #44 | 530                     | Effective current user roles |

Protected Navigation uses backend commit
`fd21ac09269271a8c7d859e2c9ba340e94405d3f`, verified against the
published v0.1.4 tag. Backend PR #43 and PR #44 passed their own
pre-merge and post-merge CI and executable JAR validation. All prior
tags remain preserved. The 530 tests describe the established backend
baseline, not a new backend suite execution during frontend integration.
See Sections 6.8 and 6.9 for the technical changes.

New backend integration references should only be established after the
corresponding changes have been implemented, reviewed, and validated.
Detailed contracts remain in [API Integration](./API_INTEGRATION.md).

### 2.3. Client-Side Rendering

The frontend is implemented as a client-side rendered single-page application
(SPA) using React, TypeScript, and Vite.

This approach provides:

- A straightforward application architecture.
- Independent frontend builds and releases.
- A clear frontend and backend boundary.
- Reduced initial infrastructure complexity.
- Static production asset generation.
- Support for the planned interactive user journeys.

React Router provides declarative client-side navigation.

The current application establishes all thirteen planned MVP URL patterns
and a wildcard fallback. The login and registration routes now render
functional guest-oriented pages. The remaining resource-specific
interfaces retain their existing placeholder scope.

The Shared UI and HTTP Client implementations introduce no permanent
routes or changes to the rendering architecture.

The HTTP client is independent of React rendering and does not require
an additional transport provider. Session Authentication introduces an
application-level AuthProvider for session orchestration, without changing
the SPA rendering strategy.

User Registration adds a route-owned account creation operation and
local form state rather than another application-wide provider.
It does not alter the SPA rendering strategy.

Protected Navigation composes authentication and role guards with the
existing declarative route tree and layouts. It changes access
conditions, not the thirteen planned route patterns or wildcard
fallback, and introduces neither server-side rendering nor a new
application runtime.

Server-Side Rendering (SSR) is not included in the initial MVP.

SSR or static generation may be reconsidered if future requirements establish
a need for improved search engine indexing, server-rendered metadata,
different initial rendering characteristics, or server-side content
generation.

Client-side rendering does not eliminate application security risks.

The current browser-based document title implementation does not provide
server-rendered metadata or establish search engine indexing capabilities.

### 2.4. Production Architecture

Vite generates static production assets in `dist/`.

The built React application does not require a dedicated Node.js application
server to execute in the user's browser.

The preferred initial production architecture uses static frontend assets
and backend API routing under the same public origin where practical.

```mermaid
flowchart TD
    Browser["Browser"] --> Origin["Public HTTPS Origin"]
    Origin --> Static["Static Frontend Assets"]
    Origin --> API["Metopa REST API"]
    API --> Database[("PostgreSQL")]
    API --> Storage["Backend File Storage"]
```

A future hosting environment must support:

- Static asset delivery.
- HTTPS.
- Appropriate security headers.
- Client-side routing fallback.
- Backend API connectivity.
- Correct session and cookie handling.
- Preservation of backend HTTP response semantics.

The SPA fallback must not intercept backend API routes or incorrectly
replace backend error responses with frontend HTML.

The client-side unknown route representation does not independently produce
an HTTP 404 status from the hosting server.

The Vite development API proxy is not the production integration mechanism.

Production hosting must supply the appropriate routing and same-origin
integration independently of the development server.

The production hosting provider, reverse proxy configuration, deployment
infrastructure, and production session cookie policies remain undefined.

The current implementation requires no dedicated frontend application
server, backend-for-frontend service, frontend database, external
authentication service, distributed frontend cache, image transformation
service, separate search engine, or mandatory paid cloud service.

## 3. Technology and Version Baseline

The following versions represent the recorded project baseline rather than
the latest versions available upstream.

React Router was the only additional direct production dependency introduced
during Application Shell development.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations preserve the established dependency and development tooling baseline.

No runtime migration, package version update, or additional dependency
was required for these implementations.

### 3.1. Runtime and Application Technologies

| Technology        | Version | Responsibility                     |
| ----------------- | ------- | ---------------------------------- |
| Node.js           | 22.23.5 | Development and build runtime.     |
| npm               | 10.9.9  | Package management.                |
| React             | 19.3.1  | Component-based user interface.    |
| React DOM         | 19.3.1  | Browser rendering integration.     |
| React Router      | 8.5.3   | Client-side routing.               |
| TypeScript        | 6.0.3   | Static typing and type validation. |
| Vite              | 8.4.0   | Development server and builds.     |
| Vite React Plugin | 6.3.0   | React integration with Vite.       |

The Vite React Plugin is provided by `@vitejs/plugin-react`.

The shared HTTP client uses native platform APIs rather than an additional
application runtime or installed HTTP library.

### 3.2. Type Definitions

| Package            | Recorded Version |
| ------------------ | ---------------- |
| `@types/node`      | 22.20.7          |
| `@types/react`     | 19.3.3           |
| `@types/react-dom` | 19.3.0           |

React Router provides its own TypeScript declarations.

A separate React Router type definition package is not required.

The shared UI components reuse the established React and native HTML
property type definitions.

The shared HTTP infrastructure uses native web platform types, including
`RequestInit`, `Response`, `Headers`, and `AbortSignal`.

No additional HTTP-specific or component-specific type definition package
is required.

### 3.3. Code Quality Tools

| Package                       | Recorded Version |
| ----------------------------- | ---------------- |
| `eslint`                      | 10.16.0          |
| `@eslint/js`                  | 10.0.1           |
| `typescript-eslint`           | 8.74.0           |
| `eslint-plugin-react-hooks`   | 7.1.1            |
| `eslint-plugin-react-refresh` | 0.5.8            |
| `eslint-config-prettier`      | 10.1.9           |
| `prettier`                    | 3.10.1           |
| `globals`                     | 17.14.0          |

The HTTP Client implementation preserves the existing code quality
configuration.

### 3.4. Automated Testing Tools

| Package                       | Recorded Version |
| ----------------------------- | ---------------- |
| `vitest`                      | 5.1.2            |
| `@vitest/coverage-v8`         | 5.1.2            |
| `@testing-library/react`      | 16.3.3           |
| `@testing-library/dom`        | 10.4.2           |
| `@testing-library/jest-dom`   | 8.0.0            |
| `@testing-library/user-event` | 14.6.13          |
| `jsdom`                       | 31.0.1           |

Playwright is selected for future browser-based end-to-end testing but is
not currently installed.

Its version will be selected and validated during implementation.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations use the existing automated testing packages without introducing additional
testing dependencies.

Vitest provides the mocking and assertion capabilities required by the
shared HTTP tests.

### 3.5. Production Dependency Declarations

The established production dependency declarations are:

```json
{
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-router": "8.5.3"
  }
}
```

React and React DOM retain their existing version range declarations.

React Router uses an exact version declaration.

The application imports directly from `react-router`.

No separate `react-router-dom` dependency is required.

The initial shared UI components are application-owned React components
rather than an externally installed component library.

The shared HTTP client is application-owned TypeScript infrastructure
using the native Fetch API.

Neither implementation introduces additional direct production dependencies.

### 3.6. Direct Dependency Inventory

The direct dependency inventory was verified against `package.json` on
December 7, 2026.

| Dependency Category       | Count |
| ------------------------- | ----: |
| Production dependencies   |     3 |
| Development dependencies  |    21 |
| Total direct dependencies |    24 |

The development dependencies are organized into the following categories:

| Category                     | Count |
| ---------------------------- | ----: |
| TypeScript and build tooling |     3 |
| Type definitions             |     3 |
| Code quality and formatting  |     8 |
| Automated testing            |     7 |
| Total                        |    21 |

All packages listed in Sections 3.1 through 3.4, excluding Node.js and npm,
correspond to direct dependency declarations in the package manifest.

The authoritative sources are:

- `package.json` for direct dependency declarations.
- `package-lock.json` for the resolved dependency tree.
- `npm ls --depth=0` for the installed top-level dependency inventory.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations introduce no dependency additions, removals, or version updates.

The recorded direct dependency inventory therefore remains applicable
to the current implementation.

The previously documented count of nineteen development dependencies was
incorrect and has been reconciled with the actual package manifest.

The direct dependency count does not represent the total number of
transitive packages in the resolved dependency tree.

The recorded inventory remains unchanged. A separate dependency audit
on December 12, 2026, reported zero known vulnerabilities. The consolidated
Session Authentication, User Registration, and Protected Navigation validation did not establish
a new dependency inventory or vulnerability audit result.

### 3.7. Implemented and Planned Platform Capabilities

| Technology or Capability        | Responsibility                                                   | Status                         |
| ------------------------------- | ---------------------------------------------------------------- | ------------------------------ |
| Fetch API                       | Backend HTTP communication.                                      | Implemented and validated      |
| Headers                         | HTTP and dynamic CSRF header construction.                       | Implemented and validated      |
| URL                             | Relative API path normalization.                                 | Implemented and validated      |
| URLSearchParams                 | Form-encoded requests.                                           | Implemented and validated      |
| JSON serialization              | Structured request bodies.                                       | Implemented and validated      |
| FormData                        | Multipart request bodies.                                        | Automated preservation tested  |
| AbortController                 | Request cancellation.                                            | Validated in tests and browser |
| Vite development proxy          | Local backend API integration.                                   | Implemented and validated      |
| Browser session cookies         | Existing backend authentication.                                 | Manually validated             |
| React Context and Hooks         | Shared session and operation state.                              | Implemented and validated      |
| CSRF lifecycle                  | Fresh token retrieval before registration and session mutations. | Implemented and validated      |
| Page Visibility API             | Authenticated-session revalidation.                              | Implemented and validated      |
| Authentication presentation     | Login, logout, identity, recovery.                               | Implemented and validated      |
| Account registration            | Native form, feature API, and local operation coordination.      | Implemented and validated      |
| Registration validation         | Pure TypeScript field and confirmation validation.               | Implemented and validated      |
| Registration confirmation       | Non-sensitive router state; explicit login.                      | Implemented and validated      |
| Explicit SameSite cookie policy | Independent backend configuration and real header validation.    | Integrated — backend v0.1.3    |
| Effective identity roles        | Runtime-validated USER and ADMIN values from current identity.   | Implemented and validated      |
| Protected navigation            | Session-aware route access and explicit recovery.                | Implemented and validated      |
| Safe return navigation          | Validated internal destinations in transient router state.       | Implemented and validated      |
| Administrative navigation       | Role-aware links, guards and access-denied feedback.             | Implemented and validated      |
| Playwright                      | Browser-based E2E testing.                                       | Planned; not installed         |

Fetch, Headers, URL, URLSearchParams, FormData, AbortController, the Page
Visibility API, and browser session handling are native platform
capabilities rather than additional npm dependencies.

Native multipart support does not establish successful real file uploads.
Session lifecycle and protected navigation validation do not establish
exhaustive CSRF behavior, authorization for every backend resource, or
production cookie policy. Registration and Protected Navigation
have been locally and operationally validated. Initial automated browser
E2E infrastructure remains a subsequent M03 responsibility.

## 4. Application Technology Decisions

### 4.1. React and React DOM

React is the selected user interface library.

The application uses functional components, composition, React Hooks,
explicit data flow, and semantic HTML.

React Strict Mode remains enabled.

Class components and additional React abstraction layers are not required
for the initial MVP.

The application-level ThemeProvider remains independent of individual route
and layout lifecycles.

Current React Hook responsibilities include:

| Hook                   | Responsibility                                                                        |
| ---------------------- | ------------------------------------------------------------------------------------- |
| `useState`             | Local, theme, authentication, and operation state.                                    |
| `useContext`           | Shared theme and authentication context consumption.                                  |
| `useEffect`            | Titles, focus, persistence, session initialization and visibility lifecycle.          |
| `useLayoutEffect`      | Effective document theme synchronization.                                             |
| `useRef`               | Previous pathname, current session snapshot, mounted and active operation references. |
| `useCallback`          | Stable authentication lifecycle callbacks.                                            |
| `useSyncExternalStore` | Browser system theme subscription.                                                    |
| `useId`                | Accessible form control identifiers.                                                  |

The ThemeProvider demonstrates that React's existing state and lifecycle
capabilities are sufficient for the current shared theme responsibilities.

The shared Input and Select components use `useId()` to establish
identifiers when consumers do not provide explicit identifiers.

These identifiers support label, description, and error associations.

Explicit consumer-provided control identifiers remain supported.

The initial Shared UI implementation uses ordinary React composition
and native HTML semantics.

ErrorState and EmptyState compose the existing Button component.

The components do not require an additional provider, component registry,
external state store, or specialized React abstraction.

General-purpose shared UI components resolve their visual theme through
CSS rather than directly consuming the application theme context.

The shared HTTP client does not depend on React, React Hooks, React Context,
application providers, or rendering lifecycle behavior.

AuthProvider uses React Hooks and a feature-owned context for session
orchestration. An AbortController and operation references coordinate
cancellation and prevent obsolete completions from replacing current state,
including when React Strict Mode repeats effect setup and cleanup.

The application composition is ThemeProvider, AuthProvider, BrowserRouter,
and AppRouter. Theme and session responsibilities remain independent, and
the authentication provider is not recreated during ordinary route changes.

RegistrationPage uses React local state for form values, field errors,
submission feedback, and loading state. A useRef-held AbortController
coordinates the active request and prevents duplicate invocation and
obsolete results. Native element refs support form focus. The
page uses the established session context for guest-oriented
presentation and session recovery, but it does not introduce a
registration operation into AuthProvider.

The pure registration validator and API operations remain independent
of React. No external form hook, global mutation store, or new
component runtime is required.

Protected Navigation reuses the same context and hooks. The route guards
consume the shared session state, use declarative nested route outlets,
and coordinate focus when protected content becomes available. The
role-aware layouts derive navigation visibility from confirmed identity
rather than maintaining a separate authority state.

No global HTTP provider is required.

Detailed component composition, provider lifecycle, and dependency
boundaries are maintained in the
[Frontend Architecture](./ARCHITECTURE.md).

### 4.2. TypeScript

TypeScript provides static typing for component properties, state, supported
domain values, HTTP request options, error representations, and future
feature-specific backend request and response contracts.

Strict TypeScript validation should remain enabled.

Unnecessary use of `any` should be avoided.

TypeScript declarations do not establish runtime validity of external data.

Browser storage values and backend responses must be validated where
required by their corresponding contracts.

The theme implementation distinguishes:

```ts
type ThemePreference = 'system' | 'light' | 'dark'

type ResolvedTheme = 'light' | 'dark'
```

Persisted preferences are validated before use.

No external schema-validation library is required for this limited contract.

#### Shared UI Type Contracts

The initial Shared UI implementation uses explicit component property
contracts.

Button, Input, and Select reuse relevant native React HTML property types
rather than manually redefining the complete native element interfaces.

The component contracts supplement native properties with focused
presentation responsibilities, including:

- Button variants and loading feedback.
- Visible form control labels.
- Field descriptions and error messages.
- LoadingIndicator messages.
- Interface state titles and messages.
- Optional contextual actions.

Input and Select preserve relevant native control properties, references,
and accessibility attributes.

Interface state actions group their label and callback into a coherent
typed property.

Detailed component property contracts remain in the
[Design System](./DESIGN_SYSTEM.md).

#### Shared HTTP Type Contracts

The shared HTTP implementation extends the native Fetch request
configuration with an explicit JSON convenience property.

```ts
type HttpRequestOptions = Omit<RequestInit, 'credentials' | 'redirect'> & {
  json?: unknown
}
```

The shared client controls credential and redirect behavior.

Other supported native request options remain available to consumers.

The shared implementation exposes three response contracts:

| Function        | Return Type         |
| --------------- | ------------------- |
| `httpRequest()` | `Promise<Response>` |
| `httpJson<T>()` | `Promise<T>`        |
| `httpVoid()`    | `Promise<void>`     |

The generic JSON response contract provides compile-time type information.

It does not independently verify that parsed JSON conforms to the supplied
TypeScript type.

The shared error module performs limited runtime validation of recognized
Problem Details fields.

It does not provide general-purpose runtime schema validation.

The authentication API and shared CSRF helper consume JSON as `unknown`
and validate the required fields at runtime before returning typed values.
The current identity contract uses `CurrentUser` with a nonblank
username and a required effective-role array. `UserRole` represents the
public values USER and ADMIN. The feature validates the array and its
entries at runtime, rejects duplicate or unknown roles, and accepts an
empty array without granting privileges. It neither infers USER from ADMIN
nor requires a frontend ordering of the array. Malformed identity data
is not authenticated identity. CSRF retrieval validates nonblank header
and token strings and native header construction.
TypeScript alone does not establish authenticity or authorization.

Authentication state uses a discriminated union (checking, authenticated,
unauthenticated, error); operation state is separate (idle, logging-in,
logging-out, refreshing). Additional domain models and runtime validation
can be introduced as corresponding requirements justify them.

RegistrationRequest and RegistrationResponse define the feature's
four-field JSON request and UUID-shaped id response. The API reads
the response as unknown and verifies the identifier at runtime
before returning the typed representation. The shared JSON helper
accepts successful HTTP responses with valid JSON; registration does
not impose a separate exact-201 status check. HTTP 201 is the actual
backend contract and observed successful status.

RegistrationFormValues extends the request fields with a frontend-only
confirmation; RegistrationFieldErrors represents contextual field errors.
The pure validator uses TypeScript and standard JavaScript string
operations, not external schema or form libraries. String length
matches the backend Java UTF-16 code unit contract. Password values
are not modified or truncated.

No additional type generation, component metadata system, external
schema-validation dependency, or form management library is currently
required.

TypeScript validation is available through:

```bash
npm run typecheck
```

The production build also performs TypeScript validation.

### 4.3. Vite

Vite provides:

- Local development server.
- Hot Module Replacement.
- React integration.
- Module transformation.
- CSS and CSS Modules processing.
- Static asset processing.
- Development API proxy.
- Production build generation.

React integration is provided by `@vitejs/plugin-react`.

The existing Vite configuration also contains the Vitest configuration.

Application Shell, Design Tokens, Shared UI, HTTP Client, and Session
Authentication development required no additional Vite plugin or separate CSS processing infrastructure.

The shared UI components use the established CSS Modules integration.

#### Temporary Shared UI Development Preview

The initial shared UI components were inspected through a temporary
independent Vite development preview.

The preview used the following files:

```text
shared-ui-preview.html
src/shared-ui-preview.tsx
```

It rendered the actual shared components and consumed the existing
global styles and design tokens.

The preview did not require:

- A permanent application route.
- Changes to application composition.
- An additional Vite plugin.
- An external component documentation framework.
- Additional npm dependencies.
- Backend or database connectivity.

The temporary files were removed without being committed.

Subsequent consolidated automated validation completed successfully.

The temporary preview does not constitute permanent component
documentation infrastructure or an additional production entry point.

Storybook or comparable infrastructure may be considered when actual
component documentation requirements justify it.

#### Development API Proxy

The Vite development API proxy was introduced during the first increment
of `feature/http-client`.

Implementation reference:

```text
1c317cf chore: configure development API proxy
```

The implemented configuration in `vite.config.ts` is:

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    },
  },
},
```

The configuration forwards relative `/api/` requests to the backend
without rewriting the API prefix.

The existing React plugin and Vitest test configuration remain unchanged.

The proxy requires no additional dependency.

The browser communicates with the frontend development origin while
Vite forwards applicable requests to the backend.

This arrangement was validated using:

- Direct backend requests.
- Proxied HTTP requests.
- Native browser Fetch.
- JSON request and response handling.
- Form-encoded authentication.
- Browser-managed session cookies.
- Dynamic CSRF headers.
- Backend error responses.

No additional backend CORS configuration was required for the validated
local same-origin arrangement.

The development proxy is not an authentication or authorization boundary.

Backend authorization remains authoritative.

When the backend was intentionally stopped, the tested Vite proxy returned
an HTTP 502 response with a plain-text content type.

The shared HTTP client preserved this actual HTTP response status.

After backend restart, successful communication resumed without restarting
the frontend development server.

The observed failure behavior is specific to the validated local
configuration and must not be assumed for every proxy environment.

#### Real HTTP Development Validation

The actual shared HTTP module was imported through the Vite development
server using Chrome DevTools.

```js
const { httpRequest, httpJson, httpVoid } = await import('/src/shared/api/httpClient.ts')
```

This approach allowed real browser integration without introducing:

- Temporary React diagnostic components.
- Additional application routes.
- Permanent diagnostic pages.
- Additional build entry points.
- Additional dependencies.

The imported module was used to exercise the actual HTTP implementation
rather than a separate diagnostic client.

This manual validation does not establish permanent functional feature
integration or automated browser-based end-to-end testing.

### 4.4. React Router

React Router 8.5.3 was introduced during Application Shell development.

The dependency adoption was committed independently:

```text
fcf8100 chore: add React Router dependency
```

The application uses Declarative Mode through:

- `BrowserRouter`.
- `Routes`.
- `Route`.
- `Outlet`.
- `Link`.
- `NavLink`.
- `useLocation`.
- `useMatch`.
- `Navigate` for guest-oriented authenticated redirects and confirmed identity navigation.
- `useNavigate` and router location state for registration-to-login confirmation.

The established routing approach supports shared layouts, dynamic resource
identifiers, explicit navigation, and unknown route handling.

Data Mode and Framework Mode are not currently required.

`MemoryRouter` supports controlled routing integration tests without an
additional testing dependency.

The selected React Router version was successfully validated against the
recorded Node.js, React, TypeScript, and Vite baseline.

Its initial installation completed without forced dependency resolution.

The installation reported three additional packages and zero known
vulnerabilities at the time of execution.

The Design Tokens, Shared UI, and HTTP Client implementations preserve
the established React Router dependency and routing configuration.
Session Authentication preserves the dependency and route pattern inventory
while replacing the login placeholder and adding contextual authentication
presentation. Registration replaces the existing registration
placeholder without altering the route pattern inventory. On confirmed
creation, the page replaces the history entry with navigation to
`/login` and the non-sensitive `{ registrationSucceeded: true }` flag.
LoginPage validates this flag before displaying contextual success
feedback. The transitions are owned by the feature rather than the
transport layer; the flag does not establish identity or authorization.

The general-purpose shared UI components remain independent of router
context and navigation orchestration.

The shared HTTP client does not depend on router context or perform
automatic navigation following HTTP errors.

Protected Navigation builds on this declarative configuration:

- `RequireAuthentication` renders the protected outlet only for confirmed
  authentication. Checking and indeterminate states present loading or
  recovery UI rather than mounting protected layouts.
- Unauthenticated access redirects to login with a safe internal return
  destination, if eligible, rather than copying arbitrary URLs.
- `RequireRole` composes with authentication protection and checks the
  explicitly required effective role for the administrative route.
- `AccessDeniedPage` provides contextual feedback without logging out the
  authenticated user or mounting the administrative layout.
- The pure `returnDestination.ts` helper validates the protected-route
  allowlist and rejects external, ambiguous or otherwise invalid targets.
- Valid return destinations retain query and fragment information through
  login and registration transitions, using router state and replace
  navigation rather than persisting credentials or authorization flags.

The eight protected route patterns comprise:

| Route pattern                                               | Required frontend access |
| ----------------------------------------------------------- | ------------------------ |
| `/library`                                                  | Authenticated            |
| `/studio`                                                   | Authenticated            |
| `/studio/works/new`                                         | Authenticated            |
| `/studio/works/:workId`                                     | Authenticated            |
| `/studio/works/:workId/edit`                                | Authenticated            |
| `/studio/works/:workId/installments/:installmentId`         | Authenticated            |
| `/studio/works/:workId/installments/:installmentId/preview` | Authenticated            |
| `/admin/moderation`                                         | Authenticated with ADMIN |

Administration additionally requires ADMIN. Home, public
work details and public reading stay accessible, including when session
verification is indeterminate. Login and registration remain guest-oriented;
the unknown-route fallback remains public.

The guard and link behavior is client-side navigation control, not a
security boundary for backend resources. Resource-specific functional
interfaces and protected resource retrieval remain future work. No
additional router, authorization or state library was required.

Detailed routing responsibilities are maintained in the
[Frontend Architecture](./ARCHITECTURE.md) and
[Screen Mapping](./SCREEN_MAPPING.md).

### 4.5. State Management

React local state is the default mechanism for component-owned state.

React Context is used for genuinely shared application responsibilities.

URL search parameters will represent shareable discovery state, including
title search, genre filtering, and result pagination.

Backend-owned resources remain authoritative in the backend.

Derived values should not be independently duplicated without justification.

The initial shared UI components receive contextual state and callbacks
through explicit properties.

Input and Select support controlled and uncontrolled usage.

Button receives loading and disabled state from its consumer.

LoadingIndicator, ErrorState, and EmptyState represent contextual
presentation states without managing the underlying operations.

The components do not require an independent shared form store,
global asynchronous state mechanism, or operation state machine.

The shared HTTP client establishes reusable transport behavior without
maintaining application resource state.

It does not introduce:

- A global loading state.
- A global response cache.
- Automatic session invalidation.
- Automatic authentication redirects.
- Request deduplication.
- Automatic mutation retries.
- Global CSRF token persistence.

Session state is managed by AuthProvider using React state, a typed context,
and references for current state, mounted status, and active operations.
The feature exposes `useAuth()` rather than a general-purpose global store.
The provider initializes identity, serializes session operations, explicitly
revalidates identity, and revalidates an idle authenticated session when
the document becomes visible. There is no interval-based polling,
cross-tab broadcast mechanism, persistent client authentication flag,
or global response interceptor.

Registration uses route-local form and operation state. Its
AbortController reference is separate from the provider's active
session controller. Cancelled or obsolete work is ignored after
unmount; client cancellation is not proof of server rollback.
The page never automatically retries an uncertain account creation
outcome. Credentials are cleared from form state on valid submission
and never passed through router state. The account UUID is response
data, not authenticated session state.

Effective roles are part of the validated CurrentUser in the existing
authenticated state. Role changes received during identity revalidation
are reflected by route guards and navigation consumers. No independent
role context, duplicated privilege cache, local-storage authentication
flag or role inference is introduced.

Return destinations and registration confirmation use non-sensitive router
location state. Return state is validated before consumption and is
discarded in favor of the home route when absent or unsafe. Router
history is client-controlled and cannot confer authentication or
authorization.

Feature-specific asynchronous resource state remains a separate responsibility.

Redux, Zustand, and TanStack Query are not required by the initial
implementation.

Additional state management infrastructure may be reconsidered when actual
requirements establish a need for complex state coordination, request
deduplication, caching, invalidation, or background synchronization.

## 5. Styling and Native Browser Capabilities

### 5.1. Styling Strategy

The frontend uses native CSS, CSS Modules, and CSS Custom Properties.

The application does not require an external CSS framework, runtime
CSS-in-JS library, CSS preprocessor, or separate design token compiler.

Component-specific styles remain colocated with their corresponding
components.

Closely related components may share a CSS Module when their visual
responsibilities are genuinely common.

Shared visual values are maintained through the existing CSS entry point:

```text
src/index.css
src/shared/styles/tokens.css
src/shared/styles/themes.css
src/shared/styles/global.css
```

The current implementation establishes 33 design tokens.

Components consume shared semantic and structural values through native
CSS custom property references.

The initial Shared UI implementation introduces four CSS Modules:

| Stylesheet                    | Responsibility                                 |
| ----------------------------- | ---------------------------------------------- |
| `Button.module.css`           | Button variants and interaction states.        |
| `FormControl.module.css`      | Shared Input and Select presentation.          |
| `LoadingIndicator.module.css` | Loading message and spinner styling.           |
| `InterfaceState.module.css`   | Shared ErrorState and EmptyState presentation. |

Input and Select share visual conventions without introducing a generic
FormField React abstraction.

ErrorState and EmptyState share visual conventions without introducing
a generic InterfaceState React abstraction.

No additional structural, semantic, or global motion tokens were required.

The HTTP Client implementation introduces no stylesheets, design tokens,
visual components, or changes to the established styling architecture.

Exact token definitions, visual palettes, contrast calculations, layout
dimensions, and component design conventions are maintained in the
[Design System](./DESIGN_SYSTEM.md).

### 5.2. Native Platform Capabilities

The application uses native browser capabilities for visual presentation,
interaction, theme management, HTTP communication, and cancellation.

#### Presentation and Interaction

| Capability                  | Current Responsibility                     |
| --------------------------- | ------------------------------------------ |
| CSS Custom Properties       | Shared design tokens and semantic colors.  |
| CSS Flexbox                 | Flexible navigation and component layouts. |
| CSS Grid                    | Responsive management workspace.           |
| CSS media queries           | Responsive and accessibility behavior.     |
| CSS `color-scheme`          | Effective color-scheme context.            |
| CSS `light-dark()`          | Native semantic theme color resolution.    |
| CSS `:focus-visible`        | Shared interactive focus styling.          |
| CSS `forced-colors`         | Initial accessibility color adaptations.   |
| CSS system colors           | Forced-colors presentation.                |
| Dynamic viewport units      | Responsive minimum viewport height.        |
| Logical CSS sizing          | Interactive target and control dimensions. |
| CSS animations              | Loading spinner presentation.              |
| CSS `@keyframes`            | Loading spinner rotation.                  |
| `prefers-reduced-motion`    | Motion preference adaptation.              |
| `window.matchMedia()`       | System theme detection and subscription.   |
| `window.localStorage`       | Theme preference persistence.              |
| `document.documentElement`  | Root document theme synchronization.       |
| `document.title`            | Route-specific document titles.            |
| `HTMLElement.focus()`       | Programmatic navigation focus.             |
| Native HTML `button`        | Actions and form submission behavior.      |
| Native HTML `input`         | Form input and field constraints.          |
| Native HTML `select`        | Theme and general-purpose selection.       |
| Native HTML `label`         | Accessible form control identification.    |
| Native HTML form behavior   | Submission and control state semantics.    |
| ARIA status and alert roles | Accessible contextual feedback.            |

#### HTTP Communication

| Capability           | Current Responsibility                     |
| -------------------- | ------------------------------------------ |
| `fetch()`            | Native HTTP request execution.             |
| `RequestInit`        | Standard request configuration.            |
| `Response`           | Native response representation.            |
| `Headers`            | Request and response header handling.      |
| `URL`                | API path normalization and validation.     |
| `URLSearchParams`    | Form-encoded request bodies.               |
| `JSON.stringify()`   | JSON request serialization.                |
| `JSON.parse()`       | JSON response interpretation.              |
| `FormData`           | Native multipart request body support.     |
| `AbortController`    | Request cancellation initiation.           |
| `AbortSignal`        | Request cancellation coordination.         |
| `Error`              | Shared error representations and causes.   |
| `DOMException`       | Applicable browser cancellation detection. |
| Browser cookie store | Browser-managed backend session cookies.   |

These capabilities do not introduce additional npm dependencies.

Native implementations must still be evaluated for compatibility,
accessibility, reliability, failure handling, and maintainability.

The use of native HTML controls preserves browser-managed interaction
behavior without independently recreating standard keyboard and
selection mechanisms.

The use of native Fetch provides standardized request capabilities
without requiring a separate HTTP runtime library.

The existence of native platform support does not independently establish
complete application behavior, browser compatibility, security, or
accessibility conformance.

### 5.3. Theme Technology

The application supports three theme preferences: system, light, and dark.

React manages the selected preference and effective application theme.

Native CSS resolves the corresponding visual values through
`color-scheme` and `light-dark()`.

System preference changes are observed through:

```text
(prefers-color-scheme: dark)
```

The ThemeProvider uses `useSyncExternalStore` for the browser subscription
and removes the listener during cleanup.

The effective theme is synchronized with the root document's `data-theme`
attribute.

The selected preference is persisted using:

```text
metopa.theme
```

The implementation handles missing or invalid preferences, storage access
failures, and unavailable `matchMedia()`.

The Reader Layout uses a local dark color-scheme context without replacing
the selected application preference.

The shared UI components consume the semantic CSS custom properties
within their applicable color-scheme context.

They do not require direct access to ThemeProvider, `useTheme()`,
local storage, or system preference subscriptions.

The Shared UI implementation does not introduce additional theme state,
theme-specific component stylesheets, or independent theme persistence.

The shared HTTP infrastructure remains independent of theme state.

No external theme management library, custom selection widget, separate
theme persistence service, or additional backend endpoint is required.

Account-synchronized preferences and live cross-tab synchronization have
not been implemented.

A separate pre-render theme initialization script has not been introduced.

A brief difference between the initial browser color scheme and a persisted
explicit preference remains possible.

### 5.4. Shared UI Strategy

The initial reusable UI components were introduced through
`feature/shared-ui`.

The established approach uses React, TypeScript, native HTML, CSS Modules,
and shared design tokens.

The implemented component inventory is:

| Component        | Technology Foundation                           |
| ---------------- | ----------------------------------------------- |
| Button           | Native HTML button, typed props, CSS Modules.   |
| Input            | Native HTML input, React `useId`, typed props.  |
| Select           | Native HTML select, React `useId`, typed props. |
| LoadingIndicator | Semantic status markup and CSS animation.       |
| ErrorState       | Semantic alert markup and Button composition.   |
| EmptyState       | Semantic status markup and Button composition.  |

All six components remain independent of feature-specific business
behavior, backend communication, authentication, and application routing.

Their presentation consumes the existing shared visual foundation.

#### Native Form Controls

Input and Select preserve native browser control behavior.

Their implementation supports:

- Explicit or automatically generated identifiers.
- Visible labels and associated native controls.
- Optional descriptions and error messages.
- Native required and disabled attributes.
- Relevant native control properties and references.
- Controlled and uncontrolled values.
- Accessible description and invalid-state associations.

Button preserves native button behavior.

Its default type is `button`, while form submission requires an explicit
`type="submit"`.

The loading state combines visible textual feedback, `aria-busy`, and
native disabled behavior.

The implementation does not require an external form management library,
custom input engine, or custom selection widget.

The consumer remains responsible for validation rules, autocomplete
configuration, operation state, and submission orchestration.

LoginPage now consumes shared Input and Button controls, native form
submission, and contextual authentication state. It supplies username and
current-password autocomplete, presence validation, operation feedback,
and recovery behavior without coupling the shared components to HTTP
or authentication. AuthControls composes the existing user interface
infrastructure in the Main and Management layouts.

#### Loading and Motion

LoadingIndicator uses a decorative CSS spinner and textual feedback.

Its animation uses native CSS keyframes with an 800-millisecond
rotation duration.

Animation is enabled only through:

```css
@media (prefers-reduced-motion: no-preference) {
  .spinner {
    animation: spin 800ms linear infinite;
  }
}
```

The base spinner presentation remains static.

The loading message remains available independently of animation.

The implementation requires no external animation library, JavaScript
animation loop, motion provider, or additional global design token.

#### Interface States

ErrorState and EmptyState provide reusable presentation of operational
failure and legitimate absence of content.

They reuse Button and share their structural presentation through
`InterfaceState.module.css`.

Their messages use native ARIA alert and status semantics respectively.

The optional contextual actions are supplied by consumers.

The components do not implement automatic retry policies, HTTP error
classification, resource state management, or a global notification system.

The shared HTTP error classes establish technical failure representations.

Consuming features must translate those representations into appropriate
user-facing messages and contextual recovery actions.

The shared UI components do not directly depend on the HTTP error module.

#### Component Technology Boundaries

The initial Shared UI implementation does not require:

- An external UI component framework.
- An external form management library.
- A CSS utility framework.
- A runtime CSS-in-JS library.
- A dedicated animation framework.
- A separate component documentation application.
- Additional React providers.
- A universal component registry.

Lucide remains a possible icon library candidate rather than an installed
or mandatory dependency.

The existing specialized ThemeSelector and SkipLink components retain
their established responsibilities and source locations.

Additional components, visual variants, iconography, CSS analysis,
accessibility tools, or component documentation tools may be evaluated
when actual requirements justify them.

Detailed visual and component contracts remain in the
[Design System](./DESIGN_SYSTEM.md).

### 5.5. Browser Compatibility

The current styling, theme, shared component, and HTTP implementations
target modern browsers.

Native browser feature support remains distinct from Node.js compatibility
and successful production compilation.

Support for the selected native color function can be inspected through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

The expected result in a compatible browser is `true`.

The application does not currently maintain a parallel legacy theme system.

The initial shared UI components use native HTML controls rather than
recreating their complete browser-managed interaction behavior.

Native input and select appearance may vary between browsers and
operating systems.

CSS animations, forced-colors adaptations, logical sizing, and
reduced-motion behavior also require appropriate browser evaluation.

#### Shared UI Browser Validation

Local manual browser review of the six shared UI components was
confirmed.

Successful component presentation in Light, Dark, and System theme modes
was explicitly confirmed.

All 21 queried CSS custom properties were available without missing
values.

The temporary preview directly controlled the document theme attribute
and did not independently revalidate the complete ThemeProvider
persistence lifecycle.

Individual manual scenario results were not recorded separately.

A Chrome DevTools autocomplete-related issue was identified in the
temporary development preview.

The existing Input component supports the relevant native
`autoComplete` property.

The preview was removed without being committed.

Appropriate autocomplete configuration remains a responsibility of
consuming forms. LoginPage uses the native username and current-password
autocomplete values.

No permanent component correction was required as a result of the
recorded manual review.

#### HTTP Browser Validation

The initial shared HTTP infrastructure was manually exercised through
Google Chrome using the actual backend and Vite development server.

The recorded integration confirmed:

- Native Fetch request execution.
- Native HTTP response access.
- JSON request serialization and response interpretation.
- Form-encoded authentication.
- Browser-managed session cookies.
- Dynamic CSRF headers.
- Request cancellation.
- Browser-level transport failure handling.
- Recovery following restored connectivity.

Session Authentication subsequently exercised the permanent browser
interface against the corrected backend, including persistence after
reload, explicitly initiated logout, visibility changes, and recovery.

Protected Navigation also used Chrome and the actual backend to verify
public versus protected route behavior, safe return navigation, role-aware
links, access-denied feedback, and selected administrative API outcomes.
No new browser-specific navigation library or styling runtime was added.

The validation does not establish identical behavior across every
supported browser.

Real multipart transmission, binary content delivery, and complete
production cookie behavior remain subject to additional validation.

#### Compatibility Boundaries

Successful builds and DOM-based automated tests do not independently
establish:

- Actual browser color resolution.
- Responsive layout correctness.
- Native control appearance.
- Focus indicator visibility.
- Interactive target dimensions.
- Actual CSS animation behavior.
- Reduced-motion presentation in every supported environment.
- Forced-colors compatibility.
- Screen reader compatibility.
- Actual live-region announcement behavior.
- Cross-browser HTTP behavior.
- Complete browser session and cookie behavior.
- Complete WCAG 2.2 Level AA conformance.

The project targets WCAG 2.2 Level AA without claiming complete conformance.

A complete browser compatibility policy and validation matrix have not yet
been established.

Additional browser fallbacks or polyfills should be introduced only when
supported browser requirements justify their complexity.

Detailed manual validation evidence is maintained in the
[Testing Strategy](./TESTING.md).

## 6. HTTP Integration and Security Technologies

**Status:** Shared HTTP infrastructure, Session Authentication, and User
Registration integrated; Protected Navigation implemented and locally
and operationally validated.

Authentication and registration API operations, shared session management,
guest-oriented pages, effective identity roles, protected routes and
role-aware layout navigation are implemented. Resource-specific API
integration and automated browser-based end-to-end testing remain planned.

### 6.1. Native HTTP Communication

The native Fetch API is the selected and implemented technology for
communication with the backend.

It provides the initial capabilities required for REST requests, JSON
handling, form submissions, multipart uploads, session-compatible requests,
HTTP status inspection, and request cancellation.

The implemented shared HTTP infrastructure resides in:

```text
src/shared/api/
├── csrf.ts
├── csrf.test.ts
├── httpClient.ts
├── httpClient.test.ts
├── httpError.ts
├── httpError.test.ts
└── httpRequestOptions.test.ts
```

The initial HTTP Client implementation contains two production modules
and three automated test files. Session Authentication added the
independent CSRF helper and its test file; Registration consumes the
existing three modules and four test files without transport changes.

| Module          | Responsibility                                      |
| --------------- | --------------------------------------------------- |
| `httpClient.ts` | Request execution and response handling.            |
| `httpError.ts`  | Shared errors and Problem Details.                  |
| `csrf.ts`       | Fresh CSRF retrieval and validated dynamic headers. |

The shared HTTP client centralizes:

- Relative API path handling.
- Common request construction.
- Native header handling.
- JSON request serialization.
- Native request body preservation.
- JSON and empty response handling.
- HTTP status evaluation.
- HTTP error normalization.
- Transport error normalization.
- Unexpected response error normalization.
- Dynamic CSRF header support.
- Request cancellation.

Fetch does not automatically reject promises solely because an HTTP
response contains an unsuccessful status.

The shared client therefore distinguishes low-level native response access
from higher-level response interpretation.

#### Request Configuration

The implemented request defaults are:

| Option      | Value                                        |
| ----------- | -------------------------------------------- |
| Method      | GET unless explicitly supplied.              |
| Credentials | `same-origin`                                |
| Redirect    | `error`                                      |
| Accept      | `application/json, application/problem+json` |

Requests use relative paths within `/api/`.

The client verifies the original path and normalized pathname before
executing Fetch.

Query parameters are preserved.

The shared HTTP infrastructure constructs a new native Headers instance
without modifying the caller's original header representation.

Explicit caller-provided Accept headers are preserved.

Credential and redirect behavior remain controlled by the shared
infrastructure.

The redirect configuration prevents Fetch from automatically following
unexpected redirects.

#### Request Formats

| Format                              | Implementation                  |
| ----------------------------------- | ------------------------------- |
| JSON                                | Explicit `json` request option. |
| `application/x-www-form-urlencoded` | Native URLSearchParams body.    |
| `multipart/form-data`               | Native FormData body.           |
| No body                             | Native request configuration.   |

JSON serialization uses `JSON.stringify()`.

The shared client assigns `application/json` when its explicit JSON
option is used without a caller-provided content type.

Native request bodies remain available through the standard Fetch
configuration.

The client does not indiscriminately apply a JSON content type to
native request bodies.

Conflicting body configurations and unsupported JSON serialization
results are rejected before Fetch execution.

JSON serialization failures are not misclassified as network failures.

Automated tests establish the relevant request configuration behavior.

Real JSON serialization and form-encoded authentication were also
validated against the backend.

#### Response Contracts

The shared HTTP client provides three public functions.

| Function        | Responsibility                        |
| --------------- | ------------------------------------- |
| `httpRequest()` | Return the native HTTP Response.      |
| `httpJson<T>()` | Interpret a successful JSON response. |
| `httpVoid()`    | Require a successful empty response.  |

`httpRequest()` returns native successful and unsuccessful HTTP
responses without automatically interpreting the body.

`httpJson<T>()` validates the expected JSON representation, interprets
the body, and normalizes unsuccessful HTTP responses.

`httpVoid()` requires an empty successful response and normalizes
unsuccessful HTTP responses.

The shared JSON response contract recognizes `application/json` and
media types ending in `+json`.

The generic TypeScript return type does not establish runtime
feature-specific schema validation.

#### Error Representations

The implemented error classes are:

| Error                | Responsibility                       |
| -------------------- | ------------------------------------ |
| `HttpError`          | Unsuccessful HTTP response.          |
| `HttpTransportError` | Failure to complete a Fetch request. |
| `HttpResponseError`  | Unexpected successful HTTP response. |

Problem Details normalization preserves recognized optional fields
with compatible value types.

The actual HTTP response status remains authoritative.

Underlying causes are preserved where applicable.

Request cancellation remains distinct from ordinary HTTP and transport
failures.

#### Cancellation

The shared HTTP client supports native AbortSignal values.

Consumers may use AbortController to cancel obsolete or unnecessary
requests.

Authentication operations now forward AbortSignal values through CSRF
retrieval and identity requests, and the provider cancels obsolete
operations on cleanup. Registration operations forward the same signal
through fresh CSRF retrieval and account creation. The page cancels
obsolete work on unmount. Further use cases include discovery search,
filtering, pagination, route changes, and resource selection changes.

The implementation preserves the original thrown cancellation reason
when cancellation is detected rather than converting it into a shared
transport error.

Cancellation does not independently guarantee that backend processing
has stopped.

Consuming features remain responsible for preventing stale results
from overwriting newer application state.

#### Technology Boundaries

The shared HTTP infrastructure remains independent of:

- React rendering.
- React Context and application providers.
- Shared UI presentation.
- React Router.
- Feature-specific API operations.
- Session state and token lifecycle management.

Feature-specific API operations remain within their corresponding
feature boundaries.

The existing LoadingIndicator, ErrorState, and EmptyState components
provide reusable presentation capabilities for consuming features.
Authentication presentation remains outside the transport layer.

They must not become part of the transport implementation.

The shared client does not introduce a global interceptor framework,
automatic mutation retries, automatic authentication redirects, a global
resource cache, or automatic CSRF refresh behavior.

Axios or another external HTTP client is not required by the current
implementation.

Detailed request, response, error, and endpoint contracts remain in
[API Integration](./API_INTEGRATION.md).

### 6.2. File Uploads and Image Delivery

Cover and page image uploads will use native `FormData`.

The shared HTTP client already preserves native multipart request bodies.

Multipart boundaries must be generated by the browser.

The frontend must not manually construct multipart boundaries or encode
uploaded images as Base64 without justification.

The implemented request infrastructure has automated coverage for native
FormData preservation.

Actual multipart transmission and backend file processing have not yet
been validated through real creator operations.

The initial upload interface should communicate operation status and
file-level progress where applicable.

Standard Fetch requests do not provide a straightforward, portable
upload-byte progress event equivalent to `XMLHttpRequest.upload`.

Precise upload-byte progress is not required by the initial MVP.

An alternative upload mechanism may be evaluated if an actual requirement
emerges.

Artwork should be retrieved through appropriate backend content endpoints.

Image elements should reference image resources directly where applicable.

The low-level native Response contract remains available when explicit
binary response handling is justified.

Progressive loading and selective preloading should support the reading
experience.

Public artwork and creator-restricted content retain distinct access
requirements.

The initial shared UI components may support contextual upload feedback
and actions.

Specialized file selection, preview, upload coordination, page organization,
and real binary content integration remain planned.

### 6.3. Authentication and Session Handling

The frontend preserves the backend's existing session-based authentication
model. Session cookies remain managed by the browser and backend.

The shared HTTP client retains:

```ts
credentials: 'same-origin'
redirect: 'error'
```

Initial real integration confirmed successful backend authentication,
session cookie handling, authenticated identity retrieval, reauthentication,
and logout. The observed local cookie was `JSESSIONID`. Chrome DevTools
inspection confirmed HttpOnly; Secure was not enabled in the local HTTP
environment and SameSite was not explicitly displayed in that historical
integration. The explicit SameSite=Lax policy was later independently
configured and verified in backend v0.1.3 and preserved in v0.1.4.

Production cookie policy remains a separate deployment and security
responsibility. An observed spontaneous loss of authenticated access during
initial integration did not establish a measured session timeout.

#### CSRF Technology

The shared HTTP client supports native headers but remains independent of
token retrieval and session lifecycle management.

The shared helper `src/shared/api/csrf.ts` implements
`fetchCsrfHeaders(signal?)` using `GET /api/auth/csrf` and
`cache: 'no-store'`.

The backend supplies token metadata, including its header name. The helper
validates the response object, required nonblank header name and token,
and native Headers construction. It does not hard-code the CSRF header
name, retain tokens in browser storage, cache tokens across operations,
or retry failed requests.

Registration, login, and logout obtain a fresh token before each
mutation, preserving the corresponding browser-managed session context.
The associated mutation does not proceed if token retrieval fails
or is cancelled.

Principal CSRF retrieval and authentication transitions were verified with
automated tests and real browser communication. Exhaustive rejection of
obsolete tokens and complete logout-without-CSRF browser validation remain
outside the recorded frontend operational evidence.

#### Permanent Session Implementation

| Module                                          | Responsibility                                                           |
| ----------------------------------------------- | ------------------------------------------------------------------------ |
| `src/shared/api/csrf.ts`                        | Token retrieval and native header construction.                          |
| `src/features/auth/api/authApi.ts`              | Identity, login, and logout API operations.                              |
| `src/features/auth/authContext.ts`              | Typed session state, operation state, and consumer hook.                 |
| `src/app/providers/AuthProvider.tsx`            | Initialization, lifecycle orchestration, cancellation, and revalidation. |
| `src/features/auth/pages/LoginPage.tsx`         | Functional login presentation and session recovery.                      |
| `src/features/auth/components/AuthControls.tsx` | Layout identity, login/logout navigation and controls, recovery.         |

The feature API uses the established shared HTTP functions. It retrieves
identity with `GET /api/auth/me` and `cache: 'no-store'`, validates the
username and effective roles, submits URL-encoded credentials to `POST /api/auth/login`, and
uses `POST /api/auth/logout` with a fresh CSRF header. Login and logout
expect empty successful responses. Authentication is established only after
the subsequent identity request succeeds. The API layer propagates
normalized failures and leaves session interpretation to AuthProvider.

AuthProvider represents four session states: checking, authenticated,
unauthenticated, and error. The distinct operation state represents idle,
logging-in, logging-out, or refreshing.

Initialization and revalidation interpret a validated identity as
authenticated and an authoritative identity HTTP 401 as unauthenticated.
HTTP 403, unexpected responses, transport failures, and unexpected server
errors during identity retrieval produce an indeterminate error state
rather than a presumed logout. Login failures and logout failures are
interpreted in their operation-specific context: rejected credentials do
not establish a session; a forbidden logout preserves the previously
confirmed authenticated state; uncertain outcomes require reconciliation.

An active operation reference serializes session operations. Cleanup uses
native cancellation and stale-result protection. During revalidation the
previous state remains available until the result is known.

An idle authenticated session is revalidated when the document becomes
visible through `visibilitychange`. Explicit recovery is available when
the session state is indeterminate. Automatic revalidation is not performed
in the checking, unauthenticated, or error state, or during another session
operation. There is no periodic polling, cross-tab messaging, or guarantee
of immediate session invalidation while a tab stays visible.

The functional login page and layout controls reuse the shared UI foundation.
Authentication controls are integrated into Main and Management layouts;
the reader layout remains independent. The login page navigates after
confirmed identity to an eligible internal return destination or home.

The authenticated identity contract now contains the username and effective
roles reported by the backend. Roles are never inferred from usernames,
account registration, router state, or client defaults. The existing provider
lifecycle is preserved. Authentication guards distinguish initial checking,
confirmed unauthenticated access, and indeterminate error states from
confirmed identity; role checks apply only after authentication is known.

JWT-based authentication, OAuth-based authentication, and external identity
providers are not introduced by the initial frontend MVP.

Any future authentication architecture change must be coordinated with
backend development. Detailed state transitions and endpoint contracts are
maintained in [Frontend Architecture](./ARCHITECTURE.md) and
[API Integration](./API_INTEGRATION.md).

#### Account Registration Implementation

| Module                                                   | Responsibility                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------- |
| `src/features/auth/api/registrationApi.ts`               | Account creation request and identifier response validation.         |
| `src/features/auth/validation/registrationValidation.ts` | Pure field validation and exact password confirmation.               |
| `src/features/auth/pages/RegistrationPage.tsx`           | Native form, local mutation coordination, recovery, and navigation.  |
| `src/features/auth/pages/RegistrationPage.module.css`    | Page-specific styling using the established shared token foundation. |

Registration uses the existing CSRF helper, native Fetch,
Headers, JSON serialization, and AbortController. It submits
`POST /api/users` with the four defined fields, username, email,
displayName, and password. The response is a UUID-shaped identifier
rather than an authenticated user. No role, confirmation field,
hash, or unrelated property is included in the payload.

The backend owns normalized identification, uniqueness, account roles,
password hashing, and persistence. Client validation provides required
field, length, basic email structure, and exact confirmation feedback
using pure TypeScript logic. JavaScript string length counts UTF-16
code units, aligned with the backend contract of 12–128 for passwords.
No former BCrypt byte limit, extra complexity requirement, or silent
truncation is introduced. Passwords are sent unchanged, including
case, Unicode representation, and surrounding spaces.

The page reuses Input, Button, ErrorState, the existing session context,
and React Router. It does not create a new session provider, HTTP
interceptor, external authentication library, or persistent state.
Registration success leads to explicit login, not automatic
authentication. Session identity remains backend-confirmed.

The real registration integration used the corrected backend reference
`backend-mvp-v0.1.2`. Automated and operational scenarios confirm
registration, conflicts, password boundary and preservation behavior,
and recovery. Detailed contracts and validation evidence are maintained
in [API Integration](./API_INTEGRATION.md) and
[Testing Strategy](./TESTING.md).

#### Protected Navigation Implementation

| Module                                                                   | Responsibility                                                           |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `src/app/router/RequireAuthentication.tsx`                               | Session-aware outlet, loading and recovery presentation, login redirect. |
| `src/app/router/RequireRole.tsx`                                         | Explicit effective-role check after authentication.                      |
| `src/features/auth/navigation/returnDestination.ts`                      | Pure protected destination validation and navigation state handling.     |
| `src/features/auth/pages/AccessDeniedPage.tsx`                           | Contextual forbidden-access feedback and return to public content.       |
| `src/app/router/AppRouter.tsx`                                           | Composition of guards and the existing layout and route inventory.       |
| `src/app/layouts/MainLayout.tsx`, `src/app/layouts/ManagementLayout.tsx` | Role-aware administrative navigation.                                    |
| `src/features/auth/api/authApi.ts`, authentication pages and controls    | Effective identity validation and safe authentication transitions.       |

The guard uses existing Context, React Router and shared UI components.
During authenticated revalidation confirmed content may remain visible
until the outcome is determined; loss of authentication or the required
role removes protected content. A session error does not imply logout,
and a forbidden administrative operation does not invalidate a valid
session. Access-denied presentation is a UI state, not a synthesized HTTP
response.

Return state is restricted to the eligible internal protected destinations,
including validated pathname, query and fragment. External URLs,
protocol-relative targets, ambiguous encoded or traversal paths, public
authentication routes, API paths and unknown routes are rejected.
Registration confirmation and a valid return destination can coexist
without storing an account UUID, password, token or role flag.

The implementation preserves native Fetch response statuses and the
existing operation-specific session semantics. It does not introduce a
global 401/403 interceptor, automatic mutation retry, JWT, RBAC library,
external router guard package or another provider. The backend remains
the enforcement boundary for authenticated resources, roles and ownership.

### 6.4. Browser Storage and Client-Side Security

Browser storage may contain non-sensitive presentation preferences.

It must not contain passwords, session identifiers, authentication
credentials, CSRF tokens, sensitive administrative information, or
unjustified private backend resource data.

The current `metopa.theme` entry contains a validated presentation
preference rather than authentication state.

Browser storage and root document attributes are client-controlled and
must not establish identity, authorization, or resource ownership.

Frontend environment variables exposed to client-side code must be
considered public.

Database credentials, private API keys, and backend secrets must never be
included in the frontend build.

Frontend route protection improves usability but does not replace backend
authorization.

Native disabled controls and loading states do not independently establish
operation-level concurrency protection or security enforcement.

Shared UI components must not expose sensitive backend diagnostic
information through their contextual feedback properties.

The shared HTTP client's relative path validation does not establish
an authorization boundary.

The Vite development proxy is also not an authorization boundary.

The frontend must preserve actual HTTP response semantics.

It must not silently rewrite response statuses to conceal backend
contract inconsistencies.

Production readiness must include appropriate evaluation of:

- HTTPS and appropriate HSTS policy for the production deployment.
- Session cookie Secure and HttpOnly attributes.
- Explicit SameSite policy.
- Session expiration behavior.
- Backend API routing.
- Error response consistency.
- Safe handling of user-generated content.

During registration's browser validation, the developer confirmed
HttpOnly, session identifier rotation after login, absence of the
session cookie from document.cookie, and absence of credentials in
the URL. The outgoing credential payload, cookie headers, and CSRF
header were visible in DevTools. A user's ability to inspect their
own browser requests does not alone demonstrate a vulnerability:
HttpOnly restricts script cookie access, not DevTools inspection.
Local loopback HTTP validation with disposable credentials does not
establish production transport confidentiality.

Explicit SameSite was absent from the historical inspected Set-Cookie
response. That observation prompted the independent completed backend
configuration correction (Section 6.8), not a conclusion that an
exploitable vulnerability or CSRF bypass had been established. Credentials and sensitive request metadata must not be recorded
in browser storage, navigation state, URLs, logs, telemetry, or shared
network captures. Client-side hashing or custom encryption cannot
replace HTTPS and backend password storage protections.

Detailed HTTP contracts and security integration responsibilities are
maintained in the [API Integration](./API_INTEGRATION.md) and
[Frontend Architecture](./ARCHITECTURE.md).

### 6.5. Real Connectivity and Failure Classification

Initial real integration demonstrated that the shared HTTP infrastructure
can distinguish several categories of operation failure.

| Scenario                       | Observed Representation |
| ------------------------------ | ----------------------- |
| Invalid backend request        | HTTP error response     |
| Unauthenticated identity       | `HttpError` — 401       |
| Invalid credentials            | `HttpError` — 401       |
| Backend unavailable via proxy  | `HttpError` — 502       |
| Unexpected successful response | `HttpResponseError`     |
| Browser network unavailable    | `HttpTransportError`    |
| Intentional cancellation       | Original `AbortError`   |

When the browser was configured to operate offline, Fetch failed without
an authoritative HTTP response status.

The shared client classified the failure as `HttpTransportError`.

When the Spring Boot backend was stopped but Vite remained operational,
the development proxy returned an actual HTTP 502 response.

The shared client classified that response as `HttpError`.

The observed distinction does not require an external HTTP library.

Successful requests resumed after network connectivity was restored and
after the backend was restarted.

No global HTTP client reset or additional runtime mechanism was required.

Session Authentication subsequently introduced an application-level
reconciliation policy in AuthProvider and contextual recovery in the login
page and authentication controls. Real backend interruption and recovery
were exercised through the functional interface. An unexpected failure
does not imply confirmed anonymous identity. Explicit revalidation after
connectivity restoration determines the actual session state.

The HTTP 502 observation above belongs to initial HTTP Client integration;
the exact intermediary status of the later session recovery exercise was
not recorded. No unconditional retry or global status translation was added.

Registration subsequently confirmed contextual failure recovery when
the backend was stopped before CSRF retrieval. The mutation was not
initiated; the page retained identification values, cleared passwords,
and recovered from its pending state. Explicit session recovery after
backend restart restored anonymous registration without a frontend
reload, followed by successful account creation.

The exact intermediary failure status was not separately recorded.
Failures after a transmitted registration mutation remain modeled
by controlled tests. No unconditional automatic replay or global
transport reset was introduced.

### 6.6. Backend Security Response Correction

During initial real integration against `backend-mvp-v0.1.0`, a login
request without valid CSRF information returned HTTP 401 rather than the
expected HTTP 403.

Temporary Spring Security DEBUG logging established that the CSRF filter
rejected the request and the access-denied handler determined an initial
HTTP 403 response. Internal error processing subsequently reached
`/error`, which was processed by the security filter chain. The final
anonymous-client response was HTTP 401.

The investigated request remained rejected. No CSRF bypass was identified
in that scenario. The defect concerned preservation of the original
security status and the accuracy of the final error representation.

The shared HTTP client correctly preserved the actual response received.
An external HTTP library, frontend interceptor, or frontend status
translation mechanism was not required.

The independent backend correction `fix/security-error-responses` was
integrated on December 15, 2026, through PR #41 at `2c9134e` and published
as `backend-mvp-v0.1.1`. The historical `backend-mvp-v0.1.0` tag remains
unchanged.

The corrected backend was validated through 504 passing automated tests,
successful pre-merge and post-merge CI, and real HTTP requests to its JAR.
The validation confirmed the distinction between HTTP 401 and HTTP 403
while preserving the existing session, CSRF, and authorization model.

Session Authentication uses that corrected reference rather than
implementing frontend workarounds. The frontend retains the actual HTTP
status and interprets it in the context of the corresponding operation.

Detailed diagnostic evidence and validation boundaries remain in
[API Integration](./API_INTEGRATION.md) and
[Testing Strategy](./TESTING.md).

### 6.7. Backend Password Encoding Correction

The registration contract permits passwords of 12–128 UTF-16 code
units, inclusive. The former BCrypt encoder rejected inputs above
72 UTF-8 bytes, even if they were valid under the documented contract.
The mismatch was reproduced through the actual backend encoder during
contract verification, not inferred from the frontend.

The correction was independently implemented in the backend:

| Reference         | Value                                     |
| ----------------- | ----------------------------------------- |
| Branch            | `fix/password-encoding`                   |
| Backend PR        | #42                                       |
| Merge commit      | `61c312a`                                 |
| Tag               | `backend-mvp-v0.1.2`                      |
| Integration date  | December 22, 2026                         |
| Backend tests     | 522 passed; 0 failed, errored, or skipped |
| New backend tests | 18                                        |
| CI                | Pre- and post-merge successful            |

The backend continues to use DelegatingPasswordEncoder. Argon2id is
the default for new password encodings, with BCrypt retained for
verification of existing credentials. The backend adds
`org.bouncycastle:bcprov-jdk18on:1.87` to support the Argon2
implementation.

| Argon2id Parameter |   Configured Value |
| ------------------ | -----------------: |
| Salt length        |           16 bytes |
| Hash length        |           32 bytes |
| Parallelism        |                  1 |
| Memory             | 19456 KiB (19 MiB) |
| Iterations         |                  2 |

The correction did not introduce database migrations, password resets,
destructive hash migration, or automatic updates of legacy hashes.
The observed Argon2id stored representation occupied 105 characters,
within the existing VARCHAR(255) column.

Backend tests and operational JAR validation confirmed long ASCII and
multibyte passwords, wrong-password rejection beyond the old byte
limit, exact login, session retrieval, continued BCrypt credential
verification, preservation of existing hashes, and HTTP 401/403
behavior. The recorded backend performance assessment performed 60
measured authentications and nine warm-ups, all successful. These
observations do not establish a production capacity or latency guarantee.

Encoder selection, hashing, and validation enforcement are backend
responsibilities. Bouncy Castle is not a frontend package. The
frontend retains native JSON and Fetch, sends the original password,
and does not introduce password hashing, custom encryption, or an
extra 72-byte constraint. The contract and validation boundaries are
recorded in [API Integration](./API_INTEGRATION.md).

### 6.8. Backend Session Cookie Hardening

The missing explicit SameSite attribute observed during registration
prompted the separate backend branch `fix/session-cookie-samesite`.

| Reference          | Value                                                |
| ------------------ | ---------------------------------------------------- |
| Tag                | `backend-mvp-v0.1.3`                                 |
| Merge commit       | `0f14fdfb5982feb7699fe1228b4c701c9e34163a`           |
| Pull request       | #43                                                  |
| Integration date   | December 26, 2026                                    |
| Backend validation | 524 tests passed; pre-merge and post-merge CI passed |

The backend uses its native Spring Boot property:

```properties
server.servlet.session.cookie.same-site=lax
```

Test configuration was relocated to
`src/test/resources/config/application.properties`. Two real HTTP
server integration tests were added. The correction has no new
dependency, migration, or HTTP contract change.

The packaged JAR and real browser integration confirmed explicit
SameSite=Lax for JSESSIONID, HttpOnly, session rotation, authentication
persistence, CSRF rejection, and logout. SameSite complements explicit
CSRF protection rather than replacing it. No frontend source or dependency
change was required. The policy is preserved in the v0.1.4 reference.

Production HTTPS, Secure cookies, HSTS, expiration behavior and
deployment-specific integration still require production validation.
Local loopback HTTP does not establish those guarantees.

### 6.9. Backend Effective Current User Roles

The v0.1.3 identity response contained only the username. Contract
verification paused Protected Navigation until the independently
implemented backend `feature/current-user-roles` branch established a
public role representation.

| Reference          | Value                                                |
| ------------------ | ---------------------------------------------------- |
| Tag                | `backend-mvp-v0.1.4`                                 |
| Merge commit       | `fd21ac09269271a8c7d859e2c9ba340e94405d3f`           |
| Pull request       | #44                                                  |
| Integration date   | December 27, 2026                                    |
| Backend validation | 530 tests passed; pre-merge and post-merge CI passed |

The existing Spring Security authentication authorities provide the
effective public roles for `GET /api/auth/me`. Example response bodies:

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

The backend returns a non-null role array in deterministic USER then ADMIN
order, without duplicates or unrecognized authorities. It does not infer
missing roles. HTTP 401 still represents an unauthenticated current-user
request. Administrative endpoint authorization remains enforced by Spring
Security; a regular authenticated user receives HTTP 403. No new
dependency or migration was introduced.

The frontend deliberately integrates the role contract through runtime
validation and the existing authentication context, rather than adding
a client authorization dependency or assuming every authenticated user
is administrative. Older identity responses without roles do not satisfy
the updated frontend contract. Real JAR and frontend verification confirmed
the selected regular and administrator scenarios. The current reference
does not change the password, CSRF, cookie or session operation contracts.

See [API Integration](./API_INTEGRATION.md) and
[Testing Strategy](./TESTING.md) for the contract and validation evidence.

## 7. Development Environment and Package Management

### 7.1. Recorded Local Environment

The following environment was used for Technical Foundation, Application
Shell, Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation development.

| Component        | Recorded Environment  |
| ---------------- | --------------------- |
| Operating system | macOS Monterey 12.7.6 |
| Architecture     | Intel x86_64          |
| Computer         | MacBook Air           |
| Memory           | 8 GB                  |
| Node.js          | 22.23.5               |
| npm              | 10.9.9                |
| Editor           | Visual Studio Code    |
| Terminal         | iTerm2                |

This represents a validated development baseline rather than a mandatory
hardware requirement.

The environment has supported:

- Dependency installation.
- Development server execution.
- Client-side routing.
- Theme management.
- Shared UI component development.
- Temporary component preview execution.
- Manual browser inspection.
- Native HTTP infrastructure development.
- Simultaneous local frontend and backend execution.
- PostgreSQL execution through Docker.
- Real browser and backend integration.
- Automated tests.
- Coverage generation.
- Production builds.

No immediate hardware or operating system migration was required for the
recorded implementation and automated validation.

The existing environment successfully executed the consolidated suite
containing 546 automated tests across 31 test files.

Execution durations vary according to local environment conditions.

Individual timing differences do not independently establish that an
environment migration or test configuration change is required.

The consolidated HTTP Client automated validation was executed after
stopping the development servers.

This execution context should remain distinguishable from simultaneous
frontend and backend development activity.

### 7.2. Node.js Runtime

Node.js provides the development and build tooling runtime.

The exact project runtime version is maintained in `.nvmrc`.

The established `package.json` engine declaration is:

```json
{
  "engines": {
    "node": "^22.23.5"
  }
}
```

NVM is recommended for local runtime management.

Typical initialization:

```bash
nvm install
nvm use
npm ci
```

Developers using another version manager should preserve compatibility with
the project runtime configuration.

Global installation of development tools is not required.

Node.js is required by the development toolchain rather than the end
user's browser.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations required
no Node.js runtime migration.

The browser-native HTTP infrastructure does not introduce a separate
Node.js HTTP application runtime.

### 7.3. npm and Reproducible Dependencies

npm is the selected package manager.

| Reference           | Responsibility                       |
| ------------------- | ------------------------------------ |
| `package.json`      | Dependency declarations and scripts. |
| `package-lock.json` | Exact resolved dependency tree.      |
| `.nvmrc`            | Required development runtime.        |
| `npm install`       | Intentional dependency changes.      |
| `npm ci`            | Clean dependency installation.       |

The lockfile must remain versioned.

Existing application dependencies retain their established version ranges.

New formatting and testing dependencies were introduced using exact
versions.

React Router was also introduced using an exact version declaration.

Vitest and its coverage provider should be maintained using compatible
versions.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations preserve the established package manifest and lockfile.

Dependency upgrades must remain intentional, reviewed, and validated.

### 7.4. Local Service Configuration

Initial HTTP Client integration used the following local environment:

| Service                     | Address                 |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

Session Authentication, User Registration, and Protected Navigation used the explicit frontend
and backend loopback addresses `http://127.0.0.1:5173` and `http://127.0.0.1:8080` for the browser
and JAR respectively. The established proxy target was unchanged.

The frontend and backend run independently.

PostgreSQL remains managed by the backend development environment.

The frontend does not require a separate database.

The application shell and presentation components can render without
backend services. The functional authentication and account registration
workflows require backend connectivity. AuthProvider represents an unavailable or
indeterminate session as an error rather than assuming the user is logged out.

The shared UI components also operate independently of backend services.

Their temporary development preview required only the existing frontend
development environment.

The shared HTTP client requires a reachable API when executing real
backend requests.

Its automated tests do not require a running backend.

#### Backend Integration Environment

The following backend environment was recorded during initial real
integration on December 10–11, 2026.

| Component       | Recorded Environment        |
| --------------- | --------------------------- |
| Java            | 25.0.4.1 LTS                |
| Spring Boot     | 4.1.1                       |
| Spring Modulith | 2.1.1                       |
| Maven           | 3.9.16                      |
| PostgreSQL      | 18.6                        |
| Docker Desktop  | 4.24.2                      |
| Docker Engine   | 24.0.6                      |
| Docker Compose  | 2.22.0 desktop distribution |

The existing backend Spring Boot Docker Compose integration manages the
PostgreSQL service during local development.

Docker must be operational before starting the backend when this
integration is responsible for database startup.

The initial integration confirmed successful PostgreSQL startup,
database connectivity, Flyway migration validation, HikariCP
initialization, and Tomcat startup.

The database remained at schema version 18.

No additional migration was required.

#### Backend Startup

From the backend repository:

```bash
./mvnw spring-boot:run
```

The required backend environment configuration must already be available.

For the Session Authentication operational validation, the backend was
instead built from the corrected tag using the Maven Wrapper and executed
as the packaged JAR. The existing PostgreSQL service was started through
Docker Compose:

```bash
./mvnw clean package -DskipTests
docker compose up -d
docker compose exec -T postgres pg_isready
```

The packaging command does not rerun the backend's previously validated
504-test suite. The operational environment used the test database and
temporary storage, with credentials obtained from the running container
without printing them:

```bash
(
    set -e

    export SPRING_DATASOURCE_URL="jdbc:postgresql://localhost:5432/metopa_test"
    export SPRING_DATASOURCE_USERNAME="$(docker compose exec -T postgres sh -ec 'printf "%s" "$POSTGRES_USER"')"
    export SPRING_DATASOURCE_PASSWORD="$(docker compose exec -T postgres sh -ec 'printf "%s" "$POSTGRES_PASSWORD"')"

    test -n "$SPRING_DATASOURCE_USERNAME"
    test -n "$SPRING_DATASOURCE_PASSWORD"

    export SPRING_DOCKER_COMPOSE_ENABLED=false
    export METOPA_STORAGE_ROOT="$(mktemp -d /tmp/metopa-session.XXXXXX)"

    java -jar target/metopa-0.0.1-SNAPSHOT.jar \
      --server.address=127.0.0.1 \
      --server.port=8080
)
```

This example assumes the existing local test database and appropriate
permissions. The temporary storage path must remain separate from normal
development storage. The JAR is restricted to the loopback interface.
Environment variables remain within the subshell.

Backend database credentials and other sensitive configuration must not be
duplicated into the frontend repository.

For User Registration, the same operational procedure was used with
the updated verified backend tag `backend-mvp-v0.1.2` at
`61c312a`, using a fresh temporary directory generated with
`mktemp -d /tmp/metopa-registration.XXXXXX`. Build packaging again
used `./mvnw clean package -DskipTests`, without rerunning the
previously validated 522-test backend suite. The frontend's
development proxy and dependency configuration did not change.

Protected Navigation used the same operational procedure with backend
`backend-mvp-v0.1.4` at `fd21ac0`. Backend main and the tag resolved to
the same full commit. Docker Compose PostgreSQL, the existing
`metopa_test` database, separate temporary backend storage, loopback
addresses, and the existing Vite proxy were retained.
`./mvnw clean package -DskipTests` produced the executable JAR successfully;
the 530 backend tests had already passed in the backend's own validation.

Wait for `docker compose exec -T postgres pg_isready` to report accepting
connections before launching the JAR. A dedicated local administrative
test identity was registered and assigned ADMIN in the disposable test
database; use distinct regular and administrative test identities.
This is test environment preparation, not a public role assignment
capability or deterministic E2E fixture system.

#### Frontend Startup

From the frontend repository:

```bash
nvm use
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

The Session Authentication integration used
`http://127.0.0.1:5173` consistently so that both tabs shared the same origin
and browser session context. The proxy target remains
`http://localhost:8080`.

The explicit host restricts the development server to the loopback interface.
The strict port option prevents the development server from silently
selecting a different port.

The actual Vite terminal output remains authoritative for the development
server address.

The established proxy forwards `/api/` requests to the backend
application on port 8080.

#### Local Request Flow

```mermaid
flowchart LR
    Browser["Browser"]
    Vite["Vite: 5173"]
    Backend["Spring Boot: 8080"]
    Database[("PostgreSQL: 5432")]
    Storage["Backend Storage"]

    Browser <-->|Relative API Requests| Vite
    Vite <-->|Development Proxy| Backend
    Backend --> Database
    Backend --> Storage
```

The initial manual integration used separate terminal sessions for the
backend, frontend, and HTTP diagnostics.

curl was used to compare direct backend communication and communication
through the development proxy.

Chrome DevTools was used to exercise the actual shared HTTP client,
inspect session cookie attributes, simulate offline behavior, and
validate request cancellation.

No additional frontend development server or separate local integration
service was required.

Session Authentication subsequently used the actual application interface
rather than temporary direct imports. Requests to the frontend origin
confirmed HTTP 200 for the root and CSRF endpoint, and HTTP 401 for
anonymous identity. Real login, reload, logout, tab visibility
revalidation after logout in another tab sharing the session, and recovery
after backend interruption were validated. No periodic identity requests
were observed during the dedicated polling check.

User Registration exercised the same loopback origins and proxy with
the actual registration form. Root HTTP 200, anonymous identity
HTTP 401, and CSRF HTTP 200 were confirmed. Successful registration,
explicit login, logout, conflict responses, password preservation,
and recovery after backend interruption were validated against the
updated backend JAR. The browser used a private session context
and DevTools for manual request inspection. No additional
development server, external integration service, or automated E2E
framework was introduced.

Protected Navigation confirmed the same three readiness statuses, then
validated anonymous redirects, public routes, protected destination
restoration, ADMIN-only navigation and denial of administrative access
to a regular authenticated user. Direct browser-origin requests through
the existing proxy independently verified
`GET /api/admin/moderation/reports?page=0&size=10`: HTTP 401 for
an anonymous session, HTTP 403 for an authenticated USER, and HTTP 200
for an authenticated ADMIN. The forbidden response preserved the regular
user's session: its subsequent identity request returned HTTP 200.
The moderation route remains a placeholder rather than a report-list
consumer. These observations remain manual integration
evidence, not automated browser test results.

#### Temporary Diagnostic Configuration

Temporary Spring Security DEBUG logging was enabled during investigation
of the security response inconsistency.

The runtime command was:

```bash
./mvnw spring-boot:run \
  '-Dspring-boot.run.arguments=--logging.level.org.springframework.security=DEBUG'
```

The logging configuration was supplied through runtime arguments.

No versioned backend configuration file was modified.

The temporary logging configuration ended when the backend process was
stopped.

Debug logging must not unnecessarily expose credentials, CSRF tokens,
session identifiers, or sensitive backend information.

#### Environment Cleanup and Isolation

The development servers were stopped after completing the initial HTTP Client manual integration.

The final backend Docker Compose status listed no running containers
for the project.

Persistent database volumes were not intentionally removed.

The backend repository remained clean at its original MVP reference.

The frontend repository remained clean at the validated HTTP Client
code reference before documentation changes.

Session Authentication, User Registration, and Protected Navigation used the existing
`metopa_test` database and temporary storage, rather than the normal
development database and storage.
A local test account was created through the backend API. The current
integration does not establish deterministic fixture setup or database
reset behavior.

For cleanup, stop the development server and backend JAR in their
terminals, and stop the PostgreSQL service when no longer needed. Verify
the actual Compose status rather than assuming a particular final state.
Do not remove persistent volumes or unrelated storage as part of routine
frontend validation.

The existing local databases contain previously accumulated development
and test data.

It must not be treated as an isolated or deterministic automated E2E
environment.

Future browser-based end-to-end infrastructure must establish controlled
accounts, isolated database resources, and isolated backend file storage.

### 7.5. Environment Evolution

Future dependency and runtime upgrades must consider:

- Node.js support.
- Operating system compatibility.
- Native dependency compatibility.
- Browser availability and support.
- Modern CSS feature support.
- Native HTTP API compatibility.
- Playwright browser requirements.
- Backend integration runtime compatibility.
- Available memory and storage.

The project must not indefinitely retain unsupported or insecure dependency
versions solely to preserve compatibility with older hardware.

The existing Intel-based macOS environment may eventually require
migration.

The architecture and dependency management strategy should support a newer
development environment without unnecessary application restructuring.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations
preserve this strategy by
relying on the existing React, TypeScript, CSS Modules, and native browser
capabilities rather than introducing environment-specific infrastructure.

Future runtime or dependency upgrades must follow the established
dependency governance process.

## 8. Code Quality and Testing Toolchain

### 8.1. ESLint

ESLint provides static code analysis through its flat configuration format.

The configuration is maintained in `eslint.config.js`.

It includes JavaScript and TypeScript recommendations, React Hooks rules,
and React Refresh integration.

Generated build and coverage directories are excluded from static analysis.

The Application Shell, Design Tokens, Shared UI, HTTP Client, and Session
Authentication implementations preserve the existing ESLint configuration.

No additional component-specific or HTTP-specific linting plugin or rule
configuration was required.

### 8.2. Prettier and EditorConfig

Prettier provides consistent formatting.

Its configuration is maintained in `.prettierrc.json`, with exclusions
defined in `.prettierignore`.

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

`eslint-config-prettier` disables conflicting formatting rules.

Prettier is not executed as an ESLint rule.

EditorConfig establishes UTF-8 encoding, LF line endings, two-space
indentation, final newlines, and appropriate trailing whitespace handling.

EditorConfig does not replace Prettier.

The existing formatting infrastructure supports the shared UI TypeScript,
CSS Module, shared HTTP TypeScript, test, and documentation files.

No formatting configuration change was required.

### 8.3. Visual Studio Code

Visual Studio Code is the primary development editor but is not mandatory.

Shared configuration:

- `.vscode/settings.json`.
- `.vscode/extensions.json`.

Recommended extensions:

| Extension      | Identifier                     | Recorded Version |
| -------------- | ------------------------------ | ---------------- |
| ESLint         | `dbaeumer.vscode-eslint`       | 3.0.34           |
| Prettier       | `esbenp.prettier-vscode`       | 12.4.0           |
| GitHub Actions | `github.vscode-github-actions` | 0.32.3           |

These versions were recorded in the local `Metopa Frontend` VS Code profile.

Extension recommendations do not pin extension versions.

The GitHub Actions extension supports workflow editing, documentation,
validation, and execution monitoring.

It retains its default configuration and does not replace remote workflow
execution.

Project validation remains available through npm scripts regardless of
the selected editor.

No additional mandatory editor extension was introduced during
Shared UI, HTTP Client, Session Authentication, User Registration, or
Protected Navigation development.

### 8.4. Automated Testing Technologies

Vitest provides the selected unit, component, provider, routing integration,
and shared HTTP testing infrastructure.

React Testing Library and its supporting packages provide behavior-oriented
component testing, semantic DOM queries, DOM-specific assertions, and
user interaction simulation.

Established testing capabilities include:

| Capability            | Responsibility                   |
| --------------------- | -------------------------------- |
| Vitest                | Test execution and test doubles. |
| React Testing Library | Component and provider tests.    |
| Testing Library DOM   | Semantic DOM queries.            |
| jest-dom              | DOM-specific assertions.         |
| user-event            | User interaction simulation.     |
| `MemoryRouter`        | Controlled routing tests.        |
| `renderHook`          | Focused Hook and provider tests. |
| jsdom                 | DOM-based test environment.      |
| V8 coverage           | Source code coverage reporting.  |
| Vitest Fetch mocks    | Controlled HTTP execution.       |
| Native web API types  | Request and response test data.  |

`MemoryRouter` and `renderHook` are supplied by existing dependencies.

No separate router or provider testing framework is required.

The shared test initialization remains in `src/test/setup.ts`.

Test discovery supports `.test.ts`, `.test.tsx`, `.spec.ts`, and
`.spec.tsx` files according to the established configuration.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations preserve the existing Vitest and coverage configuration.

The HTTP Client branch modifies `vite.config.ts` only to introduce the
development API proxy.

#### Shared UI Component Testing

The initial Shared UI implementation introduces six colocated component
test files.

| Component        | Automated Tests |
| ---------------- | --------------: |
| Button           |               9 |
| Input            |               8 |
| Select           |               8 |
| LoadingIndicator |               4 |
| ErrorState       |               5 |
| EmptyState       |               5 |
| Total            |              39 |

The component tests use the existing semantic query and user interaction
capabilities.

They verify native control semantics, accessible labels, descriptions,
error associations, interaction states, explicit form submission,
callback behavior, and contextual messages.

The shared UI components can be tested without rendering the complete
application, ThemeProvider, or BrowserRouter.

ErrorState and EmptyState tests exercise their composition with the actual
shared Button.

The implementation requires no additional test provider, external component
testing framework, or test configuration modification.

#### Shared HTTP Testing

The HTTP Client implementation introduces three colocated test files.

| Test File                    | Automated Tests |
| ---------------------------- | --------------: |
| `httpClient.test.ts`         |              29 |
| `httpError.test.ts`          |               8 |
| `httpRequestOptions.test.ts` |              15 |
| Total                        |              52 |

Vitest mocks the Fetch boundary while exercising the actual shared HTTP
implementation.

Relevant test mechanisms include:

- Controlled Fetch responses.
- Mocked Fetch failures.
- Native Response objects.
- Native Headers instances.
- Native JSON request representations.
- URLSearchParams bodies.
- FormData bodies.
- AbortController and AbortSignal.
- Error and cancellation reason assertions.

The tests verify request configuration, response interpretation,
error normalization, native body preservation, and cancellation.

No additional HTTP request interception library is required.

Mock Service Worker or comparable infrastructure may be evaluated later
when actual feature integration testing complexity justifies its adoption.

The HTTP tests do not require React rendering, a session provider,
application routing, PostgreSQL, or a running backend.

#### Session Authentication Testing

The implementation adds eight test files to the previous 16-file suite:

| Test File                          | Tests |
| ---------------------------------- | ----: |
| `csrf.test.ts`                     |    17 |
| `authApi.test.ts`                  |    20 |
| `AuthProvider.test.tsx`            |    12 |
| `AuthProvider.operations.test.tsx` |    17 |
| `AuthProvider.refresh.test.tsx`    |    12 |
| `AuthProvider.visibility.test.tsx` |    13 |
| `LoginPage.test.tsx`               |    13 |
| `AuthControls.test.tsx`            |    11 |
| Total                              |   115 |

Six additional tests were introduced in existing application, routing,
and layout test files.

The tests use Vitest, React Testing Library, user-event, jsdom, controlled
API and Fetch doubles, native cancellation, and simulated visibility events.
A reusable AuthContextFixture provides controlled context values to
presentation tests. Provider tests exercise actual lifecycle orchestration,
including Strict Mode cleanup and obsolete completions.

No additional automated testing dependency, backend service, or test
configuration change was required.

#### User Registration Testing

Registration adds three focused test files and 104 tests:

| Test File                        | Tests |
| -------------------------------- | ----: |
| `registrationApi.test.ts`        |    30 |
| `registrationValidation.test.ts` |    48 |
| `RegistrationPage.test.tsx`      |    26 |
| Total                            |   104 |

Eight router tests and two authentication control tests extend the
existing files, for a net increase of 114 tests. Tests use the same
Vitest, jsdom, React Testing Library, user-event, MemoryRouter,
context fixtures, and Fetch/API test doubles. Pure registration
validation does not need an additional schema or form library.
No additional automated testing dependency, coverage exclusion,
worker configuration, or shared test setup change was required.

#### Protected Navigation Testing

The branch adds four focused test files using the existing Vitest,
jsdom, React Testing Library, user-event, MemoryRouter, and context fixtures.

| New test file                             | Tests |
| ----------------------------------------- | ----: |
| `RequireAuthentication.test.tsx`          |    13 |
| `returnDestination.test.ts`               |    77 |
| `AuthenticationReturnNavigation.test.tsx` |    19 |
| `RequireRole.test.tsx`                    |    13 |
| Total                                     |   122 |

Four existing suites were extended: authApi (+14), AppRouter (+21),
MainLayout (+4), and ManagementLayout (+4). The 43 additional tests
bring the branch increase to 165. Existing authentication provider and
presentation fixtures were updated for effective roles. Controlled
tests verify role validation, authentication states, safe return
destinations, explicit ADMIN access, denial without logout, role changes,
focus and layout behavior. No new test dependency, global setup or
coverage configuration change was required.

#### Consolidated Test Inventory

| Scope                                        | Test Files | Tests |
| -------------------------------------------- | ---------: | ----: |
| Application, layouts, routing, and guards    |          8 |   122 |
| Theme infrastructure                         |          2 |    21 |
| Shared UI                                    |          6 |    39 |
| Shared HTTP and CSRF infrastructure          |          4 |    69 |
| Authentication and registration APIs         |          2 |    64 |
| Authentication provider                      |          4 |    54 |
| Authentication and registration presentation |          3 |    52 |
| Registration validation                      |          1 |    48 |
| Authentication return destination validation |          1 |    77 |
| Total                                        |         31 |   546 |

HTTP Client contained 146 tests across 16 files; Session Authentication
established 267 tests across 24 files. User Registration added 114 tests
and three files. Protected Navigation adds 165 tests and four files,
reaching 546 tests in 31 files.

Detailed test scenarios and validation history remain in
[Testing Strategy](./TESTING.md).

### 8.5. Test Environment Limitations

jsdom supports DOM-based testing without launching a real browser.

Browser APIs may be simulated through controlled test doubles.

Theme tests use media query substitutes, storage failure simulation,
native event behavior, and document attribute assertions.

Shared UI tests evaluate observable DOM semantics, native control states,
interaction behavior, and contextual feedback.

They do not independently establish actual CSS rendering, visual focus
quality, rendered control dimensions, responsive geometry, animation
behavior, or assistive technology announcements.

Shared HTTP tests use controlled Fetch execution.

They do not independently establish real browser session handling,
network behavior, intermediary server behavior, or backend security
filter behavior.

The initial HTTP integration therefore complemented automated tests
with real backend and browser execution.

Vitest has reported informational diagnostics regarding jsdom environment
initialization cost.

These diagnostics do not represent test failures.

The existing test isolation configuration remains unchanged.

Alternative worker pools, specialized non-DOM test environments, or relaxed
isolation should only be considered when a reproducible performance
problem justifies the change.

Reliable test isolation remains more important than speculative execution
time improvements.

The Shared UI implementation increased the automated suite from seven to
thirteen test files.

The HTTP Client implementation subsequently increased the suite to
sixteen test files. Session Authentication increased it to twenty-four,
User Registration increased it to twenty-seven, and Protected Navigation
increased it to thirty-one.
Provider and presentation tests use controlled identity responses,
operation outcomes, and document visibility events; they do not substitute
for real browser cookie or backend session validation.

The corresponding execution logs report additional jsdom environment
initializations.

Execution durations varied during local validation without a demonstrated
test infrastructure defect.

No worker pool, test environment, or isolation configuration change
was introduced.

V8 coverage reports are available in terminal, HTML, and LCOV formats.

Generated reports are stored in `coverage/`.

CSS files remain outside the current TypeScript and React coverage scope.

All six initial shared UI components, the two shared HTTP implementation
files, the shared CSRF helper, authentication API, and authentication
context, registration API, and pure registration validation achieved
100% coverage across the four reported V8 metrics in the latest
consolidated run. AuthProvider and authentication and registration
presentation retain documented uncovered paths. Both route guards, the
return-destination helper, AccessDeniedPage and AppRouter reached 100%
across the four V8 metrics in the December 29 run. ManagementLayout
branch coverage reached 87.50%; source-line findings are recorded in TESTING.md.

These coverage values do not independently establish that every
possible component input, visual state, browser interaction, HTTP
response, or network condition has been validated.

No mandatory minimum coverage percentage is currently enforced.

Detailed test scenarios, historical coverage measurements, and validation
procedures are maintained in the [Testing Strategy](./TESTING.md).

### 8.6. Playwright

Playwright is selected for future browser-based end-to-end testing.

The initial E2E infrastructure will prioritize Chromium and a Linux-based
continuous integration environment.

Modern Playwright browser support may be limited on the existing macOS
Monterey environment.

The selected Playwright version and browser requirements must be validated
when the infrastructure is introduced.

Planned responsibilities include:

- Real browser interaction.
- Authentication workflows.
- Session and CSRF lifecycle verification.
- Public discovery and reading.
- Creator Studio workflows.
- Administrative moderation.
- Frontend and backend integration.
- Representative browser-level theme regression testing.

The initial implementation will also require appropriate backend revision
selection, isolated database resources, controlled accounts, isolated
file storage, and reproducible application readiness.

Playwright is not currently installed.

Its introduction remains planned for:

```text
ci/e2e-foundation
```

The temporary Shared UI development preview represents manual browser
inspection rather than automated end-to-end testing.

The real HTTP integration represents manual browser and backend
validation rather than automated end-to-end testing.

Neither replaces the planned Playwright infrastructure.

### 8.7. Development Commands

| Command                 | Responsibility                        |
| ----------------------- | ------------------------------------- |
| `npm run dev`           | Start the development server.         |
| `npm run build`         | Validate types and generate assets.   |
| `npm run preview`       | Preview the production build locally. |
| `npm run lint`          | Execute ESLint.                       |
| `npm run format`        | Format supported project files.       |
| `npm run format:check`  | Validate formatting.                  |
| `npm run typecheck`     | Validate TypeScript types.            |
| `npm test`              | Run tests in interactive watch mode.  |
| `npm run test:run`      | Execute automated tests once.         |
| `npm run test:coverage` | Execute tests and generate coverage.  |
| `npm run check`         | Execute integrated local validation.  |

The integrated local validation command performs formatting checks,
linting, TypeScript validation, automated tests, and the production build.

Coverage generation remains available through a separate command.

Focused component validation can use the existing test script.

For example:

```bash
npm run test:run -- src/shared/ui/Button/Button.test.tsx
```

Multiple related test files may be validated together:

```bash
npm run test:run -- \
  src/shared/ui/Input/Input.test.tsx \
  src/shared/ui/Select/Select.test.tsx
```

The complete shared HTTP test inventory can be validated through:

```bash
npm run test:run -- src/shared/api/
```

Individual HTTP responsibilities can also be validated independently:

```bash
npm run test:run -- src/shared/api/httpClient.test.ts

npm run test:run -- src/shared/api/httpError.test.ts

npm run test:run -- src/shared/api/httpRequestOptions.test.ts
```

These commands use the existing Vitest configuration and do not require
additional npm scripts.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations
preserve all established development and validation commands.

Incremental Session Authentication, User Registration, and Protected
Navigation development use focused new and related test files, TypeScript validation, and
targeted ESLint checks.
For example:

```bash
npm run test:run -- src/app/providers/AuthProvider.visibility.test.tsx
npm run typecheck
npx eslint src/app/providers/AuthProvider.tsx src/app/providers/AuthProvider.visibility.test.tsx
```

Registration-focused examples:

```bash
npm run test:run -- src/features/auth/api/registrationApi.test.ts
npm run test:run -- src/features/auth/validation/registrationValidation.test.ts
npm run test:run -- src/features/auth/pages/RegistrationPage.test.tsx
```

Protected Navigation focused examples:

```bash
npm run test:run -- src/features/auth/api/authApi.test.ts
npm run test:run -- src/app/router/RequireAuthentication.test.tsx
npm run test:run -- src/features/auth/navigation/returnDestination.test.ts
npm run test:run -- src/app/router/AuthenticationReturnNavigation.test.tsx
npm run test:run -- src/app/router/RequireRole.test.tsx
npm run test:run -- src/app/router/AppRouter.test.tsx
npm run typecheck
npx eslint src/app/router src/features/auth/navigation
```

The full `npm run check` and `npm run test:coverage` remain the consolidated
branch validation before documentation closure and protected integration.
Focused validation during increments does not replace the final suite or
required CI. Editor formatting is useful during development; externally
copied documentation is explicitly formatted and checked before commit.

Vite preview is intended for local build validation rather than final
production hosting.

The development API proxy must not be assumed to establish the complete
production integration environment.

## 9. Continuous Integration and Repository Infrastructure

### 9.1. GitHub Actions

GitHub Actions provides independent frontend continuous integration.

The workflow was implemented through `ci/frontend-validation` and
validated through
[pull request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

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

The explicit runner label avoids relying on the moving `ubuntu-latest`
alias.

Runner images may still receive updates.

The exact remote Node.js and npm version output and runner architecture
have not been separately recorded in this document.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations preserve the established workflow configuration.

### 9.2. Workflow Triggers and Validation

The workflow executes on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Development branch pushes without an associated pull request do not
independently trigger the workflow.

Concurrency groups use the workflow name and Git reference, with earlier
executions cancelled when a newer execution is triggered within the same
group.

After checkout and runtime initialization, the validation pipeline executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

Node.js and npm versions are also reported in the workflow logs.

The npm cache improves package retrieval without replacing clean dependency
installation or caching `node_modules`.

The coverage-enabled test command avoids running the same suite twice.

Text coverage results are available in GitHub Actions.

HTML and LCOV reports are generated but are not uploaded as persistent
workflow artifacts.

The six Shared UI component test files, three original shared HTTP test
files, shared CSRF tests, authentication API, provider, and presentation
tests, registration API, validation and page tests, and protected navigation
guard and return-destination tests follow the existing discovery conventions.

They require no additional CI step or test selection configuration.

The shared HTTP tests use controlled Fetch behavior and therefore do
not introduce a backend service requirement into the existing workflow.

Required remote validation must execute against the final submitted
Protected Navigation revision.

### 9.3. Infrastructure Boundaries

The workflow uses read-only repository contents permission and disables
checkout credential persistence.

The current workflow does not require application-specific secrets,
deployment permissions, backend services, PostgreSQL, backend file storage,
browser binaries, or external testing services.

The initial Shared UI component tests remain independent of backend
services and real browser binaries.

The shared HTTP, CSRF, authentication, registration, and protected
navigation automated tests remain independent of actual backend connectivity.

Real manual HTTP integration is a separate validation responsibility.

Actions are referenced by major version tags.

Pinning external actions to immutable commit SHAs may be evaluated as an
additional supply chain security improvement.

The frontend workflow remains independent of backend continuous integration.

No deployment stage is currently configured.

Future browser-based end-to-end execution may introduce additional jobs,
backend service orchestration, database isolation, storage isolation,
and browser binary installation.

Those responsibilities remain outside the current CI implementation.

### 9.4. Main Branch Protection

The repository uses an active GitHub branch ruleset.

| Configuration      | Value          |
| ------------------ | -------------- |
| Ruleset name       | `Protect main` |
| Ruleset type       | Branch ruleset |
| Enforcement status | Active         |
| Target             | Default branch |
| Protected branch   | `main`         |
| Bypass actors      | None           |
| Active rules       | 4              |

The four active rules restrict branch deletion, require pull request
integration, require successful status checks, and block force pushes.

The established pull request configuration is:

| Configuration                         | Value    |
| ------------------------------------- | -------- |
| Required approvals                    | 0        |
| Dismiss stale approvals               | Disabled |
| Required review from specific teams   | Disabled |
| Code Owners review required           | Disabled |
| Approval of most recent push required | Disabled |
| Conversation resolution required      | Enabled  |
| Merge commit integration              | Enabled  |
| Squash merge                          | Disabled |
| Rebase merge                          | Disabled |
| Linear history required               | Disabled |

This configuration supports the initial solo-development workflow.

Meaningful review remains necessary despite the absence of a mandatory
additional reviewer.

Required status check configuration:

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require status checks to pass                    | Enabled               |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The ruleset is maintained through GitHub repository settings rather than
an application dependency or workflow file.

Local validation does not replace the required remote status check.

Protection rules must not be disabled solely to bypass failed validation.

No mandatory coverage threshold, browser-based E2E check, deployment
check, or external quality platform is currently required.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations
introduce no change to the established repository protection requirements.

### 9.5. Integration History and Current Status

The initial CI workflow was successfully validated through pull request #4
and subsequent execution on `main`.

The first protected pull request integration was completed through:

```text
docs/technical-foundation-completion
```

M01 was formally completed on December 3, 2026.

M02 integration references:

| Branch                      | Pull Request | Merge Commit | Status     |
| --------------------------- | ------------ | ------------ | ---------- |
| `feature/application-shell` | #6           | `3fa7fa5`    | Integrated |
| `feature/design-tokens`     | #7           | `f8ee835`    | Integrated |
| `feature/shared-ui`         | #8           | `a76394f`    | Integrated |

The Design Tokens branch was integrated on December 8, 2026.

The Shared UI branch was integrated on December 9, 2026.

Required pull request validation and post-merge continuous integration
completed successfully.

The recorded Shared UI remote execution results were:

| Execution            | Result  | Duration |
| -------------------- | ------- | -------: |
| PR #8 Frontend CI    | Success |     29 s |
| Main branch after PR | Success |     40 s |

These are recorded workflow durations rather than controlled
performance benchmarks.

M02 was formally completed on December 9, 2026.

The current frontend milestone is M03 — HTTP and Authentication.

HTTP Client was integrated through PR #9 on December 12, 2026, at
`28a8fba`. Required checks and post-merge validation succeeded. The
integrated implementation includes the documentation commit `d7c4cac`.

Session Authentication was integrated through frontend PR #10 at
`492103f`, including the documentation commit `c9dd16c`. The
validated code reference was `078cd5e`; 267 local tests across 24
files passed, and required pre-merge and post-merge checks succeeded.

User Registration was integrated through frontend PR #11 at `04a9398`,
including documentation commit `c52790f`. The validated code reference
was `f9941f8`, with 381 local passing tests across 27 files. Required
pre-merge and post-merge checks succeeded, and main was synchronized.

Current development branch:

```text
feature/protected-navigation
```

Latest validated code reference:

```text
4bf1b2a
```

Four implementation increments have been committed and pushed.
The branch uses backend reference `backend-mvp-v0.1.4` following
backend PR #44, with explicit SameSite preserved from PR #43.
The implementation preserves dependencies, test configuration, CI workflow,
and repository protection. Consolidated local validation passed 546 tests
in 31 files, with successful build and coverage execution.

Final documentation validation, documentation commit and push, pull
request creation, required checks against the submitted revision,
protected integration, and post-merge CI remain pending for Protected
Navigation.

Successful ordinary protected integration does not establish that every
possible prohibited operation has been individually attempted and rejected.

Detailed validation requirements and implementation history are maintained
in the [Testing Strategy](./TESTING.md) and
[Frontend Roadmap](./ROADMAP.md).

## 10. Alternatives Evaluated

The following alternatives were considered during frontend planning and
subsequent implementation.

They remain deferred or excluded from the initial MVP because the selected
technologies satisfy the current implementation requirements.

| Alternative                            | Selected Approach and Rationale                                                           |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Next.js                                | React and Vite provide the required CSR architecture without another rendering framework. |
| Angular and Vue                        | React is the established application library.                                             |
| Redux and Zustand                      | Local state and Context satisfy current state management requirements.                    |
| TanStack Query                         | Shared HTTP infrastructure and feature-owned asynchronous state are sufficient initially. |
| Axios                                  | Native Fetch provides the implemented HTTP capabilities.                                  |
| Tailwind CSS                           | Native CSS, CSS Modules, and Custom Properties provide sufficient styling capabilities.   |
| Bootstrap and Material UI              | Application-owned components support the selected editorial design direction.             |
| Runtime CSS-in-JS                      | CSS Modules provide component style scoping without an additional styling runtime.        |
| Jest                                   | Vitest aligns with the existing Vite and TypeScript environment.                          |
| Cypress                                | Playwright is the selected future browser automation tool.                                |
| Elasticsearch                          | Public search remains a backend responsibility.                                           |
| Nx and Turborepo                       | Independent repositories do not require monorepo orchestration.                           |
| Advanced React Router modes            | Declarative Mode satisfies current routing and layout requirements.                       |
| Accessibility-specific libraries       | Native semantics and browser capabilities support the initial implementation.             |
| External theme libraries               | React Hooks, Context, browser APIs, and native CSS satisfy current theme requirements.    |
| Sass, Less, and token generation tools | Native CSS Custom Properties provide sufficient shared visual infrastructure.             |
| Custom theme selection widgets         | Native HTML select provides the required semantic and interaction foundation.             |

These decisions do not imply that the alternatives are inherently inferior,
insecure, or unsuitable for other projects.

In particular, the decision not to use Next.js does not establish that a
client-side React application is inherently more secure.

Alternatives may be reconsidered when corresponding requirements emerge.

Examples include:

- Server-rendered public metadata or search indexing.
- Complex asynchronous request caching and invalidation.
- Additional upload capabilities.
- Cross-platform design token generation.
- Specialized accessibility testing.
- Advanced routing requirements.
- More complex reusable component documentation.

### 10.1. Shared UI Technology Evaluation

The initial Shared UI implementation demonstrates that the existing
technology stack supports the required native actions, form controls,
loading feedback, and interface states without additional dependencies.

Native form behavior and React property contracts currently provide
sufficient foundations for the initial reusable controls.

Native CSS provides sufficient animation capabilities for the initial
LoadingIndicator.

A separate form management library or animation framework is not currently
required.

Storybook may also be considered if future component complexity or
documentation requirements justify dedicated infrastructure.

The temporary Vite development preview satisfied the immediate manual
component inspection responsibility without introducing a permanent
component documentation system.

### 10.2. HTTP Technology Evaluation

The initial shared HTTP implementation and real backend integration
demonstrate that native Fetch satisfies the current transport requirements.

The existing platform capabilities provide:

- Request execution.
- Native headers.
- JSON and native request bodies.
- Session-compatible browser requests.
- Native response inspection.
- Request cancellation.
- HTTP and transport error handling.

The implemented application-owned modules establish focused conventions
around these capabilities.

The native Fetch approach does not provide every possible higher-level
HTTP capability automatically.

In particular, the shared transport does not introduce general request
caching, deduplication, retry policies, automatic CSRF lifecycle management,
or global session orchestration.

The session-specific CSRF helper, authentication API, and AuthProvider
now provide the focused lifecycle coordination required by the MVP,
without an external HTTP library or a global interceptor system.

Registration demonstrates that account creation can reuse the same
transport and native primitives without introducing a new HTTP
library. Runtime UUID validation, pure field validation, and
page-local mutation coordination remain focused feature responsibilities.
No external form management, general schema library, or global
server-state store is required.

Those responsibilities should not be introduced solely to imitate
the features of an external HTTP library.

Axios or another HTTP library may be reconsidered if a concrete
requirement establishes a meaningful advantage.

A runtime schema-validation library may be reconsidered when
feature-specific response validation establishes sufficient complexity.

An HTTP request interception library may be reconsidered when the
existing Vitest mocking approach no longer provides adequate testing
clarity or maintainability.

An alternative upload mechanism may be evaluated if precise byte-level
upload progress becomes a requirement.

No additional technology should be adopted solely because it is popular
or might become useful in the future.

### 10.3. Protected Navigation Technology Evaluation

| Alternative                                         | Selected approach and rationale                                                                       |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Dedicated RBAC or permission library                | Typed effective roles and explicit React Router guards cover the currently implemented access policy. |
| JWT storage or client-managed authorization token   | Existing backend session cookies and verified identity remain authoritative.                          |
| Global redirect interceptor                         | Contextual route guards and operation-specific authentication state preserve 401/403 distinctions.    |
| Generic external return URL mechanism               | A pure TypeScript allowlist limits eligible internal protected destinations.                          |
| Advanced routing framework or another state manager | Declarative nested routes, Context, Hooks and location state remain sufficient.                       |

The frontend guard is not a replacement for server authorization, and
these decisions do not imply that future fine-grained permissions can
always be implemented through the two existing roles. Evaluate changes
at the frontend/backend contract boundary when actual requirements arise.

## 11. Dependency Governance

### 11.1. Adoption Criteria

New dependencies must be evaluated according to:

1. Actual implementation requirements.
2. Availability of native or existing alternatives.
3. Runtime compatibility.
4. Existing dependency and peer dependency compatibility.
5. Maintenance and security considerations.
6. Production bundle impact.
7. Licensing suitability.
8. Testability.
9. Long-term maintenance cost.

Production and development dependencies must remain distinct.

Native platform capabilities should undergo appropriate compatibility and
accessibility evaluation even when no additional package is required.

The existence of a new shared component does not independently establish
a requirement for an external component library.

Similarly, the existence of an HTTP integration requirement does not
independently establish a need for an external transport library.

### 11.2. Adoption Workflow

Before introducing or updating a dependency:

1. Identify the requirement and evaluate alternatives.
2. Review package versions, runtime requirements, and peer dependencies.
3. Evaluate maintenance, licensing, and security implications.
4. Select and install an appropriate version.
5. Review `package.json` and `package-lock.json` together.
6. Inspect the installed dependency inventory.
7. Execute relevant automated validation and dependency auditing.
8. Review the Git diff.
9. Commit and push the coherent change.

The following commands document the historical React Router evaluation and
installation procedure:

```bash
npm view react-router@latest version engines peerDependencies dependencies --json
npm install --save-exact react-router@8.5.3
npm ls --depth=0
npm run check
npm audit
```

These commands are a historical reference rather than instructions to
reinstall React Router or automatically adopt the latest available version.

Forced dependency resolution should not conceal unresolved compatibility
problems.

Potentially breaking automated dependency upgrades must not be applied
without impact evaluation.

### 11.3. Dependency Validation History

React Router was introduced as a focused production dependency before
Application Shell implementation.

Runtime and peer dependency review, package installation, TypeScript
validation, component tests, routing integration tests, production builds,
and local browser execution completed successfully.

The recorded Application Shell audit reported zero known vulnerabilities
at the time of execution.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations introduce:

- No production dependency additions.
- No development dependency additions.
- No dependency removals.
- No dependency version updates.
- No Node.js or npm migration.
- No package manifest changes.
- No lockfile changes.
- No Vitest or coverage configuration changes.
- No ESLint configuration changes.
- No formatting configuration changes.
- No additional npm scripts.
- No CI workflow changes.
- No repository protection changes.

The HTTP Client implementation does introduce one intentional Vite
configuration change for the development API proxy.

The existing Vitest configuration within `vite.config.ts` remains
unchanged.

The current direct dependency inventory remains:

| Dependency Category | Count |
| ------------------- | ----: |
| Production          |     3 |
| Development         |    21 |
| Total               |    24 |

The dependency count remains based on the package manifest verification
recorded on December 7, 2026.

No subsequent implementation introduced dependency changes.

The previous audit remains historical evidence rather than a current
security guarantee.

The separate December 12, 2026 dependency review recorded:

| Observation                        | Recorded Result                      |
| ---------------------------------- | ------------------------------------ |
| Vite                               | 8.4.0 (deduplicated)                 |
| Rolldown (transitive through Vite) | 1.3.4                                |
| npm audit                          | 0 known vulnerabilities at execution |
| npm update notice                  | 10.9.9 to 12.2.3; not applied        |

The consolidated Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation validation runs do not independently establish new
dependency audit results.

A successful dependency audit does not establish the absence of all
application vulnerabilities.

Dependency auditing should remain part of appropriate dependency review
and security maintenance.

Repeated audits are not required solely because component, CSS, HTTP
implementation, or documentation files have changed without dependency
modifications.

The backend security response inconsistency corrected in
`backend-mvp-v0.1.1` concerned runtime security error handling rather than
a frontend dependency defect.

No frontend package update was introduced to conceal or address that
backend-owned contract issue.

The backend password encoder correction in `backend-mvp-v0.1.2`
introduced an intentional backend dependency, Bouncy Castle
`bcprov-jdk18on:1.87`, to implement Argon2id. This is independently
governed within the backend repository. It neither changes the
frontend's 24 direct packages nor establishes a new frontend dependency
audit. Explicit SameSite configuration in backend v0.1.3 and the
effective-role contract in backend v0.1.4 were also independently
governed backend changes, without new backend dependencies or migrations.
The frontend adapts the identity consumer and navigation through its
existing packages rather than introducing another authorization framework.
No new audit result is implied by successful protected navigation tests.

### 11.4. Incremental Dependency Management

Dependency adoption may be separated from corresponding implementation
when doing so improves reviewability.

Meaningful progress should be committed and pushed regularly.

Artificial commits are not required.

The introduction of a native CSS capability, React Hook, browser API,
reusable React component, or shared TypeScript transport module does not
independently justify adding a new dependency.

The Design Tokens implementation introduced shared visual and theme
capabilities through the existing stack.

The Shared UI implementation introduced six reusable components through
the same established technology foundation.

The HTTP Client implementation introduced shared transport behavior,
request formats, error representations, and cancellation through native
browser capabilities.

The initial real backend integration confirmed the practical suitability
of that selected approach for the exercised scenarios.

Additional functionality should follow this incremental strategy unless
actual requirements establish a meaningful benefit from an external
dependency.

## 12. Technical Validation Baselines and Evolution

Recorded measurements provide historical reference points for dependency,
tooling, and production bundle evolution.

They do not establish permanent performance budgets or runtime performance
guarantees.

Detailed test inventories and historical coverage measurements are
maintained in the [Testing Strategy](./TESTING.md).

### 12.1. Technical Foundation Baseline

The initial frontend foundation established successful dependency
installation, local development execution, formatting, static analysis,
type validation, automated testing, coverage generation, and production
builds.

The first successful remote frontend CI execution was recorded on
December 2, 2026.

| Reference         | Recorded Value           |
| ----------------- | ------------------------ |
| Pull request      | #4                       |
| Branch            | `ci/frontend-validation` |
| Workflow          | `Frontend CI`            |
| Job               | `Frontend Validation`    |
| Workflow result   | Success                  |
| Workflow duration | 21 seconds               |
| Job duration      | 17 seconds               |

The initial remote execution reported zero known dependency vulnerabilities
at the time of installation.

Recorded local and remote production build comparison:

| Metric              | Local macOS |  CI Linux |
| ------------------- | ----------: | --------: |
| Transformed modules |          16 |        16 |
| HTML                |     0.39 kB |   0.39 kB |
| HTML (gzip)         |     0.26 kB |   0.26 kB |
| CSS                 |     0.31 kB |   0.31 kB |
| CSS (gzip)          |     0.20 kB |   0.20 kB |
| JavaScript          |   219.15 kB | 219.15 kB |
| JavaScript (gzip)   |    68.55 kB |  68.55 kB |
| Build duration      |      347 ms |     74 ms |

Recorded CSS and JavaScript artifact filenames:

```text
index-CvAa_uh8.css
index-ZZHtJv34.js
```

The final local validation of pull request #4 recorded a build duration of
262 ms, with unchanged reported asset sizes and filenames.

Subsequent pull request and main branch CI executions also completed
successfully.

Matching filenames and reported sizes do not independently establish
byte-for-byte equality of all artifacts.

The exact remote runtime versions and runner architecture were not
separately recorded.

Build durations measured in different environments are not controlled
performance benchmarks.

### 12.2. Application Shell Baseline

The historical locally validated Application Shell code reference is
`343c68e`.

Its final branch commit is `d5b3923`.

The branch was integrated through pull request #6, with merge commit
`3fa7fa5`.

Application Shell development introduced React Router as its only additional
direct production dependency.

Recorded JavaScript bundle evolution:

| Implementation Stage    | JavaScript | JavaScript (gzip) |
| ----------------------- | ---------: | ----------------: |
| Technical Foundation    |  219.15 kB |          68.55 kB |
| React Router installed  |  219.15 kB |          68.55 kB |
| Application composition |  256.61 kB |          81.67 kB |
| Main Layout             |  257.31 kB |          81.87 kB |
| Reader Layout           |  257.76 kB |          82.03 kB |
| Management Layout       |  258.86 kB |          82.25 kB |
| Initial routes          |  261.24 kB |          82.72 kB |
| Accessibility           |  262.12 kB |          82.97 kB |

Installing React Router without importing it did not increase the recorded
production JavaScript bundle size.

Application composition and declarative routing subsequently incorporated
the required routing implementation into the bundle.

Relative to Technical Foundation, the final Application Shell compressed
JavaScript bundle increased by 14.42 kB.

The compressed CSS bundle increased by 0.59 kB.

The final recorded local build transformed 102 modules and completed in
399 ms.

Recorded artifact filenames:

```text
index-Db4bebGW.css
index-BlRUO13Q.js
```

Detailed remote Application Shell CI metrics are not reproduced here.

### 12.3. Design Tokens, Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation Bundle Evolution

#### Design Tokens

The Design Tokens implementation extended the visual foundation without
introducing new dependencies.

| Reference           | Value            |
| ------------------- | ---------------- |
| Code reference      | `1898b74`        |
| Final branch commit | `e07d273`        |
| Pull request        | #7               |
| Merge commit        | `f8ee835`        |
| Integration date    | December 8, 2026 |

Recorded production bundle measurements:

| Implementation Stage         |     CSS | CSS (gzip) | JavaScript | JS (gzip) |
| ---------------------------- | ------: | ---------: | ---------: | --------: |
| Application Shell            | 2.10 kB |    0.79 kB |  262.12 kB |  82.97 kB |
| Shared design tokens         | 2.71 kB |    1.00 kB |  262.12 kB |  82.97 kB |
| Light and dark themes        | 3.14 kB |    1.12 kB |  262.12 kB |  82.97 kB |
| Application theme management | 3.50 kB |    1.17 kB |  263.11 kB |  83.30 kB |
| Theme preference control     | 3.94 kB |    1.27 kB |  263.75 kB |  83.47 kB |
| Layout token migration       | 4.57 kB |    1.25 kB |  263.75 kB |  83.47 kB |
| Visual accessibility         | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |

The first two increments expanded shared CSS without increasing the
reported JavaScript bundle size.

The theme management and preference control increments introduced the
corresponding React behavior.

The final two increments refined CSS without increasing the reported
JavaScript bundle size.

Matching reported sizes do not independently establish identical artifact
contents.

Relative to the Application Shell baseline:

| Metric              | Application Shell | Design Tokens |   Change |
| ------------------- | ----------------: | ------------: | -------: |
| CSS (gzip)          |           0.79 kB |       1.48 kB | +0.69 kB |
| JavaScript (gzip)   |          82.97 kB |      83.47 kB | +0.50 kB |
| Combined CSS and JS |          83.76 kB |      84.95 kB | +1.19 kB |

The differences are approximate because reported build measurements are
rounded.

Consolidated local validation was recorded on December 7 and December 8, 2026.

| Validation Date  | Transformed Modules | Build Duration |
| ---------------- | ------------------: | -------------: |
| December 7, 2026 |                 106 |         419 ms |
| December 8, 2026 |                 106 |         410 ms |

Both executions reported the same production asset sizes and filenames.

The consolidated production artifacts were:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

All 55 automated tests across seven test files passed.

The required pull request validation and post-merge continuous integration
also completed successfully.

Detailed remote execution measurements are not reproduced here.

#### Shared UI

The initial Shared UI implementation extends the available reusable
component inventory without introducing new dependencies.

| Reference           | Value            |
| ------------------- | ---------------- |
| Code reference      | `8095882`        |
| Final branch commit | `94b9657`        |
| Pull request        | #8               |
| Merge commit        | `a76394f`        |
| Integration date    | December 9, 2026 |

Its four code increments are:

| Commit    | Responsibility                    |
| --------- | --------------------------------- |
| `6dbbc8c` | Shared Button.                    |
| `e6f86b5` | Shared Input and Select.          |
| `658d573` | Shared LoadingIndicator.          |
| `8095882` | Shared ErrorState and EmptyState. |

The implementation introduces sixteen source and test files:

| File Category                  | Count |
| ------------------------------ | ----: |
| Component implementation files |     6 |
| Component test files           |     6 |
| CSS Modules                    |     4 |
| Total                          |    16 |

Recorded production bundle measurements:

| Implementation Stage       | Modules |     CSS | CSS (gzip) | JavaScript | JS (gzip) |
| -------------------------- | ------: | ------: | ---------: | ---------: | --------: |
| Design Tokens baseline     |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Shared Button              |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Shared Form Controls       |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Shared LoadingIndicator    |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Shared Interface States    |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Final Shared UI validation |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |

The reported HTML size remained 0.39 kB, or 0.26 kB after gzip
compression.

Recorded local build durations:

| Implementation Stage       | Build Duration |
| -------------------------- | -------------: |
| Design Tokens baseline     |         410 ms |
| Shared Button              |         421 ms |
| Shared Form Controls       |         383 ms |
| Shared LoadingIndicator    |         429 ms |
| Shared Interface States    |         494 ms |
| Final Shared UI validation |         626 ms |

The Design Tokens baseline corresponds to the consolidated local
December 8 validation.

The final Shared UI validation followed removal of the temporary
development preview.

All Shared UI build executions reported the established CSS and
JavaScript artifact filenames:

```text
index-C8SN_HGi.css
index-DSUWApYd.js
```

At the Shared UI baseline, the six initial shared UI components were not
yet imported into the production application tree. Their implementation
and component tests were validated by the existing TypeScript and automated
testing infrastructure, but their implementation and styles were not yet
consumed by the production application entry point.

The unchanged historical production bundle therefore did not establish
that the components had no future production bundle cost. Session
Authentication subsequently introduced functional consumers of shared UI
components; the combined production impact is recorded below.

The temporary development preview was not configured as an additional
production build entry point and was removed before final consolidated
validation.

#### HTTP Client

The HTTP Client implementation extends the technical infrastructure
without introducing new production or development dependencies.

| Reference           | Value                 |
| ------------------- | --------------------- |
| Development branch  | `feature/http-client` |
| Base merge commit   | `a76394f`             |
| Validated reference | `dd04184`             |
| Validation date     | December 11, 2026     |
| Current milestone   | M03                   |

Its four versioned implementation increments are:

| Commit    | Responsibility                             |
| --------- | ------------------------------------------ |
| `1c317cf` | Development API proxy.                     |
| `b7dc226` | Shared HTTP request infrastructure.        |
| `f695011` | Response handling and error normalization. |
| `dd04184` | Request formats and cancellation.          |

The implementation introduces:

| Change Category                       | Count |
| ------------------------------------- | ----: |
| Shared HTTP implementation files      |     2 |
| Shared HTTP test files                |     3 |
| New automated HTTP tests              |    52 |
| Existing configuration files modified |     1 |
| New production dependencies           |     0 |
| New development dependencies          |     0 |

The modified existing configuration file is `vite.config.ts`.

The fifth increment, Real Backend Connectivity, did not require an
additional versioned code change.

The sixth increment recorded documentation closure in `d7c4cac`.
PR #9 integrated the branch at `28a8fba` on December 12, 2026.

Recorded production bundle measurements:

| Implementation Stage              | Modules |     CSS | CSS (gzip) | JavaScript | JS (gzip) |
| --------------------------------- | ------: | ------: | ---------: | ---------: | --------: |
| Shared UI baseline                |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Request formats and cancellation  |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Final real integration validation |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |

The reported HTML size remained 0.39 kB, or 0.26 kB after gzip
compression.

Recorded local build durations:

| Implementation Stage               | Build Duration |
| ---------------------------------- | -------------: |
| Shared UI baseline                 |         626 ms |
| Development API proxy              |         575 ms |
| Shared HTTP request infrastructure |         579 ms |
| Response handling and errors       |         545 ms |
| Request formats and cancellation   |         508 ms |
| Final real integration validation  |         523 ms |

The consolidated HTTP Client execution followed completion of the initial
real backend integration and shutdown of the local development servers.

The HTTP Client build reported the established production artifacts:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

The reported module count, asset sizes, and filenames remained unchanged
relative to the Shared UI baseline.

At the HTTP Client baseline, the shared HTTP client was not yet imported
into the permanent production application tree.

The real browser integration imported the module directly through the
development server rather than introducing a permanent application
consumer.

The unchanged production bundle therefore does not establish that the
HTTP client has no future production bundle cost.

The subsequent Session Authentication implementation consumes the shared
HTTP client and shared UI in the production application tree. Its combined
bundle measurements are recorded below; they do not isolate the cost of
individual modules.

The development proxy configuration does not constitute a new
browser-side production runtime dependency.

#### Session Authentication

| Reference                     | Value                            |
| ----------------------------- | -------------------------------- |
| Development branch            | `feature/session-authentication` |
| Base merge commit             | `28a8fba`                        |
| Validated code reference      | `078cd5e`                        |
| Backend integration reference | `backend-mvp-v0.1.1`             |
| Consolidated validation date  | December 20, 2026                |
| Current milestone             | M03                              |

| Commit    | Responsibility                                        |
| --------- | ----------------------------------------------------- |
| `d1fae85` | Shared CSRF request infrastructure.                   |
| `c6d650a` | Session authentication API.                           |
| `2d11a84` | Authentication initialization at application startup. |
| `f22d01f` | Login and logout provider operations.                 |
| `95327df` | Functional login page.                                |
| `eae508b` | Layout authentication controls.                       |
| `93d5584` | Explicit session revalidation.                        |
| `a400c97` | Session recovery in the user interface.               |
| `078cd5e` | Visibility-based authenticated-session revalidation.  |

The implementation introduces no production or development dependency,
runtime migration, package manifest or lockfile change, or configuration
and tooling migration.

The initial CSRF increment retained the previous production bundle while
the helper was not yet consumed by a production feature. The completed
branch consumes the shared infrastructure through authentication
operations, application composition, routing, and the functional interface.

| Implementation Stage         | Modules |     CSS | CSS (gzip) | JavaScript | JS (gzip) |
| ---------------------------- | ------: | ------: | ---------: | ---------: | --------: |
| Integrated HTTP Client       |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| CSRF infrastructure          |     106 | 5.82 kB |    1.48 kB |  263.75 kB |  83.47 kB |
| Final Session Authentication |     122 | 9.40 kB |    1.97 kB |  275.95 kB |  87.05 kB |

The HTML measurement remains 0.39 kB (0.26 kB gzip). Relative to the
integrated HTTP Client baseline, the final reported build adds 16
transformed modules, 3.58 kB of gzip JavaScript, and 0.49 kB of gzip CSS.

The increased bundle includes functional authentication, previously
unconsumed infrastructure, and corresponding presentation. It must not be
attributed exclusively to the HTTP client, CSRF helper, or provider.

The initial CSRF increment build completed in 520 ms and the final
Session Authentication build in 813 ms. These individual measurements
are not controlled performance benchmarks.

#### User Registration

| Reference                     | Value                       |
| ----------------------------- | --------------------------- |
| Development branch            | `feature/user-registration` |
| Base merge commit             | `492103f`                   |
| Validated code reference      | `f9941f8`                   |
| Backend integration reference | `backend-mvp-v0.1.2`        |
| Consolidated validation date  | December 24, 2026           |
| Current milestone             | M03                         |

| Commit    | Responsibility                             |
| --------- | ------------------------------------------ |
| `cff3bcb` | Feature account registration API.          |
| `812667c` | Pure registration form validation.         |
| `5a48398` | Functional registration page.              |
| `f9941f8` | Registration routing and login navigation. |

No additional frontend runtime, production or development dependency,
package manifest, lockfile, or test configuration change was required.

| Implementation Stage              | Modules |     CSS | CSS (gzip) | JavaScript | JS (gzip) |
| --------------------------------- | ------: | ------: | ---------: | ---------: | --------: |
| Integrated Session Authentication |     122 | 9.40 kB |    1.97 kB |  275.95 kB |  87.05 kB |
| Final User Registration           |     126 | 9.40 kB |    1.97 kB |  281.76 kB |  88.45 kB |

The HTML measurement remains 0.39 kB (0.26 kB gzip). Relative to the
integrated Session Authentication baseline, the final build adds
four transformed modules, 5.81 kB JavaScript, and 1.40 kB gzip
JavaScript. CSS remains unchanged at reported precision. The resulting
bundle includes the functional registration page, API, validation,
and routing changes; it does not isolate the cost of individual modules.

The final build completed in 513 ms. The earlier 813 ms build
and the current result are individual observations, not evidence
of a reproducible runtime or build performance improvement.

#### Protected Navigation

| Reference                     | Value                          |
| ----------------------------- | ------------------------------ |
| Development branch            | `feature/protected-navigation` |
| Base merge commit             | `04a9398`                      |
| Validated code reference      | `4bf1b2a`                      |
| Backend integration reference | `backend-mvp-v0.1.4`           |
| Consolidated validation date  | December 29, 2026              |
| Current milestone             | M03                            |

| Commit    | Responsibility                                             |
| --------- | ---------------------------------------------------------- |
| `98f1a4c` | Effective roles in current user identity.                  |
| `3c67856` | Authentication-required routes.                            |
| `b007ba0` | Safe return destinations across authentication.            |
| `4bf1b2a` | Role-based administrative route protection and navigation. |

The implementation preserves the existing runtime, dependencies, lockfile,
scripts, test configuration and workflow.

| Implementation Stage         | Modules |      CSS | CSS (gzip) | JavaScript | JS (gzip) |
| ---------------------------- | ------: | -------: | ---------: | ---------: | --------: |
| Integrated User Registration |     126 |  9.40 kB |    1.97 kB |  281.76 kB |  88.45 kB |
| Final Protected Navigation   |     132 | 10.04 kB |    2.12 kB |  285.60 kB |  89.32 kB |

HTML remains 0.39 kB (0.26 kB gzip). Relative to registration, the
build adds six transformed modules, 0.64 kB CSS (0.15 kB gzip)
and 3.84 kB JavaScript (0.87 kB gzip), using the displayed rounded
measurements. This is approximately 1.36% additional uncompressed
JavaScript and 0.98% additional gzip JavaScript. The production
build took 473 ms versus the previous recorded 513 ms. Neither
the asset differences nor the timings isolate module-level costs or
establish reproducible runtime performance changes.

#### Measurement Interpretation

The reported module counts, filenames, and rounded sizes remain useful
historical references rather than cryptographic verification of complete
artifact equality.

Individual build duration differences do not independently establish
a reproducible performance improvement or regression.

The HTTP Client, Session Authentication, User Registration, and Protected
Navigation implementations have not been evaluated through a controlled
application runtime performance benchmark.

Detailed automated test execution history remains in the
[Testing Strategy](./TESTING.md).

### 12.4. Consolidated Technical Baseline

| Metric                  | Technical Foundation | Application Shell | Design Tokens | Shared UI | HTTP Client | Session Authentication | User Registration | Protected Navigation |
| ----------------------- | -------------------: | ----------------: | ------------: | --------: | ----------: | ---------------------: | ----------------: | -------------------: |
| Production dependencies |                    2 |                 3 |             3 |         3 |           3 |                      3 |                 3 |                    3 |
| Transformed modules     |                   16 |               102 |           106 |       106 |         106 |                    122 |               126 |                  132 |
| HTML                    |              0.39 kB |           0.39 kB |       0.39 kB |   0.39 kB |     0.39 kB |                0.39 kB |           0.39 kB |              0.39 kB |
| HTML (gzip)             |              0.26 kB |           0.26 kB |       0.26 kB |   0.26 kB |     0.26 kB |                0.26 kB |           0.26 kB |              0.26 kB |
| CSS                     |              0.31 kB |           2.10 kB |       5.82 kB |   5.82 kB |     5.82 kB |                9.40 kB |           9.40 kB |             10.04 kB |
| CSS (gzip)              |              0.20 kB |           0.79 kB |       1.48 kB |   1.48 kB |     1.48 kB |                1.97 kB |           1.97 kB |              2.12 kB |
| JavaScript              |            219.15 kB |         262.12 kB |     263.75 kB | 263.75 kB |   263.75 kB |              275.95 kB |         281.76 kB |            285.60 kB |
| JavaScript (gzip)       |             68.55 kB |          82.97 kB |      83.47 kB |  83.47 kB |    83.47 kB |               87.05 kB |          88.45 kB |             89.32 kB |

The package manifest declares 21 direct development dependencies,
as verified on December 7, 2026.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations introduce no dependency changes.

The current direct dependency inventory therefore remains at 24 packages.

The Shared UI, HTTP Client, Session Authentication, User Registration, and Protected Navigation
implementations
preserve the existing structural and semantic design token inventory.

| Foundation Indicator                                                  | Current Count |
| --------------------------------------------------------------------- | ------------: |
| Direct production dependencies                                        |             3 |
| Direct development dependencies                                       |            21 |
| Total direct dependencies                                             |            24 |
| Shared design tokens                                                  |            33 |
| Shared application layouts                                            |             3 |
| Theme preferences                                                     |             3 |
| Visual themes                                                         |             2 |
| General-purpose UI components                                         |             6 |
| Shared UI CSS Modules                                                 |             4 |
| Shared UI component test files                                        |             6 |
| Shared HTTP implementation files (excluding CSRF)                     |             2 |
| Shared HTTP test files (excluding CSRF)                               |             3 |
| Shared CSRF implementation files                                      |             1 |
| Shared CSRF test files                                                |             1 |
| Authentication API and context files                                  |             2 |
| Authentication provider files                                         |             1 |
| Authentication, registration and access presentation components/pages |             4 |
| Authentication and registration CSS Modules                           |             3 |
| Registration API implementation files                                 |             1 |
| Registration validation implementation files                          |             1 |
| Route guard implementation files                                      |             2 |
| Return destination validation implementation files                    |             1 |
| Automated test files                                                  |            31 |
| Passing automated tests                                               |           546 |

The number of transformed production modules must not be interpreted as
the total number of source files or installed dependency packages.

The shared UI and HTTP inventories represent reusable infrastructure.
Some of these modules are now consumed by the functional authentication
and registration interfaces; the inventory does not imply that every reusable component
or HTTP operation has a production feature consumer.

The current production bundle measurements do not establish a demonstrated
requirement for immediate optimization.

### 12.5. Latest Local Validation

#### Protected Navigation — December 29, 2026

The current validated code reference is `4bf1b2a` on
`feature/protected-navigation`, based on frontend main `04a9398`.
Integration used backend `backend-mvp-v0.1.4`, commit
`fd21ac09269271a8c7d859e2c9ba340e94405d3f`. The backend JAR was
built locally and exercised through Chrome and the Vite proxy,
with the existing test database and isolated temporary storage.
The previously established backend suite contains 530 passing tests.

```bash
npm run check
npm run test:coverage
```

| Validation                  | Result                 |
| --------------------------- | ---------------------- |
| Formatting validation       | Passed                 |
| ESLint                      | Passed                 |
| TypeScript                  | Passed                 |
| Automated tests             | 546 passed in 31 files |
| V8 coverage execution       | 546 passed in 31 files |
| Production build            | Passed                 |
| Ordinary Vitest duration    | 38.44 s                |
| Coverage execution duration | 42.00 s                |

These are code-only validation results before documentation closure,
not CI results for the final submitted revision.

| Coverage Metric | User Registration | Protected Navigation | Shared API |
| --------------- | ----------------: | -------------------: | ---------: |
| Statements      |            98.47% |               98.67% |       100% |
| Branches        |            97.39% |               97.94% |       100% |
| Functions       |              100% |                 100% |       100% |
| Lines           |            98.44% |               98.65% |       100% |

| Module                | Statements | Branches | Functions |  Lines |
| --------------------- | ---------: | -------: | --------: | -----: |
| authApi               |       100% |     100% |      100% |   100% |
| authContext           |       100% |     100% |      100% |   100% |
| RequireAuthentication |       100% |     100% |      100% |   100% |
| RequireRole           |       100% |     100% |      100% |   100% |
| returnDestination     |       100% |     100% |      100% |   100% |
| AccessDeniedPage      |       100% |     100% |      100% |   100% |
| AppRouter             |       100% |     100% |      100% |   100% |
| MainLayout            |       100% |     100% |      100% |   100% |
| ManagementLayout      |       100% |   87.50% |      100% |   100% |
| AuthProvider          |     98.82% |   97.43% |      100% | 98.82% |
| AuthControls          |        90% |   93.33% |      100% |    90% |
| LoginPage             |     96.42% |   92.50% |      100% | 96.29% |
| RegistrationPage      |     98.70% |   95.55% |      100% | 98.63% |

The remaining uncovered source-line references and coverage limitations
are documented in [Testing Strategy](./TESTING.md). No new coverage
threshold or exclusion was introduced.

##### Current Production Build

| Metric              |    Result |
| ------------------- | --------: |
| Vite version        |     8.4.0 |
| Transformed modules |       132 |
| HTML                |   0.39 kB |
| HTML (gzip)         |   0.26 kB |
| CSS                 |  10.04 kB |
| CSS (gzip)          |   2.12 kB |
| JavaScript          | 285.60 kB |
| JavaScript (gzip)   |  89.32 kB |
| Build duration      |    473 ms |

Recorded production artifacts:

```text
dist/index.html
dist/assets/index-CNnITBE_.css
dist/assets/index-DE6vv9ts.js
```

##### Current Execution Environment

Node.js 22.23.5, npm 10.9.9, Vitest 5.1.2 and the established
test setup were retained.

| Execution      | jsdom Environments | Aggregate Environment Initialization | Tracked Time Share |
| -------------- | -----------------: | -----------------------------------: | -----------------: |
| Ordinary tests |                 31 |                              58.92 s |                56% |
| Coverage       |                 31 |                              55.59 s |                51% |

Aggregate worker environment initialization can exceed wall-clock
duration. The informational optimization suggestion does not establish
a test infrastructure defect. No test isolation change, worker pool
change or runtime migration was introduced. These timings and sizes
were transcribed from the recorded December 29 terminal output,
not a fresh execution during this documentation revision.

##### Current Frontend Reference

The four code increments were committed and pushed; local and remote
branch references matched at `4bf1b2a` before documentation work.
Documentation formatting, final branch diff review, documentation
commit and push, protected frontend PR checks, merge, and post-merge
CI remain pending.

No new dependency audit was recorded. The 24-direct-package baseline
and historical December 12 audit remain distinguishable from the
current code validation.

#### Historical User Registration — December 24, 2026

The validated code reference was:

```text
feature/user-registration
f9941f8
```

The backend integration reference for User Registration was `backend-mvp-v0.1.2`.
The backend main and tag were verified at commit
`61c312a15fb705f4f146350e146e3a85676cfe9b`. Manual browser
validation used the packaged backend JAR, existing test database,
isolated temporary storage, and unchanged loopback development proxy.

Consolidated frontend validation used the existing commands:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check main...HEAD
git --no-pager diff --stat main...HEAD
git status --short --branch
```

| Validation Responsibility                 | Result                 |
| ----------------------------------------- | ---------------------- |
| Formatting validation                     | Passed                 |
| ESLint                                    | Passed                 |
| TypeScript                                | Passed                 |
| Automated tests                           | 381 passed in 27 files |
| V8 coverage execution                     | 381 passed in 27 files |
| Production build                          | Passed                 |
| Git diff whitespace check                 | Passed                 |
| Working tree before documentation updates | Clean                  |
| Remote code branch synchronization        | Confirmed              |

The registration branch adds 114 tests across three new files and
extensions to two existing suites. The direct dependency inventory
remains unchanged. No new dependency audit was recorded.

| Coverage Metric | HTTP Client Baseline | Session Authentication | User Registration | Shared API |
| --------------- | -------------------: | ---------------------: | ----------------: | ---------: |
| Statements      |               99.37% |                 98.20% |            98.47% |       100% |
| Branches        |               99.25% |                 97.15% |            97.39% |       100% |
| Functions       |                 100% |                   100% |              100% |       100% |
| Lines           |               99.37% |                 98.19% |            98.44% |       100% |

| Authentication or Registration Module | Statements | Branches | Functions |  Lines |
| ------------------------------------- | ---------: | -------: | --------: | -----: |
| AuthProvider                          |     98.82% |   97.43% |      100% | 98.82% |
| AuthControls                          |     88.88% |   90.90% |      100% | 88.88% |
| LoginPage                             |     96.36% |   91.66% |      100% | 96.22% |
| registrationApi                       |       100% |     100% |      100% |   100% |
| registrationValidation                |       100% |     100% |      100% |   100% |
| RegistrationPage                      |     98.66% |   94.87% |      100% | 98.59% |

The remaining uncovered registration line is a defensive disabled
session-retry handler return at line 159. It was inspected and accepted
without introducing an artificial test or coverage exclusion.
The prior authentication, entry point, and layout defensive-path
findings remain documented in [Testing Strategy](./TESTING.md).

##### Registration Production Build

| Metric              |    Result |
| ------------------- | --------: |
| Vite version        |     8.4.0 |
| Transformed modules |       126 |
| HTML                |   0.39 kB |
| HTML (gzip)         |   0.26 kB |
| CSS                 |   9.40 kB |
| CSS (gzip)          |   1.97 kB |
| JavaScript          | 281.76 kB |
| JavaScript (gzip)   |  88.45 kB |
| Build duration      |    513 ms |

Recorded production artifacts:

```text
dist/index.html
dist/assets/index-DbxM_bBb.css
dist/assets/index-BK0biEtg.js
```

##### Registration Execution Environment

Node.js 22.23.5, npm 10.9.9, Vitest 5.1.2, and the existing
test environment were retained. The Vitest ordinary execution
completed in 30.61 seconds and coverage execution in 33.28 seconds.

| Execution      | jsdom Environments | Aggregate Environment Initialization | Tracked Time Share |
| -------------- | -----------------: | -----------------------------------: | -----------------: |
| Ordinary tests |                 27 |                              48.82 s |                60% |
| Coverage       |                 27 |                              47.43 s |                55% |

Parallel workers may produce aggregate initialization durations
greater than elapsed time. These informational diagnostics do
not require an isolation, worker pool, or runtime migration.
The reported build and test durations are local observations,
not controlled performance benchmarks.

##### Registration Frontend Reference

The clean code-only comparison against main at `f9941f8` reported:

```text
12 files changed, 1814 insertions(+), 21 deletions(-)
```

These results precede the registration documentation changes.
Registration subsequently completed documentation commit `c52790f`,
required remote checks and protected integration through PR #11
at `04a9398`. Post-merge CI passed.

#### Historical Session Authentication Local Validation

The validated Session Authentication code reference was:

```text
078cd5e
```

Consolidated automated validation was executed on December 20, 2026,
following completion of the recorded real backend integration scenarios.

The final consolidated execution used the existing validation commands:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check main...HEAD
git --no-pager diff --stat main...HEAD
git status --short --branch
```

| Validation Responsibility                 | Result    |
| ----------------------------------------- | --------- |
| Formatting validation                     | Passed    |
| ESLint                                    | Passed    |
| TypeScript validation                     | Passed    |
| Automated tests                           | Passed    |
| V8 coverage generation                    | Passed    |
| Production build                          | Passed    |
| Git diff whitespace check                 | Passed    |
| Working tree before documentation updates | Clean     |
| Remote code branch synchronization        | Confirmed |

All 267 tests across 24 test files passed in both ordinary and coverage
executions. This represents 121 additional tests and eight additional
test files relative to the integrated HTTP Client baseline.

Recorded consolidated coverage:

| Coverage Metric | HTTP Client Baseline | Session Authentication | Shared API |
| --------------- | -------------------: | ---------------------: | ---------: |
| Statements      |               99.37% |                 98.20% |       100% |
| Branches        |               99.25% |                 97.15% |       100% |
| Functions       |                 100% |                   100% |       100% |
| Lines           |               99.37% |                 98.19% |       100% |

The shared API scope now includes the CSRF helper alongside the HTTP
client and error module. All six shared UI components, authentication
context, and authentication API retain 100% across the four metrics.

| Authentication Module | Statements | Branches | Functions |  Lines |
| --------------------- | ---------: | -------: | --------: | -----: |
| AuthProvider          |     98.82% |   97.43% |      100% | 98.82% |
| AuthControls          |     88.23% |   90.47% |      100% | 88.23% |
| LoginPage             |     96.22% |      90% |      100% | 96.07% |

The reviewed uncovered paths include the inactive-provider operation
guard, defensive busy-operation guards in authentication controls and the
login page, and the existing application entry point and Management
Layout coverage findings. These are accepted local validation boundaries,
not a requirement to introduce artificial tests solely to increase
reported coverage.

The initial CSRF increment on December 18 recorded 163 passing tests
across 17 files and overall coverage of 99.39% statements and lines,
99.31% branches, and 100% functions.

Detailed current and historical coverage measurements remain in
[Testing Strategy](./TESTING.md).

##### Historical Session Authentication Production Build

| Metric              |    Result |
| ------------------- | --------: |
| Vite version        |     8.4.0 |
| Transformed modules |       122 |
| HTML                |   0.39 kB |
| HTML (gzip)         |   0.26 kB |
| CSS                 |   9.40 kB |
| CSS (gzip)          |   1.97 kB |
| JavaScript          | 275.95 kB |
| JavaScript (gzip)   |  87.05 kB |
| Build duration      |    813 ms |

Recorded production artifacts:

```text
dist/index.html
dist/assets/index-DbxM_bBb.css
dist/assets/index-DwpR6A9J.js
```

The changed asset sizes and filenames reflect the functional integration
of authentication and its consuming infrastructure. Measurements are
rounded Vite output, not isolated per-feature performance results.

##### Historical Execution Environment Observations

The ordinary test execution completed in 28.68 seconds and the coverage
execution in 29.90 seconds.

| Execution               | jsdom Environments | Aggregate Environment Initialization | Tracked Time Share |
| ----------------------- | -----------------: | -----------------------------------: | -----------------: |
| Ordinary test execution |                 24 |                              47.34 s |                61% |
| Coverage execution      |                 24 |                              44.89 s |                58% |

The aggregate environment initialization measurements are not equivalent
to total elapsed time. Parallel execution may produce aggregate
initialization durations greater than the overall wall-clock duration.

For historical comparison:

| Validation Stage                        | Ordinary Tests | Coverage |
| --------------------------------------- | -------------: | -------: |
| Final Shared UI validation              |        24.82 s |  23.71 s |
| HTTP request formats and cancellation   |        16.79 s |  17.88 s |
| Final HTTP integration validation       |        20.74 s |  25.41 s |
| Initial CSRF infrastructure             |        22.51 s |  21.81 s |
| Final Session Authentication validation |        28.68 s |  29.90 s |

These diagnostics remain informational. All test files completed successfully
without changing test isolation, worker pool, runtime, or coverage
configuration.

Focused test execution, type checking, and related linting supported
incremental development; the full suite was executed at branch closure.
The durations do not establish a reproducible performance regression or
improvement. No new dependency audit is established by this run.

##### Historical Backend Environment Observations

Initial real integration against `backend-mvp-v0.1.0` recorded
successful backend startup durations of 22.175 seconds and 22.378 seconds
with temporary DEBUG logging. These historical observations are not
controlled performance benchmarks.

The Session Authentication integration verified that backend main and the
corrected tag pointed to the same commit:

```text
2c9134eda8ed9c37f007ae32a0af984dcb7648db
backend-mvp-v0.1.1
```

The recorded environment included Java 25.0.4.1 LTS, Docker Engine 24.0.6,
and PostgreSQL 18.6. The existing backend Maven Wrapper completed
`./mvnw clean package -DskipTests` in 17.603 seconds, compiling 153
production and 84 test source files and generating the executable
`target/metopa-0.0.1-SNAPSHOT.jar`. This packaging run did not rerun the
504 backend tests previously validated with the correction.

The existing PostgreSQL container accepted connections. Runtime
configuration used the test database, temporary storage, and loopback
binding as described in Section 7.4.

Actual application requests verified initial anonymous identity,
form-encoded login with fresh CSRF headers, authenticated identity,
session persistence, logout, session revalidation between tabs sharing
the same browser context, and recovery after backend interruption.
No versioned backend modification was required for these scenarios.

##### Historical Frontend Reference

The frontend repository was clean and synchronized at:

```text
feature/session-authentication
078cd5e
```

The code-only comparison against main reported 25 changed files,
3,389 insertions, and 44 deletions before documentation changes.

Subsequent session authentication documentation was committed at
`c9dd16c` and integrated through frontend PR #10 at `492103f`,
with successful pre-merge and post-merge validation.

### 12.6. Validation Boundaries

Successful local validation does not independently establish:

- Successful remote validation of the final branch revision.
- Completed protected integration.
- Complete cross-browser compatibility.
- Complete responsive and visual correctness.
- Absence of initial theme presentation differences.
- Complete assistive technology compatibility.
- Complete accessibility conformance.
- Complete backend integration correctness.
- Complete frontend authentication behavior.
- Complete authorization and protected navigation behavior.
- Functional MVP completion.
- Production deployment readiness.

#### Shared UI Boundaries

Local manual browser review of the initial Shared UI implementation
was confirmed.

Successful component presentation in Light, Dark, and System theme
modes was explicitly confirmed.

The temporary preview consumed the actual shared component implementations
and existing global styles.

All 21 queried CSS custom properties were available.

The temporary preview was removed without being committed.

The recorded manual review does not independently establish successful
execution of every individual browser, responsive, keyboard, reduced-motion,
forced-colors, or accessibility scenario.

The preview also did not independently revalidate the full application
theme persistence lifecycle.

#### HTTP Integration Boundaries

The initial real backend integration confirmed native Fetch communication,
Vite proxy behavior, JSON serialization, form-encoded authentication,
session cookie continuity, CSRF transmission, logout, cancellation,
error classification, and recovery following connectivity interruptions.

The subsequent Session Authentication validation against the corrected
backend confirmed the functional login flow, identity initialization,
session persistence, logout, visibility-based revalidation after logout
in another tab, and explicit recovery after backend interruption.

User Registration subsequently confirmed the functional registration
form against the updated backend reference, including HTTP 201 creation,
explicit login, HTTP 409 conflicts, long and multibyte password
handling, preservation of password whitespace, and session recovery.
These manual results complement the controlled automated tests.

Backend v0.1.3 subsequently established explicit SameSite=Lax.
Protected Navigation exercised the actual browser and backend v0.1.4,
including protected-route redirects, safe return navigation, separate
regular and administrator identities, and selected real HTTP 401/403/200
authorization outcomes. The regular user's session survived a
forbidden administrative request. These operational results are separate
from the 546 controlled Vitest tests.

The recorded validations do not establish:

- Integration of all documented backend operations.
- Exhaustive protected navigation and authorization behavior across all future resources.
- Exhaustive registration email and Unicode validation parity.
- Newly induced live registration-page HTTP 400 and 403 rejection paths.
- Real post-transmission ambiguous registration mutation failures.
- Exhaustive CSRF token invalidation and logout-without-CSRF browser behavior.
- Exact server-side session timeout.
- Immediate browser cookie removal behavior after logout.
- Instantaneous cross-tab synchronization or continuous background polling.
- Real multipart upload transmission.
- Complete binary content integration.
- Comprehensive administrative authorization.
- Automated browser-based end-to-end coverage.
- Production HTTPS and session cookie behavior.

The original backend security response inconsistency was independently
corrected in `backend-mvp-v0.1.1`. The frontend must continue to preserve
the actual HTTP response rather than translate backend or intermediary
statuses.

#### Tooling and Production Boundaries

The current jsdom-based tests and V8 coverage results do not establish
actual CSS rendering or complete browser behavior.

Shared UI and HTTP infrastructure now have functional authentication
and registration consumers. Broader resource retrieval, upload, additional forms, and
asynchronous feature workflows require subsequent validation.

Production bundle measurements reflect current consumers, not isolated
module costs or future feature requirements.

No new dependency vulnerability assessment was recorded during the
consolidated Session Authentication, User Registration, or Protected Navigation validation.
The separate December 12 audit remains historical evidence.

Documentation closure and final documentation formatting and Git diff
verification remain pending. Required pull request validation must
execute against the final submitted revision.

The current project does not define mandatory production bundle size
limits or require a dedicated performance monitoring platform.
Performance improvements should address observed and reproducible
application requirements.

### 12.7. Next Technology Evolution

M01 and M02 are complete and integrated. M03 — HTTP and Authentication
remains in progress.

HTTP Client was integrated through PR #9 at `28a8fba`. Session
Authentication was integrated through PR #10 at `492103f`, with
267 passing tests and successful protected integration checks.

User Registration was integrated through PR #11 at `04a9398` with
381 passing tests and successful protected integration checks.

The current development branch is `feature/protected-navigation`,
with four implementation increments and consolidated local validation
completed at `4bf1b2a`.

The current implementation establishes:

- Native shared HTTP request, response, and error handling.
- Relative API paths, development proxy, and native cancellation.
- Dynamic CSRF header retrieval before registration and session mutations.
- Feature-owned authentication and registration operations with runtime
  identity, role and account identifier validation.
- Shared session initialization, operation coordination, explicit and
  visibility-based revalidation, and contextual recovery.
- Functional login/logout and registration with exact password handling.
- Authentication-required routes, role-aware administration, access-denied
  feedback, and allowlisted internal return destinations.
- Actual browser and backend integration using v0.1.4.

These capabilities were implemented without additional frontend
dependencies or runtime migration. Consolidated validation passed 546 tests.

Documentation closure, protected integration and post-merge validation
remain pending for Protected Navigation.

#### Independent Backend Corrections

The independent `fix/security-error-responses` branch integrated on
December 15, 2026, through backend PR #41 at `2c9134e`, publishing
`backend-mvp-v0.1.1` for Session Authentication. Backend PR #42
subsequently integrated on December 22, 2026, at `61c312a`,
publishing `backend-mvp-v0.1.2` for User Registration. The latter
corrects the password encoder mismatch by using Argon2id for new
passwords, retaining BCrypt verification for legacy hashes.

Backend PR #43 subsequently established explicit SameSite=Lax on
December 26, 2026, publishing `backend-mvp-v0.1.3` at `0f14fdf`.
Backend PR #44 integrated effective current user roles on December 27
and published `backend-mvp-v0.1.4` at `fd21ac0`. The previously
published tags remain preserved. The current backend reference passed
530 tests and pre- and post-merge CI, with operational JAR validation.

Neither backend change requires an added frontend package, credential
transformation, change to the rendering strategy, or weakening of
backend security. Effective roles are consumed through the existing
frontend identity contract. The separately validated backend authorization
continues to be authoritative.

#### Remaining M03 Frontend Development

| Branch                           | Primary Technical Responsibility         | Status                                                                    |
| -------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------- |
| `feature/http-client`            | Shared HTTP infrastructure.              | Integrated — PR #9                                                        |
| `feature/session-authentication` | Shared session lifecycle.                | Integrated — PR #10                                                       |
| `feature/user-registration`      | Account registration interface.          | Integrated — PR #11                                                       |
| `feature/protected-navigation`   | Session-aware and role-aware navigation. | Implementation validated; documentation and protected integration pending |
| `ci/e2e-foundation`              | Initial Playwright infrastructure.       | Planned                                                                   |

After Protected Navigation completes documentation closure and protected
integration, the remaining planned M03 branch establishes initial
controlled browser-based end-to-end infrastructure, with isolated
database and backend storage resources.

The validated authentication and administrative contracts can be reused
for that subsequent work; neither the current Vitest coverage nor manual
browser validation replaces actual automated browser journeys.

The shared UI and HTTP infrastructure, authentication context, and
registration capability should be reused through their existing
responsibility boundaries. Additional controls, variants, and
infrastructure should be introduced only when corresponding functional
requirements justify them.

The theme context remains independent of authentication and session state.

Playwright adoption will require explicit dependency and environment
compatibility review. No Playwright version is currently pinned or
installed. Any necessary dependency or runtime change must follow the
established dependency governance process.

Functional resource-specific interfaces and production integration
remain subsequent responsibilities.

### 12.8. Technology Change Management

Significant technology changes should document:

- The problem being addressed.
- Limitations of the existing approach.
- Alternatives considered.
- The selected solution.
- Runtime and dependency compatibility.
- Architectural implications.
- Testing and validation requirements.
- Backend integration implications.
- Maintenance and security implications.

Technology documentation must remain synchronized with actual dependency
versions, verified compatibility, established tooling, implemented
capabilities, recorded validation, and known limitations.

Historical measurements must remain distinguishable from current results.

Dependency counts should reflect the actual package manifest rather than
estimates derived from previous documentation.

Production build measurements should identify the corresponding
implementation reference and validation context.

Unchanged production asset sizes must not be interpreted as proof that
unconsumed source code has no future production cost.

Local validation, manual browser review, real backend integration,
remote validation, and protected integration must remain distinguishable.

Mocked HTTP testing must remain distinguishable from actual browser
and backend communication.

Historical dependency audit results must not be represented as current
security guarantees.

Backend contract inconsistencies must be addressed at their corresponding
architectural boundary rather than concealed through unnecessary frontend
technology changes.

The approved technology stack provides an initial foundation rather than
an irreversible constraint.

The project should remain capable of adopting newer development environments,
compatible runtime versions, and justified improvements without unnecessary
architectural restructuring.

The Design Tokens, Shared UI, HTTP Client, Session Authentication,
User Registration, and Protected Navigation implementations demonstrate incremental technology evolution through existing application and browser
capabilities.

None of these implementations required expansion of the dependency
inventory or replacement of the established development infrastructure.

Additional technologies should be adopted when actual implementation
requirements justify their maintenance and operational costs.

Technology evolution should support the maintainability, reliability,
accessibility, and functional requirements of Metopa.
