# Frontend Architecture

## 1. Purpose

This document defines the architectural principles, application
structure, dependency boundaries, component responsibilities,
state management, and integration patterns for the Metopa
frontend MVP.

The architecture prioritizes simplicity, maintainability,
high cohesion, low coupling, testability, accessibility,
and incremental development.

Related documents:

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

The frontend is implemented as a client-side rendered
Single-Page Application using React, TypeScript, and Vite.

The frontend and backend communicate through a REST API.

Each application maintains independent:

- Source code.
- Architecture.
- Dependency management.
- Build processes.
- Automated tests.
- Continuous integration.
- Versioning and release history.

The frontend does not depend directly on backend Java classes,
repositories, database schemas, or internal module implementations.

### 2.2. Backend Reference

The frontend MVP targets the completed backend MVP.

- Repository: https://github.com/WardAndre/metopa
- Reference tag: `backend-mvp-v0.1.0`
- Reference commit: `4bfc47e`

Backend architecture documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/ARCHITECTURE.md

Backend API documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md

The backend remains authoritative for:

- Authentication.
- Authorization.
- Resource ownership.
- Business validation.
- Work and installment lifecycle.
- Publication state.
- Reading progress persistence.
- Library membership.
- Moderation decisions.
- File storage and reconciliation.
- Data persistence.

Frontend architecture must respect these boundaries.

### 2.3. System Context

```mermaid
flowchart LR
    User["User"] --> Browser["Web Browser"]
    Browser --> Frontend["Metopa Frontend"]
    Frontend <-->|REST API| Backend["Metopa Backend"]
    Backend --> Database[("PostgreSQL")]
    Backend --> Storage["File Storage"]
```

The frontend must not access PostgreSQL or backend file
storage directly.

## 3. Architectural Principles

The following principles guide frontend development.

### 3.1. Simplicity

Use the simplest architecture that correctly satisfies the
current requirements.

Avoid introducing architectural layers, external dependencies,
or reusable abstractions without an identifiable need.

### 3.2. Separation of Responsibilities

Separate:

- Application composition.
- Feature-specific behavior.
- Shared infrastructure.
- Presentation.
- HTTP communication.
- Session management.
- Backend-owned business state.

Each responsibility should have a clear ownership boundary.

### 3.3. High Cohesion

Code belonging to the same functionality should remain
close together.

Components, API operations, types, hooks, styles, and tests
should be organized according to their functional responsibility.

### 3.4. Low Coupling

Features should avoid depending on implementation details
of other features.

Shared capabilities should be introduced only when they
represent genuinely shared responsibilities.

### 3.5. Incremental Evolution

The architecture will evolve as functionalities are
implemented.

Directories, interfaces, hooks, and components should
not be created solely to anticipate hypothetical requirements.

### 3.6. Backend Authority

The frontend may represent and communicate backend business
constraints to improve usability.

It must not independently redefine those constraints or
treat frontend validation as a security boundary.

### 3.7. Testability

Architectural decisions should support automated testing
of observable behavior.

Pure logic should remain independent from React rendering
when that separation improves clarity and testability.

### 3.8. Accessibility

Accessibility is a cross-cutting architectural concern.

Shared components and interaction patterns should support
semantic HTML, keyboard navigation, accessible names,
focus management, and understandable operation feedback.

## 4. Architectural Style

The frontend uses a simplified feature-based architecture.

The application is organized into three primary areas:

- `app`
- `features`
- `shared`

Each area has a distinct responsibility.

```mermaid
flowchart TD
    App["app - Application Composition"]
    Features["features - Functional Capabilities"]
    Shared["shared - Reusable Infrastructure"]
    Backend["Metopa REST API"]

    App --> Features
    App --> Shared
    Features --> Shared
    Features -. "Feature-specific API operations" .-> Backend
    Shared --> Backend
```

Feature-specific API operations communicate with the backend
through shared HTTP infrastructure.

The diagram represents logical responsibilities rather than
independent deployment units.

The frontend does not require a strict enterprise layered
architecture, full Clean Architecture implementation,
or microfrontend infrastructure.

## 5. Current and Planned Source Structure

### 5.1. Current Implementation

After the initial bootstrap and tooling branches, the source
structure consists of:

```text
src/
├── App.tsx
├── App.test.tsx
├── index.css
├── main.tsx
└── test/
    └── setup.ts
```

The current application is intentionally minimal.

The feature-based architecture will be introduced
incrementally as application responsibilities emerge.

### 5.2. Target Organization

The planned source organization is:

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   └── router/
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
│   ├── session/
│   ├── styles/
│   ├── types/
│   ├── ui/
│   └── utils/
├── test/
│   └── setup.ts
└── main.tsx
```

This structure is a reference architecture.

Directories should only be created when corresponding
implementation responsibilities exist.

Empty directories and placeholder modules are not required.

The existing `App.tsx` and global stylesheet may be
reorganized when application composition and shared
styles are introduced.

## 6. Application Composition

The `app` area is responsible for composing the application.

Its responsibilities include:

- Application-level configuration.
- Route definitions.
- Shared layout composition.
- Provider composition.
- Application initialization.
- Application-wide navigation behavior.
- Route-level access handling.
- Global style integration.

The `app` area may depend on features and shared
infrastructure.

It must not become a centralized implementation of
feature-specific business behavior.

### 6.1. Application Entry Point

`src/main.tsx` remains the browser application entry point.

Its responsibilities should remain limited to:

- Initializing the React root.
- Loading necessary global styles.
- Rendering the application.
- Enabling React Strict Mode.

Application initialization that becomes more complex
should be delegated to appropriate application components
or providers.

### 6.2. Application Component

The application component acts as the composition root
for the frontend.

Its responsibilities may include:

- Composing application providers.
- Initializing routing.
- Connecting layouts and route-level components.

It should not contain the implementation of public
discovery, reading, authentication forms, or other
individual functionalities.

### 6.3. Routing

Routing is maintained within the application composition
area.

React Router provides client-side navigation.

Routing configuration is responsible for connecting:

- Public routes.
- Guest-oriented routes.
- Authenticated routes.
- Owner-restricted resource routes.
- Administrative routes.
- Shared layouts.
- Unknown route handling.

The route inventory is defined in the
[Screen Mapping](./SCREEN_MAPPING.md).

Feature components should not depend on the internal
implementation of application route configuration.

### 6.4. Layouts

The application defines three primary layout responsibilities.

| Layout            | Responsibility                                                        |
| ----------------- | --------------------------------------------------------------------- |
| Main Layout       | Public discovery, work details, authentication, and personal library. |
| Reader Layout     | Public reading and protected creator previews.                        |
| Management Layout | Creator Studio and administrative moderation.                         |

Layouts provide shared presentation and navigation structure.

Layouts must not become containers for unrelated
feature-specific data retrieval or business operations.

The Management Layout may be shared by creator and
administrative screens without sharing their access permissions.

### 6.5. Providers

Application providers compose state and infrastructure
required across multiple application areas.

Initial candidates include:

- Authentication session provider.
- Theme provider.

Providers should only be introduced when shared state
or shared lifecycle requirements justify them.

Feature-specific state should not automatically become
application-wide context.

Provider ordering and dependencies should remain explicit.

## 7. Feature Organization

The frontend defines six primary functional features.

| Feature      | Responsibility                                               |
| ------------ | ------------------------------------------------------------ |
| `auth`       | Account registration and authentication interactions.        |
| `discovery`  | Public work discovery and public work details.               |
| `reader`     | Reading experience, reader navigation, and reading progress. |
| `library`    | Personal library management.                                 |
| `studio`     | Creator work and installment management.                     |
| `moderation` | Work reporting and administrative moderation.                |

These features represent frontend capabilities.

They do not need to correspond directly to individual
backend modules.

### 7.1. Internal Feature Organization

A feature may contain the following elements when required:

```text
feature/
├── api/
├── components/
├── hooks/
├── pages/
├── types/
├── utils/
└── index.ts
```

This is an illustrative structure rather than a mandatory
directory template.

A small feature may initially require only a page,
an API operation, and associated types.

As complexity grows, responsibilities may be separated
into appropriate directories.

Tests and component-specific styles should remain
colocated with the corresponding source files.

### 7.2. Authentication Feature

The `auth` feature owns user-facing authentication
and registration interactions.

Its responsibilities include:

- Login page.
- Registration page.
- Authentication form components.
- Registration form components.
- Input validation.
- Authentication-related feedback.
- Account registration API operations.
- Login and logout interaction flows.

The authentication feature interacts with shared
session infrastructure.

It must not maintain a separate, competing source
of authenticated user state.

Shared session capabilities must remain available
to other features without requiring them to import
authentication form components.

### 7.3. Discovery Feature

The `discovery` feature owns public work discovery
and work details.

Its responsibilities include:

- Paginated public work collections.
- Title search.
- Genre filtering.
- Discovery URL state.
- Work summary presentation.
- Public work details.
- Published installment presentation.
- Discovery-related loading and error states.

Public discovery requests should remain within this
feature.

Personalized actions displayed in public work details
may compose capabilities exposed by the library,
reader, and moderation features.

The discovery feature must not independently implement
library mutations, progress persistence, or work reporting.

### 7.4. Reader Feature

The `reader` feature owns the reading experience.

Its responsibilities include:

- Public reader pages.
- Reusable reader presentation.
- Page navigation.
- Reading direction.
- Presentation mode.
- Current reading position.
- Adjacent installment navigation.
- Reading content loading.
- Reading progress retrieval.
- Reading progress persistence.
- Reading resumption.

Reader presentation components should remain reusable
for authorized creator previews.

Reading progress must remain separate from the
core presentation responsibilities of the reader.

Public reading must remain accessible without authentication.

### 7.5. Library Feature

The `library` feature owns personal library behavior.

Its responsibilities include:

- Personal library page.
- Library membership retrieval.
- Library membership actions.
- Adding works.
- Removing works.
- Library-specific state and feedback.

Library membership must remain independent of
reading progress.

Other features may use intentionally exposed library
capabilities without accessing its internal implementation.

### 7.6. Studio Feature

The `studio` feature owns creator-facing content
management functionality.

Its responsibilities include:

- Creator Studio.
- Owned work collections.
- Work creation.
- Work metadata editing.
- Cover image management.
- Eligible work deletion.
- Installment creation.
- Draft installment editing.
- Page image uploads.
- Page organization.
- Draft deletion.
- Draft preview orchestration.
- Installment publication.
- Creator-facing resource state and feedback.

Work and installment management may initially remain
within the same feature.

The feature may introduce internal subdivisions if
its responsibilities grow sufficiently complex.

A possible future internal organization is:

```text
studio/
├── works/
├── installments/
├── components/
└── api/
```

This subdivision is not required before the corresponding
implementation needs emerge.

Creator previews should reuse reader presentation
capabilities through an appropriate public feature boundary.

The Studio must remain responsible for retrieving
owner-restricted resources and controlling preview access.

### 7.7. Moderation Feature

The `moderation` feature owns work reporting and
administrative moderation interactions.

Its responsibilities include:

- Work report submission.
- Report form components.
- Administrative report collection.
- Contextual report details.
- Review initiation.
- Report resolution.
- Work restriction.
- Eligible work restoration.
- Moderation-specific state and feedback.

Public-facing reporting and administrative moderation
may share feature-specific types and API operations.

However, they must maintain distinct access requirements.

Administrative data and capabilities must never be
exposed solely because a user can submit work reports.

## 8. Shared Infrastructure

The `shared` area contains capabilities that are
independent of specific application features.

It must not depend on the application composition
area or feature implementations.

Shared code should be introduced when its responsibility
is genuinely reusable or cross-cutting.

### 8.1. Shared HTTP Infrastructure

`shared/api` contains the common HTTP communication
infrastructure.

Responsibilities include:

- API base path handling.
- Fetch request construction.
- Common request options.
- Response parsing.
- HTTP status handling.
- CSRF handling.
- Request cancellation.
- Appropriate error normalization.

It must not contain every feature-specific API operation.

For example:

- Public work discovery belongs to `discovery`.
- Library mutations belong to `library`.
- Reading progress operations belong to `reader`.
- Work publication operations belong to `studio`.
- Moderation operations belong to `moderation`.

Shared session-related endpoint operations may reside
within the shared session infrastructure when required.

### 8.2. Shared Session Infrastructure

`shared/session` contains authentication session capabilities
required across the application.

Its responsibilities may include:

- Current authenticated identity.
- Session initialization.
- Session state representation.
- Session refresh.
- Session invalidation.
- Shared authentication state access.
- Session-related backend operations.

Session infrastructure must remain independent of
authentication page presentation.

It must not import application routing or individual
feature implementations.

### 8.3. Shared UI Components

`shared/ui` contains reusable interface components
that do not represent specific business functionalities.

Potential components include:

- Button.
- Input.
- Select.
- Dialog.
- Loading indicator.
- Error state.
- Empty state.
- Confirmation dialog.
- Pagination controls.

Components should be introduced according to actual
implementation needs.

Shared UI components must not directly retrieve
feature-specific backend data.

They should receive the information and behavior
required through explicit component properties.

### 8.4. Shared Styles

`shared/styles` contains application-wide styling
infrastructure.

Responsibilities may include:

- Global styles.
- CSS reset or normalization rules.
- Design tokens.
- Theme definitions.
- Shared typography.
- Common accessibility-related styles.

Feature-specific styles should remain close to
the corresponding feature or component.

CSS Modules provide component-scoped styling.

The visual conventions are defined in the
[Design System](./DESIGN_SYSTEM.md).

### 8.5. Shared Hooks

`shared/hooks` contains reusable React Hooks with
feature-independent responsibilities.

Hooks should not be moved into shared infrastructure
solely because they might become reusable in the future.

A hook used exclusively by one feature should remain
within that feature unless it represents a clearly
shared architectural responsibility.

### 8.6. Shared Types

`shared/types` contains types that genuinely represent
shared application contracts or infrastructure.

Examples may include:

- Common pagination structures.
- Common API error representations.
- Shared infrastructure types.
- Cross-feature domain values when justified.

Feature-specific request and response types should remain
within their corresponding features.

The shared types directory must not become a centralized
collection of every application type.

### 8.7. Shared Utilities

`shared/utils` contains feature-independent utility
functions.

Utilities should be small, explicit, and testable.

Feature-specific transformations and business-related
presentation logic should remain within the appropriate
feature boundary.

## 9. Dependency Boundaries

### 9.1. Allowed Dependencies

The primary dependency direction is:

```mermaid
flowchart TD
    App["app"] --> Features["features"]
    App --> Shared["shared"]
    Features --> Shared
```

The following dependency rules apply:

| Source     | Target                 | Rule                                               |
| ---------- | ---------------------- | -------------------------------------------------- |
| `app`      | `features`             | Allowed                                            |
| `app`      | `shared`               | Allowed                                            |
| `features` | `shared`               | Allowed                                            |
| Feature    | Its own implementation | Allowed                                            |
| Feature    | Another feature        | Allowed only through justified public capabilities |
| `features` | `app`                  | Not allowed                                        |
| `shared`   | `features`             | Not allowed                                        |
| `shared`   | `app`                  | Not allowed                                        |

Dependency direction should remain understandable
and consistent.

### 9.2. Feature-to-Feature Dependencies

Features may need to compose capabilities from
other features.

Examples include:

- Public work details composing a library membership action.
- Public work details composing a reading resumption action.
- Public work details composing a work reporting action.
- Creator Studio reusing reader presentation for draft preview.

These dependencies must be intentional.

A feature must not access another feature's private
API implementation, internal state, or unrelated components.

Dependencies should target explicitly exposed capabilities.

### 9.3. Public Feature Boundaries

A feature may expose selected components, types,
hooks, or functions through an `index.ts` file.

Example:

```text
features/
└── library/
    ├── components/
    ├── api/
    ├── hooks/
    └── index.ts
```

The public entry point should expose only capabilities
intended for external use.

It must not automatically re-export every internal
feature implementation.

A public entry point is not required until a feature
needs to expose a meaningful capability.

Internal feature imports should not unnecessarily
pass through the feature's own public entry point.

### 9.4. Circular Dependencies

Circular dependencies must be avoided.

If two features require each other's internal
implementation, their responsibilities should be reviewed.

Possible resolutions include:

- Moving genuinely shared responsibilities into `shared`.
- Composing both capabilities within the `app` area.
- Exposing a smaller public feature capability.
- Redesigning the dependency direction.
- Passing information and behavior through component
  properties.

Shared infrastructure must not be used merely to conceal
an architectural dependency problem.

### 9.5. Architectural Enforcement

The initial architecture is enforced through:

- Clear directory ownership.
- Explicit import conventions.
- Code review.
- Pull request review.
- Architectural documentation.

Additional automated dependency-boundary enforcement
may be introduced if the application grows sufficiently
complex.

The current MVP does not require a dedicated
architecture enforcement framework.

## 10. Component Architecture

### 10.1. Route-Level Components

Route-level components represent primary application
screens.

Their responsibilities may include:

- Reading route parameters.
- Reading URL search parameters.
- Coordinating feature data retrieval.
- Composing relevant interface components.
- Handling screen-level states.
- Coordinating screen-specific user actions.

Route-level components should not accumulate unrelated
responsibilities.

Complex behavior may be extracted into feature-specific
hooks, components, or utilities when justified.

### 10.2. Feature Components

Feature components represent a specific functional
capability or presentation responsibility.

Examples include:

- WorkCard.
- WorkDetails.
- InstallmentList.
- LibraryAction.
- ReadingProgressAction.
- WorkForm.
- CoverUploader.
- PageOrganizer.
- ReportForm.
- ReportDetailsPanel.

Feature components may depend on relevant feature
types and feature-specific hooks.

They should remain within the corresponding feature
unless an intentional public boundary is required.

### 10.3. Presentation and Orchestration

Where appropriate, separate presentation from
asynchronous operation orchestration.

Presentation components should receive the data and
actions required to render their interface.

Orchestration may reside in:

- Route-level components.
- Feature-specific hooks.
- Feature API operations.
- Appropriate feature-level coordinating components.

A strict container/presentational component split is
not required for every component.

The separation should be driven by actual complexity,
reuse, or testability requirements.

### 10.4. Component Properties

Component properties should be explicitly typed.

Prefer passing the information required by the
component rather than unrelated application state.

Avoid unnecessary propagation of large objects
through multiple component levels.

Callbacks should describe meaningful interactions
rather than expose unrelated internal state mutation.

### 10.5. Component Reuse

Reuse should be introduced when components share
meaningful behavior or responsibilities.

Similar appearance alone does not necessarily justify
a shared abstraction.

A reusable component should have:

- A clear purpose.
- A reasonably small public interface.
- Predictable behavior.
- Appropriate accessibility.
- Relevant automated tests.

Avoid constructing universal components that attempt
to support every possible future use case.

## 11. State Management

### 11.1. Local State

React local state is the default state management
mechanism.

It is suitable for:

- Form inputs.
- Selected items.
- Dialog visibility.
- Temporary interaction state.
- Loading and error state.
- Component-specific presentation preferences.

State should remain as close as possible to its
owning responsibility.

### 11.2. Shared State

React Context may be used for state that genuinely
needs to be accessed across application areas.

Initial shared state candidates include:

- Authentication session.
- Theme preference.

Context must not become a centralized store for all
backend resources.

### 11.3. URL State

Shareable navigation state should be represented
through the URL when appropriate.

Public discovery uses URL search parameters for:

- Title search.
- Genre filter.
- Current result page.

Resource identifiers are represented through route
parameters.

URL state supports:

- Browser navigation history.
- Page refresh.
- Direct navigation.
- Shareable discovery locations.
- Navigation continuity.

The application should avoid maintaining unnecessary
independent copies of URL-controlled state.

### 11.4. Derived State

Values that can be calculated from existing state
should generally be derived rather than independently
stored.

Examples include:

- Whether a form has required input.
- Whether previous or next page navigation is available.
- Whether the current reading position is the final page.

Derived state should remain consistent with its
authoritative source.

### 11.5. Backend State

The backend remains the authoritative source for
persisted business information.

Frontend representations of backend state should be
updated after relevant successful operations.

Avoid maintaining multiple independent copies of
the same resource state when doing so creates
unnecessary synchronization problems.

### 11.6. Asynchronous State

Data retrieval and mutation operations should
explicitly represent relevant states.

Common states include:

- Initial.
- Loading.
- Success.
- Error.

Empty collections and unavailable resources should be
represented according to their specific meaning.

Mutations should prevent uncontrolled duplicate
submissions.

Stale responses must not overwrite more recent
user selections or resource information.

### 11.7. External State Management

Redux, Zustand, and TanStack Query are not required
for the initial MVP.

The initial implementation relies on:

- React local state.
- React Context.
- URL state.
- Feature-specific hooks.
- Shared HTTP infrastructure.

External state management libraries may be reconsidered
when actual application complexity justifies them.

## 12. HTTP Communication Architecture

### 12.1. Communication Flow

HTTP communication follows a feature-oriented structure.

```mermaid
flowchart TD
    Screen["Screen or Feature Component"]
    Hook["Feature Orchestration"]
    Operation["Feature API Operation"]
    Client["Shared HTTP Client"]
    Backend["Metopa REST API"]

    Screen --> Hook
    Hook --> Operation
    Operation --> Client
    Client <--> Backend
```

A feature-specific hook is not mandatory for every
HTTP operation.

Simple feature components may directly coordinate a
feature API operation when appropriate.

### 12.2. Shared HTTP Client

The shared HTTP client uses the native Fetch API.

It centralizes recurring transport-level behavior.

Its responsibilities include:

- Request configuration.
- API path resolution.
- Session-compatible request handling.
- JSON response handling.
- Empty response handling.
- HTTP error representation.
- CSRF-related request configuration.
- Request cancellation where appropriate.

The shared client must not contain feature-specific
business decisions.

For example, it must not independently determine
whether a work can be deleted or whether an
installment can be published.

### 12.3. Feature API Operations

Feature API operations represent specific backend
interactions.

They should define:

- The required endpoint.
- The HTTP method.
- Request parameters.
- Request body when applicable.
- Expected response representation.
- Feature-specific handling when necessary.

API operations should remain independently testable.

Their interfaces should communicate the intended
operation rather than expose unnecessary transport
implementation details.

### 12.4. Request and Response Types

Backend contracts should be represented using
TypeScript types.

Feature-specific request and response types belong
to their corresponding features.

Separate API transport types from presentation models
when a meaningful transformation is required.

Do not introduce duplicate types or mapping layers
when the backend response already satisfies the
frontend's needs.

TypeScript types do not guarantee that runtime
responses match their declared structure.

Runtime validation should be introduced where justified.

### 12.5. Request Cancellation

Data retrieval operations should support cancellation
where appropriate.

This is especially relevant for:

- Rapidly changing search criteria.
- Genre filter changes.
- Pagination changes.
- Route transitions.
- Resource selection changes.
- Component unmounting.

The frontend must also prevent stale request
responses from replacing newer results.

### 12.6. Mutation Handling

Mutation operations should use explicit user intent.

The frontend should:

- Prevent accidental duplicate submissions.
- Communicate operation progress.
- Handle backend validation failures.
- Refresh authoritative resource state when appropriate.
- Communicate success only when the operation has
  been confirmed.

Failed or ambiguous mutations must not be automatically
repeated without considering their consequences.

The API contract determines whether a particular
operation is safely repeatable.

### 12.7. Error Representation

The shared HTTP infrastructure should provide a
consistent representation of transport and HTTP failures.

Feature components remain responsible for presenting
errors in their specific interaction context.

A failure during public discovery may require a
different user response than a failure during
installment publication.

Internal backend exception information must not be
exposed directly to users.

Detailed HTTP contracts and status handling are
defined in the [API Integration](./API_INTEGRATION.md)
document.

## 13. Authentication Session Architecture

### 13.1. Session Ownership

The backend owns the authentication session.

The browser manages session cookies according to
the backend and browser security configuration.

The frontend represents the current authentication
state for user interface and navigation purposes.

It does not independently authenticate users or
generate trusted authorization information.

### 13.2. Session State Model

The frontend session should distinguish at least
the following states:

| State           | Meaning                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| Checking        | Current authentication state is being determined.                       |
| Authenticated   | A valid authenticated identity has been retrieved.                      |
| Unauthenticated | No valid authenticated session is available.                            |
| Error           | Session state could not be determined because of an unexpected failure. |

An unexpected network or server error must not
automatically be interpreted as an unauthenticated
session.

The checking state prevents premature rendering
of protected content.

### 13.3. Session Initialization

Application initialization should retrieve the
current authenticated identity when required.

The session provider makes the resulting state
available to application composition and features.

Public application areas must remain usable when
authentication is not required.

A session initialization failure should not
unnecessarily prevent public discovery or reading.

### 13.4. Authentication Flow

Authentication follows the backend contract.

The general sequence is:

```mermaid
sequenceDiagram
    participant User
    participant Auth as Authentication Feature
    participant Session as Shared Session
    participant API as Shared HTTP Infrastructure
    participant Backend

    User->>Auth: Submit credentials
    Auth->>Session: Request authentication
    Session->>API: Prepare authentication request
    API->>Backend: Retrieve required CSRF information
    Backend-->>API: CSRF information
    API->>Backend: Submit credentials
    Backend-->>API: Authentication response
    API->>Backend: Retrieve current identity
    Backend-->>API: Authenticated identity
    API-->>Session: Confirmed session information
    Session-->>Auth: Updated session state
    Auth-->>User: Continue authorized navigation
```

CSRF information must be refreshed when required
by the backend authentication lifecycle.

The diagram represents the architectural interaction
rather than the complete HTTP contract.

### 13.5. Logout

Logout must invoke the appropriate backend
authentication operation.

After confirmed logout:

- Clear the frontend authenticated identity.
- Clear session-dependent state where necessary.
- Prevent continued access to protected interfaces.
- Return to an appropriate accessible location.

A failed or ambiguous logout operation should not
be presented as successfully completed without
appropriate confirmation.

### 13.6. Expired Sessions

The application should handle expired sessions
consistently.

Protected operations may require renewed
authentication.

Public discovery and reading should remain available.

A session expiration must not automatically replay
previously requested mutations after reauthentication.

### 13.7. CSRF Handling

The shared HTTP and session infrastructure must
coordinate CSRF information according to the backend
contract.

CSRF handling should remain centralized where
appropriate.

The session infrastructure and HTTP client must not
create circular dependencies.

Transport-level CSRF behavior should remain
independent of application route configuration.

The exact endpoint sequence and token lifecycle
are defined in the
[API Integration](./API_INTEGRATION.md) document.

### 13.8. Sensitive Information

The frontend must not persist:

- User passwords.
- Session identifiers.
- Authentication credentials.
- Backend secrets.

Authentication information must not be duplicated
into local storage.

Non-sensitive presentation preferences may use
browser storage.

## 14. Route Access Architecture

### 14.1. Public Routes

Public routes support discovery, work details,
and published reading without authentication.

Public route rendering must not depend unnecessarily
on successful authentication initialization.

### 14.2. Authenticated Routes

Authenticated routes require a valid session.

Examples include:

- Personal library.
- Creator Studio.
- Work creation.

When authentication is required, the application
may redirect the user to login.

The intended internal destination should be
preserved when appropriate.

### 14.3. Owner-Restricted Resources

Creator management routes require resource
ownership.

The frontend must retrieve owned resources through
the appropriate protected backend endpoints.

Ownership must not be inferred solely from URL
parameters or frontend state.

The backend determines whether access and
requested mutations are permitted.

### 14.4. Administrative Routes

Administrative routes require backend-confirmed
administrative authorization.

An authenticated session alone is not sufficient
to grant administrative access.

The frontend may use authorization information
returned by the backend to control navigation
and presentation.

Administrative capabilities must not be inferred
from usernames, email addresses, or client-side flags.

The exact identity and authorization representation
must follow the available backend contract.

### 14.5. Access Handling Responsibilities

Application composition is responsible for
route-level access handling.

Features remain responsible for contextual
resource access and operation failures.

A route guard improves navigation behavior.

It does not replace backend authentication,
authorization, or ownership validation.

### 14.6. Safe Navigation Continuity

Authentication return destinations must be
validated as internal application locations.

The frontend must avoid open redirect behavior.

Previously requested mutations must require
appropriate renewed user intent.

## 15. Reader Architecture

The reader is a central capability of Metopa.

Its architecture must support multiple presentation
modes while maintaining a consistent reading
experience.

### 15.1. Reader Responsibilities

The reader separates:

- Content retrieval.
- Reader presentation.
- Page ordering.
- Navigation behavior.
- Reading direction.
- Presentation mode.
- Current position.
- Progress persistence.

These responsibilities should not be unnecessarily
combined into a single large component.

### 15.2. Reader Composition

The planned conceptual component structure includes:

- `Reader`
- `PagedReader`
- `ContinuousReader`
- Reader controls.
- Reader navigation logic.

```mermaid
flowchart TD
    Context["Public Reading or Creator Preview"]
    Reader["Reader"]
    Paged["PagedReader"]
    Continuous["ContinuousReader"]
    Controls["Reader Controls"]
    Navigation["Reader Navigation Logic"]

    Context --> Reader
    Reader --> Paged
    Reader --> Continuous
    Reader --> Controls
    Reader --> Navigation
```

Component names represent planned responsibilities.

Their exact implementation may evolve while preserving
the architectural separation.

### 15.3. Reader Coordinator

The `Reader` component coordinates the presentation
of available page content.

Its responsibilities may include:

- Selecting the appropriate presentation mode.
- Receiving ordered page information.
- Coordinating the current position.
- Connecting reader controls.
- Applying the configured reading direction.
- Exposing meaningful reading position changes.

It should not independently determine whether
the user is authorized to access a resource.

### 15.4. Paged Reader

`PagedReader` represents page-oriented reading.

Responsibilities may include:

- Displaying the active page or supported page arrangement.
- Navigating between available page positions.
- Respecting configured reading direction.
- Handling page loading and failure states.
- Supporting accessible navigation controls.

The initial implementation should follow the
presentation capabilities supported by the backend
and approved MVP requirements.

### 15.5. Continuous Reader

`ContinuousReader` represents continuous reading
presentation.

Responsibilities may include:

- Displaying ordered pages in a continuous layout.
- Loading visual content progressively.
- Determining the current reading position.
- Preserving artwork proportions.
- Supporting appropriate reader navigation.

Continuous reading should avoid unnecessary
resource loading where practical.

### 15.6. Reader Navigation

Navigation logic should remain independently
testable when possible.

Relevant responsibilities include:

- Valid page positions.
- Previous and next page behavior.
- Reading direction.
- First and last page boundaries.
- Adjacent installment availability.

Pure functions should be preferred for logic
that does not require React state or browser APIs.

### 15.7. Public Reading

Public reading retrieves published installment
information and public page content.

Public reading does not require authentication.

When a valid authenticated session exists,
the reading context may coordinate progress
retrieval and persistence.

Reading progress failures should not unnecessarily
prevent publicly available reading content from
being displayed.

### 15.8. Creator Preview

Creator preview retrieves owner-restricted
installment and page information.

The preview context belongs to the Studio
workflow.

It may reuse public reader presentation
components through an intentional reader feature
boundary.

The preview must:

- Use protected content access.
- Respect resource ownership.
- Clearly identify its preview context.
- Provide navigation back to the installment editor.
- Avoid personal reading progress mutations.

Public and private resource retrieval must not
be interchangeable solely because presentation
components are shared.

### 15.9. Reader Context Separation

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

The common reader presentation receives the content
and behavior appropriate to the current context.

Creator preview must not depend on progress
persistence.

### 15.10. Reading Progress

Reading progress is managed within the reader
feature but remains separate from core page
presentation.

Progress persistence should:

- Apply only to authenticated public reading.
- Represent the meaningful current reading position.
- Avoid excessive duplicate requests.
- Avoid uncontrolled concurrent updates.
- Preserve the latest meaningful position.
- Handle unsuccessful updates appropriately.

The implementation should coordinate progress
mutations to prevent older requests from
overwriting newer reading positions.

Exact update timing and request coordination
will be refined during implementation.

### 15.11. Image Loading

The reader should retrieve artwork directly
through appropriate content endpoints.

The frontend should avoid unnecessarily storing
all image data in application state.

Image loading may include:

- Progressive loading.
- Lazy loading where appropriate.
- Selective preloading of adjacent content.
- Contextual failure handling.

Artwork proportions and colors must be preserved.

## 16. Creator Studio Architecture

### 16.1. Resource Hierarchy

Creator Studio manages the following conceptual
resource hierarchy:

```mermaid
flowchart TD
    Studio["Creator Studio"]
    Work["Owned Work"]
    Metadata["Work Metadata"]
    Cover["Cover Image"]
    Installments["Installments"]
    Pages["Pages"]
    Preview["Draft Preview"]
    Publication["Publication"]

    Studio --> Work
    Work --> Metadata
    Work --> Cover
    Work --> Installments
    Installments --> Pages
    Installments --> Preview
    Installments --> Publication
```

The hierarchy represents creator interaction
responsibilities.

The backend remains authoritative for resource
relationships and ownership.

### 16.2. Work Forms

Work creation and editing should reuse form
components where their responsibilities overlap.

The form should represent:

- Required metadata.
- Supported work type.
- Reading direction.
- Presentation mode.
- Selected genres.
- Validation feedback.

Creation and editing contexts may have different
API operations.

Reusable form presentation must not obscure
those operation differences.

### 16.3. Cover Management

Cover management should remain a distinct
responsibility within work management.

It coordinates:

- File selection.
- Local preview when appropriate.
- Upload.
- Replacement.
- Removal.
- Operation feedback.

Cover state must be synchronized with the
backend following relevant mutations.

### 16.4. Installment Management

Installment management coordinates draft
creation, metadata editing, page management,
preview, and publication.

Draft and published installment states must
remain distinguishable.

The frontend should present only operations
appropriate to the available backend state.

The backend validates every requested operation.

### 16.5. Page Upload and Organization

Page management should separate:

- File selection.
- Upload coordination.
- Existing page presentation.
- Page ordering.
- Page removal.
- Operation status.

The initial upload implementation may coordinate
multiple selected files through sequential
backend requests.

Successful uploads must remain preserved if
a later upload fails.

Page reordering must reflect the authoritative
backend page order.

The implementation must not require drag-and-drop
as the only available reordering mechanism.

### 16.6. Publication

Publication is an explicit user operation.

It must:

- Identify the affected installment.
- Present relevant confirmation.
- Prevent uncontrolled duplicate submissions.
- Submit the publication request.
- Handle backend validation.
- Refresh the resulting publication state.

The frontend must not independently assume that
an installment has become publicly available
before the backend confirms the relevant state.

### 16.7. Destructive Operations

Destructive operations must require appropriate
explicit confirmation.

Examples include:

- Work deletion.
- Draft installment deletion.
- Draft page removal.
- Cover removal.

Work deletion must respect the backend rule
that the work has no installments.

Frontend controls may reflect known resource
constraints, but cannot replace backend validation.

## 17. Moderation Architecture

### 17.1. Work Reporting

Work reporting is exposed through the public
work details interaction context.

The moderation feature owns:

- Report form presentation.
- Report input validation.
- Report submission.
- Reporting feedback.

Submitting a report requires authentication.

Report submission must not independently
restrict a work.

### 17.2. Administrative Moderation

Administrative moderation is composed within
the administrative route context.

The moderation feature owns:

- Report collection retrieval.
- Selected report representation.
- Contextual report details.
- Review initiation.
- Report resolution.
- Work restoration.

The report details panel should initially use
the report information available through the
backend administrative report collection contract.

A dedicated report detail endpoint must not
be assumed.

### 17.3. Moderation State

The frontend represents the report and moderation
states returned by the backend.

Available administrative actions must follow
backend-defined state transitions.

The frontend must not independently construct
a competing moderation state machine.

Presentation logic may determine which controls
are appropriate for the known state.

The backend remains responsible for validating
and applying every moderation action.

### 17.4. Restoration

Work restoration remains associated with the
eligible moderation report.

A general-purpose administrative work management
feature is outside the approved MVP scope.

Restoration does not independently guarantee
public visibility when other publication
requirements are not satisfied.

## 18. Form Architecture

Forms should use native HTML semantics and React
state where appropriate.

The initial MVP does not require an external
form management library.

### 18.1. Form Responsibilities

A form should coordinate:

- Input values.
- Relevant input constraints.
- Validation feedback.
- Submission state.
- Submission action.
- Success and failure handling.

### 18.2. Validation

Frontend validation improves usability by
identifying invalid input before submission.

Backend validation remains authoritative.

Frontend constraints must align with supported
backend values and limits.

Backend field-level errors should be associated
with relevant form controls when possible.

### 18.3. Form Reuse

Forms may be shared between create and edit
contexts when their field responsibilities overlap.

Operation-specific behavior should remain
explicit.

Avoid introducing a universal form generator
for the initial MVP.

### 18.4. Submission Behavior

Forms must avoid uncontrolled duplicate
submissions.

Valid user input should be preserved when
recoverable failures occur.

Success feedback must follow confirmed
operation completion.

## 19. Styling Architecture

The frontend uses native CSS, CSS Modules,
and CSS Custom Properties.

### 19.1. Global Styles

Global styles should remain limited to
application-wide concerns.

Examples include:

- Base typography.
- Box sizing.
- Document-level styles.
- Shared design tokens.
- Theme definitions.
- Common accessibility rules.

### 19.2. Component Styles

Component-specific styles should use CSS Modules
where appropriate.

Example:

```text
WorkCard.tsx
WorkCard.module.css
WorkCard.test.tsx
```

Styles should remain close to the component
that owns their responsibility.

### 19.3. Design Tokens

Shared design values should be represented
through CSS Custom Properties.

Components should use semantic design tokens
instead of unnecessarily duplicating literal
colors, spacing values, and other shared
presentation values.

### 19.4. Theme Management

Theme management is a shared presentation
responsibility.

The application supports light and dark themes.

The initial theme respects the system
preference unless an explicit user preference
has been established.

Non-sensitive theme preferences may be
persisted using browser storage.

The reader may use a reading-specific dark
presentation without modifying artwork.

Detailed visual rules are maintained in the
[Design System](./DESIGN_SYSTEM.md).

## 20. Interface States and Error Handling

### 20.1. Shared State Presentation

Reusable UI components may represent:

- Loading.
- Empty collections.
- Request failures.
- Unavailable content.
- Confirmation.
- Access-related feedback.

Shared state presentation must remain independent
of feature-specific business behavior.

### 20.2. Contextual Error Handling

Features should determine the appropriate
response to failures within their responsibility.

Examples include:

- Retry a failed discovery request.
- Preserve form input after a failed submission.
- Identify a failed page upload.
- Continue public reading after a progress
  persistence failure.
- Prevent unauthorized administrative access.

### 20.3. Unexpected Rendering Errors

Application-level error handling may be
introduced to prevent unexpected rendering
failures from unnecessarily affecting the
entire interface.

React error boundaries may be used when
justified by application responsibilities.

They do not replace explicit asynchronous
request error handling.

### 20.4. Logging

Development diagnostics may assist debugging.

Passwords, session identifiers, CSRF tokens,
private user information, and sensitive
backend responses must not be unnecessarily
logged.

The MVP does not require an external paid
frontend monitoring service.

## 21. Testing Architecture

The frontend supports automated unit and
component testing through Vitest and React
Testing Library.

### 21.1. Colocated Tests

Tests should remain close to the corresponding
source files.

Example:

```text
features/
└── discovery/
    ├── components/
    │   ├── WorkCard.tsx
    │   ├── WorkCard.module.css
    │   └── WorkCard.test.tsx
    └── api/
        ├── works.ts
        └── works.test.ts
```

Test files use the established `.test.ts` and
`.test.tsx` naming conventions.

### 21.2. Shared Test Initialization

Shared test initialization remains in:

`src/test/setup.ts`

Its responsibilities currently include:

- DOM-specific assertions.
- Component cleanup after each test.

Additional shared testing utilities should
only be introduced when repeated test
requirements justify them.

### 21.3. Unit Testing

Unit tests should prioritize independently
testable logic.

Examples include:

- Reader navigation.
- Page ordering transformations.
- URL parameter handling.
- Form validation.
- HTTP error normalization.
- Request construction.

### 21.4. Component Testing

Component tests should prioritize observable
behavior.

Relevant concerns include:

- Semantic rendering.
- Accessible interface controls.
- User interactions.
- Loading and error states.
- Validation feedback.
- Navigation actions.
- Operation confirmation.

Tests should avoid unnecessary coupling to
internal React implementation details.

### 21.5. API Integration Testing

Feature API operations and shared HTTP
behavior should be tested using controlled
request and response scenarios.

The initial implementation may mock Fetch
directly.

An additional request interception library
may be considered if testing complexity
justifies it.

### 21.6. End-to-End Testing

Browser-based end-to-end testing will be
introduced using Playwright.

E2E tests should remain separate from colocated
unit and component tests.

A dedicated end-to-end test structure will
be introduced when the E2E infrastructure
is implemented.

E2E tests will validate relevant interactions
using the actual frontend and backend.

The detailed testing strategy is defined in
[Testing Strategy](./TESTING.md).

## 22. Security Boundaries

The frontend must respect the following
security principles:

- Backend authorization is authoritative.
- Frontend route protection is not an
  authorization boundary.
- Resource identifiers do not establish
  ownership.
- Session cookies remain browser-managed.
- CSRF protection follows the backend contract.
- Authentication credentials must not be
  persisted in browser storage.
- Client-side environment variables are public.
- External data must be treated as untrusted.
- User-generated content must be rendered safely.
- Administrative data must only be retrieved
  within authorized contexts.

React's normal escaped text rendering should
be preferred for user-generated textual content.

Unsafe HTML rendering should not be introduced
without a clearly justified requirement and
appropriate sanitization.

Frontend architecture cannot independently
guarantee the security of the complete system.

Deployment configuration and backend security
controls remain essential.

## 23. Performance Principles

The architecture prioritizes practical
performance rather than speculative
optimization.

Initial considerations include:

- Avoiding unnecessary production dependencies.
- Avoiding unnecessary component state.
- Avoiding duplicated backend requests.
- Respecting backend pagination.
- Preventing stale asynchronous responses.
- Loading artwork progressively.
- Avoiding unnecessary image transformations.
- Keeping feature responsibilities focused.

Additional optimization techniques may include:

- Route-level lazy loading.
- Selective memoization.
- Request deduplication.
- More advanced caching.
- Virtualization for sufficiently large
  collections.

These techniques should be introduced when
application behavior or measurements justify them.

React memoization must not be applied indiscriminately.

## 24. Naming and Code Organization

### 24.1. Language

Use English for:

- Source code identifiers.
- Component names.
- Type names.
- Function names.
- Route identifiers.
- Technical documentation.
- Test descriptions.
- Commit messages.
- Pull request descriptions.

Use Brazilian Portuguese for the user-facing
interface.

### 24.2. Components

React components use PascalCase.

Examples:

```text
WorkCard.tsx
WorkDetailsPage.tsx
InstallmentEditor.tsx
PagedReader.tsx
```

### 24.3. Hooks

React Hooks use camelCase names beginning
with `use`.

Examples:

```text
useSession.ts
usePublishedWorks.ts
useReadingProgress.ts
```

Hooks should represent meaningful reusable
stateful behavior.

### 24.4. Functions and Utilities

Functions use descriptive camelCase names.

Examples:

```text
getPublishedWorks
createWork
updateReadingProgress
resolveReport
```

Names should communicate behavior and
responsibility.

### 24.5. Types

TypeScript types and interfaces use PascalCase.

Examples:

```text
PublishedWork
CreateWorkRequest
ReadingProgressResponse
SessionState
```

Names should reflect the role of the
represented information.

Avoid unnecessary prefixes or suffixes that
do not improve understanding.

### 24.6. Directories

Feature and infrastructure directory names
use consistent lowercase terminology.

Directories should describe actual
responsibilities rather than generic
organizational categories.

### 24.7. Imports

Imports should respect architectural
dependency boundaries.

Relative imports are sufficient for the
initial project.

Path aliases may be introduced if directory
depth or readability establishes a meaningful
need.

Path aliases must not be used to conceal
invalid architectural dependencies.

## 25. Implementation Strategy

The planned architecture will be introduced
incrementally.

### 25.1. Technical Foundation

The initial foundation establishes:

- React and TypeScript.
- Vite.
- ESLint.
- Prettier.
- Vitest.
- React Testing Library.
- Coverage reporting.
- Shared development conventions.
- Continuous integration.

Application bootstrap and local development
tooling are already implemented.

Continuous integration remains planned at
the time of this document's initial creation.

### 25.2. Application Foundation

The next implementation milestone introduces:

- Application composition.
- Routing.
- Shared layouts.
- Global styles.
- Design tokens.
- Theme management.
- Initial reusable UI components.

Only the directories required by these
responsibilities should be created.

### 25.3. Integration Foundation

Subsequent implementation introduces:

- Shared HTTP infrastructure.
- Authentication session management.
- Account registration.
- Login and logout.
- Protected navigation.

### 25.4. Functional Development

Features are introduced incrementally through:

- Public discovery.
- Public work details.
- Reading experience.
- Personal library.
- Reading progress.
- Creator work management.
- Installment management and publication.
- Reporting and moderation.

Architectural boundaries should evolve
alongside implemented functionality.

### 25.5. Stabilization

The final MVP stabilization milestone includes:

- Cross-feature integration review.
- End-to-end regression testing.
- Accessibility review.
- Responsive behavior review.
- Error handling review.
- Performance review.
- Documentation consistency.
- Release preparation.

The detailed implementation sequence is
maintained in the [Frontend Roadmap](./ROADMAP.md).

## 26. Architecture Decisions

| Decision                  | Selected Approach                                |
| ------------------------- | ------------------------------------------------ |
| Application architecture  | Simplified feature-based architecture            |
| Rendering                 | Client-side rendered SPA                         |
| Repository organization   | Independent frontend and backend repositories    |
| Application composition   | `app`                                            |
| Functional capabilities   | `features`                                       |
| Shared infrastructure     | `shared`                                         |
| Routing                   | React Router                                     |
| HTTP communication        | Native Fetch API                                 |
| API organization          | Shared transport and feature-specific operations |
| Authentication            | Existing backend session model                   |
| Shared session            | Dedicated shared session infrastructure          |
| State management          | Local React state, Context, and URL state        |
| Styling                   | Native CSS and CSS Modules                       |
| Theme values              | CSS Custom Properties                            |
| Reader architecture       | Separate presentation, navigation, and progress  |
| Creator preview           | Reuse reader presentation with protected content |
| Testing                   | Colocated unit and component tests               |
| End-to-end testing        | Separate Playwright infrastructure               |
| Architectural enforcement | Import conventions and review initially          |

These decisions establish the approved architectural
direction for the frontend MVP.

## 27. Architectural Anti-Patterns

The following patterns should be avoided:

- A single application component containing every
  screen and operation.
- A centralized API file containing all
  feature-specific backend operations.
- Global state for unrelated local interactions.
- Shared components that depend on feature internals.
- Features importing application composition internals.
- Circular feature dependencies.
- Duplicated authentication session state.
- Frontend-only authorization enforcement.
- Business rules that contradict backend validation.
- Unnecessary abstractions created before use.
- Empty architecture directories without responsibilities.
- Universal components with excessive unrelated options.
- Automatic repetition of failed mutations.
- Unnecessary persistence of private resource information.
- Reading progress mutations during creator preview.
- Introducing infrastructure solely to imitate
  backend architectural patterns.

## 28. Architectural Evolution

The architecture is intended to support the
current MVP requirements while allowing controlled
future evolution.

Architecture changes should document:

1. The problem being addressed.
2. The limitations of the existing structure.
3. The alternatives considered.
4. The selected architectural approach.
5. Affected dependency boundaries.
6. Testing implications.
7. Backend integration implications.
8. Migration requirements when applicable.

Significant architectural changes must be
reviewed through the pull request workflow.

The architecture must remain aligned with
the approved functional requirements and
application development roadmap.

Its objective is not architectural complexity.

Its objective is to provide a maintainable,
reliable, accessible, and content-focused
frontend for Metopa.
