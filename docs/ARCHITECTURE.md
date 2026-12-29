# Frontend Architecture

## 1. Purpose

This document defines the architectural principles, application structure,
dependency boundaries, component responsibilities, state management, and
integration patterns for the Metopa frontend MVP.

The architecture prioritizes simplicity, maintainability, high cohesion,
low coupling, testability, accessibility, and incremental development.

This document is the primary reference for frontend architectural decisions.
Detailed functional requirements, visual specifications, HTTP contracts,
validation evidence, and implementation planning are maintained in their
corresponding documents.

Architectural descriptions distinguish implemented responsibilities,
validated integration behavior, planned functionality, deferred decisions,
and known limitations.

Related documentation:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

## 2. Architectural Context

### 2.1. Independent Frontend Application

Metopa consists of two independently maintained applications.

| Application | Repository                  |
| ----------- | --------------------------- |
| Backend     | `WardAndre/metopa`          |
| Frontend    | `WardAndre/metopa-frontend` |

The frontend is implemented as a client-side rendered single-page application
(SPA) using React, TypeScript, and Vite.

The applications maintain independent source code, dependency management,
architecture, builds, automated tests, continuous integration, versioning,
and release history.

Their integration boundary is the backend REST API.

The frontend does not depend directly on backend Java classes, repositories,
database schemas, or internal module implementations.

The selected polyrepo organization remains unchanged.

Backend contract changes must be implemented, validated, and reviewed in
the backend repository independently of frontend changes.

### 2.2. Backend Reference

The frontend MVP uses the following validated backend reference:

| Reference                       | Value                                      |
| ------------------------------- | ------------------------------------------ |
| Repository                      | `WardAndre/metopa`                         |
| Current reference tag           | `backend-mvp-v0.1.4`                       |
| Current reference commit        | `fd21ac0`                                  |
| Full current commit             | `fd21ac09269271a8c7d859e2c9ba340e94405d3f` |
| Session cookie baseline         | `backend-mvp-v0.1.3` (`0f14fdf`)           |
| Registration baseline           | `backend-mvp-v0.1.2` (`61c312a`)           |
| Session authentication baseline | `backend-mvp-v0.1.1` (`2c9134e`)           |
| Historical MVP tag              | `backend-mvp-v0.1.0` (`4bfc47e`)           |

Backend documentation:

- [Backend repository](https://github.com/WardAndre/metopa).
- [Backend architecture](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/ARCHITECTURE.md).
- [Backend API documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/API.md).

The backend remains authoritative for authentication, authorization, resource
ownership, business validation, work and installment lifecycle, publication,
library membership, reading progress, moderation, file storage, reconciliation,
and data persistence.

Frontend presentation and validation must respect these responsibilities.

The shared HTTP infrastructure and initial real backend integration were
validated against `backend-mvp-v0.1.0` during `feature/http-client`.
The initial integration required no backend source code or versioned
configuration changes.

An independently implemented backend security response correction was
integrated on December 15, 2026, through backend PR #41, merge commit
`2c9134e`. The published `backend-mvp-v0.1.1` tag establishes the
corrected baseline for permanent frontend session authentication. The
backend validation included 504 passing tests, successful pre-merge
and post-merge CI, and real HTTP verification using the executable JAR.

The frontend session authentication implementation was validated
against that corrected backend reference without additional backend
source or versioned configuration changes.

Registration contract verification subsequently identified a mismatch
between the documented password length of 12–128 UTF-16 code units
and the BCrypt limit of 72 UTF-8 bytes. The independent backend
`fix/password-encoding` branch corrected the encoder implementation
without changing the public registration request, response, or validation
contract.

Backend PR #42 was integrated on December 22, 2026, with merge commit
`61c312a` (full commit `61c312a15fb705f4f146350e146e3a85676cfe9b`).
The backend passed 522 tests with no failures, errors, or skipped tests,
and successful pre-merge and post-merge CI. Operational JAR validation
confirmed long and multibyte passwords, login compatibility with existing
BCrypt credentials, and preservation of the backend security contract.

The published `backend-mvp-v0.1.2` tag is the historical reference
for registration integration. Section 11.7 describes the responsibility
boundary for password handling.

The separate backend branch `fix/session-cookie-samesite` established
explicit SameSite=Lax for the browser-managed JSESSIONID cookie. Backend
PR #43 was integrated on December 26, 2026, at merge commit `0f14fdf`
(tag `backend-mvp-v0.1.3`), with 524 passing tests, pre- and post-merge
CI, and operational HTTP and browser validation. Existing authentication,
authorization, CSRF, session rotation, and HTTP contracts were preserved.

Protected navigation contract verification subsequently identified that
the username-only current identity contract did not provide an appropriate
basis for administrative navigation. The independent backend extension
`feature/current-user-roles` was integrated on December 27, 2026, through
backend PR #44 (merge commit `fd21ac0`, tag `backend-mvp-v0.1.4`).
All 530 backend tests passed, with zero failures, errors, or skipped tests,
and successful pre- and post-merge CI and operational JAR verification.

The current identity response includes public effective roles derived from
Spring Security authorities. It does not transfer authorization ownership
to the frontend. Sections 11.8 and 11.9 document the cookie configuration
and identity contract changes. All four earlier tags remain preserved.

Future backend corrections or contract extensions must establish an explicit
updated integration reference after implementation, review, and validation.

### 2.3. System Context

The integrated system follows this relationship:

```mermaid
flowchart LR
    User["User"] --> Browser["Web Browser"]
    Browser --> Frontend["Metopa Frontend"]
    Frontend <-->|REST API| Backend["Metopa Backend"]
    Backend --> Database[("PostgreSQL")]
    Backend --> Storage["File Storage"]
```

The frontend must not access PostgreSQL or backend file storage directly.

Backend resource access must follow the applicable HTTP contracts and
security requirements.

The frontend application remains independently executable.

Shared HTTP communication is now implemented, and initial connectivity
with the actual backend has been validated.

The permanent login screen and shared authentication controls now consume
the authentication API through the application-level session provider.
The provider establishes the current authenticated identity and coordinates
session operations through the existing shared HTTP infrastructure.

The permanent registration screen also consumes a feature-owned API
operation through the same transport and CSRF infrastructure. It creates
accounts without establishing an authenticated frontend state.

Other resource-specific screens remain placeholders or planned.
The current architecture establishes the integration foundation,
account registration, functional session authentication, and protected
navigation. Route access and role-aware presentation consume the shared
identity context without creating a parallel authentication system.
This does not imply complete frontend and backend resource integration.

### 2.4. Current Implementation Context

M01 — Technical Foundation was completed on December 3, 2026.

M02 — Visual Foundation and Navigation was completed on December 9, 2026.

Development is currently progressing through M03 — HTTP and Authentication.

| Branch                           | Status                                          |
| -------------------------------- | ----------------------------------------------- |
| `feature/application-shell`      | Completed and integrated — PR #6                |
| `feature/design-tokens`          | Completed and integrated — PR #7                |
| `feature/shared-ui`              | Completed and integrated — PR #8                |
| `feature/http-client`            | Completed and integrated — PR #9                |
| `feature/session-authentication` | Completed and integrated — PR #10               |
| `feature/user-registration`      | Completed and integrated — PR #11               |
| `feature/protected-navigation`   | Implementation validated; documentation closure |

The Application Shell was integrated through pull request #6, with merge
commit `3fa7fa5`.

The Design Tokens implementation was integrated through pull request #7 on
December 8, 2026, with merge commit `f8ee835`.

The Shared UI implementation was integrated through pull request #8 on
December 9, 2026, with merge commit `a76394f`.

Pull request validation and post-merge continuous integration completed
successfully for the integrated M02 branches.

The HTTP client was integrated through pull request #9 on December 12,
2026, with merge commit `28a8fba`. Its initial implementation validation
at commit `dd04184` established the shared transport foundation against
the original backend MVP.

Session authentication was integrated through frontend PR #10, merge
commit `492103f`, following its validated implementation at `078cd5e`
and documentation commit `c9dd16c`. Pre-merge and post-merge checks
passed.

The registration implementation reference was `f9941f8`, validated
against `backend-mvp-v0.1.2`. Its documentation closure was committed
as `c52790f`; frontend PR #11 was integrated at merge commit `04a9398`
with successful pre- and post-merge CI.

The current development branch is `feature/protected-navigation`,
based on frontend main at `04a9398`. Its validated implementation
reference is `4bf1b2a`. Backend contract verification resumed after
the independent backend corrections and extension, using
`backend-mvp-v0.1.4`.

The current implementation establishes:

- Application composition and declarative routing.
- Main, Reader, and Management layouts.
- Navigation and structural accessibility foundations.
- Thirty-three shared design tokens and semantic theme styles.
- Application-level theme management.
- Shared theme context and native preference selection.
- Browser-local preference persistence.
- Dedicated dark reader presentation.
- Responsive and visual accessibility foundations.
- Six reusable shared UI components.
- Native form controls with accessible field feedback.
- Reusable loading, error, and empty interface states.
- Shared HTTP request infrastructure.
- JSON and empty response contracts.
- Structured HTTP error representations.
- Native request body support.
- Request cancellation.
- Dynamic CSRF header support.
- Vite development API proxy.
- Shared on-demand CSRF retrieval and response validation.
- Authentication-specific API operations and identity validation.
- Application-level AuthProvider and feature-owned authentication context.
- Session initialization, login, identity confirmation, and logout.
- Coordinated authentication operations and cancellation.
- Session-aware main and management authentication controls.
- Explicit session revalidation and error recovery.
- Visibility-based revalidation of authenticated idle sessions.
- Real integration against the corrected backend baseline.
- Feature-owned registration API and runtime UUID response validation.
- Independent, pure registration form validation.
- Functional registration route, contextual login navigation, and
  account creation confirmation without automatic authentication.
- Local registration operation coordination, cancellation, and recovery.
- Runtime validation of current identity and effective USER/ADMIN roles.
- Application-level authentication and role guards before protected layouts.
- Safe internal return destinations across login and registration.
- Role-aware administrative navigation and accessible access-denied feedback.
- Operational validation of regular and administrative sessions and
  actual backend HTTP 401, 403, and 200 authorization outcomes.
- Automated layout, routing, provider, component, authentication,
  registration, and shared API tests.

The initial HTTP client branch passed 146 automated tests across 16 test
files, including 52 tests dedicated to shared HTTP client infrastructure.

The session authentication branch passed 267 automated tests across
24 test files, with successful formatting, lint, type checking,
coverage execution, and production build validation.

Real browser validation against the backend JAR at
`backend-mvp-v0.1.1` established login, logout, session persistence
across reloads, session invalidation detection on returning to another
tab, and recovery from backend unavailability.

Registration validation on December 24, 2026, passed 381 automated
tests across 27 test files, including successful formatting, lint,
type checking, production build, and coverage execution. Operational
browser validation against `backend-mvp-v0.1.2` confirmed account
creation, explicit login, duplicate account conflicts, password boundary
and preservation behavior, and recovery from backend unavailability.

Protected navigation validation on December 28–29, 2026, passed 546
automated tests across 31 test files, with successful formatting, lint,
type checking, coverage execution, and production build. Real browser
validation against `backend-mvp-v0.1.4` confirmed protected-route
access, safe return navigation, role-aware presentation, session
invalidation and renewed authentication, and actual backend administrative
authorization independently of frontend guards.

Detailed validation evidence and limitations are maintained in
[API Integration](./API_INTEGRATION.md) and the
[Testing Strategy](./TESTING.md).

The authentication implementation extends application composition with
AuthProvider, introduces a functional login route, and adds session-aware
authentication controls to the Main and Management layouts.

It preserves the existing shared HTTP client, shared UI contracts,
theme architecture, reader layout, and established technology stack.

No additional production or development dependencies were required.

Registration extends the same architectural areas without changing
provider lifecycle, introducing a new global store, or requiring
additional dependencies.

Protected navigation extends the existing application composition
and authentication feature without adding dependencies, introducing
a new provider, or moving authentication decisions into the HTTP client.
The backend explicitly configures SameSite=Lax since v0.1.3.

The protected navigation implementation has passed local automated
and operational validation. Its documentation closure, protected pull
request integration, and post-merge validation remain pending.

Other feature API integrations and automated browser E2E infrastructure
remain planned. The current application represents an architectural
foundation with functional account creation, session authentication,
and route protection rather than a completed frontend MVP.

## 3. Architectural Principles

### 3.1. Simplicity and Incremental Evolution

Use the simplest architecture that correctly satisfies current requirements.

Introduce directories, interfaces, hooks, providers, dependencies, and reusable
abstractions only when their responsibilities justify them.

The architecture should evolve alongside implemented functionality rather
than anticipate every possible future requirement.

The current application does not require:

- A strict enterprise layered architecture.
- A complete Clean Architecture implementation.
- Microfrontend infrastructure.
- A backend-for-frontend service.
- A centralized application state management framework.
- An additional HTTP client library.
- A general-purpose HTTP interceptor framework.

The existence of shared infrastructure does not justify introducing a
universal abstraction for every consuming feature.

### 3.2. Separation of Responsibilities

Application composition, feature behavior, shared infrastructure, presentation,
HTTP communication, session management, and backend-owned business state
must have identifiable ownership boundaries.

Application layouts must remain independent of feature-specific business
operations.

Shared theme consumers depend on the theme context contract rather than the
application-level provider implementation.

General-purpose shared UI components consume visual tokens through CSS
rather than directly depending on application-level theme state.

The shared HTTP client owns transport behavior rather than feature-specific
operation semantics.

HTTP error classification, session reconciliation, user-facing error
presentation, and navigation remain distinct responsibilities.

Shared HTTP infrastructure must not depend on the session provider
or independently modify authentication state.

The authentication feature owns its context contract and API operations.
The application provider owns their shared lifecycle; interface components
consume the context rather than importing the provider implementation.

### 3.3. High Cohesion and Low Coupling

Components, API operations, types, hooks, styles, and tests belonging to the
same functionality should remain close together.

Features should not depend on the private implementation of other features.

Shared infrastructure should represent genuinely reusable or cross-cutting
responsibilities.

Component-specific CSS Modules and tests should remain colocated with their
corresponding components.

Closely related components may share a CSS Module when their visual
responsibilities are genuinely common.

Shared presentation does not necessarily require a shared React component,
hook, or generic behavioral abstraction.

HTTP-specific types and error representations should remain within
`shared/api` rather than be moved into unrelated general-purpose directories.

### 3.4. Backend Authority

Frontend validation and access handling improve usability but do not replace
backend validation or authorization.

A matching route does not establish that a resource exists, is publicly
available, or belongs to the current user.

Frontend business constraints must remain consistent with verified backend
contracts.

HTTP status codes must preserve the actual responses received from the
backend or an intermediary server.

The frontend must not silently reinterpret a known backend defect as
correct behavior by rewriting response status codes.

Backend contract inconsistencies should be investigated and corrected at
their owning architectural boundary.

### 3.5. Testability

Architectural decisions should support testing of observable behavior.

Pure logic should remain independent of React rendering when doing so improves
clarity and testability.

Application routing, shared contracts, and feature-specific operations should
be testable without unnecessary application composition.

General-purpose shared UI components should be testable independently of
application routing, providers, backend communication, and feature state.

Shared HTTP infrastructure should be testable independently of React
components, application routing, and authenticated session state.

Controlled request and response scenarios establish transport behavior,
while real integration validates assumptions about the actual backend,
browser, and network environment.

### 3.6. Accessibility

Accessibility is a cross-cutting architectural responsibility.

Application composition and shared components should support semantic HTML,
keyboard navigation, accessible names, appropriate focus management,
understandable feedback, and responsive interfaces.

Native controls should be preferred when they satisfy the applicable
interaction requirements.

Shared components provide reusable accessibility foundations, while their
consumers remain responsible for contextual interaction behavior.

The shared HTTP infrastructure does not directly determine accessibility
announcements or presentation.

Consuming features translate asynchronous operation states into appropriate
interface feedback.

The established accessibility foundations do not constitute complete WCAG
conformance.

Detailed visual and interaction conventions are maintained in the
[Design System](./DESIGN_SYSTEM.md).

## 4. Architectural Style and Source Organization

### 4.1. Architectural Areas

The frontend follows a simplified feature-based architecture.

| Area       | Responsibility                                            |
| ---------- | --------------------------------------------------------- |
| `app`      | Application composition, routing, layouts, and providers. |
| `features` | Feature-specific capabilities and user-facing behavior.   |
| `shared`   | Reusable infrastructure, UI components, and utilities.    |

The `app` area establishes how the application is assembled.

The `features` area establishes what the application can do.

The `shared` area provides reusable technical and presentation capabilities.

The intended logical dependency structure is:

```mermaid
flowchart TD
    App["app"] --> Features["features"]
    App --> Shared["shared"]
    Features --> Shared
    Shared --> HTTP["shared/api"]
    HTTP <-->|REST API| Backend["Metopa Backend"]
```

The backend communication relationship is established through the
implemented shared HTTP infrastructure.

General-purpose shared UI components remain independent of this transport
relationship.

The shared HTTP client is a technical capability consumed by the
authentication feature and available to future feature operations, rather
than a centralized implementation of all application behavior.

### 4.2. Current Source Structure

The following source organization represents the validated protected
navigation implementation associated with commit `4bf1b2a`, including
the previously integrated session authentication and registration foundation.

```text
src/
├── app/
│   ├── layouts/
│   │   ├── MainLayout.module.css
│   │   ├── MainLayout.test.tsx
│   │   ├── MainLayout.tsx
│   │   ├── ManagementLayout.module.css
│   │   ├── ManagementLayout.test.tsx
│   │   ├── ManagementLayout.tsx
│   │   ├── ReaderLayout.module.css
│   │   ├── ReaderLayout.test.tsx
│   │   ├── ReaderLayout.tsx
│   │   ├── SkipLink.module.css
│   │   └── SkipLink.tsx
│   ├── providers/
│   │   ├── AuthProvider.operations.test.tsx
│   │   ├── AuthProvider.refresh.test.tsx
│   │   ├── AuthProvider.test.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── AuthProvider.visibility.test.tsx
│   │   ├── ThemeProvider.test.tsx
│   │   └── ThemeProvider.tsx
│   ├── router/
│   │   ├── AppRouter.test.tsx
│   │   ├── AppRouter.tsx
│   │   ├── AuthenticationReturnNavigation.test.tsx
│   │   ├── RequireAuthentication.test.tsx
│   │   ├── RequireAuthentication.tsx
│   │   ├── RequireRole.test.tsx
│   │   └── RequireRole.tsx
│   ├── App.test.tsx
│   └── App.tsx
├── features/
│   └── auth/
│       ├── api/
│       │   ├── authApi.test.ts
│       │   ├── authApi.ts
│       │   ├── registrationApi.test.ts
│       │   └── registrationApi.ts
│       ├── components/
│       │   ├── AuthControls.module.css
│       │   ├── AuthControls.test.tsx
│       │   └── AuthControls.tsx
│       ├── navigation/
│       │   ├── returnDestination.test.ts
│       │   └── returnDestination.ts
│       ├── pages/
│       │   ├── AccessDeniedPage.tsx
│       │   ├── LoginPage.module.css
│       │   ├── LoginPage.test.tsx
│       │   ├── LoginPage.tsx
│       │   ├── RegistrationPage.module.css
│       │   ├── RegistrationPage.test.tsx
│       │   └── RegistrationPage.tsx
│       ├── validation/
│       │   ├── registrationValidation.test.ts
│       │   └── registrationValidation.ts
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
│   │   ├── global.css
│   │   ├── themes.css
│   │   └── tokens.css
│   ├── theme/
│   │   ├── themeContext.ts
│   │   ├── ThemeSelector.module.css
│   │   ├── ThemeSelector.test.tsx
│   │   └── ThemeSelector.tsx
│   └── ui/
│       ├── Button/
│       │   ├── Button.module.css
│       │   ├── Button.test.tsx
│       │   └── Button.tsx
│       ├── Input/
│       │   ├── Input.test.tsx
│       │   └── Input.tsx
│       ├── Select/
│       │   ├── Select.test.tsx
│       │   └── Select.tsx
│       ├── LoadingIndicator/
│       │   ├── LoadingIndicator.module.css
│       │   ├── LoadingIndicator.test.tsx
│       │   └── LoadingIndicator.tsx
│       ├── ErrorState/
│       │   ├── ErrorState.test.tsx
│       │   └── ErrorState.tsx
│       ├── EmptyState/
│       │   ├── EmptyState.test.tsx
│       │   └── EmptyState.tsx
│       ├── FormControl.module.css
│       └── InterfaceState.module.css
├── test/
│   ├── AuthContextFixture.tsx
│   └── setup.ts
├── index.css
└── main.tsx
```

The application now implements all three architectural areas:
`app`, `features`, and `shared`.

The Shared UI infrastructure contains sixteen files:

- Six component implementation files.
- Six component test files.
- Four CSS Modules.

Input and Select reuse `FormControl.module.css`.

ErrorState and EmptyState reuse `InterfaceState.module.css`.

The shared API infrastructure contains seven files:

- Three implementation files.
- Four automated test files.

`httpClient.ts` owns request execution and response interpretation.

`httpError.ts` owns shared HTTP error representations and Problem Details
normalization.

`httpRequestOptions.test.ts` isolates additional request format and
configuration scenarios from the primary HTTP client test file.

`csrf.ts` owns explicit retrieval and runtime validation of backend-provided
CSRF information. Its helper uses the shared HTTP client without owning
session state or storing a token.

The `features/auth` area owns the authentication and registration API
operations, context contract, login and registration pages, registration
validation, safe return destination validation, access-denied presentation,
shared authentication controls, their styles, and focused tests.

The application router owns RequireAuthentication and RequireRole, their
colocated tests, and cross-route authentication return navigation tests.
The guards depend on the feature context and relevant feature or shared
presentation. The pure return-destination helper belongs to the
authentication feature; it does not import AppRouter or the guards.

Registration validation is pure feature logic within `validation/`. It
does not belong to the general-purpose Input component, transport layer,
or application-level AuthProvider. The feature API owns the registration
request and response types.

The application-level AuthProvider owns lifecycle orchestration and
implements the feature-owned context contract. Its tests are colocated
with the provider and separated by lifecycle responsibility.

`src/test/AuthContextFixture.tsx` supplies controlled authentication
context values for focused rendering tests.

The previously proposed `shared/session` directory was not introduced.
Keeping the context within the authentication feature and mounting its
provider within application composition satisfies the existing dependency
rules without an additional session abstraction.

The temporary Shared UI development preview is not part of the permanent
source structure.

Real HTTP integration was performed by importing the shared HTTP module
through the Vite development server in the browser console.

No permanent development preview routes or HTTP diagnostic components
were introduced.

### 4.3. Target Source Organization

The planned source organization is:

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   ├── router/
│   ├── App.test.tsx
│   └── App.tsx
├── features/
│   ├── auth/
│   ├── discovery/
│   ├── reader/
│   ├── library/
│   ├── studio/
│   └── moderation/
├── shared/
│   ├── api/
│   ├── hooks/
│   ├── styles/
│   ├── theme/
│   ├── types/
│   ├── ui/
│   └── utils/
├── test/
│   └── setup.ts
├── index.css
└── main.tsx
```

This structure is a reference architecture rather than a mandatory directory
template.

Directories should only be created when their implementation responsibilities
emerge.

Empty directories and placeholder infrastructure modules are not required.

The implemented `shared/api` area supplies transport and reusable CSRF
retrieval. Authentication state and its consumer contract remain in
`features/auth`, coordinated by the provider in `app/providers`.

Other feature directories and general-purpose shared directories will be
introduced as their responsibilities emerge. A separate `shared/session`
layer is not required by the current implementation.

### 4.4. Dependency Boundaries

The following dependency rules apply:

| Source     | Target                 | Rule                          |
| ---------- | ---------------------- | ----------------------------- |
| `app`      | `features`             | Allowed                       |
| `app`      | `shared`               | Allowed                       |
| `features` | `shared`               | Allowed                       |
| Feature    | Its own implementation | Allowed                       |
| Feature    | Another feature        | Through justified public APIs |
| `features` | `app`                  | Not allowed                   |
| `shared`   | `features`             | Not allowed                   |
| `shared`   | `app`                  | Not allowed                   |

Features may compose intentionally exposed capabilities from other features.

Examples include:

- Public work details composing library membership actions.
- Public work details composing reading resumption actions.
- Public work details composing work reporting actions.
- Creator Studio reusing reader presentation for draft preview.

A feature must not access another feature's private API implementation,
internal state, or unrelated components.

When necessary, a feature may expose selected components, functions, hooks,
and types through an `index.ts` public entry point.

Public entry points must not automatically re-export every internal
implementation. Internal feature imports should not unnecessarily pass
through their own public entry points.

Shared components may compose other shared components when the dependency
has a clear responsibility and does not introduce circular relationships.

For example, ErrorState and EmptyState compose the shared Button component.

The HTTP infrastructure follows a similarly focused dependency direction:

```mermaid
flowchart TD
    Client["shared/api/httpClient.ts"] --> Errors["shared/api/httpError.ts"]
    Client --> Browser["Native Browser APIs"]
```

The error module does not depend on the HTTP request implementation.

The HTTP client does not depend on React, application providers,
feature implementations, routing, or visual components.

The implemented authentication and protected navigation dependency
direction follows the same principles:

```mermaid
flowchart TD
    App["Application Composition"] --> Provider["app/providers/AuthProvider"]
    Provider --> Context["features/auth/authContext"]
    Provider --> AuthAPI["features/auth/api/authApi"]
    Layouts["app/layouts"] --> Controls["features/auth/components/AuthControls"]
    Layouts --> Context
    Router["app/router/AppRouter"] --> RequireAuth["app/router/RequireAuthentication"]
    Router --> RequireRole["app/router/RequireRole"]
    RequireAuth --> Context
    RequireRole --> Context
    RequireRole --> Denied["features/auth/pages/AccessDeniedPage"]
    RequireAuth --> Return["features/auth/navigation/returnDestination"]
    Login["features/auth/pages/LoginPage"] --> Context
    Login --> Return
    Controls --> Return
    Registration["features/auth/pages/RegistrationPage"] --> Context
    Registration --> Return
    Registration --> RegisterAPI["features/auth/api/registrationApi"]
    Registration --> Validation["features/auth/validation/registrationValidation"]
    Controls --> Context
    RegisterAPI --> CSRF
    RegisterAPI --> API
    AuthAPI --> CSRF["shared/api/csrf"]
    AuthAPI --> API["shared/api/httpClient"]
    CSRF --> API
    API --> Errors["shared/api/httpError"]
```

RegistrationPage coordinates its own account creation operation. Its
context dependency is limited to determining the current session and
requesting session recovery where appropriate. It does not establish
identity or add a registration operation to AuthProvider. Validation
uses feature-owned types, not runtime transport or provider dependencies.

The diagram describes source-code dependencies. Context consumers require
a provided value at runtime, but they do not import AuthProvider.
Route guards compose feature and shared capabilities within the application
router, preserving the app-to-feature dependency direction. The feature's
return-destination validation uses the route matching contract without
depending on application router implementations. Its protected route
allowlist and AppRouter must evolve consistently when protected routes
change.

Future features may use the authentication context through its intentional
consumer contract when they require session state. They must not import
another feature's private API implementation or independently maintain
a competing authenticated identity.

The shared HTTP client and CSRF helper remain independent of the
authentication feature and provider. The provider does not depend on
route definitions or visual components.

Circular dependencies must be avoided.

Potential resolutions include:

- Moving genuinely shared responsibilities into `shared`.
- Composing capabilities within `app`.
- Exposing a smaller public feature capability.
- Passing data and behavior through explicit component properties.
- Redesigning the dependency direction.

Shared infrastructure must not conceal invalid architectural dependencies.

### 4.5. Architectural Enforcement

The initial architecture is enforced through directory ownership, import
conventions, code review, pull request review, and architectural documentation.

ESLint and TypeScript provide general code quality and type validation.

A dedicated automated feature-boundary enforcement mechanism has not yet been
introduced.

Additional enforcement should be considered when actual application complexity
justifies it.

Automated behavioral tests complement architectural review but do not
independently enforce every dependency boundary.

## 5. Application Composition

### 5.1. Application Entry Point

`src/main.tsx` owns browser application initialization.

Its responsibilities are limited to:

- Initializing the React root.
- Importing the global stylesheet.
- Rendering the application.
- Enabling React Strict Mode.

Individual route definitions, providers, layouts, and functional components
belong to the corresponding application areas.

The shared HTTP client does not require application entry-point
initialization.

### 5.2. Composition Root

`src/app/App.tsx` acts as the application composition root.

The current implementation is:

```tsx
import { BrowserRouter } from 'react-router'
import AuthProvider from './providers/AuthProvider'
import ThemeProvider from './providers/ThemeProvider'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
```

ThemeProvider and AuthProvider are positioned above BrowserRouter because
neither requires routing. Their lifecycles remain independent of
individual route and layout changes.

AuthProvider is nested inside ThemeProvider without introducing a dependency
between their state contracts. Session initialization does not block
rendering of the public application shell.

The established application composition is:

```mermaid
flowchart TD
    Entry["main.tsx"] --> StrictMode["StrictMode"]
    StrictMode --> App["App"]
    App --> ThemeProvider["ThemeProvider"]
    ThemeProvider --> AuthProvider["AuthProvider"]
    AuthProvider --> BrowserRouter["BrowserRouter"]
    BrowserRouter --> AppRouter["AppRouter"]

    AppRouter --> PublicMain["MainLayout: public routes"]
    AppRouter --> PublicReader["ReaderLayout: public reading"]
    AppRouter --> AuthGuard["RequireAuthentication"]
    AuthGuard --> Library["MainLayout: library"]
    AuthGuard --> Preview["ReaderLayout: creator preview"]
    AuthGuard --> Studio["ManagementLayout: studio"]
    AuthGuard --> RoleGuard["RequireRole: ADMIN"]
    RoleGuard --> Admin["ManagementLayout: moderation"]
    RoleGuard --> Denied["AccessDeniedPage"]
```

The diagram represents access and layout responsibilities rather than
duplicating the layout implementations. The two management contexts reuse
the same layout component. MainLayout and ReaderLayout are reused in public
and protected route groups. Protected layouts are not mounted before
the applicable guards allow their outlet.

The application composition root should not contain feature-specific business
behavior.

The Shared UI implementation and shared HTTP infrastructure remain
independent of React providers. AuthProvider exists to coordinate
application-wide session state and lifecycle, not to configure the
HTTP client.

The entry point continues to render App within StrictMode.

### 5.3. Routing

Routing is maintained in `src/app/router/AppRouter.tsx`.

The application uses React Router in Declarative Mode through the
`react-router` package.

The current implementation uses BrowserRouter, Routes, Route, Outlet, Link,
NavLink, `useLocation`, and `useMatch`. Authentication routing also
uses Navigate and router location state for redirects, preserved internal
destinations, and registration confirmation. The pure return-destination
helper uses React Router route matching to validate permitted paths.

Shared layout route groups do not introduce unnecessary URL segments.

The home route is represented by an index route within the Main Layout.

Reader and Management layout groups remain independent of the Main Layout.

All thirteen planned MVP URL patterns are established, together with a
wildcard fallback.

The Shared UI and HTTP client implementations introduced no permanent routes
or modifications to existing URL patterns.

The session authentication implementation replaced the login placeholder
with the functional LoginPage at `/login`. Registration replaces the
existing `/register` placeholder with RegistrationPage. Neither introduces
a new URL pattern. The remaining resource placeholders are unchanged.

Both guest-oriented functional pages redirect an already-authenticated
user to a validated protected return destination when present, otherwise
home. Application-owned RequireAuthentication protects the library,
Studio routes, and creator preview. The administrative route additionally
requires the ADMIN role through RequireRole. All thirteen URL patterns
remain unchanged; the route groups now enforce the appropriate rendering
conditions before mounting the protected layouts.

Public home, work details, published reader, and the unknown-route
fallback remain accessible independently of protected access.
Section 11.4 defines the complete route access and safe return policy.

The complete route inventory is maintained in the
[Screen Mapping](./SCREEN_MAPPING.md).

### 5.4. Route Parameters and Temporary Pages

Dynamic resource identifiers are represented through route parameters such
as `workId` and `installmentId`.

The current route representations do not retrieve backend resources.

Static routes such as `/studio/works/new` remain distinct from dynamic
resource routes such as `/studio/works/:workId`.

The current AppRouter contains temporary route representations, including:

- `HomePage`.
- `PlaceholderPage`.
- `PageHeading`.
- `NotFoundPage`.

These components establish route matching, layout selection, document titles,
and navigation behavior before their functional feature pages are introduced.

The login and registration routes now render the authentication feature's
LoginPage and RegistrationPage. Other temporary route representations
remain in AppRouter.

Feature-specific pages should progressively replace the corresponding
placeholders.

AppRouter must not become a centralized implementation of feature behavior.

The availability of shared HTTP infrastructure does not require placeholder
pages to initiate backend requests before their functional responsibilities
are implemented.

### 5.5. Unknown Routes

Unknown URLs are handled by a wildcard route within the Main Layout.

The fallback provides an explanatory heading, recovery feedback, general
navigation, and a link to the home route.

The fallback represents an unknown client-side route.

It does not independently represent an HTTP 404 response, missing backend
resource, restricted work, unpublished installment, or unauthorized resource.

Feature-specific resource errors must be handled within their corresponding
functional context.

Production hosting must support direct navigation to valid SPA routes.

The production SPA fallback must not intercept backend `/api` requests or
replace backend error responses with frontend HTML.

### 5.6. Application Layouts

Layouts own shared presentation, navigation, and primary content structure.

| Layout             | Responsibility                                       |
| ------------------ | ---------------------------------------------------- |
| `MainLayout`       | General application pages and public navigation.     |
| `ReaderLayout`     | Public reading and owner-restricted creator preview. |
| `ManagementLayout` | Creator Studio and administrative management.        |

Each layout renders its matched child route through `Outlet`.

Layouts must not independently retrieve feature-specific resources or
perform protected business operations.

#### Main Layout

The Main Layout provides:

- Platform identification and home navigation.
- Shared header and primary navigation.
- Theme preference selection.
- Keyboard-accessible skip link.
- Primary content region.

Current primary navigation connects home, personal library, and Creator
Studio. It composes the feature-owned AuthControls with registration
entry-point support.

AuthControls presents login and functional registration links for an
unauthenticated session, the confirmed username and logout action for an
authenticated session, and appropriate pending or recovery feedback when
session state requires it. On login and registration routes, page-level
session recovery replaces the redundant header recovery action.

MainLayout does not perform authentication HTTP requests or maintain
identity state. It derives visibility of the Moderação link from the
confirmed effective ADMIN role in the authentication context. Checking,
unauthenticated, indeterminate, and authenticated non-ADMIN states
do not expose that link.

Library and Studio entry links remain usable as entry points for
authentication-required navigation. The application router owns their
protection; showing a link does not authorize the destination.

#### Reader Layout

The Reader Layout provides a dedicated reading and preview structure.

It owns the primary content region, minimum viewport height, and a local
dark color-scheme context.

It does not render general application navigation, management navigation,
or the ThemeSelector.

A skip link is not currently required because no repeated navigation
precedes the main content.

Artwork retrieval, page navigation, reading direction, progress, and
resource-specific preview authorization belong to functional features
rather than the layout. The creator-preview route is authentication
gated before ReaderLayout mounts, while public reading remains public.

#### Management Layout

The Management Layout provides:

- Platform identification.
- Return navigation to the public application.
- Contextual management navigation.
- Theme preference selection.
- Keyboard-accessible skip link.
- Responsive workspace structure.
- Primary content region.

Its section property distinguishes presentation contexts:

```ts
type ManagementSection = 'studio' | 'moderation'
```

The route configuration determines the section.

The Studio context exposes Studio navigation and conditionally exposes
Moderação when the current authenticated identity includes ADMIN.
The moderation context retains its moderation navigation. Role-aware
presentation uses the existing context and does not initiate separate
identity or permission requests.

The section property represents presentation context, not authorization.

The header also composes AuthControls without the Main Layout's registration
entry point. Authentication state and operations are supplied by the same
application-level provider across both layout contexts. The reader layout
does not gain shared header authentication controls.

The workspace uses a mobile-first layout with navigation above the content
on smaller viewports and alongside the content on larger viewports.

### 5.7. Application Providers

Application providers compose cross-cutting state and lifecycle responsibilities.

The implemented providers are:

| Provider                          | Responsibility                                 |
| --------------------------------- | ---------------------------------------------- |
| `app/providers/ThemeProvider.tsx` | Theme preference, system theme, persistence.   |
| `app/providers/AuthProvider.tsx`  | Backend session state and operation lifecycle. |

ThemeProvider supplies the shared theme context and coordinates browser
theme state, document synchronization, and persistence.

AuthProvider supplies the authentication context declared in
`features/auth/authContext.ts`, retrieves the current backend identity,
and coordinates login, logout, and session revalidation.

Both providers remain mounted during ordinary navigation between
application layouts. Theme and authentication state remain independent.
Neither provider imports the other's context or relies on routing.

The authentication provider exposes session capabilities without performing
navigation or rendering the login form, registration form, logout
controls, or error feedback. Account creation is intentionally not a
shared session operation.

Providers that require routing in future must be composed within the
appropriate router context. New providers should only be introduced when
their shared state or lifecycle responsibilities justify them.

General-purpose shared UI components do not require their own provider.

The shared HTTP client does not require a React provider, context,
initialization hook, or global mutable client configuration.

### 5.8. Navigation Accessibility

Each layout owns one primary semantic content region.

The common main content contract is:

```tsx
<main id="main-content" tabIndex={-1}>
  <Outlet />
</main>
```

The negative tab index enables programmatic focus without introducing an
additional sequential keyboard navigation stop.

Feature pages must not introduce nested main elements or duplicate the
`main-content` identifier. RequireAuthentication renders standalone
main content for session verification or recovery before any protected
layout mounts. AccessDeniedPage similarly owns standalone main content
when the administrative role is absent. These alternatives are not
nested within a protected layout.

The Main and Management layouts use the layout-specific `SkipLink` component.

The component renders an anchor targeting `#main-content`. Its click handler
prevents default fragment navigation and transfers focus programmatically
to the primary content region.

The link remains visually concealed until focused.

AppRouter observes the current pathname and retains the previous pathname
using a React ref.

The navigation focus policy is:

| Navigation Context         | Focus Behavior                    |
| -------------------------- | --------------------------------- |
| Initial application render | Preserve initial browser focus.   |
| Pathname change            | Focus the main content.           |
| Search parameter change    | Preserve current focus.           |
| Fragment-only change       | No pathname-based focus transfer. |

The current policy uses the browser's default focus behavior and does not
establish specialized scroll restoration. Guard state changes may replace
the main content without a pathname change. The guards and access-denied
presentation coordinate focus for these transitions, including when
authentication is confirmed after checking or recovery, access is denied,
or a newly confirmed role allows protected content. Ordinary authorized
rerenders or an in-progress refresh do not by themselves require a
navigation focus change.

Dialogs, forms, asynchronous content, reader controls, and reading position
restoration require their own appropriate focus behavior.

The temporary PageHeading component updates the document title for
placeholder pages. LoginPage and RegistrationPage own their respective
functional page titles. Guard verification/recovery feedback and
AccessDeniedPage establish relevant titles for standalone access states;
the authorized route resumes control of its title when rendered.

The home page uses `Metopa`, and the login page uses
`Entrar | Metopa`. Other pages use the corresponding localized page
title followed by `| Metopa`.

Future functional pages may introduce resource-specific document titles.

Navigation must distinguish current-page semantics from visual section
selection.

The Studio navigation link uses exact end matching for its current-page
semantics. A separate match against `/studio/*` controls active-section
presentation.

A descendant Studio route must not incorrectly identify the Studio landing
page as the current page.

## 6. Feature Organization

The following six primary features define the intended functional architecture.

Authentication has been introduced through `feature/session-authentication`.
Its login and session-management responsibilities are functional.
Account creation is implemented through `feature/user-registration`.
The remaining five features will be introduced incrementally.

| Feature      | Responsibility                                               |
| ------------ | ------------------------------------------------------------ |
| `auth`       | Account registration and authentication interactions.        |
| `discovery`  | Public work discovery and public work details.               |
| `reader`     | Reading experience, reader navigation, and reading progress. |
| `library`    | Personal library management.                                 |
| `studio`     | Creator work and installment management.                     |
| `moderation` | Work reporting and administrative moderation.                |

Frontend features do not need to correspond directly to backend modules.

The shared UI and HTTP infrastructure provide reusable foundations for
these features without implementing their business responsibilities.

### 6.1. Internal Feature Organization

A feature may contain:

```text
feature/
├── api/
├── components/
├── hooks/
├── pages/
├── types/
├── utils/
├── validation/
└── index.ts
```

This is an illustrative organization rather than a mandatory template.

A small feature may initially require only a page, an API operation, and
associated types.

Introduce internal subdivisions, shared hooks, and public entry points
according to actual implementation needs.

Tests and component-specific styles remain colocated.

Features should consume existing shared UI components when their contracts
satisfy the applicable presentation requirements.

Feature API operations should consume the implemented shared HTTP client
instead of duplicating common Fetch configuration, response parsing, and
error normalization.

### 6.2. Authentication

**Status:** Session authentication, account registration, and protected
navigation implemented and validated against their corresponding backend
references.

The `auth` feature owns the authentication consumer contract, backend
authentication and registration API operations, authentication-specific
presentation, safe return-destination validation, form validation, and
interaction feedback.

| Module                                 | Responsibility                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `api/authApi.ts`                       | Identity with effective roles, login, and logout HTTP operations.               |
| `navigation/returnDestination.ts`      | Pure validation of protected internal return destinations and navigation state. |
| `pages/AccessDeniedPage.tsx`           | Accessible standalone access-denied presentation and return to public home.     |
| `api/registrationApi.ts`               | CSRF-protected account creation and runtime identifier validation.              |
| `authContext.ts`                       | AuthState, AuthOperation, context, useAuth.                                     |
| `validation/registrationValidation.ts` | Pure registration field and password confirmation validation.                   |
| `pages/LoginPage.tsx`                  | Login form, validation, feedback, redirect, and registration confirmation.      |
| `pages/RegistrationPage.tsx`           | Account form, local operation lifecycle, feedback, and login navigation.        |
| `components/AuthControls.tsx`          | Session-aware header controls and recovery.                                     |

`AuthProvider` resides in `app/providers` because application composition
owns the shared session lifecycle. The authentication feature defines the
contract that the provider implements.

The context exposes state, operation status, and login, logout, and
refreshSession actions. Consumers use `useAuth()` rather than importing
a provider implementation or calling the underlying authentication API
to maintain independent session state.

Both feature API modules rely on `shared/api/httpClient.ts` and
`shared/api/csrf.ts`, preserving the transport boundary. They do not
depend on the provider, React, or navigation.

LoginPage coordinates local form state and contextual feedback, delegates
session operations to the provider, and navigates to an approved internal
return destination or home only when an authenticated identity has been
established. The destination route independently evaluates its guards.

RegistrationPage coordinates local form values, field errors, request
lifecycle, and submission feedback. Its pure validator does not initiate
HTTP requests. Its registration API creates the account using the
backend contract without determining session state.

Successful account creation navigates to LoginPage with a non-sensitive
confirmation flag and any validated return destination. It does not
automatically call login or infer
authentication from the returned account identifier. RegistrationPage
uses the session context only for guest-oriented presentation, session
recovery, and interaction eligibility.

This separation deliberately avoids a new registration entry in
AuthOperation or a global registration provider. Account creation is a
route-owned mutation, while session operations are application-wide.
Local operation guards complement disabled controls and the existing
session operation state; they are not server-side concurrency guarantees.

AuthControls consumes the same context in MainLayout and ManagementLayout.
The controls do not duplicate session lifecycle management or determine
backend authorization. Their authentication links preserve an eligible
return destination while navigating between the authentication pages.

Other features may consume the session context without importing
authentication forms or private API modules. Shared infrastructure
remains independent of the authentication feature.

Session authentication was validated against `backend-mvp-v0.1.1`.
Registration was validated against `backend-mvp-v0.1.2` after the
independent backend password encoding correction.

Protected navigation in `feature/protected-navigation` consumes the
effective identity roles of `backend-mvp-v0.1.4`. RequireAuthentication
and RequireRole remain application-router components rather than part
of the feature-owned provider contract. Role-aware links in the layouts
are derived from confirmed context data; backend resource authorization
remains outside their responsibility.

### 6.3. Discovery

The `discovery` feature owns:

- Paginated public work collections.
- Title search and genre filtering.
- Discovery URL state.
- Work summary presentation.
- Public work details.
- Published installment presentation.
- Discovery-specific loading and error states.

Public work details may compose capabilities exposed by the reader, library,
and moderation features.

Discovery must not independently implement library mutations, reading
progress persistence, or work reporting.

The default public work collection was successfully retrieved through the
shared HTTP client during manual integration.

Permanent discovery operations, transport models, search behavior, and
screen presentation remain planned.

### 6.4. Reader

The `reader` feature owns reading presentation, page navigation, reading
direction, presentation mode, current position, adjacent installment
navigation, and reading progress.

Reader presentation must remain reusable for authorized creator previews.

Reading progress remains separate from core page presentation.

Public reading does not require authentication.

The detailed reader architecture is defined in Section 12.

### 6.5. Library

The `library` feature owns:

- Personal library presentation.
- Library membership retrieval.
- Adding and removing works.
- Library-specific state and feedback.

Library membership must remain independent of reading progress.

Other features may use intentionally exposed library capabilities without
accessing private library implementation.

### 6.6. Creator Studio

The `studio` feature owns:

- Creator work collections.
- Work creation and metadata editing.
- Cover management.
- Eligible work deletion.
- Installment creation and draft editing.
- Page upload and organization.
- Draft deletion.
- Creator preview orchestration.
- Installment publication.

Work and installment management may initially remain within the same feature.

Internal `works` and `installments` subdivisions may be introduced when
implementation complexity justifies them.

Studio owns protected resource retrieval and preview access.

It may reuse reader presentation through an intentional public feature
boundary.

The detailed Creator Studio architecture is defined in Section 13.

### 6.7. Moderation

The `moderation` feature owns work reporting, administrative report
collections, contextual report details, review initiation, report resolution,
work restriction, and eligible restoration.

Public-facing reporting and administrative moderation may share feature
types and API operations but must maintain distinct access requirements.

The ability to submit a work report does not grant access to administrative
data or capabilities.

The detailed moderation architecture is defined in Section 14.

## 7. Shared Infrastructure

The `shared` area contains reusable capabilities that remain independent
of application composition and feature implementations.

### 7.1. Infrastructure Overview

| Location        | Responsibility                           | Status      |
| --------------- | ---------------------------------------- | ----------- |
| `shared/api`    | Shared HTTP transport and CSRF retrieval | Implemented |
| `shared/hooks`  | General-purpose reusable hooks           | Planned     |
| `shared/styles` | Design tokens and global styling         | Implemented |
| `shared/theme`  | Theme contracts and preference control   | Implemented |
| `shared/types`  | Genuinely shared types                   | Planned     |
| `shared/ui`     | General-purpose UI components            | Implemented |
| `shared/utils`  | Feature-independent utilities            | Planned     |

The absence of planned directories from the current source tree does not
represent an architectural inconsistency.

### 7.2. Shared HTTP and Session Infrastructure

Shared HTTP infrastructure centralizes transport behavior rather than
feature-specific API operations.

The implemented infrastructure is maintained in:

```text
src/shared/api/httpClient.ts
src/shared/api/httpError.ts
src/shared/api/csrf.ts
```

The HTTP client provides reusable request execution and response
interpretation functions.

The error module provides HTTP, transport, and unexpected response error
representations.

The CSRF helper explicitly retrieves fresh backend-provided CSRF
information and constructs native request headers after runtime validation.
It does not persist CSRF tokens or automatically intercept and replay
mutations.

These modules have no dependency on React, application composition,
routing, presentation components, or feature-specific state.

The authentication feature defines the context contract and API operations.
The application-level AuthProvider coordinates the current identity and
authentication transitions independently of login and registration page
presentation.

Session lifecycle is shared by consumers through the authentication feature
contract, not by introducing a separate `shared/session` directory.

The shared HTTP client does not independently own session lifecycle.
The shared CSRF helper does not interpret authentication state.

The corresponding architectural contracts are defined in Sections 10 and 11.

### 7.3. Shared UI

Shared UI components represent reusable interface behavior rather than
specific business functionality.

The initial Shared UI inventory is implemented in `src/shared/ui`.

| Component        | Responsibility                                              |
| ---------------- | ----------------------------------------------------------- |
| Button           | Native actions and interaction states.                      |
| Input            | Native input controls and accessible field feedback.        |
| Select           | Native selection controls and accessible field feedback.    |
| LoadingIndicator | Accessible loading feedback.                                |
| ErrorState       | Operational failure feedback and optional recovery actions. |
| EmptyState       | Empty content feedback and optional contextual actions.     |

Each component has a dedicated directory containing its implementation
and automated tests.

Shared UI components use TypeScript, CSS Modules, native HTML semantics,
and the established design tokens.

#### Component Composition

ErrorState and EmptyState compose the existing Button component instead
of duplicating native button presentation and interaction behavior.

```mermaid
flowchart TD
    ErrorState["ErrorState"] --> Button["Button"]
    EmptyState["EmptyState"] --> Button
    Button --> NativeButton["Native HTML button"]
```

Button remains independent of the components that consume it.

This relationship establishes a unidirectional dependency within the
shared UI area.

Component composition must not introduce dependencies on application
composition or feature-specific implementations.

#### Shared Presentation

Input and Select share their visual conventions through
`FormControl.module.css`.

ErrorState and EmptyState share their visual conventions through
`InterfaceState.module.css`.

Button and LoadingIndicator maintain their own CSS Modules.

```mermaid
flowchart TD
    Input["Input"] --> FormStyles["FormControl.module.css"]
    Select["Select"] --> FormStyles

    ErrorState["ErrorState"] --> StateStyles["InterfaceState.module.css"]
    EmptyState["EmptyState"] --> StateStyles

    Button["Button"] --> ButtonStyles["Button.module.css"]
    LoadingIndicator["LoadingIndicator"] --> LoadingStyles["LoadingIndicator.module.css"]

    FormStyles --> Tokens["Shared Design Tokens"]
    StateStyles --> Tokens
    ButtonStyles --> Tokens
    LoadingStyles --> Tokens
```

Shared styling does not require a generic FormField or InterfaceState
React abstraction.

The existing small amount of duplicated component structure remains
acceptable while each component retains a clear responsibility.

Additional behavioral abstractions should be introduced only when actual
reuse requirements justify them.

#### Component Boundaries

Shared UI components must:

- Receive relevant data and behavior through explicit properties.
- Preserve native HTML semantics.
- Remain independent of application composition and feature modules.
- Remain independent of routing and navigation orchestration.
- Avoid direct backend resource retrieval.
- Avoid authentication and authorization responsibilities.
- Avoid feature-specific validation rules.
- Consume established semantic and structural design tokens.
- Provide reusable accessibility foundations.
- Maintain focused automated tests.

Theme resolution remains a CSS responsibility.

General-purpose shared UI components do not directly depend on
ThemeProvider or the shared theme context to determine visual colors.

Form state, validation, asynchronous orchestration, navigation, and
operation recovery remain responsibilities of consuming components.

Shared UI components must not import HTTP error classes solely to determine
which contextual message or recovery action should be presented.

The consuming feature translates HTTP operation outcomes into the
appropriate presentation contract.

#### Existing Specialized Components

The existing SkipLink remains within `app/layouts` because it depends on the
application layout contract.

The existing ThemeSelector remains within `shared/theme` because it represents
a theme-specific responsibility.

Neither component requires immediate migration to the new general-purpose
shared UI components.

Their existing behavior, ownership, and automated tests remain unchanged.

#### Incremental Component Evolution

Additional components may include dialogs, confirmation interfaces,
textarea controls, checkboxes, pagination controls, and other reusable
interface elements.

Their implementation should follow concrete functional requirements.

The initial Shared UI implementation does not establish a complete
general-purpose component library.

Detailed component contracts, visual variants, styling conventions,
and accessibility behavior are maintained in the
[Design System](./DESIGN_SYSTEM.md).

### 7.4. Shared Hooks, Types, and Utilities

Hooks, types, and utilities should remain within their owning feature or
infrastructure area unless they represent genuinely shared responsibilities.

Potential shared types include pagination structures and cross-feature
values when justified.

The implemented HTTP error types remain within `shared/api/httpError.ts`.

HTTP-specific types do not require a separate general-purpose `shared/types`
directory.

Feature-specific request and response types belong to their corresponding
features.

The `useTheme()` hook remains colocated with the theme context contract.

The `useAuth()` hook and authentication state types remain colocated with
the feature-owned authentication context contract. AuthProvider imports
the contract and authentication API rather than exposing its own private
state implementation to consumers.

Navigation focus management remains within AppRouter.

Component-specific property contracts remain colocated with their
corresponding components.

The current form control implementation does not require a generic
form control hook or separately maintained shared field contract.

The HTTP infrastructure does not require a general-purpose data retrieval
hook.

Feature-level request coordination may be extracted into hooks when actual
reuse or lifecycle complexity justifies them.

General-purpose shared directories must not become collections of unrelated
application code.

### 7.5. Shared Styles

Shared styling infrastructure is maintained in `src/shared/styles`.

| File         | Responsibility                               |
| ------------ | -------------------------------------------- |
| `tokens.css` | Theme-independent structural design values.  |
| `themes.css` | Semantic colors and effective color schemes. |
| `global.css` | Global presentation and accessibility rules. |

The stylesheet entry point is `src/index.css`.

It imports the shared styles in the following order:

```css
@import './shared/styles/tokens.css';
@import './shared/styles/themes.css';
@import './shared/styles/global.css';
```

Shared styles do not depend on React components or feature-specific
implementation details.

Component styles remain colocated through CSS Modules.

Closely related shared UI components may consume a common CSS Module
within their owning infrastructure area.

Component-specific and shared component CSS Modules must not duplicate
application-wide token definitions or create competing theme systems.

The current implementation preserves the existing inventory of thirty-three
design tokens.

Detailed token values and visual conventions are maintained in the
[Design System](./DESIGN_SYSTEM.md).

### 7.6. Shared Theme Infrastructure

The shared theme contract is maintained in:

```text
src/shared/theme/themeContext.ts
```

Its conceptual state contract is:

```ts
type ThemePreference = 'system' | 'light' | 'dark'

type ResolvedTheme = 'light' | 'dark'

type ThemeContextValue = {
  preference: ThemePreference
  resolvedTheme: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
}
```

The contract distinguishes selected preference from effective application
theme.

The application-level ThemeProvider supplies the context value.

The `useTheme()` hook exposes the shared context and throws an explicit
error when used outside its provider:

```text
useTheme must be used within a ThemeProvider
```

This behavior identifies invalid application composition rather than
creating an independent fallback state.

The ThemeSelector consumes `useTheme()` to display and change the selected
preference through a native select element.

It does not directly access local storage, system media queries, document
attributes, backend resources, or application routing.

The dependency direction is:

```mermaid
flowchart TD
    App["app/App"] --> Provider["app/providers/ThemeProvider"]
    Provider --> Context["shared/theme/themeContext"]
    Provider --> Browser["Browser APIs"]

    Layouts["app/layouts"] --> Selector["shared/theme/ThemeSelector"]
    Layouts --> Styles["shared/styles"]
    Selector --> Context
    Selector --> Styles

    UI["shared/ui"] --> Styles
```

The provider and consumers depend on the shared contract rather than each
other.

The runtime requirement for a provided context does not create a reverse
source-code dependency.

The general-purpose shared UI components do not require the theme context.
They inherit the applicable color-scheme context and consume semantic CSS
custom properties.

This distinction preserves component independence while maintaining
consistent theme-aware presentation.

The theme infrastructure remains independent of HTTP communication and
authentication session management.

## 8. Component and Form Architecture

### 8.1. Route-Level Components

Route-level components represent primary application screens.

They may coordinate route parameters, URL search state, data retrieval,
screen-level state, and feature-specific user actions.

Complex behavior may be extracted into feature hooks or coordinating
components when justified.

Route-level components must not accumulate unrelated responsibilities.

### 8.2. Feature Components

Feature components represent focused functional or presentation
responsibilities.

Examples include work cards, installment lists, library actions, work forms,
cover uploaders, page organizers, and report details panels.

These components may depend on their corresponding feature types, API
operations, and hooks.

They should remain within their feature unless an intentional external
capability is required.

Feature components may compose general-purpose controls and interface
states from `shared/ui`.

### 8.3. Presentation and Orchestration

Separate presentation from asynchronous orchestration when complexity,
reuse, or testability justifies the separation.

Presentation components should receive the data and actions required to
render their interfaces.

Orchestration may reside in route-level components, feature hooks, API
operations, or coordinating components.

A strict container and presentational component split is not required for
every component.

ThemeSelector is an established example of a focused presentation component
that delegates lifecycle and persistence to a provider through a shared
state contract.

LoadingIndicator, ErrorState, and EmptyState are additional examples of
presentation components that receive contextual information without owning
the asynchronous operations they represent.

LoginPage and AuthControls are additional examples of feature presentation
that use an application provider for lifecycle orchestration through a
feature-owned context. They determine form feedback and user interaction
without owning the underlying authenticated identity.

RegistrationPage is a complementary example of route-local orchestration:
it delegates pure field validation and a focused API operation to
feature modules while coordinating local request lifecycle and feedback.
This does not require a general form library, reusable mutation hook,
or another application provider.

An ErrorState recovery callback does not establish a retry policy.
The consumer remains responsible for determining whether and how an
operation may be repeated.

The shared HTTP infrastructure classifies transport and response failures.

It does not decide which visual component, message, navigation action, or
recovery mechanism should be used.

### 8.4. Component Interfaces and Reuse

Component properties must be explicitly typed.

Prefer passing the information and callbacks required by a component rather
than unrelated application state.

Reusable components should have:

- A clear responsibility.
- A small public interface.
- Predictable behavior.
- Appropriate accessibility.
- Relevant automated tests.

Similar appearance alone does not necessarily justify a shared abstraction.

Avoid universal components that attempt to anticipate every future use case.

The initial Shared UI implementation uses native React HTML property
contracts where appropriate.

Button, Input, and Select preserve relevant native properties and
reference support rather than manually redefining the complete native
element interface.

Additional component properties represent focused presentation
responsibilities, such as:

- Button variants and loading feedback.
- Field labels, descriptions, and errors.
- Loading messages.
- Interface state titles and messages.
- Optional contextual actions.

Component property contracts should evolve according to consumer needs.

Optional interface state actions group their label and callback into a
single property, preserving a coherent action contract.

The initial shared components do not require universal configuration
objects, a component registry, or an external UI runtime.

### 8.5. Forms

Forms should use native HTML semantics and React state where appropriate.

The initial MVP does not require an external form management library or a
universal form generator.

Forms coordinate input values, constraints, validation feedback, submission
state, and operation results.

Frontend validation improves usability. Backend validation remains
authoritative.

Field-level backend errors should be associated with relevant form controls
when possible.

The shared Input and Select components provide:

- Native form control behavior.
- Explicitly associated visible labels.
- Explicit or automatically generated identifiers.
- Optional descriptive text.
- Optional field-level error messages.
- Accessible description associations.
- Required and disabled states.
- Controlled and uncontrolled value support.

These components do not determine whether a value satisfies application
business rules.

Field errors are provided through their explicit component contracts.

Consumers remain responsible for:

- Selecting appropriate native input types.
- Supplying meaningful field names.
- Providing suitable autocomplete values.
- Managing controlled values when required.
- Coordinating client-side and backend validation.
- Mapping backend errors to the appropriate controls.
- Managing submission state.
- Coordinating dynamic error announcements and focus.

Password, account registration, and authentication forms must provide
autocomplete values appropriate to their respective field purposes.

Native control wrappers must not infer business-specific autocomplete
behavior from labels or field names.

Create and edit contexts may share form presentation while preserving
operation-specific behavior.

The shared Button component defaults to the native `button` type.

Form submission must be requested explicitly through `type="submit"` when
appropriate.

The Button loading and disabled states provide interaction prevention
at the control level.

They do not replace operation-level duplicate submission protection.

Forms must prevent uncontrolled duplicate submissions, preserve appropriate
user input after recoverable failures, and report success only after
confirmed operation completion.

Sensitive authentication inputs require explicit lifecycle handling and
must not be persisted in browser storage.

The implemented login form keeps username, password, field errors,
and submission feedback local to LoginPage. It uses accessible native
Input controls with `username` and `current-password` autocomplete
purposes and a shared Button for submission.

The form validates presence, focuses the appropriate invalid field,
preserves the entered username, does not silently normalize submitted
credentials, and clears the password after submission. It disables
interactions while an authentication operation is active and delegates
the operation to AuthProvider.

Contextual authentication errors are presented without exposing raw
backend or transport exceptions. If the current session is indeterminate,
the page offers explicit session recovery instead of treating the user as
necessarily unauthenticated.

The registration form uses native shared Input controls, explicit
field-level validation with `noValidate`, and the shared Button and
ErrorState components. Username, email, display name, password, and
password confirmation remain local controlled values. Appropriate
autocomplete purposes distinguish identification fields and new passwords.

`validateRegistrationForm()` receives the form values and returns
field-specific errors without mutating the source values. The validator
checks normalized identification lengths, required values, basic email
structure, password length, and exact confirmation equality. Backend
validation remains authoritative; the lightweight email check is not
a full implementation of Jakarta Validation.

| Field        | Frontend validation aligned with backend contract                       |
| ------------ | ----------------------------------------------------------------------- |
| Username     | Nonblank; 3–50 UTF-16 code units after identification normalization.    |
| Email        | Nonblank; basic email structure; at most 254 after normalization.       |
| Display name | Nonblank; at most 100 after trimming.                                   |
| Password     | Nonblank; 12–128 UTF-16 code units, with no additional complexity rule. |
| Confirmation | Required; exact match with password; frontend-only.                     |

JavaScript string length and Java String.length() both count UTF-16 code
units, not UTF-8 bytes, Unicode code points, or grapheme clusters.
Identification checks approximate backend normalization using Java-style
trimming, lowercase conversion where applicable, and the relevant blank
check. The original identification values are submitted for authoritative
backend normalization. Full email and Unicode validation parity is not
asserted.

The password is preserved exactly, including leading and trailing spaces,
case, and Unicode representation. There is no legacy 72-byte BCrypt
limit, complexity rule, frontend hashing, or maximum-length truncation.
The form explicitly rejects an out-of-range password rather than silently
shortening it.

The page focuses the first invalid control and clears the corresponding
field error when input changes. Password changes also invalidate previous
confirmation feedback. After local validation passes, both sensitive
password values are cleared from form state as the request begins.
Identification values remain available for correction after failure.

An active AbortController reference and local submitting state prevent
overlapping page submissions and obsolete completion after unmount.
Neither disabled controls nor cancellation alone establishes backend
mutation safety.

Server-side validation and conflict responses use form-level feedback
when the backend does not identify a particular field. Ambiguous
outcomes advise checking whether login is possible before retrying.
The page never automatically repeats registration.

The registration contract and validation limits are maintained in
[API Integration](./API_INTEGRATION.md).

Form-specific focus management should remain independent of general
pathname-based navigation where appropriate.

## 9. State Management

### 9.1. Local State

React local state is the default mechanism for component-specific state.

It is suitable for form inputs, selected items, dialog visibility, temporary
interactions, loading states, and contextual presentation preferences.

State should remain as close as possible to its owning responsibility.

The shared UI components do not introduce an independent application
state store.

The shared HTTP client does not maintain application resource state or
request lifecycle state on behalf of consuming features.

### 9.2. Shared State

React Context may be used for state that genuinely needs to be accessed
across application areas.

The implemented shared state responsibilities are application theme
preference and authentication session state.

ThemeProvider owns the theme contract in `shared/theme`. AuthProvider
owns the lifecycle of the authentication contract declared in
`features/auth`. These providers remain independent.

The session contract distinguishes confirmed identity, unauthenticated
state, pending initialization, and an indeterminate session. It also
represents the active authentication operation independently of identity
state. Section 11 describes its lifecycle and coordination.

Unlike the non-sensitive theme preference, authentication state is not
persisted in browser storage.

Context must not become a centralized store for all backend resources.

The availability of shared HTTP functions does not require an HTTP context
or provider.

### 9.3. URL State

Shareable navigation state should be represented through the URL when
appropriate.

Public discovery will use URL search parameters for title search, genre
filtering, and the current result page.

Resource identifiers use route parameters.

Avoid maintaining unnecessary independent copies of URL-controlled state.

The established navigation focus policy preserves focus during search
parameter changes.

The shared HTTP client supports relative API paths containing query
parameters.

Feature-specific URL state and API query construction remain feature
responsibilities.

Authentication return navigation and registration success use small
router history state rather than a query parameter, global store, or
browser storage. A protected-route redirect may carry
`{ returnTo: '/library?page=2#favorites' }` after strict validation.
LoginPage and RegistrationPage read only validated destinations from
this state; links between the authentication pages preserve an eligible
destination. Successful registration replaces the entry with /login
and carries `registrationSucceeded: true`, plus the validated return
destination when present.

The confirmation flag is associated with that history entry, may remain
on its reload, and is not proof of identity or an account record.
Ordinary login navigation without the flag does not show confirmation.
Navigation state is client-controlled and must be validated before use.
Invalid, absent, or unapproved destinations fall back to home; credentials
and account identifiers must not be carried in navigation state. See
Section 11.4.

### 9.4. Derived State and References

Values calculated from existing state should generally be derived rather
than independently stored.

Examples include:

- Form submission eligibility.
- Reader navigation boundaries.
- Current management section.
- Effective application theme.

The Management Layout derives Studio section presentation from route
matching.

The ThemeProvider derives effective theme from preference and system theme.

React refs may retain non-rendering values, such as the previous pathname
used by AppRouter.

AuthProvider uses refs for the current session snapshot, active operation
controller, and mounted lifecycle. These support synchronous concurrency
guards and obsolete-result protection while React state remains responsible
for the rendered authentication state and operation status.

RegistrationPage similarly uses a reference to the active request
controller for immediate duplicate submission prevention and obsolete
completion checks. Its rendered loading state and form feedback remain
local React state. It does not use AuthProvider's controller for
registration.

Refs should not replace state when a value affects rendered output.

Shared form controls preserve native references for consumer-controlled
focus and other justified DOM interactions.

### 9.5. Backend and Asynchronous State

The backend remains authoritative for persisted business information.

Frontend resource state should be updated after relevant successful
operations.

Avoid maintaining competing copies of the same backend resource.

Asynchronous operations should represent relevant initial, loading, success,
and error states.

Empty collections and unavailable resources must retain their distinct
meanings.

The established shared interface state components provide reusable
presentation for loading, operational failure, and empty content.

They do not own the underlying resource state, request lifecycle,
or state transition logic.

The shared HTTP client provides request execution, error classification,
response interpretation, and cancellation support.

Consuming features remain responsible for:

- Initiating operations.
- Representing request lifecycle state.
- Determining whether an operation remains relevant.
- Cancelling obsolete requests when appropriate.
- Preventing stale responses from overwriting newer state.
- Preventing uncontrolled duplicate mutations.
- Reconciling backend resource state.
- Translating outcomes into contextual interface feedback.

Cancellation alone does not establish a complete response coordination
mechanism.

AuthProvider combines native cancellation with current-state checks,
operation identity, and lifecycle cleanup. An operation must still be
relevant before it can update application state. The interface's disabled
controls complement rather than replace provider-level operation guards.

RegistrationPage owns its distinct account creation lifecycle:
validation, disabling, submission, cancellation on unmount, confirmed
success navigation, and contextual failure handling. It cannot replace
the provider's identity determination with a registration response.
When completion is ambiguous, the page does not assume that no account
was created.

A failed request does not necessarily establish that a backend mutation
was never processed.

The shared client does not maintain a global resource cache, request
deduplication registry, or automatic retry policy.

### 9.6. Theme State Architecture

The theme implementation uses React state, React Context, native browser
subscriptions, and CSS.

The state ownership model is:

| State or Value       | Source                                    |
| -------------------- | ----------------------------------------- |
| Selected preference  | React state owned by ThemeProvider.       |
| System theme         | Browser media query subscription.         |
| Effective theme      | Derived from preference and system theme. |
| Document theme       | Root document `data-theme` attribute.     |
| Persisted preference | Browser local storage.                    |
| Reader color scheme  | Local CSS declaration.                    |

The ThemeProvider uses:

- `useState` for the selected preference.
- `useSyncExternalStore` for the browser system preference.
- `useLayoutEffect` for document theme synchronization.
- `useEffect` for preference persistence.

The effective theme is derived as follows:

```ts
const resolvedTheme = preference === 'system' ? systemTheme : preference
```

System preference is obtained through the media query:

```text
(prefers-color-scheme: dark)
```

System changes affect the effective application theme only when the selected
preference is `system`.

Explicit light and dark preferences remain authoritative for ordinary
application presentation.

The provider removes media query listeners during subscription cleanup.

The document synchronization effect restores the previous root theme attribute
during cleanup.

#### Persistence

The selected preference is persisted using the local storage key:

```text
metopa.theme
```

Only `system`, `light`, and `dark` are accepted persisted values.

The effective theme is not independently persisted.

| Condition                    | Behavior                            |
| ---------------------------- | ----------------------------------- |
| Missing persisted preference | Default to system.                  |
| Invalid persisted preference | Default to system.                  |
| Storage read failure         | Default to system.                  |
| Storage write failure        | Preserve selection in memory.       |
| Unavailable `matchMedia`     | Resolve system preference to light. |

Recoverable browser storage failures must not prevent application rendering
or continued in-memory theme selection.

#### Theme State Flow

```mermaid
flowchart TD
    Storage["Local Storage"] --> Preference["Selected Preference"]
    Selector["ThemeSelector"] --> Preference
    Preference --> Storage

    Preference --> Resolved["Resolved Theme"]
    System["System Color Preference"] --> Resolved

    Resolved --> Document["Document data-theme"]
    Document --> CSS["Semantic Theme Colors"]

    CSS --> Layouts["Application Layouts"]
    CSS --> UI["Shared UI Components"]
```

The document attribute represents the effective theme, not necessarily the
selected preference.

For example, a selected preference of `system` may resolve to
`data-theme="dark"`.

The theme implementation does not provide account synchronization, backend
preference persistence, live cross-tab synchronization, or independent
layout-specific theme stores.

Theme state remains non-sensitive presentation state and is independent of
authentication.

Shared UI components adapt to the applicable CSS color-scheme context
without introducing additional theme state.

### 9.7. External State Management

Redux, Zustand, and TanStack Query are not required for the initial MVP.

The selected approach uses React local state, Context where justified, URL
state, native browser subscriptions, feature hooks, and the implemented
shared HTTP infrastructure.

External state management or server-state libraries may be reconsidered
when actual application complexity justifies them.

The initial HTTP integration and permanent authentication implementation
do not establish a need for an external state management or resource
caching library.

## 10. HTTP Communication Architecture

**Status:** Shared transport, CSRF retrieval, authentication-specific
and registration API operations implemented and validated.

Other resource-specific API operations remain planned.

The shared HTTP implementation was introduced during `feature/http-client`
as the initial infrastructure branch of M03.

The established Shared UI components remain independent of HTTP transport
and request orchestration.

### 10.1. Communication Flow

HTTP communication follows a feature-oriented structure.

```mermaid
flowchart TD
    Screen["Screen or Feature Component"]
    Orchestration["Feature Orchestration"]
    Operation["Feature API Operation"]
    Client["Shared HTTP Client"]
    Fetch["Native Fetch API"]
    Backend["Metopa REST API"]

    Screen --> Orchestration
    Orchestration --> Operation
    Operation --> Client
    Client --> Fetch
    Fetch <--> Backend
```

The shared HTTP client and Fetch communication are implemented.

Authentication orchestration is implemented by AuthProvider. It calls
the authentication feature API, which uses the shared CSRF helper for
authentication mutations and the shared HTTP client for individual
requests.

Registration orchestration is owned by RegistrationPage. After pure
local validation, the page calls registerUser, which retrieves fresh
CSRF headers and submits the JSON request through the same client.
Registration does not route through AuthProvider.

Other feature orchestration and API operations remain subject to their
corresponding implementation milestones.

A feature-specific hook is not mandatory for every operation.

Simple components may directly coordinate appropriate feature API operations.

#### Local Integration

The Vite development proxy forwards relative `/api/` requests to the
backend application on port 8080.

```mermaid
flowchart LR
    Browser["Browser: 5173"]
    Client["Shared HTTP Client"]
    Vite["Vite Development Proxy"]
    Backend["Spring Boot: 8080"]
    Database[("PostgreSQL: 5432")]
    Storage["Backend File Storage"]

    Browser --> Client
    Client <--> Vite
    Vite <--> Backend
    Backend --> Database
    Backend --> Storage
```

The frontend and backend remain independently maintained and executed.

The proxy does not introduce a separate application service or backend-for-
frontend architecture.

It preserves the `/api` prefix and supports same-origin browser requests.

Initial real integration confirmed public discovery, JSON requests,
form-encoded login, session cookies, CSRF headers, logout, and error
response handling through this arrangement.

No additional CORS configuration was required for the validated local
same-origin integration.

The permanent session authentication browser validation used this
unchanged proxy with both HTTP servers bound to loopback, the corrected
backend JAR, the `metopa_test` database, and temporary file storage.
The browser used `http://127.0.0.1:5173` consistently.

Registration browser validation used the same proxy arrangement with
the updated backend JAR at `backend-mvp-v0.1.2`, a local test database
and temporary file storage. Protected navigation subsequently used
the JAR at `backend-mvp-v0.1.4`, again with loopback, PostgreSQL through
Docker Compose, isolated test resources, and the existing proxy.
No changes to the proxy or transport configuration were required.

#### Production Integration

The preferred production arrangement serves static frontend assets and
the backend API through the same public HTTPS origin where practical.

The Vite development proxy is not the production reverse proxy.

Production routing, HTTPS termination, cookie configuration, deployment,
and infrastructure security remain separate implementation responsibilities.

### 10.2. Shared HTTP Client

The shared client uses the native Fetch API.

Its responsibilities include:

- Relative API path validation.
- Common request configuration.
- Same-origin credential handling.
- Explicit redirect behavior.
- Default and caller-provided headers.
- JSON request serialization.
- Native request body preservation.
- JSON response interpretation.
- Empty response handling.
- Native Response access.
- HTTP error normalization.
- Transport error normalization.
- Unexpected response error normalization.
- Caller-provided CSRF header support.
- Native request cancellation.

The client is implemented in:

```text
src/shared/api/httpClient.ts
```

The associated error contracts are implemented in:

```text
src/shared/api/httpError.ts
```

#### Public Function Responsibilities

| Function        | Responsibility                         |
| --------------- | -------------------------------------- |
| `httpRequest()` | Execute a request and return Response. |
| `httpJson<T>()` | Interpret a successful JSON response.  |
| `httpVoid()`    | Require a successful empty response.   |

`httpRequest()` is the underlying transport operation.

It returns the native Response, including unsuccessful HTTP responses,
without automatically interpreting the response body.

`httpJson<T>()` and `httpVoid()` apply their respective response contracts
and normalize unsuccessful HTTP responses into `HttpError`.

These functions provide focused response handling without introducing a
general-purpose API service abstraction.

The generic JSON response type does not establish runtime schema validation.
The authentication identity operation and CSRF helper perform focused
additional validation of their respective contracts without introducing
a general-purpose validation library.

#### Request Configuration

The shared HTTP client accepts relative paths within `/api/`.

It validates the original path and normalized pathname before execution.

The request configuration establishes:

| Responsibility | Selected Behavior                            |
| -------------- | -------------------------------------------- |
| Method         | GET unless explicitly supplied               |
| Credentials    | `same-origin`                                |
| Redirect       | `error`                                      |
| Default Accept | `application/json, application/problem+json` |
| JSON bodies    | Explicit `json` request option               |
| Native bodies  | Standard Fetch request body                  |
| Cancellation   | Native AbortSignal                           |

Caller-provided Accept headers are preserved.

Headers are constructed without mutating the caller's original header
representation.

JSON request serialization remains distinct from native request bodies.

The client rejects conflicting body configurations rather than silently
choosing between multiple request representations.

Native `URLSearchParams` and `FormData` remain available for form-encoded
and multipart operations.

The browser remains responsible for generating the appropriate multipart
boundary.

Detailed request option semantics are maintained in
[API Integration](./API_INTEGRATION.md).

#### Architectural Independence

The shared HTTP infrastructure does not require:

- React rendering.
- A React provider.
- A global HTTP context.
- Application route configuration.
- Shared UI components.
- Feature implementations.
- A session store.
- An additional HTTP client dependency.

It must not directly render interface components or determine the
presentation of operational errors.

It must not own feature-specific business decisions, application navigation,
or authenticated identity state.

#### Explicit Non-Responsibilities

The shared HTTP client does not implement:

- Feature endpoint inventories as executable operations.
- Automatic authentication redirects.
- Global session invalidation.
- Automatic CSRF token retrieval.
- CSRF token persistence.
- Automatic CSRF retry behavior.
- Automatic mutation retries.
- General-purpose response caching.
- Request deduplication.
- Runtime validation of arbitrary response schemas.
- User-facing notifications.
- Global loading state.
- Business resource persistence.

These responsibilities must remain with their appropriate consumers or
specialized infrastructure.

The explicit shared CSRF helper and authentication API coordinate token
retrieval before applicable authentication mutations. AuthProvider
coordinates session reconciliation. Neither changes the shared HTTP
client into an automatic interceptor or global state manager.

### 10.3. Feature API Operations

Feature API operations define the relevant endpoint, HTTP method,
parameters, request body, response representation, and contextual handling.

They should communicate the intended operation without exposing unnecessary
transport implementation details.

Feature-specific request and response types belong to the owning feature.

Separate transport types from presentation models only when a meaningful
transformation is required.

TypeScript types do not guarantee runtime response validity. Runtime
validation should be introduced where justified.

Backend contracts must be verified before dependent functionality is
implemented.

The implemented authentication API in `features/auth/api/authApi.ts`
defines `UserRole`, `CurrentUser`, and `LoginCredentials` and exposes
`getCurrentUser()`, `login()`, and `logout()`.

Identity is retrieved as unknown JSON and validated before returning
the username and effective roles. Runtime validation requires a non-blank
username and an array of known, non-duplicate USER/ADMIN role values.
It accepts an empty role array and does not infer one role from another
or depend on array order. Malformed or missing roles cannot establish
an authenticated identity. Identity retrieval uses `cache: 'no-store'`.
Both login and logout request fresh CSRF headers through the shared helper, use the appropriate endpoint
and body contract, and propagate an optional AbortSignal through
the operation sequence.

The API layer preserves failures and cancellation. AuthProvider interprets
their relevance to session state, while LoginPage and AuthControls present
contextual feedback. The API layer has no React, provider, or routing
dependency.

The registration API in `features/auth/api/registrationApi.ts`
defines RegistrationRequest and RegistrationResponse and exposes
`registerUser(request, signal?)`. It obtains fresh CSRF headers,
explicitly builds the four-field JSON payload, and submits
`POST /api/users` through httpJson. Password confirmation, roles,
and unrelated properties are excluded. The payload preserves the
original password and identification fields.

The response is read as unknown JSON, validated as an object with a
canonical UUID-shaped id string, and reduced to that id. The shared
helper requires a successful response with valid JSON; the registration
operation does not independently restrict every successful response to
status 201. HTTP 201 Created is the documented and observed contract.

The returned identifier is not the authenticated identity and must
not be used as an authorization claim.

An illustrative future discovery operation is:

```ts
async function getPublishedWorks(
  query: URLSearchParams,
  signal?: AbortSignal,
): Promise<PublishedWorksPageResponse> {
  return httpJson<PublishedWorksPageResponse>(`/api/works?${query}`, {
    signal,
  })
}
```

This example illustrates the intended responsibility boundary.

It is not an existing feature implementation or a finalized discovery
operation contract.

The shared HTTP client does not need to understand discovery-specific
pagination, filtering, or presentation state.

Likewise, authentication, library, reader, creator, and moderation
operations must remain within their owning architectural responsibilities.
The authentication implementation establishes this boundary for the
remaining feature APIs.

### 10.4. Cancellation and Mutations

Resource retrieval should support cancellation where appropriate, particularly
during search, filtering, pagination, route transitions, resource selection
changes, and component unmounting.

The implemented HTTP infrastructure accepts native AbortSignal values.

It preserves cancellation reasons rather than converting cancellation into
an ordinary transport or response failure.

Cancellation behavior was validated through automated tests and real browser
requests before request execution and after request initiation.

Stale responses must not overwrite more recent user selections or resource
information.

The consuming feature remains responsible for creating and cancelling
appropriate AbortController instances.

The client does not maintain a global cancellation registry.

AuthProvider owns its active AbortController and cancels it during cleanup.
It prevents overlapping authentication operations and rejects obsolete
results independently of whether cancellation stops the underlying work.

The authentication API forwards the same signal to the CSRF retrieval
and associated mutation; the provider also coordinates identity
confirmation within the login operation.

RegistrationPage owns an independent controller for its active page
request. The registration API passes its signal to both CSRF retrieval
and the POST. Unmounting aborts the operation and prevents obsolete
completion from updating page state or navigating. A failed or cancelled
CSRF prerequisite prevents the POST from being initiated.

Cancellation of a browser request does not guarantee that backend processing
has stopped.

Mutations require explicit user intent.

The frontend must prevent duplicate submissions, represent operation
progress, handle backend validation, and refresh authoritative resource
state when appropriate.

Failed or ambiguous mutations must not be automatically repeated without
considering their consequences and the corresponding API contract.

The shared HTTP infrastructure does not automatically retry failed requests.

Success feedback requires confirmed operation completion.

### 10.5. HTTP Error Handling

Shared infrastructure provides a consistent representation of HTTP,
transport, and response interpretation failures.

The implemented error representations are:

| Error                | Responsibility                       |
| -------------------- | ------------------------------------ |
| `HttpError`          | Unsuccessful HTTP response.          |
| `HttpTransportError` | Failure to complete a Fetch request. |
| `HttpResponseError`  | Unexpected successful HTTP response. |

Cancellation remains distinct and preserves its original reason.

#### HTTP Error Ownership

`HttpError` preserves the actual response status and normalized Problem
Details information when available.

`HttpTransportError` preserves the underlying request failure through
its cause.

`HttpResponseError` preserves the status of a successful HTTP response
whose body cannot satisfy the expected response contract.

The shared error module does not depend on feature-specific exceptions
or application state.

The actual HTTP status remains authoritative even when structured error
content is incomplete, malformed, or inconsistent.

#### Contextual Interpretation

Features remain responsible for contextual presentation and recovery.

For example:

- An unauthenticated identity response may require session reconciliation.
- Invalid credentials require authentication form feedback.
- A missing reading progress record may represent an empty reading state.
- An unavailable resource may require return navigation.
- A business conflict may require resource state reconciliation.
- A transport failure may require recovery feedback.
- A cancelled obsolete request may require no user-facing error message.

Registration differentiates invalid data (HTTP 400), rejected CSRF
or other forbidden requests (HTTP 403), and conflicting account data
(HTTP 409). The backend's generic conflict contract does not establish
which field caused the conflict. Server, transport, and unexpected
response failures produce unconfirmed-outcome feedback rather than
automatic resubmission or unconditional logout.

The shared ErrorState component may present a contextual message and
recovery action supplied by the consuming feature.

It does not interpret HTTP status codes, classify transport failures,
or automatically retry operations.

Internal backend exception information must not be directly exposed to users.

#### Transport Failure and Backend Unavailability

Initial integration against `backend-mvp-v0.1.0` confirmed two distinct
failure conditions.

When the browser could not establish network communication, the client
produced `HttpTransportError`.

When the backend was stopped but the Vite proxy remained available, the
proxy returned an HTTP 502 response.

The client correctly represented the latter condition as `HttpError`.

The browser had received an actual HTTP response even though the backend
was unavailable.

The client resumed normal operation after network connectivity and backend
availability were restored.

No shared HTTP initialization or reset mechanism was required.

This distinction must be preserved by consuming features.

A backend or intermediary failure must not be interpreted automatically as
session expiration or invalid authentication.

The authentication provider applies this rule to current identity
retrieval and revalidation. A non-401 identity failure establishes an
indeterminate state and allows an explicit retry, rather than claiming
logout or forcing a credential submission.

The later real authentication validation confirmed this recovery path
when the corrected backend became unavailable and was subsequently
restarted. No exact intermediary status was recorded during that later
scenario.

Detailed endpoint contracts, request configuration, authentication flows,
CSRF behavior, and status handling are maintained in
[API Integration](./API_INTEGRATION.md).

## 11. Authentication, Route Access, and Security

**Status:** Permanent session authentication, account registration,
protected route access, and administrative authorization-aware navigation
implemented and locally validated. The current integration reference is
`backend-mvp-v0.1.4`; explicit backend SameSite=Lax was implemented in
v0.1.3. Protected frontend integration remains pending.

### 11.1. Session Ownership

The backend owns the authentication session.

The browser manages session cookies according to backend and browser
security configuration.

The frontend represents authentication state for interface and navigation
purposes.

It does not independently authenticate users or generate trusted
authorization information.

Initial real integration confirmed:

- Successful backend session authentication.
- Browser-managed `JSESSIONID` cookie handling.
- Authenticated identity retrieval.
- Session loss represented by an unauthenticated response.
- Successful reauthentication.
- Logout and subsequent loss of authenticated access.

The cause of the spontaneous session loss observed during initial HTTP
integration was not independently confirmed.

Subsequent browser validation confirmed session invalidation through
logout in another tab sharing the same session context, detected after
returning to the previously authenticated tab.

Neither observation establishes a measured inactivity timeout.

The shared HTTP infrastructure uses same-origin credentials.

It does not manually read, construct, persist, or attach session identifiers.

The session cookie was observed to be HttpOnly during initial local
integration against the historical backend baseline. Backend v0.1.3
subsequently established explicit SameSite=Lax and validated cookie
configuration and rotation. The browser and backend continue to manage
the session cookie without changing the frontend transport contract.

Frontend identity and operation state are held in React state rather
than restored from browser storage. Passwords, session identifiers,
and CSRF tokens are not persisted by the frontend. Startup always
determines the current identity through the backend.

Production cookie security configuration remains subject to separate
deployment validation.

### 11.2. Shared Session State

The implemented context contract resides in
`src/features/auth/authContext.ts`.

The discriminated `AuthState` representation distinguishes:

| State             | Meaning                                      |
| ----------------- | -------------------------------------------- |
| `checking`        | Authentication state is being determined.    |
| `authenticated`   | A valid current identity has been retrieved. |
| `unauthenticated` | No valid authenticated session is available. |
| `error`           | Session state could not be determined.       |

The authenticated state contains the current user representation;
the error state retains the underlying failure for contextual handling.
Unauthenticated and checking states do not contain an assumed user.
Account creation does not introduce an additional authentication state.

The backend identity contract now contains username and effective roles.
The feature API defines the public role and user representation:

```typescript
export type UserRole = 'USER' | 'ADMIN'

export interface CurrentUser {
  username: string
  roles: UserRole[]
}
```

The backend derives these roles from the current authenticated Spring
Security authorities. USER and ADMIN are public role values; ROLE_USER
and ROLE_ADMIN remain backend authority names. The normal regular
authentication contains USER, and the normal administrator authentication
contains USER and ADMIN. The frontend validates the effective array
rather than reconstructing permissions or requiring every authentication
to include USER.

AuthState continues to embed CurrentUser unchanged in its authenticated
discriminated state. A new identity result replaces the confirmed
representation, including roles. No separate role state, authorization
provider, persistent identity store, or global operation was added.
The authentication state does not invent user identifiers, roles,
authorities, or trusted authorization claims.

The context separately exposes an `AuthOperation` discriminator:

| Operation     | Meaning                              |
| ------------- | ------------------------------------ |
| `idle`        | No interactive operation is active.  |
| `logging-in`  | Login and identity confirmation.     |
| `logging-out` | Logout is in progress.               |
| `refreshing`  | Session revalidation is in progress. |

Separating session state from operation state avoids treating every
pending operation as a new or lost identity.

The consumer contract exposes:

- `state`: the current authentication state.
- `operation`: the current authentication operation.
- `login(credentials)`: request login and establish current identity.
- `logout()`: request termination of the authenticated session.
- `refreshSession()`: explicitly reconcile the current session.

Registration is not an AuthOperation: the page owns the active mutation
and reads shared operation state to disable submission during a session
operation. Provider state continues to be determined through session
operations and backend identity responses.

The `useAuth()` hook consumes the context and fails explicitly when used
outside its provider. It does not establish independent fallback session
state.

AuthProvider in `src/app/providers/AuthProvider.tsx` implements this contract,
coordinates the authentication API, and publishes state changes. It remains
mounted across layout navigation and does not require a router.

```mermaid
flowchart TD
    Provider["AuthProvider"]
    Context["Auth Context Contract"]
    Login["LoginPage"]
    Registration["RegistrationPage"]
    RegisterAPI["Registration API"]
    Controls["AuthControls"]
    Guards["RequireAuthentication / RequireRole"]
    Layouts["Main / Management Layouts"]
    AuthAPI["Authentication API"]
    CSRF["Shared CSRF Helper"]
    HTTP["Shared HTTP Client"]
    Backend["Backend Session"]

    Provider --> Context
    Login --> Context
    Registration --> Context
    Registration --> RegisterAPI
    RegisterAPI --> CSRF
    RegisterAPI --> HTTP
    Controls --> Context
    Guards --> Context
    Layouts --> Context
    Provider --> AuthAPI
    AuthAPI --> CSRF
    AuthAPI --> HTTP
    CSRF --> HTTP
    HTTP <-->|REST API| Backend
```

The provider is responsible for coordinating operations and state
transitions, not for displaying errors or performing navigation.

Unexpected network or server failures must not automatically be interpreted
as an unauthenticated session.

The public application shell remains available while the session is being
checked or is indeterminate. Application route guards withhold protected
layouts and content until the session and any required role are confirmed.
Future resource features must additionally enforce appropriate resource
state and contextual backend response handling.

Public discovery and public reading must remain usable when authentication
is not required.

ThemeProvider remains independent of session initialization.
The shared HTTP client remains independent of AuthProvider.

### 11.3. Authentication Lifecycle

Authentication follows the backend session contract and the explicit
ownership boundaries described in Sections 6, 7, and 10.

#### Session Initialization

On application startup, AuthProvider begins with the checking state and
retrieves `GET /api/auth/me` through the authentication API. The response
is not restored from browser storage.

A valid username and effective role response establishes authentication.
An HTTP 401 identity response establishes the unauthenticated state. Other HTTP errors,
transport failures, unexpected response formats, and malformed identity
data establish an indeterminate state.

```mermaid
flowchart TD
    Init["Application Startup"] --> Checking["checking"]
    Checking --> Identity["GET /api/auth/me"]
    Identity -->|Valid HTTP 200 identity| Authenticated["authenticated"]
    Identity -->|HTTP 401| Unauthenticated["unauthenticated"]
    Identity -->|Other failure| Error["error"]
    Identity -->|Cancelled or obsolete| Ignore["Do not apply obsolete result"]
```

The provider cancels outstanding initialization when unmounted or cleaned
up during StrictMode. It verifies that operation results remain relevant
before publishing state changes.

Navigation among layouts does not recreate the application provider or
independently initiate a new initialization request.

#### Account Registration

Registration follows an independent guest-oriented interaction.

```mermaid
sequenceDiagram
    participant User
    participant UI as RegistrationPage
    participant Validation as Registration Validation
    participant API as Registration API
    participant CSRF as Shared CSRF Helper
    participant HTTP as Shared HTTP Client
    participant Backend
    participant Login as LoginPage

    User->>UI: Submit account data and confirmation
    UI->>Validation: Validate form values
    Validation-->>UI: Field errors or valid input
    UI->>API: registerUser(request, signal)
    API->>CSRF: fetchCsrfHeaders(signal)
    CSRF->>HTTP: GET /api/auth/csrf
    HTTP->>Backend: Retrieve CSRF information
    Backend-->>HTTP: CSRF response
    HTTP-->>CSRF: JSON
    CSRF-->>API: Validated dynamic headers
    API->>HTTP: POST /api/users
    HTTP->>Backend: JSON account data and CSRF header
    Backend-->>HTTP: HTTP 201 with account UUID
    HTTP-->>API: JSON
    API-->>UI: Validated account identifier
    UI->>Login: Replace with confirmation flag and eligible return state
    Login-->>User: Account created; explicit login required
```

The sequence illustrates the successful path only. Invalid local data
does not initiate a request. An unsuccessful token prerequisite
prevents the account mutation. The backend determines validity,
uniqueness, role assignment, and persistence.

The page is available when the current session is unauthenticated.
While checking, it renders session feedback. When indeterminate,
it offers explicit session revalidation; when authenticated, it
redirects to the eligible protected destination or home. These UI
decisions do not make the public registration endpoint a frontend
security boundary.

The account UUID does not replace the current identity contract
containing username and effective roles. On confirmed creation the page navigates to login without
initiating login, changing the session provider, or performing a
private resource request. The real browser flow confirmed that the
identity remained unauthenticated until explicit login.

#### Login

Login follows the successful sequence:

```mermaid
sequenceDiagram
    participant User
    participant UI as LoginPage
    participant Provider as AuthProvider
    participant API as Authentication API
    participant CSRF as Shared CSRF Helper
    participant HTTP as Shared HTTP Client
    participant Backend

    User->>UI: Submit credentials
    UI->>Provider: login(credentials)
    Provider->>API: login(credentials, signal)
    API->>CSRF: fetchCsrfHeaders(signal)
    CSRF->>HTTP: GET /api/auth/csrf
    HTTP->>Backend: Retrieve CSRF information
    Backend-->>HTTP: CSRF response
    HTTP-->>CSRF: JSON
    CSRF-->>API: Validated dynamic headers
    API->>HTTP: POST /api/auth/login
    HTTP->>Backend: Form-encoded credentials and CSRF header
    Backend-->>HTTP: HTTP 200 empty response and session cookie
    HTTP-->>API: Successful empty response
    API-->>Provider: Login request completed
    Provider->>API: getCurrentUser(signal)
    API->>HTTP: GET /api/auth/me
    HTTP->>Backend: Retrieve current identity
    Backend-->>HTTP: HTTP 200 username and roles
    HTTP-->>API: JSON
    API-->>Provider: Validated identity
    Provider-->>UI: Authenticated state
    UI-->>User: Navigate to validated protected destination or home
```

The backend establishes the actual session. The provider does not
establish the authenticated state solely because the login request
succeeded; the current identity must also be confirmed.

Login is available to an unauthenticated session. An HTTP 401 or HTTP 403
rejection before identity confirmation does not establish authentication.
An HTTP 401 during identity confirmation establishes the unauthenticated
state. Other ambiguous failures require session reconciliation.

LoginPage owns form validation, submission feedback, and navigation.
It redirects to the validated protected return destination when
authentication is confirmed, including when an authenticated user
visits the login route. Absent or invalid destinations fall back to home.
The provider has no routing dependency. An administrative destination
remains subject to RequireRole after confirmed login.

#### Logout

Logout is available to an authenticated session.

The authentication API obtains fresh CSRF headers, submits
`POST /api/auth/logout`, and requires the successful empty response
contract.

Confirmed logout clears the authenticated identity and establishes the
unauthenticated state. AuthControls updates through the shared context.

An HTTP 403 rejection does not establish that logout succeeded; the
provider preserves authenticated state for that outcome. Other uncertain
failures establish an indeterminate state requiring reconciliation.
Failed or ambiguous logout must not be presented as successfully completed.

The current provider does not introduce a generic logout redirect or
a private-resource cache. RequireAuthentication removes the protected
outlet and replaces the current protected entry with login when the
session becomes unauthenticated, preserving an eligible return destination.
Public route content remains available. Future protected features must
invalidate session-dependent resource data through their own
resource lifecycle boundaries.

#### CSRF Ownership

The shared CSRF helper retrieves fresh CSRF information immediately
before each applicable registration, login, or logout mutation. It validates the
header name and token and returns native Headers.

The authentication and registration API modules coordinate this
prerequisite and their respective mutations. An unsuccessful or
cancelled token request prevents mutation submission.

A new CSRF request is not required between successful login and
the read-only identity confirmation. Fresh CSRF information is obtained
when the next applicable mutation requires it.

No global CSRF token cache, background refresh timer, automatic status
rewriting, or blanket CSRF retry policy is introduced.

Explicit validation of obsolete token rejection remains a further
integration responsibility.

#### Operation Coordination and Cancellation

AuthProvider keeps React state for the rendered session and operation
status. Refs track the latest session snapshot, the active
AbortController, and the mounted lifecycle.

An operation starts only when:

- The provider is active.
- No other authentication operation is active.
- The current session state permits the requested operation.

These checks are independent of whether UI controls are disabled.
They establish a single active authentication operation within each
provider instance.

The provider supplies the same cancellation signal to related API
requests and verifies operation identity before clearing or updating
active state. Cleanup aborts outstanding work and prevents obsolete
initialization or operation results from affecting subsequent state.

A cancelled request does not prove that the backend did not process
a mutation. Previously requested mutations must not automatically be
replayed after reauthentication.

#### Explicit Session Revalidation

The context exposes `refreshSession()` for an idle authenticated,
unauthenticated, or indeterminate session after initialization.

The current representation is retained while the refresh is pending.
A successful identity response establishes authentication, HTTP 401
establishes the unauthenticated state, and other unexpected outcomes
establish the error state.

The provider supports a later explicit refresh after a failure.
LoginPage, RegistrationPage, and AuthControls display contextual
recovery feedback; they supply an action to recheck the backend session
rather than automatically replaying a failed login, logout, or
registration.

Header error recovery is suppressed on both guest-oriented routes
when the corresponding page presents the recovery interface, avoiding
redundant actions.

#### Revalidation on Document Visibility

The provider registers a document `visibilitychange` listener and
removes it during cleanup.

Automatic revalidation is restricted to an authenticated session with
no active authentication operation when the document becomes visible.

The listener does not initiate an additional request on initialization,
for a hidden document, or when the state is checking, unauthenticated,
or indeterminate. It does not overlap a pending login, logout, or
refresh.

The implementation does not introduce periodic polling, independent focus
listeners, cross-tab messaging, or instant synchronization among browser
tabs.

The observed cross-tab logout scenario establishes that a previously
authenticated tab can detect invalidation when it becomes visible
and revalidates successfully. It does not guarantee immediate detection
of every backend session change while the tab remains visible.

Session requests may contribute to server-side session activity;
the exact expiration behavior remains a backend and deployment
responsibility.

#### Authentication State Transition Summary

| Event or Result                            | State or Outcome                                                                                |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Application startup                        | Checking, then reconcile current identity.                                                      |
| Valid identity response                    | Authenticated with validated username and effective roles.                                      |
| Identity returns HTTP 401                  | Unauthenticated.                                                                                |
| Identity returns HTTP 403, 5xx, or fails   | Error; allow explicit revalidation.                                                             |
| Registration succeeds                      | Navigate to login with confirmation and eligible return; no authenticated identity established. |
| Registration fails or outcome is uncertain | Contextual page feedback; do not infer a session transition.                                    |
| Login rejected with HTTP 401 or HTTP 403   | Unauthenticated before identity confirmation.                                                   |
| Login and identity confirmation succeed    | Authenticated.                                                                                  |
| Logout succeeds                            | Unauthenticated.                                                                                |
| Logout rejected with HTTP 403              | Preserve authenticated state.                                                                   |
| Ambiguous authentication failure           | Reconcile rather than assume success.                                                           |
| Cancelled or obsolete initialization       | Do not publish obsolete state.                                                                  |

Non-sensitive theme preference remains independent of login, logout,
revalidation, and session expiration.

### 11.4. Route Access

**Status:** Application route guards and role-aware navigation are
implemented and validated. Functional resource pages remain subject to
their planned feature integrations.

The implemented access model distinguishes:

| Access Context   | Responsibility                                                                  |
| ---------------- | ------------------------------------------------------------------------------- |
| Public           | Home, work details, and published reading.                                      |
| Guest-oriented   | Login and account registration interactions.                                    |
| Authenticated    | Personal library and Creator Studio routes, including preview.                  |
| Owner-restricted | Backend authorization of owned work, draft, and preview resources.              |
| Administrative   | Confirmed ADMIN role for route presentation; independent backend authorization. |

Application composition owns route-level access handling.
Features own contextual resource access and operation failure handling.
The implemented route assignments are:

| Route                                                       | Frontend access requirement        |
| ----------------------------------------------------------- | ---------------------------------- |
| `/`                                                         | Public                             |
| `/works/:workId`                                            | Public                             |
| `/works/:workId/read/:installmentId`                        | Public                             |
| `/login`                                                    | Guest-oriented                     |
| `/register`                                                 | Guest-oriented                     |
| `/library`                                                  | Confirmed authentication           |
| `/studio`                                                   | Confirmed authentication           |
| `/studio/works/new`                                         | Confirmed authentication           |
| `/studio/works/:workId`                                     | Confirmed authentication           |
| `/studio/works/:workId/edit`                                | Confirmed authentication           |
| `/studio/works/:workId/installments/:installmentId`         | Confirmed authentication           |
| `/studio/works/:workId/installments/:installmentId/preview` | Confirmed authentication           |
| `/admin/moderation`                                         | Confirmed authentication and ADMIN |
| Wildcard fallback                                           | Public not-found presentation      |

#### Authentication Guard

`src/app/router/RequireAuthentication.tsx` is an application-level
route component that consumes useAuth and conditionally renders Outlet.

It is positioned outside the protected layouts, including the authenticated
ReaderLayout for creator preview. It does not retrieve identity directly,
create a provider, or initiate a new identity request on every route
navigation.

```mermaid
flowchart TD
    Route["Protected destination"] --> Guard["RequireAuthentication"]
    Guard --> State{"AuthState"}
    State -->|checking| Checking["Session verification main"]
    State -->|unauthenticated| Login["Replace with /login and eligible return state"]
    State -->|error| Recovery["Recovery main and explicit retry"]
    State -->|authenticated| Outlet["Protected outlet"]
    Recovery --> Retry["AuthContext.refreshSession"]
    Retry --> State
```

| Authentication state | Rendering responsibility                                                                      |
| -------------------- | --------------------------------------------------------------------------------------------- |
| Checking             | Accessible session verification feedback; protected layout not mounted.                       |
| Unauthenticated      | Navigate to login with history replacement and any validated internal return destination.     |
| Error                | Accessible session recovery, retry action, and public home link; no protected outlet.         |
| Authenticated        | Render protected outlet, including while a revalidation of the confirmed identity is pending. |

The guard depends on the existing AuthProvider state and the same operation
coordination used by other authentication consumers. Retry is disabled
while another authentication operation is in progress; failed recovery
preserves the indeterminate presentation. A confirmed response replaces
the access state and allows the appropriate content. HTTP 401 removes
protected content and redirects to login. Provider errors are not treated
as evidence of logout.

Library and Studio routes require authentication, not an inferred USER
role. Ownership of a work, installment, or preview cannot be established
through a route parameter or by a successfully mounted layout. The
backend independently authorizes the corresponding future resource
requests.

#### Administrative Role Guard

`src/app/router/RequireRole.tsx` is nested inside
RequireAuthentication and before the administrative ManagementLayout.
Its required role is ADMIN for /admin/moderation.

```mermaid
flowchart TD
    Auth["Confirmed authentication"] --> Role["RequireRole: ADMIN"]
    Role --> Check{"Effective roles include ADMIN?"}
    Check -->|Yes| Layout["ManagementLayout: moderation"]
    Layout --> Content["Moderation route content"]
    Check -->|No| Denied["AccessDeniedPage"]
    Denied --> Home["Public home link"]
```

RequireRole evaluates explicit membership in the confirmed identity's
roles array. It does not infer USER from ADMIN, elevate a user from
a username or email, or interpret the management layout section as
a role. It defensively withholds protected content for non-authenticated
states; the enclosing authentication guard owns those states.

The feature-owned AccessDeniedPage renders an accessible standalone
main region, focus, a contextual title, and a public home link.
The denied administrative URL is retained, the authenticated session
is preserved, and the protected administrative layout and content
are not mounted. The presentation does not itself execute an HTTP
request or synthesize an HTTP 403 response.

When a new confirmed identity removes the required role, the guard
removes authorized content. When a subsequent confirmed identity
contains the role, the guard allows its outlet. Current roles are not
assumed to update immediately when backend account data changes; the
provider reflects the effective authentication actually returned by
the backend.

MainLayout and the Studio ManagementLayout derive visibility of the
Moderação navigation link from the same confirmed ADMIN role. The
moderation ManagementLayout retains its own section navigation.
The link is never a replacement for the administrative route guard.

The backend authority ROLE_ADMIN remains the enforcement boundary
for actual administrative API requests. The verified report collection
endpoint returned HTTP 401 for anonymous access, HTTP 403 for a
regular authenticated account, and HTTP 200 for an administrator.
The regular user's session remained authenticated after HTTP 403.

#### Safe Authentication Return Navigation

The feature-owned helper
`src/features/auth/navigation/returnDestination.ts` validates a candidate
internal destination and reads the `returnTo` field from React Router
location state. It does not own a store, perform navigation itself,
retrieve session state, or access the network.

The allowed destination patterns are the eight protected routes listed
above. The candidate is constructed from pathname, search, and hash by
RequireAuthentication; both authentication pages validate the value
again before using it. Accepted queries and fragments are preserved.

The validator requires an unambiguous internal absolute path matching
an allowed route, including supported dynamic parameters. External
destinations, protocol-relative paths, raw backslashes, ambiguous
separators, control characters, malformed escapes, encoded separators,
dot segments, and unlisted paths are rejected. Authentication endpoints,
public application routes, API paths, and unknown routes are not accepted
as return destinations. The pathname is matched separately from the
query and fragment. An absent or rejected value falls back to home.

```mermaid
flowchart TD
    Protected["Anonymous protected route"] --> Login["Login with eligible returnTo"]
    Login --> Register["Registration with eligible returnTo"]
    Register -->|Form or header link| Login
    Register -->|Creation confirmed| LoginConfirmation["Login: confirmation and eligible returnTo"]
    Login -->|Identity confirmed| Destination{"Validated return destination?"}
    LoginConfirmation -->|Identity confirmed| Destination
    Destination -->|Yes| Target["Original protected route and its guards"]
    Destination -->|No| Home["Home"]
```

Links between login and registration, including the relevant shared
header authentication controls, preserve a validated destination within
the authentication flow. Successful registration preserves an eligible
destination alongside its independent confirmation flag without
establishing a session. Unrelated navigation does not unconditionally
carry it forward. Router state is not an authentication claim and no
return destination is persisted in localStorage or sessionStorage.

For example, anonymous access to
`/studio/works/example-work/edit?tab=metadata#description`
returns to that exact internal destination after successful identity
confirmation. Direct login returns to home. If an administrator-only
destination is preserved for a regular authenticated account, the
role guard renders access-denied feedback rather than redirecting
back to login.

Navigation decisions remain outside the authentication API, shared HTTP
client, and provider. The application does not implement unconditional
HTTP 401/403 redirects, global automatic session invalidation, or
automatic retry of protected mutations.

#### Access and Resource Boundaries

Protected functional pages must not become operational before corresponding
authentication and authorization integration is established. The route
guards establish the relevant rendering boundary now; the library,
Studio, preview, and moderation routes still render their existing
resource placeholders.

Public reading and work details remain available independently of session
verification. Real resource authorization, availability, visibility,
ownership, contextual HTTP error handling, and session-dependent resource
invalidation must continue to be implemented by the relevant feature
against backend-enforced contracts.

### 11.5. Security Boundaries

The following requirements apply throughout the architecture:

- Backend authorization is authoritative.
- Frontend route protection is not a security boundary.
- Resource identifiers do not establish ownership.
- Session cookies remain browser-managed.
- CSRF protection follows the backend contract.
- Authentication credentials must not be duplicated into browser storage.
- Client-side environment variables must be treated as public.
- External data must be treated as untrusted.
- User-generated content must be rendered safely.
- Administrative data must only be retrieved within authorized contexts.

Passwords, session identifiers, CSRF tokens, authentication credentials,
backend secrets, and sensitive backend information must not be unnecessarily
persisted or logged.

React's ordinary escaped text rendering should be preferred for user-generated
text.

Unsafe HTML rendering requires a justified requirement and appropriate
sanitization.

The current shared UI components render labels, descriptions, messages,
and contextual feedback through ordinary React rendering.

Consumers must not expose sensitive backend diagnostics through shared
component properties.

Disabled controls and loading states improve interaction safety but do
not establish authorization or backend operation protection.

The `metopa.theme` storage entry contains only a validated non-sensitive
presentation preference. It does not establish identity, authentication,
authorization, or ownership.

Browser storage remains client-controlled.

The HTTP client's relative API path validation establishes an expected
transport boundary.

It does not replace backend authorization, resource ownership checks,
or production infrastructure security.

The development proxy is also not an authorization boundary.

Production session cookie configuration must evaluate HTTPS, Secure,
HttpOnly, explicit SameSite, and appropriate session expiration behavior.

The registration browser review observed the browser-managed JSESSIONID
cookie, its HttpOnly attribute, rotation after successful login, and
CSRF header transmission. The session identifier was not exposed through
document.cookie. SameSite was not explicitly present in the inspected
Set-Cookie response; the browser may apply its own default behavior.
This historical observation identified a concrete hardening opportunity,
not proof of an exploitable vulnerability or of CSRF failure.

Explicit SameSite=Lax was implemented in the separate backend correction
`fix/session-cookie-samesite` and validated in v0.1.3 through real HTTP
and browser checks. It remains part of the v0.1.4 integration reference.
SameSite complements, rather than replaces, the existing explicit CSRF
protection. Production HTTPS and Secure-cookie configuration remain
deployment responsibilities. See Section 11.8.

DevTools can display the submitted username and password and the
session and CSRF information in requests made by its own browser.
HttpOnly prevents ordinary script access to the cookie, not inspection
by the browser's user. Visibility in DevTools does not alone establish
unauthorized network or script access. Local integration is limited
to loopback HTTP with disposable test credentials; it does not verify
production transport confidentiality.

Production credentials must travel over HTTPS, with Secure session
cookies and appropriate HSTS and related hosting protections evaluated
for the deployment. Credentials and tokens must not be put in URLs,
persistent frontend state, telemetry, exception messages, or shared
network captures. Password hashing remains a backend responsibility;
client-side hashing or custom encryption does not replace TLS or
server-side password storage protection.

The current implementation does not store user credentials, session
identifiers, or CSRF tokens in local or session storage. The session
provider is a UI representation of backend-owned state, not a new
authentication authority.

Authentication failures are interpreted contextually; HTTP 403 and
transport failures do not unconditionally indicate an unauthenticated
session. A feature-level authorization denial must remain distinct
from a failed identity check. Role-aware route guards and hidden controls
improve navigation but do not protect the API independently. The backend
API remains the enforcement boundary for protected operations.

Dependency security, backend authorization, deployment configuration, and
safe resource access remain distinct responsibilities.

Frontend architecture alone cannot guarantee the security of the complete
system.

### 11.6. Backend Security Response Correction

The initial real backend integration against `backend-mvp-v0.1.0`
identified an inconsistency in the response to login requests without
valid CSRF information.

Spring Security DEBUG logs confirmed that the CSRF filter rejected the
request and the access-denied handler determined an HTTP 403 response.

Internal error processing subsequently reached `/error`, which was
processed by the security filter chain.

The final response received by the unauthenticated client was HTTP 401.

The behavior was reproduced directly against the backend and through the
frontend development proxy.

The investigated request was rejected by CSRF protection.
No CSRF bypass was identified in that scenario.

The identified defect concerned preservation of the original HTTP status
and accurate security error representation. It was a backend contract
responsibility rather than a defect in the shared HTTP transport.

The independent backend branch `fix/security-error-responses` was
completed on December 15, 2026, through backend PR #41, merge commit
`2c9134e`.

The correction was validated through 504 passing backend tests, pre-
and post-merge CI, and real HTTP requests against the executable JAR.
It preserves CSRF, session authentication, and existing authorization
rules while correcting the distinction between HTTP 401 and HTTP 403.

The published `backend-mvp-v0.1.1` tag established the session
authentication integration reference. It remains preserved alongside
the original backend MVP tag. Registration subsequently advanced the
reference to `backend-mvp-v0.1.2`; the later cookie configuration and
effective identity contract established v0.1.3 and v0.1.4.

The frontend preserves actual HTTP responses without introducing a status
translation workaround.

The authentication provider interprets HTTP 401 and HTTP 403 according to
the operation that produced them. The transport layer neither redirects
nor automatically changes session state.

Detailed historical diagnostics and corrected contracts are maintained
in [API Integration](./API_INTEGRATION.md).

### 11.7. Backend Password Encoding Correction

During registration contract verification, the backend's original
DelegatingPasswordEncoder selected BCrypt for new passwords. Real
encoder checks exposed a mismatch between the documented length
of 12–128 UTF-16 code units and BCrypt's 72-byte limit.

The correction was intentionally implemented in the backend,
rather than introducing a frontend-only constraint that would
contradict the published contract or transform the user's password.

The independent backend PR #42 introduced Argon2id for new password
hashes through DelegatingPasswordEncoder while retaining BCrypt
verification for existing hashes. It added
`bcprov-jdk18on:1.87` exclusively to the backend. The configured
Argon2id parameters are 16-byte salt, 32-byte hash, parallelism 1,
19 MiB (19456 KiB) memory, and two iterations.

No database migration, password reset, destructive hash migration,
or automatic update of existing BCrypt credentials was required.
Hash storage fits the existing VARCHAR(255) column. The encoder
configuration, password verification, and role assignment remain
private backend implementation responsibilities.

The corrected baseline is `backend-mvp-v0.1.2`, merge commit
`61c312a`. The backend validation added 18 tests, for 522 passing
tests in total, and real JAR checks demonstrated registration and
login with long and multibyte passwords, rejection of credentials
differing after the former byte boundary, and compatibility with
existing BCrypt accounts.

The frontend sends the original password without trimming,
normalization, transformation, or truncation. It does not select
an encoder, transmit the confirmation field, request privileges,
or receive password hashes. The correction preserves the public
JSON contract and does not require a frontend dependency or
transport change.

The full endpoint contract and detailed operational evidence remain
in [API Integration](./API_INTEGRATION.md) and the referenced backend
documentation.

### 11.8. Backend Session Cookie Hardening

The backend correction `fix/session-cookie-samesite` was integrated
on December 26, 2026, through PR #43, merge commit `0f14fdf`
(full commit `0f14fdfb5982feb7699fe1228b4c701c9e34163a`).
The published reference is `backend-mvp-v0.1.3`. Backend validation
passed 524 tests, including two new real HTTP server integration tests,
with zero failures, errors, or skipped tests and successful pre- and
post-merge CI.

The backend uses the native Spring Boot configuration property:

```properties
server.servlet.session.cookie.same-site=lax
```

Test configuration was relocated to
`src/test/resources/config/application.properties`. No new dependency,
migration, or public HTTP contract change was required.

Operational JAR and Chrome DevTools validation confirmed registration,
login, authenticated reload, session identifier rotation, cookie
attributes, rejection of operations without CSRF, and termination of
authentication after valid logout.

The frontend continues to use same-origin browser-managed credentials.
It does not set SameSite, read JSESSIONID, or implement a custom cookie
manager. The backend correction required no frontend code change.
Production HTTPS, Secure cookies, expiration and deployment hardening
remain separate responsibilities.

### 11.9. Backend Effective Identity Roles Extension

Protected navigation contract verification identified the need for a
minimal representation of effective administrative roles. The backend
identity response previously contained only username, which could not
justify reliable role-aware navigation in the frontend.

The backend independently implemented `feature/current-user-roles`,
integrated on December 27, 2026, through PR #44, merge commit
`fd21ac0` (full commit `fd21ac09269271a8c7d859e2c9ba340e94405d3f`).
The published reference is `backend-mvp-v0.1.4`. All 530 backend tests
passed with zero failures, errors, or skipped tests and successful
pre- and post-merge CI.

The GET /api/auth/me success representation now contains username and
the public roles array. Typical regular and administrative sessions
return USER and USER/ADMIN respectively. The backend derives effective
roles from the current authenticated authorities, emits recognized roles
in deterministic USER-before-ADMIN order without duplicates, and does
not infer absent roles or expose unknown authorities.

The frontend extends CurrentUser and its runtime response validation,
then uses that identity through the existing AuthContext. It does not
introduce a dedicated role retrieval endpoint, independent authorization
provider, client-managed account assignment, or an administrative
registration parameter.

An unauthenticated identity request remains HTTP 401. Backend authorization
still independently rejects administrative access without ROLE_ADMIN
with HTTP 403. Operational backend validation confirmed the distinction
for regular and administrative sessions, preservation of authenticated
state after denial, independent sessions, CSRF protection, SameSite=Lax,
HttpOnly, rotation, and logout.

The backend extension was reviewed and integrated before frontend
protected navigation implementation resumed. All previous reference
tags were preserved. Detailed API contract and operational verification
remain in [API Integration](./API_INTEGRATION.md).

## 12. Reader Architecture

The Reader Layout is implemented.

Functional reader presentation, resource retrieval, navigation, and reading
progress remain planned.

### 12.1. Reader Responsibilities

The reader separates content retrieval, presentation, page ordering,
navigation, reading direction, presentation mode, current position, and
progress persistence.

These responsibilities should not be unnecessarily combined into a single
large component.

The planned conceptual composition is:

```mermaid
flowchart TD
    Layout["ReaderLayout"]
    Context["Public Reading or Creator Preview"]
    Reader["Reader"]
    Paged["PagedReader"]
    Continuous["ContinuousReader"]
    Controls["Reader Controls"]
    Navigation["Reader Navigation Logic"]

    Layout --> Context
    Context --> Reader
    Reader --> Paged
    Reader --> Continuous
    Reader --> Controls
    Reader --> Navigation
```

The exact component implementation may evolve while preserving responsibility
boundaries.

### 12.2. Reader Coordinator and Presentation Modes

The `Reader` coordinator receives ordered page information, selects the
appropriate presentation mode, coordinates the current position, connects
reader controls, and exposes meaningful position changes.

It must not independently determine resource authorization.

`PagedReader` provides page-oriented presentation, including active page
display, supported page arrangements, reading direction, navigation, and
page loading or failure states.

`ContinuousReader` provides continuous ordered page presentation, progressive
image loading, current position detection, and appropriate navigation.

Presentation capabilities must remain aligned with backend-supported modes
and approved MVP requirements.

### 12.3. Reader Navigation

Reader navigation should remain independently testable where practical.

Its responsibilities include:

- Valid page positions.
- Previous and next page behavior.
- Reading direction.
- First and last page boundaries.
- Adjacent installment availability.

Prefer pure functions when navigation logic does not require React state
or browser APIs.

Reader-specific navigation and position restoration must be coordinated
with the established application-wide focus policy.

### 12.4. Public Reading and Creator Preview

Public reading and creator preview share presentation capabilities but
maintain distinct resource access contexts.

```mermaid
flowchart TD
    Public["Public Reading Context"]
    Preview["Creator Preview Context"]
    PublicAPI["Public Content Operations"]
    PrivateAPI["Owner-restricted Content Operations"]
    Reader["Shared Reader Presentation"]
    Progress["Reading Progress Operations"]

    Public --> PublicAPI
    Preview --> PrivateAPI
    Public --> Reader
    Preview --> Reader
    Public --> Progress
```

Public reading retrieves published installment information and public
page content without requiring authentication.

Authenticated public reading may coordinate reading progress retrieval and
persistence.

Progress persistence failures should not unnecessarily prevent public
content from being displayed.

Creator preview belongs to the Studio workflow. Its route is now gated
by RequireAuthentication before the dedicated ReaderLayout mounts.
The planned feature will retrieve owner-restricted installment and
page information through backend-authorized operations.

Creator preview must:

- Respect protected content access and resource ownership.
- Clearly identify the preview context.
- Provide navigation back to the installment editor.
- Avoid personal reading progress mutations.

Shared presentation does not make public and private resource retrieval
interchangeable.

### 12.5. Reading Progress

Reading progress belongs to the reader feature but remains separate from
core presentation.

Progress persistence should apply only to authenticated public reading.

The implementation should represent meaningful reading position changes,
avoid unnecessary duplicate requests, coordinate concurrent mutations, and
prevent older updates from replacing newer reading positions.

Exact update timing and request coordination will be determined during
implementation.

The shared HTTP client supplies the transport foundation but does not
implement reading progress coordination or persistence.

Library membership and reading progress remain independent responsibilities.

### 12.6. Artwork Loading

Artwork should be retrieved through appropriate content endpoints.

Direct resource URLs should be preferred for ordinary image rendering
when the backend contract and access context permit them.

Avoid unnecessarily storing complete image data in application state.

The shared HTTP client exposes native Response access when explicit binary
response handling is justified.

It does not establish a universal image retrieval or storage abstraction.

Potential loading techniques include progressive loading, lazy loading,
selective adjacent content preloading, and contextual failure handling.

Artwork colors, proportions, and page ordering must remain preserved.

Application themes must not recolor or invert artwork.

Real binary content integration remains subject to the corresponding
reader and creator feature validation.

### 12.7. Dedicated Reader Presentation

The Reader Layout establishes a local dark color-scheme context.

Its ordinary presentation consumes shared semantic color tokens:

```css
color-scheme: dark;
background-color: var(--color-background);
color: var(--color-text-primary);
```

Native CSS color resolution maintains the dedicated reader presentation
without modifying the selected global theme preference, resolved application
theme, root document attribute, or persisted preference.

This responsibility belongs to CSS presentation rather than a separate
reader theme provider.

Shared UI components are designed to consume the inherited color-scheme
context when used within reader interfaces.

Functional reader integration of these components remains planned.

The Reader Layout uses minimum viewport height rather than fixed height,
allowing content to grow vertically.

Forced-colors environments may override ordinary reader colors according
to browser accessibility settings.

## 13. Creator Studio Architecture

**Status:** Planned functional implementation.

The established Management Layout provides the structural foundation for
creator management pages.

### 13.1. Resource Hierarchy

```mermaid
flowchart TD
    Studio["Creator Studio"] --> Work["Owned Work"]
    Work --> Metadata["Work Metadata"]
    Work --> Cover["Cover Image"]
    Work --> Installments["Installments"]
    Installments --> Pages["Pages"]
    Installments --> Preview["Draft Preview"]
    Installments --> Publication["Publication"]
```

The hierarchy represents creator interaction responsibilities.

The backend remains authoritative for resource relationships, ownership,
lifecycle, and operation validation.

### 13.2. Work Forms and Cover Management

Work creation and editing should reuse relevant form presentation.

Forms represent metadata, work type, reading direction, presentation mode,
genres, and validation feedback.

Creation and editing operations must remain distinct.

Cover management coordinates file selection, local preview when appropriate,
upload, replacement, removal, and operation feedback.

Cover state must be synchronized with authoritative backend state after
relevant successful mutations.

The shared HTTP client supports native JSON and multipart request bodies
required by these operations.

Feature-specific request construction, file validation, operation feedback,
and resource reconciliation remain Creator Studio responsibilities.

### 13.3. Installment and Page Management

Installment management coordinates draft creation, metadata editing, page
management, preview, and publication.

Draft and published states must remain distinguishable.

Controls should reflect operations appropriate to the available backend
state.

Page management separates file selection, upload coordination, page
presentation, ordering, removal, and operation status.

The initial upload implementation may coordinate selected files through
sequential backend requests.

Successful uploads must remain preserved when a later upload fails.

Native `FormData` should be used for multipart upload requests.

The browser must generate the corresponding multipart boundaries.

The shared HTTP infrastructure preserves native multipart request bodies,
but real upload transmission and backend file processing remain subject
to creator feature validation.

The initial Fetch-based architecture does not establish portable byte-level
upload progress reporting.

File-level operation status must remain distinct from measured byte-level
progress.

Page ordering must reflect authoritative backend state.

Drag-and-drop must not be the only available page reordering mechanism.

### 13.4. Publication and Destructive Operations

Publication is an explicit user operation.

The interface must identify the affected installment, request appropriate
confirmation, prevent duplicate submissions, handle backend validation,
and refresh publication state after confirmed completion.

The frontend must not assume public availability before the backend
confirms the corresponding state.

Destructive operations such as work deletion, draft installment deletion,
page removal, and cover removal require appropriate explicit confirmation.

Work deletion must respect the backend rule that the work has no
installments.

Frontend controls may reflect known resource constraints but cannot replace
backend validation.

Transport failures and cancelled mutation requests must not be treated as
proof that a consequential operation was never processed.

The consuming feature must reconcile ambiguous mutation outcomes before
allowing inappropriate repetition.

## 14. Moderation Architecture

**Status:** Planned functional implementation.

The current administrative route and Management Layout establish presentation
structure only.

### 14.1. Work Reporting

Work reporting is exposed through public work details and implemented
within the moderation feature.

The reporting responsibility includes form presentation, validation,
submission, and feedback.

Report submission requires authentication.

Submitting a report must not independently restrict a work.

### 14.2. Administrative Moderation

Administrative moderation coordinates report retrieval, selection,
contextual details, review initiation, report resolution, work restriction,
and eligible restoration.

The report details panel should initially use information available through
the administrative report collection contract.

A dedicated report detail endpoint must not be assumed.

Administrative information must only be retrieved after corresponding
access requirements have been satisfied.

Administrative route presentation and navigation now use the verified
effective ADMIN role from the v0.1.4 identity contract. RequireRole
prevents mounting the moderation layout without the required role after
authentication has been confirmed. Unauthorized authenticated access
renders the standalone AccessDeniedPage without ending the session.

This presentation does not independently establish backend authorization.
The report collection endpoint was tested through controlled real
requests, confirming anonymous HTTP 401, regular-user HTTP 403 and
administrator HTTP 200. Functional report collection, details, review and
moderation actions remain planned. Backend authorization must be applied
to every operation.

### 14.3. Moderation State and Restoration

The frontend represents backend-defined moderation states and available
actions.

It must not construct a competing moderation state machine.

The backend validates and applies every moderation action.

Restoration remains associated with the eligible moderation report.

A general-purpose administrative work management feature is outside the
approved MVP scope.

Restoration does not independently guarantee public visibility when other
publication requirements are not satisfied.

Moderation operations must preserve explicit user intent and reconcile
authoritative state following successful or ambiguous mutations.

## 15. Styling, Accessibility, and Interface States

### 15.1. Styling Architecture

The frontend uses native CSS, CSS Modules, CSS Custom Properties, and native
browser color-scheme capabilities.

Global styles remain limited to application-wide visual foundations.

Component-specific styles remain colocated with their corresponding
components.

Closely related components may reuse a common CSS Module within their
owning architectural area.

The architecture does not require a separate styling runtime, token
compilation process, or external UI framework.

The current design foundation contains structural and semantic tokens
consumed through shared CSS Custom Properties.

Components should consume stable semantic color names rather than duplicate
complete light and dark stylesheets.

The Shared UI implementation follows this strategy without introducing
additional global design tokens.

Component-specific dimensions may remain local when they do not represent
shared design responsibilities.

For example, the LoadingIndicator animation duration and circular geometry
remain local presentation decisions rather than global design tokens.

The exact design token inventory, typography, spacing, palettes, and visual
conventions belong to the [Design System](./DESIGN_SYSTEM.md).

The shared HTTP implementation introduces no visual tokens, component
styles, or changes to the styling architecture.

LoginPage and AuthControls introduce their own colocated CSS Modules.
They consume the existing semantic and structural tokens, shared form
controls, and feedback components rather than creating a separate design
system or global authentication stylesheet.

The authentication page constrains form width and uses shared spacing.
Header controls support wrapping and long username presentation.

### 15.2. Document Theme Integration

The root document's `data-theme` attribute represents the effective
application theme.

The theme stylesheet establishes the corresponding CSS color-scheme context.

```css
:root[data-theme='light'] {
  color-scheme: light;
}

:root[data-theme='dark'] {
  color-scheme: dark;
}
```

Semantic color tokens use native `light-dark()` resolution.

Before React initializes, the stylesheet declares support for light and
dark color schemes.

The ThemeProvider restores the selected preference and applies the effective
theme through its layout effect.

A separate pre-render theme initialization script has not been introduced.

A brief difference between the initial browser color scheme and a persisted
explicit preference remains possible.

The implementation does not guarantee the absence of an initial theme
flash under every loading condition.

Shared UI presentation consumes the resolved CSS color-scheme context
without independently synchronizing document attributes or persisted theme
preferences.

### 15.3. Responsive Architecture

Responsive behavior should use native CSS where practical.

The current application uses flexible headers and navigation, CSS Grid,
media queries, minimum viewport height, logical control sizing, and long
content wrapping.

The Management Layout uses a mobile-first workspace structure.

The Reader Layout supports vertically growing content.

The Shared UI components use flexible sizing, logical CSS properties,
and existing interactive target conventions.

Form controls use the available container width.

Buttons and feedback components are designed to respect their available
inline space and support text wrapping.

Consumers remain responsible for the surrounding layout, spacing, content
hierarchy, and responsive composition.

Avoid JavaScript-based viewport state when native CSS can correctly handle
presentation behavior.

Exact responsive dimensions are maintained in the Design System.

### 15.4. Accessibility Responsibilities

Application composition owns structural navigation and focus conventions.

Shared styling establishes common visual accessibility foundations,
including focus indicators, semantic control borders, interactive target
sizing, and initial forced-colors adaptations.

The initial shared UI components provide reusable foundations for:

- Native button and form control semantics.
- Visible and programmatically associated field labels.
- Accessible field descriptions.
- Explicit error identification.
- Required and disabled control states.
- Loading feedback.
- Operational error announcements.
- Empty content announcements.
- Native keyboard interaction.
- Reduced-motion loading presentation.

Feature-specific components remain responsible for contextual form feedback,
heading hierarchy, dialog focus behavior, reader controls, page organization,
meaningful artwork alternatives, and asynchronous content announcements.

Consumers must preserve the accessible names and relationships established
by the shared controls.

The ErrorState and EmptyState components currently render level-two
headings. Their consumers must use them within an appropriate document
heading hierarchy.

Live-region markup alone does not guarantee announcements in every
browser and assistive technology environment.

The established global focus convention uses a low-specificity
`:focus-visible` selector for common interactive elements.

The SkipLink retains its own focused presentation because it must become
visible whenever it receives focus.

The implementation preserves browser-managed forced-colors adjustments.

The LoadingIndicator enables animation only when the corresponding
reduced-motion media query permits it.

The project targets WCAG 2.2 Level AA without claiming established complete
conformance.

The current theme architecture relies on modern browser capabilities,
including CSS Custom Properties, `color-scheme`, `light-dark()`, media
query change events, and logical CSS properties.

A parallel legacy browser theme architecture has not been introduced.

Complete browser compatibility and visual accessibility require separate
validation.

### 15.5. Interface States

The initial reusable interface state components are implemented.

| Component        | Responsibility                                      |
| ---------------- | --------------------------------------------------- |
| LoadingIndicator | Textual loading feedback and a decorative spinner.  |
| ErrorState       | Operational failure feedback and optional recovery. |
| EmptyState       | Legitimate absence of content and optional action.  |

These components represent presentation states rather than operation
state machines.

A typical future feature interaction may follow this conceptual flow:

```mermaid
flowchart TD
    Operation["Feature Operation"]
    Loading["LoadingIndicator"]
    Result{"Operation Result"}
    Error["ErrorState"]
    Empty["EmptyState"]
    Content["Feature Content"]
    Cancelled["Cancelled or Obsolete Operation"]

    Operation --> Loading
    Loading --> Result

    Result -->|Failure| Error
    Result -->|Empty result| Empty
    Result -->|Available content| Content
    Result -->|Cancellation| Cancelled
```

The consuming feature determines the actual state transitions.

LoadingIndicator uses `role="status"` to identify its status message region.

ErrorState uses `role="alert"` for its contextual error message.

EmptyState uses `role="status"` for its contextual empty content message.

ErrorState and EmptyState render their optional actions outside the live
message regions.

The components preserve distinct meanings for loading, failure, and
legitimate absence of content.

An empty collection must not automatically be treated as an operational
failure.

An intentionally cancelled obsolete request must not automatically produce
a user-facing failure announcement.

Shared presentation must remain independent of feature-specific business
behavior.

Features determine appropriate contextual recovery.

Examples include retrying discovery requests, preserving form input,
identifying failed uploads, continuing public reading after progress
persistence failures, and handling denied administrative access.

Recovery actions are supplied explicitly by consumers.

The shared components do not implement automatic retry policies,
backend error classification, navigation, or state persistence.

The shared HTTP error representations provide a technical foundation for
contextual error handling.

They must not be coupled directly to visual presentation components.

LoginPage and AuthControls distinguish initial session checking,
authentication operation progress, confirmed identity, unauthenticated
interaction, and indeterminate session feedback. They allow explicit
revalidation rather than assuming that a server failure represents logout.

A failed logout with preserved authenticated state is presented as an
operation failure. The user may explicitly retry where appropriate.
Session recovery is represented separately from invalid credential
feedback.

RegistrationPage uses the same shared form and error presentation,
with page-specific loading, validation, and recovery behavior.
Confirmed account creation is represented by contextual status
feedback in LoginPage rather than a new authenticated identity.
A failed or unconfirmed registration is distinct from session
initialization failure and must not trigger automatic mutation replay.

RequireAuthentication adds distinct session verification and recovery
presentation before protected layouts. RequireRole uses the specialized
AccessDeniedPage when a confirmed identity lacks the required role.
This access state is separate from session checking, indeterminate
identity, contextual backend errors, and legitimate empty data.

Other confirmation and unavailable-content interfaces remain subject
to functional implementation requirements.

Detailed interface state contracts are maintained in the
[Design System](./DESIGN_SYSTEM.md).

### 15.6. Unexpected Errors and Diagnostics

React error boundaries may be introduced when justified by application
requirements.

The current application does not contain a dedicated application-wide error
boundary.

Rendering error boundaries do not replace asynchronous request handling.

The shared ErrorState component is a presentation component rather than
a React rendering error boundary.

The unknown route fallback does not replace resource-specific or rendering
error handling.

The explicit errors produced by `useTheme()` or `useAuth()` outside
their corresponding providers represent invalid application composition
rather than ordinary recoverable resource failures.

Invalid HTTP request configuration also remains distinct from ordinary
backend resource errors.

HTTP transport and response errors must be handled within the consuming
operation context.

Development diagnostics should avoid unnecessary exposure of private or
sensitive information.

The shared HTTP infrastructure preserves underlying causes when applicable
but does not automatically log them or display their internal details.

The initial MVP does not require an external paid frontend monitoring service.

## 16. Testing Architecture

Testing infrastructure uses Vitest, React Testing Library, jsdom, and V8
coverage reporting.

Detailed testing scenarios, commands, coverage measurements, validation
history, and quality gates belong to the
[Testing Strategy](./TESTING.md).

### 16.1. Test Organization

Tests remain colocated with their corresponding source files.

Shared test initialization is maintained in:

```text
src/test/setup.ts
```

Its responsibilities include DOM-specific assertions and component cleanup
after each test.

Shared testing utilities should only be introduced when repeated
requirements justify them.

Separate test files are not required for every source file when observable
behavior is appropriately exercised through integration tests.

The SkipLink and theme context contracts are examples of responsibilities
covered through existing integration and provider tests.

Each of the six shared UI components has a dedicated colocated test file.

The shared component implementation does not require additional test
providers or a specialized testing framework.

The shared HTTP infrastructure uses three colocated test files:

```text
src/shared/api/httpClient.test.ts
src/shared/api/httpError.test.ts
src/shared/api/httpRequestOptions.test.ts
```

The HTTP tests remain within the owning infrastructure directory rather
than introducing a separate application-wide HTTP test area.

The CSRF helper adds `src/shared/api/csrf.test.ts`, and the authentication
feature API has its own colocated `authApi.test.ts`.

AuthProvider tests are colocated in `app/providers` and split by behavior:

- `AuthProvider.test.tsx`: context and initialization lifecycle.
- `AuthProvider.operations.test.tsx`: login and logout coordination.
- `AuthProvider.refresh.test.tsx`: explicit revalidation.
- `AuthProvider.visibility.test.tsx`: automatic visibility revalidation.

LoginPage, RegistrationPage, and AuthControls each have a colocated
component test file. The registration API and pure validation logic
are covered by `registrationApi.test.ts` and
`registrationValidation.test.ts`, colocated with their implementations.
Focused rendering tests use the reusable `src/test/AuthContextFixture.tsx`
when controlled session state is more appropriate than the real provider.

The fixture supplies context state, including effective roles for an
authenticated user, and operation behavior explicitly. It does not
establish a real backend session.

The protected navigation implementation adds four colocated test files:

- `app/router/RequireAuthentication.test.tsx`: authentication states,
  recovery, redirect, protected content, and focus transitions.
- `app/router/RequireRole.test.tsx`: explicit role membership,
  access-denied presentation, role changes, and focus transitions.
- `features/auth/navigation/returnDestination.test.ts`: strict internal
  allowlisting, malformed and external destinations, and navigation state.
- `app/router/AuthenticationReturnNavigation.test.tsx`: integrated
  login, registration, role evaluation and return navigation.

AccessDeniedPage is exercised through its consuming guard and router
tests rather than requiring a separate test file.

### 16.2. Unit and Component Testing

Pure logic should remain independently testable when practical.

Relevant implemented examples include HTTP request path handling,
request configuration, response interpretation, error normalization,
CSRF response validation, current identity validation, and account
registration response and field validation, and safe authentication
return destination validation.

Authentication form tests exercise input validation, pending interactions,
contextual errors, recovery controls, and confirmed identity navigation.

Registration tests distinguish API contract behavior, pure field
validation, component interactions, and integration with routing.
They verify raw password preservation, inclusive UTF-16 length
boundaries, exact confirmation, validation focus, contextual errors,
duplicate submission protection, unconfirmed outcomes, cancellation,
and success navigation without authenticating. Controlled test
scenarios do not require a live backend.

Future examples include reader navigation, page ordering, URL state
handling, and other feature-specific form validation.

Component tests prioritize observable behavior, semantic rendering,
accessible controls, user interaction, and contextual state.

The established Shared UI component tests cover relevant responsibilities
including:

- Native button behavior and form submission safety.
- Loading and disabled interaction states.
- Keyboard activation.
- Accessible form control labels and identifiers.
- Native control references.
- Accessible descriptions and error feedback.
- Controlled and uncontrolled values.
- Loading and interface state messages.
- Optional action composition.
- Preservation of live message regions during updates.

Tests exercise the actual shared components rather than replacing their
ordinary native control behavior with mocks.

ErrorState and EmptyState tests exercise their composition with the actual
Button component.

Avoid unnecessary coupling to internal React implementation details.

### 16.3. Routing Integration

Production application composition uses BrowserRouter.

Focused route and layout tests may use MemoryRouter to control the initial
location independently of actual browser history.

```mermaid
flowchart TD
    Test["Routing Integration Test"]
    Provider["ThemeProvider"]
    Session["Controlled AuthContextFixture"]
    MemoryRouter["MemoryRouter"]
    Router["AppRouter"]
    Layout["Matched Layout"]
    Content["Matched Route Content"]

    Test --> Provider
    Provider --> Session
    Session --> MemoryRouter
    MemoryRouter --> Router
    Router --> Access["Applicable route guards"]
    Access -->|Allowed| Layout
    Access -->|Checking, error or denied| Feedback["Standalone access feedback"]
    Access -->|Unauthenticated| Login["Login route"]
    Layout --> Content
```

Tests rendering AppRouter directly provide the required router, theme,
and authentication contexts. A controlled AuthContextFixture keeps
focused layout and route tests independent of network communication.

Tests rendering App should not unnecessarily introduce another provider
or router around its existing composition. Application-level tests
exercise the real authentication provider and shared HTTP client using
controlled Fetch behavior.

Session-aware tests cover the login and registration routes, shared
authentication controls, preserved theme and session lifecycle across
layout navigation, and logout behavior. Registration routing tests cover
navigation between guest-oriented pages, confirmed creation feedback,
and preservation of unauthenticated state.

Protected-route tests cover anonymous access to the eight protected
patterns, checking and error states without mounting protected layouts,
explicit recovery, public access independently of session state,
authorized rendering, role-aware layout navigation and denial of
administrative access without logout. AuthenticationReturnNavigation
tests use controlled state transitions to exercise actual guest-oriented
pages, safe destination propagation, direct login fallback, registration
confirmation, and administrative access after login. Test destinations
include query strings and fragments. These tests exercise router and
context integration rather than real backend authorization.

### 16.4. Theme Infrastructure Testing

ThemeProvider tests exercise the actual provider through the shared
`useTheme()` hook.

Controlled browser media query and storage scenarios verify state resolution,
preference persistence, failure handling, document synchronization, and
subscription lifecycle.

ThemeSelector tests use the shared context contract with controlled
preference values and change callbacks.

Shared component tests must not import application-level provider
implementations.

General-purpose shared UI component tests do not require ThemeProvider
because their visual theme resolution remains a CSS responsibility.

Application integration tests exercise the real provider, selector, router,
and layouts together.

Modified browser state and mocks must be restored between tests.

### 16.5. HTTP and End-to-End Testing

The shared HTTP infrastructure is tested using Vitest and controlled Fetch
behavior.

The HTTP tests do not require React component rendering, application
routing, session providers, or a running backend.

The implemented tests exercise responsibilities including:

- Relative API path validation.
- Common request configuration.
- Default and explicit headers.
- Same-origin credentials.
- Redirect configuration.
- JSON request serialization.
- Conflicting request body configuration.
- Native form-encoded bodies.
- Native multipart bodies.
- Dynamic CSRF headers.
- JSON and empty response handling.
- Native Response access.
- HTTP error normalization.
- Problem Details normalization.
- Transport failures.
- Unexpected response bodies.
- Response-body reading failures.
- Request cancellation.

Controlled Fetch mocks are restored between test scenarios.

The HTTP client tests establish isolated transport behavior.

They do not independently establish real browser cookie handling,
network behavior, proxy behavior, or backend endpoint correctness.

#### Feature Integration Tests

Feature API operations should be tested using controlled request and
response scenarios.

Tests should focus on feature-specific paths, methods, data representation,
operation semantics, contextual recovery, and state reconciliation.

Existing HTTP client tests establish common transport behavior.

Feature tests should not unnecessarily duplicate the entire shared HTTP
test suite.

The implemented authentication feature API tests exercise the actual
shared HTTP client and CSRF helper using controlled Fetch responses.

Provider tests exercise the context contract and controlled API outcomes,
including initialization, operation ordering, cancellation, obsolete
StrictMode results, HTTP 401 and 403 interpretation, recovery,
and visibility-listener lifecycle.

Component tests exercise the login form and authentication controls
with controlled context values. Application-level integration tests
use the real provider with controlled Fetch behavior to verify that
composition and navigation preserve the intended session state.

Registration API tests exercise the HTTP client and CSRF helper with
controlled Fetch responses, validating the exact request fields, response
UUID, errors, and cancellation. Pure validation tests exercise the
contract and password confirmation independently from React. Component
tests use controlled session and registration operation outcomes;
routing tests validate the interaction among account creation, login,
and the existing application composition. Provider tests remain focused
on session lifecycle rather than registration.

The authentication API tests now include valid and invalid effective
role arrays and reject malformed identity representations without
inferring additional roles. Provider, layout, form, and router fixtures
were updated to reflect the new contract. No role-specific private
transport or independent permission request was added.

Additional request interception infrastructure should only be introduced
when testing complexity justifies it.

#### End-to-End Testing

Browser-based end-to-end testing will use Playwright and remain separate
from colocated unit and component tests.

End-to-end scenarios will exercise the actual frontend and backend
applications.

The future E2E environment should provide an explicit backend reference,
isolated database and file storage, controlled test data, and reproducible
application startup.

The existing development database must not be assumed to provide isolated
or deterministic automated test fixtures.

Initial E2E infrastructure remains planned under `ci/e2e-foundation`.

### 16.6. Validation Boundaries

The completed M02 foundation established 94 passing automated tests across
13 test files.

The Shared UI implementation contributed 39 component tests.

The shared HTTP infrastructure subsequently introduced 52 automated tests
across three test files.

The consolidated validation recorded on December 11, 2026, against code
reference `dd04184`, passed 146 automated tests across 16 test files.

All previously established automated tests remained passing.

The session authentication implementation subsequently passed 267
automated tests across 24 test files, an increase of 121 tests and
eight test files over the HTTP client baseline.

The registration implementation passed 381 automated tests across
27 files, an increase of 114 tests and three files over the integrated
session authentication baseline. The added files contain 30 registration
API tests, 48 registration validation tests, and 26 registration page
tests. Routing and authentication control tests grew by eight and
two tests respectively. All previously established automated tests
remained passing.

The new API and validation modules reached 100% coverage in all four
reported metrics. Overall V8 coverage was 98.47% statements, 97.39%
branches, 100% functions, and 98.44% lines. Coverage is reported as
evidence, not a requirement to introduce artificial tests for every
defensive branch.

The protected navigation implementation adds 165 tests across four
new test files and updates existing tests. Consolidated validation at
`4bf1b2a` passed 546 automated tests across 31 files. The complete
formatting, lint, type checking, coverage and production build checks passed.

| Test file                                 | Passing tests | Change from registration baseline |
| ----------------------------------------- | ------------: | --------------------------------: |
| `authApi.test.ts`                         |            34 |                               +14 |
| `RequireAuthentication.test.tsx`          |            13 |                               +13 |
| `AppRouter.test.tsx`                      |            51 |                               +21 |
| `returnDestination.test.ts`               |            77 |                               +77 |
| `AuthenticationReturnNavigation.test.tsx` |            19 |                               +19 |
| `RequireRole.test.tsx`                    |            13 |                               +13 |
| `MainLayout.test.tsx`                     |             9 |                                +4 |
| `ManagementLayout.test.tsx`               |             9 |                                +4 |

Overall V8 coverage reached 98.67% statements, 97.94% branches,
100% functions, and 98.65% lines. Both guards, AppRouter,
AccessDeniedPage, returnDestination, authApi, and MainLayout reached
100% coverage across the four metrics. Coverage is behavioral evidence,
not a replacement for backend authorization or actual browser validation.

The existing test configuration, shared setup, coverage exclusions, and
test isolation strategy remain unchanged. The new authentication context
fixture supports focused tests without changing production composition.

The development proxy was added to the existing Vite configuration without
introducing a separate testing framework.

The jsdom-based test suite establishes selected structural, interaction,
routing, theme state, shared component, and HTTP infrastructure behavior.

It does not independently establish actual CSS rendering, visual contrast,
responsive geometry, forced-colors presentation, complete browser
compatibility, assistive technology behavior, or WCAG conformance.

#### Local Shared UI Browser Review

The six shared UI components were inspected using a temporary independent
Vite development preview.

The developer confirmed successful manual review and component presentation
in Light, Dark, and System theme modes.

The preview consumed the actual component implementations and existing
shared styles without modifying application composition or introducing
permanent application routes.

All 21 queried CSS custom properties were available.

The preview's theme selection directly changed the document theme attribute.
It did not independently revalidate the ThemeProvider persistence lifecycle.

Individual manual scenario results were not recorded separately.

Both temporary preview files were removed without being committed.

Subsequent consolidated automated validation completed successfully.

No permanent application changes were required as a result of the
manual inspection.

#### Initial Real HTTP Integration

The HTTP infrastructure was manually exercised against the actual backend
MVP on December 10–11, 2026.

The validation used the existing PostgreSQL environment, Spring Boot,
the Vite development server, curl, Chrome DevTools, and the actual shared
HTTP client.

The client was imported directly through the Vite development server
in the browser console.

This approach avoided introducing temporary routes, development-only
React components, or permanent diagnostic interfaces.

Real integration established:

- Direct and proxied backend communication.
- Native HTTP response access.
- JSON request and response handling.
- Default public discovery pagination.
- Account registration.
- Form-encoded authentication.
- Session cookie continuity.
- CSRF retrieval and dynamic header transmission.
- Logout and subsequent unauthenticated identity retrieval.
- HTTP error normalization.
- Unexpected response classification.
- Native request cancellation.
- Browser transport failure handling.
- Proxy error handling during backend unavailability.
- Recovery after network and backend availability were restored.

The integration also identified the backend security response inconsistency
described in Section 11.6.

This finding demonstrates why controlled HTTP tests and backend integration
tests must be complemented by real server and browser validation.

No permanent frontend or backend source code changes were required during
the manual integration.

A regular development account was created through the backend registration
API.

Its existence does not establish a reproducible automated test fixture.

Temporary backend security DEBUG logging was enabled through runtime
arguments and removed when the backend process was stopped.

#### Real Session Authentication Integration

Operational validation against `backend-mvp-v0.1.1` was performed on
December 18–20, 2026, using the backend executable JAR, PostgreSQL
through Docker Compose, the `metopa_test` database, temporary backend
file storage, the Vite proxy, and the actual frontend browser interface.

The frontend implementation reference was `078cd5e`.

The validation confirmed:

- Successful anonymous identity and CSRF requests through the proxy.
- Invalid-credential feedback from the login form.
- Login with backend-provided CSRF information and subsequent identity
  confirmation.
- Session-aware username and logout presentation.
- Preserved session state across navigation and successful session
  retrieval after reload.
- Confirmed logout and subsequent unauthenticated identity response.
- No periodic identity polling during unchanged visible-tab operation.
- Detection of logout in another same-session tab when returning to
  the previously authenticated tab.
- Indeterminate session feedback when the backend became unavailable.
- Explicit recovery and renewed authentication after backend restart,
  without requiring a frontend page reload.

No frontend implementation or backend code change was required during
this operational validation.

The corrected backend reference was verified against the published
tag. The JAR was built for operational integration without rerunning
the already validated backend test suite.

A disposable local test account was created through the backend
registration API. The existing test database was not treated as a
deterministic automated E2E fixture.

Detailed setup and observed HTTP results are maintained in
[API Integration](./API_INTEGRATION.md).

#### Real Account Registration Integration

Operational browser validation on December 23–24, 2026, used the
frontend implementation at `f9941f8` and the backend executable JAR
at `backend-mvp-v0.1.2`. PostgreSQL ran through Docker Compose, with
the `metopa_test` database and a temporary backend storage directory.
Both application HTTP servers used loopback and the existing Vite
development proxy.

The developer confirmed the expected behavior of the registration
validation sequence, including:

- Anonymous frontend navigation and proxied identity/CSRF connectivity.
- Successful account creation with CSRF and HTTP 201, login confirmation,
  and no automatic authentication.
- Explicit login, identity confirmation, and logout.
- Local field validation, first invalid field focus, password
  confirmation, and rejection of an overlong password without truncation.
- HTTP 409 conflicts for existing usernames, existing email addresses,
  and normalized duplicate usernames.
- Successful registration and login with 128 ASCII characters and
  128 occurrences of a multibyte character, including rejection of
  incorrect passwords differing after the former BCrypt byte boundary.
- Preservation of leading and trailing spaces in passwords.
- Failure during CSRF retrieval when the backend was stopped, without
  submission of the account mutation.
- Indeterminate session recovery, explicit revalidation after restart,
  and renewed account creation without a frontend reload.
- Review of browser-managed session cookies and credential transmission.

The review did not intentionally generate new live page-level HTTP
400 or 403 registration rejections; their presentation is covered
by controlled automated tests. Previous direct HTTP tests and backend
integration tests establish relevant backend behavior. Ambiguous
failures after transmission of the registration mutation are simulated
in automated tests, not independently reproduced in a live
post-transmission outage.

The observed SameSite omission was subsequently corrected and
validated independently in backend v0.1.3 (Section 11.8). The local test environment
does not establish production HTTPS or cookie security. Manual
integration is not a reproducible automated Playwright suite.

Detailed validation procedures and limitations are maintained in
[API Integration](./API_INTEGRATION.md) and
[Testing Strategy](./TESTING.md).

#### Real Protected Navigation Integration

Operational browser validation on December 28–29, 2026, used the
frontend implementation at `4bf1b2a` and the backend executable JAR
at `backend-mvp-v0.1.4` (commit
`fd21ac09269271a8c7d859e2c9ba340e94405d3f`). The verified tag was
used with the existing development proxy, loopback HTTP servers,
PostgreSQL through Docker Compose, the `metopa_test` database, and
temporary backend storage. The already validated 530 backend tests
were not rerun during the operational packaging step.

The verification used disposable regular and administrator accounts
in the local test database. The administrative test account was
created through public registration and explicitly assigned its role
only in that test database; registration remained a regular-account
operation.

The following architecture behavior was confirmed:

- Public home, work details, and published-reader routes remained
  accessible independently of protected access.
- Anonymous navigation to the eight protected routes redirected to
  the login page without redirect loops.
- Login restored a safe protected destination, including query and
  fragment. Direct login returned to home.
- Registration-to-login navigation preserved the intended destination
  and displayed creation confirmation without automatic authentication.
- A regular authenticated identity received access-denied feedback at
  the administrative URL, retained its session, and did not receive
  administrative navigation links.
- An administrator received role-aware navigation and could enter
  moderation; reload preserved the confirmed role representation.
- A logout in another same-session browser tab was detected through
  visibility-based identity revalidation. Protected content was removed,
  login navigation occurred, and reauthentication restored an eligible
  administrative destination.
- Actual controlled calls to
  `GET /api/admin/moderation/reports?page=0&size=10`
  returned HTTP 401 for an anonymous session, HTTP 403 for a regular
  authenticated session, and HTTP 200 for an administrative session.
  A subsequent current identity request remained HTTP 200 for the
  regular user after denial.

A brief session verification transition and two identity requests were
observed during direct development-page bootstrap; the exact cause was
not isolated. In-app protected navigation was subsequently smooth with no
additional identity requests observed. No recurring identity requests or
redirect loops were observed. This is not a production performance
measurement.

The real report collection requests confirm backend authorization
independently of route presentation. No permanent report fetching UI,
diagnostic route, automatic session polling, or production dependency
was introduced. The detailed requests, scenarios, and limitations are
maintained in [API Integration](./API_INTEGRATION.md) and
[Testing Strategy](./TESTING.md).

#### Validation Scope

The implemented authentication feature now consumes the shared UI
components and HTTP infrastructure through permanent application
composition and the login and registration routes. Application route
guards consume the same context to enforce protected presentation;
effective roles and actual backend administrative authorization were
verified for the tested reference.

The current validation does not establish:

- Exhaustive registration validation parity for every possible Unicode
  or email representation.
- Complete live verification of all registration error and ambiguous
  post-transmission failure paths.
- Production HTTPS, Secure-cookie, and deployment-specific cookie
  behavior beyond the explicit SameSite=Lax configuration already
  established and validated by the backend.
- Automated browser end-to-end coverage.
- Real integration of every backend endpoint.
- Comprehensive resource-specific administrative authorization coverage
  beyond the confirmed report collection access checks.
- Exhaustive CSRF token invalidation behavior.
- Exact inactivity timeout behavior or immediate cross-tab synchronization.
- Real multipart upload transmission.
- Complete binary resource integration.
- Production deployment behavior.

The independent v0.1.3 backend validation confirmed rejection of
operations without CSRF and logout with valid CSRF. Exhaustive
operation-specific CSRF lifecycle behavior and immediate cookie
removal after logout remain separate verification concerns.

These responsibilities must be addressed during the corresponding
implementation and validation milestones.

Coverage measurements, execution history, browser observations, and
remaining validation limitations are maintained in the Testing Strategy
rather than duplicated throughout this document.

## 17. Performance and Code Conventions

### 17.1. Performance Principles

The architecture prioritizes practical performance rather than speculative
optimization.

Initial considerations include:

- Avoid unnecessary production dependencies.
- Keep state close to its owning responsibility.
- Avoid duplicated backend requests.
- Respect backend pagination.
- Prevent stale asynchronous responses.
- Cancel obsolete requests where appropriate.
- Load artwork progressively.
- Avoid unnecessary image transformations.
- Keep feature responsibilities focused.
- Prefer native CSS for responsive presentation.

The current application uses eagerly imported layouts and declarative
route definitions.

Route-level lazy loading has not yet been introduced.

The ThemeProvider derives effective theme without duplicate state and
maintains a stable application-level lifecycle.

System preference subscriptions are cleaned up appropriately.

The current implementation does not introduce speculative context
memoization or a dedicated external theme store.

The shared UI components use ordinary React rendering, native HTML
controls, and CSS Modules.

The shared HTTP client uses native Fetch, Headers, URL, request body
representations, and cancellation mechanisms.

No additional HTTP client, state management, styling, animation, or
component library runtime has been introduced.

The HTTP client branch reported unchanged asset sizes and filenames
relative to the preceding visual foundation baseline because the new
shared HTTP client was not yet consumed by functional production screens.

The session authentication implementation now consumes the shared HTTP
client and appropriate Shared UI components from the production tree.

The validated production build increased from 106 to 122 transformed
modules. JavaScript increased from 263.75 kB to 275.95 kB
(83.47 kB to 87.05 kB gzip), and CSS increased from 5.82 kB to
9.40 kB (1.48 kB to 1.97 kB gzip).

The registration implementation increased the production build to 126
transformed modules and 281.76 kB JavaScript (88.45 kB gzip).
CSS remained 9.40 kB (1.97 kB gzip). No new frontend runtime or
development dependency was required for registration.

No new dependencies were introduced. These local build measurements
represent bundle growth, not runtime performance benchmarks.

The authentication provider avoids duplicate initialization caused solely
by route navigation, prevents overlapping session operations, and limits
automatic revalidation to authenticated idle sessions when the tab
becomes visible. It does not introduce background polling.

The initial real integration did not establish a controlled performance
benchmark.

Local test execution times and backend startup measurements must not be
treated as production performance guarantees.

Potential future optimizations include selective memoization, lazy loading,
request deduplication, caching, and virtualization.

These techniques should be introduced when observed behavior or measurements
justify them.

Dependency and production bundle references are maintained in the
[Technology Stack](./TECH_STACK.md).

### 17.2. Naming Conventions

English is used for source code, routes, technical documentation, test
descriptions, commits, and pull requests.

Brazilian Portuguese is used for user-facing interface content.

Complete internationalization infrastructure remains outside the initial
MVP scope.

| Element                 | Convention                        | Example                  |
| ----------------------- | --------------------------------- | ------------------------ |
| React component         | PascalCase                        | `ThemeProvider`          |
| React hook              | camelCase with `use` prefix       | `useTheme`               |
| Function                | Descriptive camelCase             | `httpRequest`            |
| Type or interface       | PascalCase                        | `ThemePreference`        |
| Error class             | PascalCase                        | `HttpTransportError`     |
| Architectural directory | Lowercase naming                  | `shared/api`             |
| Component directory     | PascalCase matching the component | `shared/ui/Button`       |
| Infrastructure module   | Descriptive camelCase             | `httpClient.ts`          |
| CSS Custom Property     | Descriptive kebab-case            | `--color-text-primary`   |
| Component CSS Module    | Component name and suffix         | `Button.module.css`      |
| Shared CSS Module       | Shared responsibility and suffix  | `FormControl.module.css` |
| Component test          | Component name and suffix         | `Button.test.tsx`        |
| Infrastructure test     | Responsibility name and suffix    | `httpError.test.ts`      |

Architectural directories represent application areas, infrastructure
responsibilities, or functional features.

Dedicated component directories may use PascalCase to match the
corresponding React component.

Names should communicate actual responsibilities.

Shared visual token names should represent semantic responsibilities
rather than temporary literal values.

### 17.3. Imports and Colocation

Relative imports remain sufficient for the current project.

Path aliases may be introduced when directory depth or readability
establishes a meaningful need.

Path aliases must not conceal invalid architectural dependencies.

Component files, component-specific styles, and tests should remain
colocated.

For example:

```text
Button/
├── Button.tsx
├── Button.module.css
└── Button.test.tsx
```

Closely related components may share a CSS Module within their common
owning directory.

For example:

```text
shared/ui/
├── Input/
│   ├── Input.tsx
│   └── Input.test.tsx
├── Select/
│   ├── Select.tsx
│   └── Select.test.tsx
└── FormControl.module.css
```

This arrangement avoids duplicating visual conventions without requiring
an unnecessary shared behavioral abstraction.

Shared components may use direct relative imports to compose other
shared components.

For example, ErrorState imports Button through its component directory.

The shared API infrastructure follows direct module imports and
responsibility-based test colocation.

```text
shared/api/
├── csrf.ts
├── csrf.test.ts
├── httpClient.ts
├── httpClient.test.ts
├── httpError.ts
├── httpError.test.ts
└── httpRequestOptions.test.ts
```

The authentication API and context follow the same direct import
conventions within the owning feature. AuthProvider tests are separated
by initialization, mutation, refresh, and visibility behavior.

Focused test files may be separated according to distinct behavioral
responsibilities without requiring additional production modules.

A universal `shared/ui` or `shared/api` barrel file is not required by the
current implementation.

Public entry points may be introduced when they provide a meaningful
consumer-facing boundary.

A higher-level integration test may cover a component when that test
appropriately exercises its observable behavior.

## 18. Architecture Decisions and Evolution

### 18.1. Architectural Decision Summary

The following table summarizes the approved architectural direction and
its current implementation status.

| Responsibility                   | Selected Approach                                          | Status      |
| -------------------------------- | ---------------------------------------------------------- | ----------- |
| Repository structure             | Independent frontend and backend                           | Established |
| Rendering                        | Client-side rendered SPA                                   | Established |
| Architecture                     | Simplified feature-based organization                      | Partial     |
| Composition                      | Explicit application root and providers                    | Established |
| Routing                          | Declarative React Router                                   | Established |
| Layouts                          | Main, Reader, and Management                               | Established |
| State management                 | Local state, Context, URL state                            | Partial     |
| Styling                          | Native CSS and CSS Modules                                 | Established |
| Design tokens                    | CSS Custom Properties                                      | Established |
| Theme management                 | Application provider and shared context                    | Established |
| Theme subscription               | Native media query and `useSyncExternalStore`              | Established |
| Theme persistence                | Non-sensitive local storage                                | Established |
| Shared UI                        | Incremental application-owned components                   | Established |
| Form controls                    | Native controls with typed properties                      | Established |
| Interface states                 | Reusable loading, error, and empty states                  | Established |
| Component reuse                  | Focused composition and shared CSS Modules                 | Established |
| HTTP communication               | Native Fetch API                                           | Implemented |
| HTTP ownership                   | Shared transport and feature operations                    | Partial     |
| API paths                        | Relative paths within `/api/`                              | Implemented |
| Local integration                | Vite development proxy                                     | Implemented |
| Request credentials              | Same-origin browser credentials                            | Implemented |
| Redirect policy                  | Reject unexpected redirects                                | Implemented |
| Request formats                  | JSON and native Fetch request bodies                       | Implemented |
| Response contracts               | Native, JSON, and empty responses                          | Implemented |
| HTTP errors                      | Focused shared error representations                       | Implemented |
| Cancellation                     | Native AbortSignal                                         | Implemented |
| CSRF headers                     | Dynamic backend-provided header support                    | Implemented |
| CSRF lifecycle                   | Fresh token per applicable mutation                        | Implemented |
| Backend connectivity             | Real local backend integration                             | Validated   |
| Authentication model             | Existing backend HTTP session                              | Validated   |
| Session management               | Application AuthProvider and feature context               | Implemented |
| Authentication API               | Feature-owned operations and runtime validation            | Implemented |
| Login and logout UI              | LoginPage and shared layout AuthControls                   | Implemented |
| Session coordination             | Active controller and state-aware guards                   | Implemented |
| Session revalidation             | Explicit retry and visible authenticated tab               | Implemented |
| Account registration             | Feature API, pure validation, and guest-oriented page      | Implemented |
| Registration lifecycle           | Page-local state and active request controller             | Implemented |
| Registration confirmation        | Non-sensitive router state; no automatic login             | Implemented |
| Password representation          | Preserve original input; backend owns hashing              | Validated   |
| Session cookie hardening         | Explicit backend SameSite=Lax since v0.1.3                 | Validated   |
| Effective identity roles         | Validated backend USER/ADMIN role array in CurrentUser     | Implemented |
| Route protection                 | Application-level RequireAuthentication and RequireRole    | Implemented |
| Authentication return navigation | Validated internal protected destination in router state   | Implemented |
| Administrative navigation        | Derived ADMIN link visibility and standalone access denial | Implemented |
| Reader behavior                  | Separate presentation, navigation, progress                | Planned     |
| Creator preview                  | Shared reader with protected content                       | Planned     |
| Automated testing                | Colocated unit and component tests                         | Established |
| HTTP testing                     | Controlled Fetch request and response tests                | Implemented |
| End-to-end testing               | Separate Playwright infrastructure                         | Planned     |
| Boundary enforcement             | Import conventions and review                              | Established |

An established or implemented decision does not imply completion of every
associated functional capability or protected integration responsibility.

The established Reader Layout does not imply that functional reading
behavior has been implemented.

The shared UI components and shared HTTP client are now consumed by the
implemented session authentication and registration capabilities.
Protected route guards and administrative navigation are now implemented.
The shared infrastructure and protected route shells do not imply that
public discovery, library, Studio, or moderation functional resource
interfaces are already operational.

The original HTTP client implementation was integrated through
frontend PR #9, and session authentication through frontend PR #10.
The backend security correction was integrated through backend PR #41,
establishing the historical session authentication reference
`backend-mvp-v0.1.1`. Backend PR #42 established
`backend-mvp-v0.1.2` with the password encoding correction.
Registration was integrated through frontend PR #11 (merge commit
`04a9398`) after local automated and operational validation.

Backend PR #43 established explicit SameSite=Lax in v0.1.3. Backend
PR #44 established the effective identity role representation in
v0.1.4. The protected navigation implementation has passed local
automated and operational validation at `4bf1b2a`. Documentation
closure, protected frontend pull request integration, and post-merge
validation remain pending for `feature/protected-navigation`.

### 18.2. Deferred Decisions

The current foundation does not require final implementation decisions for:

- General-purpose runtime API response validation for future features.
- Resource-specific request coordination beyond authentication.
- Exact inactivity timeout and additional cross-tab session synchronization
  requirements.
- General-purpose dialog and confirmation infrastructure.
- Additional form control abstractions.
- Additional shared UI variants and components.
- Reader scroll restoration.
- Route-level lazy loading.
- Advanced client-side caching.
- Request deduplication.
- Automated feature-boundary enforcement.
- Cross-tab theme synchronization.
- Additional legacy browser theme fallbacks.
- Separate pre-render theme initialization.
- Production session cookie configuration and deployment-specific
  Secure, HTTPS, and expiration behavior. Explicit backend SameSite=Lax
  configuration is already established in v0.1.3.
- Production reverse proxy and deployment configuration.

These decisions will be evaluated when corresponding requirements or
observed limitations justify them.

Deferring an implementation decision does not remove approved functional
or architectural requirements.

The shared HTTP client, authentication provider composition, feature-owned
context contract, and on-demand CSRF integration are no longer deferred
architectural decisions.

Runtime validation of current identity and roles, CSRF response fields,
registration identifiers, and safe authentication return destinations
is implemented without a general-purpose
schema library. Registration uses pure field validation and local
operation coordination without an external form or state library.
Authentication operation coordination is implemented without an
additional state management dependency. Effective role representation,
authentication and role guards, and safe return navigation are no
longer deferred. Future resource-level authorization and integration
remain feature responsibilities.

Future changes to the infrastructure must be justified by actual
consuming requirements or identified defects.

### 18.3. Architectural Anti-Patterns

Avoid the following patterns:

- Centralized application components containing unrelated feature behavior.
- A single API module containing every feature-specific operation.
- Duplicating common Fetch configuration across functional features.
- Shared HTTP infrastructure importing application or session providers.
- Shared infrastructure importing application or feature implementations.
- Circular feature dependencies and access to private feature internals.
- Competing authentication, theme, or backend resource state.
- Persisting authentication credentials or session state in browser storage.
- Treating account creation, a returned UUID, or a success navigation
  flag as confirmation of authentication.
- Adding account creation to shared session lifecycle without a
  justified cross-application requirement.
- Trimming, normalizing, hashing, or silently truncating submitted passwords.
- Reproducing internal legacy encoder limits in the frontend contract.
- Persisting or exposing credentials through navigation state, URLs,
  unnecessary diagnostic logs, or shared network captures.

- Polling the current identity without a demonstrated requirement.
- Treating every HTTP 403 as an expired session.
- Treating layout navigation as a reason to reinitialize session state.
- Global authentication redirects embedded in transport functions.
- Global session invalidation triggered by every HTTP error.
- Automatically treating network failures as logout.
- Rewriting actual HTTP statuses to conceal backend contract defects.
- Treating cancellation as an ordinary network failure.
- Treating TypeScript response types as runtime schema validation.
- Unconditionally assigning JSON content types to native request bodies.
- Manually constructing multipart boundaries without a justified requirement.
- Automatically replaying all CSRF-rejected requests.
- Frontend-only authorization enforcement.
- Inferring administrative roles from usernames, layout sections, browser
  storage flags, or the existence of an administrative link.
- Mounting protected layouts or data consumers before the applicable
  authentication and role guards allow their outlet.
- Accepting unvalidated navigation-state destinations or permitting
  open redirects.
- Treating access-denied presentation as logout or a synthetic HTTP error.
- Business rules that contradict backend validation.
- Unnecessary abstractions or empty architecture directories.
- Universal components with excessive unrelated options.
- General-purpose UI components that directly retrieve backend resources.
- Shared presentation components that determine operation retry policies.
- Replacing native controls without a concrete interaction requirement.
- Duplicating form validation rules inside general-purpose controls.
- Treating disabled buttons as operation-level concurrency protection.
- Treating legitimate empty content as an operational error.
- Automatic replay of failed or ambiguous mutations.
- Feature-specific data retrieval within shared layouts.
- Treating route matching as confirmation of resource availability.
- Treating management presentation context as authorization.
- Reading progress mutations during creator preview.
- Nested primary main regions.
- Duplicate routers or providers around existing application composition.
- Unnecessary focus transfers during URL search parameter changes.
- Confusing active management sections with current-page semantics.
- Theme-specific artwork recoloring or inversion.
- Duplicated semantic color values and independent layout theme stores.
- Unnecessary direct theme context dependencies in general-purpose UI.
- Treating theme preference storage as authenticated account state.
- Removing focus indicators without an appropriate replacement.
- Indiscriminate overflow suppression to conceal responsive problems.
- Introducing automatic announcements without contextual justification.
- Artificial tests introduced solely to increase coverage.
- Treating automated coverage as proof of visual correctness.
- Treating mocked HTTP tests as proof of complete real backend integration.
- Dependencies introduced without demonstrated implementation need.

### 18.4. Incremental Evolution

The architecture evolves alongside the implementation roadmap.

The Technical Foundation established the development, validation, and
integration environment.

The Application Shell established composition, routing, layouts, and
navigation accessibility.

The Design Tokens implementation established shared visual infrastructure,
theme lifecycle management, and reusable theme contracts.

The Shared UI implementation established six reusable application-owned
components with native controls, accessible field feedback, loading
presentation, and contextual interface states.

M02 — Visual Foundation and Navigation was completed on December 9, 2026.

M03 — HTTP and Authentication is currently in progress.

The HTTP client branch established shared HTTP communication using native
Fetch and verified backend API contracts. It was integrated by frontend
PR #9 on December 12, 2026, merge commit `28a8fba`.

The initial integration identified a backend security response inconsistency.
The independent backend branch `fix/security-error-responses` corrected
that defect and was integrated through backend PR #41 on December 15,
2026, merge commit `2c9134e`.

The resulting published reference was `backend-mvp-v0.1.1`. The
original backend MVP tag was preserved.

The session authentication branch established shared CSRF retrieval,
the authentication API, feature-owned session context, application-level
provider, login page, session-aware controls, explicit session recovery,
and authenticated-tab visibility revalidation.

It passed 267 automated tests, a production build, and real browser
integration. It was integrated through frontend PR #10, merge commit
`492103f`, with successful protected checks and post-merge validation.

Registration contract verification then identified the independent
backend password encoding mismatch. Backend PR #42 corrected the
encoder and published `backend-mvp-v0.1.2` on December 22, 2026,
with merge commit `61c312a` and 522 passing backend tests.

The registration implementation at `f9941f8` introduced the
registration API, pure form validation, a functional registration page,
contextual login navigation, and creation confirmation without
establishing an authenticated session. It passed 381 automated tests
across 27 files, production build validation, and real browser
integration. It was integrated through frontend PR #11 at merge commit
`04a9398`, with successful pre- and post-merge CI.

The independent backend correction `fix/session-cookie-samesite`
established explicit SameSite=Lax on December 26, 2026, through backend
PR #43 and tag `backend-mvp-v0.1.3` (524 passing tests).

Protected navigation contract verification then identified the need
for effective roles in the current identity response. Backend
`feature/current-user-roles` established the updated representation
on December 27, 2026, through PR #44 and tag
`backend-mvp-v0.1.4` (530 passing tests).

The current frontend development branch is:

```text
feature/protected-navigation
```

Its implementation history is:

| Commit    | Architectural responsibility                                   |
| --------- | -------------------------------------------------------------- |
| `98f1a4c` | Effective roles integrated into the current identity contract. |
| `3c67856` | Authentication guard and protected application routes.         |
| `b007ba0` | Safe return destinations across authentication flows.          |
| `4bf1b2a` | Role-based administrative route protection and navigation.     |

The implementation preserves the existing transport, session provider,
registration responsibilities, feature boundaries, theme architecture,
and shared UI. No additional dependencies were introduced.

The consolidated local suite passed 546 tests across 31 files,
coverage execution and production build. Operational browser integration
and actual backend authorization checks passed against v0.1.4.
Documentation closure and protected frontend integration remain pending.

After integration of the protected navigation branch, the remaining
planned M03 frontend branch is:

| Branch              | Architectural Responsibility      |
| ------------------- | --------------------------------- |
| `ci/e2e-foundation` | Browser-based E2E infrastructure. |

This responsibility will be introduced incrementally without necessarily
modifying the established transport, session, registration, or route
access architecture.

Subsequent milestones will introduce discovery, reading, library,
creator management, publication, moderation, and MVP stabilization.

Detailed branch history, milestone status, implementation dependencies,
and completion criteria are maintained in the
[Frontend Roadmap](./ROADMAP.md).

### 18.5. Architectural Change Management

Significant architectural changes should document:

1. The problem being addressed.
2. Limitations of the existing structure.
3. Alternatives considered.
4. The selected approach.
5. Affected dependency boundaries.
6. Testing implications.
7. Backend integration implications.
8. Migration requirements when applicable.

Architectural changes must remain aligned with approved requirements and
be reviewed through the protected pull request workflow.

Documentation should distinguish approved direction, implemented
responsibilities, validation evidence, integrated changes, deferred
decisions, and known limitations.

Backend contract changes must remain independent of frontend source changes.

An updated backend integration reference must only be established after
the corresponding implementation has been reviewed and validated.

Historical implementation and validation details should remain in their
corresponding reference documents.

Documentation updates should remain proportional to actual architectural
changes and avoid unnecessary duplication between reference documents.

The architecture must remain proportional to actual application complexity.

Its objective is a maintainable, reliable, accessible, and content-focused
frontend rather than architectural complexity.
