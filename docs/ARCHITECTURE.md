# Frontend Architecture

## 1. Purpose

This document defines the architectural principles, application structure, dependency boundaries, component responsibilities, state management, and integration patterns for the Metopa frontend MVP.

The architecture prioritizes simplicity, maintainability, high cohesion, low coupling, testability, accessibility, and incremental development.

This document distinguishes established implementation responsibilities from architectural capabilities planned for subsequent development milestones.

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

The frontend is implemented as a client-side rendered Single-Page Application (SPA) using React, TypeScript, and Vite.

The frontend is designed to communicate with the backend through a REST API.

Each application maintains independent:

- Source code.
- Architecture.
- Dependency management.
- Build processes.
- Automated tests.
- Continuous integration.
- Versioning and release history.

The frontend does not depend directly on backend Java classes, repositories, database schemas, or internal module implementations.

The independent repository organization allows the frontend and backend to evolve separately while preserving explicit integration contracts.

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

The Application Shell implementation does not introduce changes to the established backend integration reference.

### 2.3. System Context

The intended integrated system follows this relationship:

```mermaid
flowchart LR
    User["User"] --> Browser["Web Browser"]
    Browser --> Frontend["Metopa Frontend"]
    Frontend <-->|REST API| Backend["Metopa Backend"]
    Backend --> Database[("PostgreSQL")]
    Backend --> Storage["File Storage"]
```

The frontend must not access PostgreSQL or backend file storage directly.

All backend resource access must respect the corresponding HTTP contracts and security requirements.

The current Application Shell operates independently of the backend.

The HTTP communication relationship shown in the diagram will become operational during subsequent implementation milestones.

### 2.4. Current Implementation Context

M01 — Technical Foundation was formally completed on December 3, 2026.

The established Technical Foundation includes:

- Independent frontend repository.
- React and TypeScript application foundation.
- Vite development and production build infrastructure.
- Reproducible dependency management.
- Code quality tooling.
- Automated testing infrastructure.
- V8 coverage reporting.
- Technical planning documentation.
- GitHub Actions continuous integration.
- Active main branch protection.
- Validated protected pull request integration workflow.

Frontend development is currently progressing through M02 — Visual Foundation and Navigation.

The planned code implementation of `feature/application-shell` has been completed and locally validated.

The latest validated code reference is commit `343c68e`.

The Application Shell establishes application composition, declarative routing, shared layouts, initial navigation, responsive structure, and accessibility-related navigation behavior.

Documentation updates and protected pull request integration remain pending.

The following architectural capabilities remain planned:

- Shared design tokens.
- Explicit theme management.
- General-purpose shared UI components.
- Shared HTTP infrastructure.
- Authentication session management.
- Protected navigation.
- Feature-specific backend integration.
- Functional reader presentation.
- Creator management functionality.
- Administrative moderation.
- Browser-based end-to-end testing.

The current implementation represents an intermediate architectural foundation rather than a completed functional frontend MVP.

## 3. Architectural Principles

The following principles guide frontend development.

### 3.1. Simplicity

Use the simplest architecture that correctly satisfies current requirements.

Avoid introducing architectural layers, external dependencies, or reusable abstractions without an identifiable need.

A small implementation should remain small until its responsibilities justify additional structure.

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

The current Application Shell applies this principle by separating React initialization, application composition, routing, and shared layouts.

### 3.3. High Cohesion

Code belonging to the same functionality should remain close together.

Components, API operations, types, hooks, styles, and tests should be organized according to their functional responsibility.

Component-specific CSS Modules and automated tests should remain colocated with their corresponding components.

### 3.4. Low Coupling

Features should avoid depending on implementation details of other features.

Shared capabilities should be introduced only when they represent genuinely shared responsibilities.

Application layouts should remain independent of feature-specific business operations.

### 3.5. Incremental Evolution

The architecture will evolve as functionalities are implemented.

Directories, interfaces, hooks, and components should not be created solely to anticipate hypothetical requirements.

The current Application Shell introduces only the source directories required by its implemented responsibilities.

Feature directories, providers, and shared infrastructure will be introduced incrementally.

### 3.6. Backend Authority

The frontend may represent and communicate backend business constraints to improve usability.

It must not independently redefine those constraints or treat frontend validation as a security boundary.

A matching frontend route does not establish the existence, ownership, visibility, or accessibility of a backend resource.

### 3.7. Testability

Architectural decisions should support automated testing of observable behavior.

Pure logic should remain independent from React rendering when that separation improves clarity and testability.

The application routing configuration should remain testable independently of the actual browser history.

### 3.8. Accessibility

Accessibility is a cross-cutting architectural concern.

Shared components and interaction patterns should support:

- Semantic HTML.
- Keyboard navigation.
- Accessible names.
- Appropriate focus management.
- Understandable operation feedback.
- Consistent navigation behavior.
- Responsive and usable interfaces.

The Application Shell establishes initial structural accessibility behavior.

These foundations do not establish complete WCAG conformance.

Accessibility must continue to be considered throughout visual foundation development, shared component implementation, feature development, and stabilization.

## 4. Architectural Style

The frontend uses a simplified feature-based architecture.

The application is organized around three primary areas:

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
    Shared --> Backend
```

Feature-specific API operations communicate with the backend through shared HTTP infrastructure.

The diagram represents the intended logical dependency structure rather than independent deployment units.

The frontend does not require:

- A strict enterprise layered architecture.
- A complete Clean Architecture implementation.
- Microfrontend infrastructure.
- An independent frontend backend-for-frontend service.
- A centralized state management framework.

The architectural structure should remain proportional to actual application complexity.

### 4.1. Architectural Areas

| Area       | Responsibility                                            |
| ---------- | --------------------------------------------------------- |
| `app`      | Application composition, routing, layouts, and providers. |
| `features` | Feature-specific capabilities and user-facing behavior.   |
| `shared`   | Reusable infrastructure, UI components, and utilities.    |

The `app` area establishes how the application is assembled.

The `features` area establishes what the application can do.

The `shared` area establishes reusable technical and presentation capabilities.

### 4.2. Current Architectural Implementation

The `app` area has been introduced through the Application Shell implementation.

It currently contains:

- Application composition.
- Route definitions.
- Shared layouts.
- Navigation focus management.
- Temporary route-level components.
- Layout-specific accessibility infrastructure.
- Colocated component and routing integration tests.

The `features` and `shared` areas have not yet been introduced because their corresponding functional and reusable infrastructure responsibilities remain planned.

Their absence from the current source tree does not represent an architectural inconsistency.

## 5. Current and Planned Source Structure

### 5.1. Current Implementation

Following completion of the Application Shell code implementation, the source structure consists of:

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
│   ├── router/
│   │   ├── AppRouter.test.tsx
│   │   └── AppRouter.tsx
│   ├── App.test.tsx
│   └── App.tsx
├── test/
│   └── setup.ts
├── index.css
└── main.tsx
```

This structure represents the locally validated implementation associated with commit `343c68e`.

The original application component and its corresponding test have been moved into `src/app`.

The React initialization entry point remains in `src/main.tsx`.

Global styles remain in `src/index.css`.

Layout-specific styles and tests are colocated with their corresponding components.

The routing configuration is maintained independently from the application composition root.

No empty feature, provider, or shared infrastructure directories have been introduced.

### 5.2. Target Organization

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
│   ├── session/
│   ├── styles/
│   ├── types/
│   ├── ui/
│   └── utils/
├── test/
│   └── setup.ts
└── main.tsx
```

This structure is a reference architecture rather than a mandatory directory template.

Directories should only be created when corresponding implementation responsibilities exist.

Empty directories and placeholder modules are not required.

The current global stylesheet may be reorganized when shared styles and design tokens are introduced.

Application providers will be introduced when shared lifecycle or state requirements justify them.

The exact location of reusable theme infrastructure and other cross-cutting capabilities will be established during their implementation.

### 5.3. Source Organization Responsibilities

| Location          | Current Responsibility                       |
| ----------------- | -------------------------------------------- |
| `src/main.tsx`    | React application initialization.            |
| `src/app/App.tsx` | Application composition and browser routing. |
| `src/app/router`  | Route definitions and navigation behavior.   |
| `src/app/layouts` | Shared layouts and layout accessibility.     |
| `src/index.css`   | Initial global styles.                       |
| `src/test`        | Shared test initialization.                  |

The source organization should evolve according to meaningful ownership boundaries.

Moving a component into `shared` solely because it is used by more than one application layout is not automatically required.

For example, `SkipLink` currently remains within `app/layouts` because its implementation depends on the established application layout contract.

It may be reconsidered when the general-purpose shared UI infrastructure is introduced.

## 6. Application Composition

The `app` area is responsible for composing the application.

Its responsibilities include:

- Application-level configuration.
- Route definitions.
- Shared layout composition.
- Provider composition.
- Application-wide navigation behavior.
- Route-level access handling.
- Global style integration.

The `app` area may depend on features and shared infrastructure.

It must not become a centralized implementation of feature-specific business behavior.

### 6.1. Application Entry Point

`src/main.tsx` is the browser application entry point.

Its established responsibilities are limited to:

- Initializing the React root.
- Loading the global stylesheet.
- Rendering the application.
- Enabling React Strict Mode.

The current entry point imports the application component from `src/app/App.tsx`.

It does not define individual application routes, layouts, or feature components.

Application initialization that becomes more complex should be delegated to appropriate application components or providers.

### 6.2. Application Component

`src/app/App.tsx` acts as the application composition root.

The current implementation composes `BrowserRouter` and `AppRouter`.

Conceptually:

```tsx
<BrowserRouter>
  <AppRouter />
</BrowserRouter>
```

The application component owns the browser router configuration.

The routing configuration remains within a separate component.

This separation supports:

- A minimal browser entry point.
- Explicit application composition.
- Independent routing integration tests.
- Future provider composition.
- Controlled application-level configuration.

The application component should not contain the implementation of public discovery, reading, authentication forms, or other individual functionalities.

### 6.3. Routing

Routing is maintained within:

`src/app/router/AppRouter.tsx`

The frontend uses React Router 8.5.3 in Declarative Mode.

React Router is installed as an exact production dependency through the `react-router` package.

The current routing implementation uses:

- `BrowserRouter`.
- `Routes`.
- `Route`.
- `Outlet`.
- `Link`.
- `NavLink`.
- `useLocation`.
- `useMatch`.

The routing configuration connects:

- Public routes.
- Guest-oriented routes.
- Routes intended for authenticated users.
- Routes intended for resource owners.
- Routes intended for administrators.
- Shared layouts.
- Unknown route handling.

The current implementation establishes route matching and presentation structure.

Actual authentication and authorization checks remain planned for the corresponding integration milestones.

Feature components should not depend on the internal implementation of application route configuration.

The route inventory is defined in the [Screen Mapping](./SCREEN_MAPPING.md).

#### 6.3.1. Declarative Route Organization

Shared layout routes are declared without adding unnecessary URL segments.

Each layout renders its matched child route through React Router's `Outlet`.

The home route is represented by an index route within the Main Layout.

The reader and management route groups remain independent of the Main Layout.

This prevents unrelated application navigation from being inherited by dedicated reader or management interfaces.

#### 6.3.2. Implemented Route Inventory

The current routing configuration establishes all thirteen planned MVP URL patterns.

| Route                                                       | Layout     |
| ----------------------------------------------------------- | ---------- |
| `/`                                                         | Main       |
| `/works/:workId`                                            | Main       |
| `/login`                                                    | Main       |
| `/register`                                                 | Main       |
| `/library`                                                  | Main       |
| `/works/:workId/read/:installmentId`                        | Reader     |
| `/studio/works/:workId/installments/:installmentId/preview` | Reader     |
| `/studio`                                                   | Management |
| `/studio/works/new`                                         | Management |
| `/studio/works/:workId`                                     | Management |
| `/studio/works/:workId/edit`                                | Management |
| `/studio/works/:workId/installments/:installmentId`         | Management |
| `/admin/moderation`                                         | Management |

The thirteen URL patterns represent the eleven planned primary screens, including the additional work editing and creator preview contexts.

A wildcard fallback is also established.

The fallback is not counted as an additional primary functional screen.

#### 6.3.3. Route Parameters

Dynamic resource identifiers are represented through route parameters.

The established route parameters include:

- `workId`.
- `installmentId`.

Route parameters will be consumed by the corresponding feature-level page components when backend integration is introduced.

The current placeholder components do not retrieve resources based on route parameters.

A matching route does not establish that a resource exists or is available to the current user.

Static routes such as `/studio/works/new` remain distinct from dynamic resource routes such as `/studio/works/:workId`.

Their expected route resolution is covered by automated integration tests.

#### 6.3.4. Unknown Route Handling

Unknown URLs are handled by a wildcard route within the Main Layout.

The current fallback renders:

- A clear page heading.
- Explanatory feedback.
- A navigation link to the home route.
- The general application navigation structure.

The current fallback component is named `NotFoundPage`.

It represents an unknown client-side route.

It does not independently represent:

- An HTTP 404 response from the hosting server.
- A missing backend resource.
- An inaccessible private resource.
- A restricted work.
- An unpublished installment.

These resource-related states must be handled by the corresponding feature and backend integration context.

Production hosting must support direct navigation to valid SPA routes.

#### 6.3.5. Temporary Route Components

The current `AppRouter` contains temporary route representations.

These include:

- `HomePage`.
- `PlaceholderPage`.
- `PageHeading`.
- `NotFoundPage`.

`PlaceholderPage` receives a title and description to represent functionality that will be introduced during subsequent milestones.

`PageHeading` provides a temporary shared relationship between the visible page heading and the document title.

These components allow routing, layout selection, navigation, and accessibility behavior to be implemented before functional feature pages exist.

Feature-specific page implementations should progressively replace the corresponding placeholders.

The temporary components do not establish permanent feature boundaries.

The routing configuration must not accumulate actual feature-specific business behavior as placeholders are replaced.

### 6.4. Layouts

The application defines three primary layout responsibilities.

| Layout            | Responsibility                                                        |
| ----------------- | --------------------------------------------------------------------- |
| Main Layout       | Public discovery, work details, authentication, and personal library. |
| Reader Layout     | Public reading and protected creator previews.                        |
| Management Layout | Creator Studio and administrative moderation.                         |

Layouts provide shared presentation and navigation structure.

Layouts must not become containers for unrelated feature-specific data retrieval or business operations.

The Management Layout may be shared by creator and administrative screens without sharing their access permissions.

#### 6.4.1. Application Composition Structure

The established composition follows this relationship:

```mermaid
flowchart TD
    Entry["main.tsx"]
    StrictMode["StrictMode"]
    App["App"]
    BrowserRouter["BrowserRouter"]
    AppRouter["AppRouter"]
    Main["MainLayout"]
    Reader["ReaderLayout"]
    Studio["ManagementLayout: studio"]
    Admin["ManagementLayout: moderation"]

    Entry --> StrictMode
    StrictMode --> App
    App --> BrowserRouter
    BrowserRouter --> AppRouter

    AppRouter --> Main
    AppRouter --> Reader
    AppRouter --> Studio
    AppRouter --> Admin
```

The two Management Layout contexts reuse the same component.

They do not represent two independent layout implementations.

Only the layout corresponding to the matched route is rendered.

#### 6.4.2. Main Layout

The Main Layout provides general application navigation.

Its current responsibilities include:

- Platform identification.
- Shared header.
- Primary navigation.
- Keyboard-accessible skip link.
- Primary content region.
- Rendering the matched child route.

The current primary navigation includes:

| Interface Label | Destination |
| --------------- | ----------- |
| Início          | `/`         |
| Biblioteca      | `/library`  |
| Studio          | `/studio`   |
| Entrar          | `/login`    |
| Cadastrar       | `/register` |

The platform name also provides navigation to the home route.

The current navigation is provisional and does not depend on authentication session state.

Session-aware navigation will be introduced during M03.

The general application navigation does not expose a direct administrative moderation link.

#### 6.4.3. Reader Layout

The Reader Layout provides a dedicated reading and preview structure.

Its current responsibilities are limited to:

- Providing the primary content region.
- Rendering the matched reader or preview route.
- Establishing a provisional dark reading environment.
- Supporting content that may grow vertically.

The Reader Layout does not include the general application header or management navigation.

It does not require a skip link because no repeated navigation block precedes its main content.

The Reader Layout does not currently implement:

- Artwork retrieval.
- Page rendering.
- Page navigation.
- Reading direction.
- Presentation mode selection.
- Reading progress.
- Reader controls.
- Creator preview authorization.

These responsibilities belong to the future reader and Studio features.

The shared layout must not independently determine whether a reading context is public or owner-restricted.

#### 6.4.4. Management Layout

The Management Layout provides the shared creator and administrative management structure.

Its current responsibilities include:

- Platform identification.
- Return navigation to the public application.
- Contextual management navigation.
- Keyboard-accessible skip link.
- Primary content region.
- Responsive workspace organization.
- Rendering the matched child route.

The component receives an explicit section property.

```ts
type ManagementSection = 'studio' | 'moderation'
```

The route configuration determines the appropriate section.

The section property defines presentation context rather than user permissions.

The Studio context displays creator management navigation.

The moderation context displays administrative moderation navigation.

The two contexts do not expose each other's navigation links.

The Management Layout uses a mobile-first structure.

On smaller viewports, management navigation is positioned above the main content.

On larger viewports, management navigation is positioned alongside the main content.

The component remains independent of creator resource retrieval, administrative report retrieval, and protected business operations.

#### 6.4.5. Layout Boundaries

Shared layouts must remain focused on structural responsibilities.

They may compose shared navigation, application-wide state, and presentation infrastructure.

They should not independently implement:

- Public discovery requests.
- Library mutations.
- Reader content retrieval.
- Reading progress persistence.
- Work creation.
- Installment publication.
- Moderation operations.

Feature-specific pages and coordinating components remain responsible for these capabilities.

### 6.5. Providers

Application providers compose state and infrastructure required across multiple application areas.

Initial candidates include:

- Authentication session provider.
- Theme provider.

Neither provider has been introduced by the current Application Shell implementation.

Providers should only be introduced when shared state or lifecycle requirements justify them.

Feature-specific state should not automatically become application-wide context.

Provider ordering and dependencies should remain explicit.

The application composition root provides the initial location for composing future providers.

The exact placement and dependency order of theme and session providers must follow their actual implementation responsibilities.

Providers that depend on routing must be composed within the appropriate router context.

Providers that do not require routing should not depend unnecessarily on router implementation details.

### 6.6. Navigation Accessibility

Navigation accessibility is an application-wide structural responsibility.

The current Application Shell establishes consistent behavior across its shared layouts.

#### 6.6.1. Main Content Contract

Each layout provides one primary semantic content region.

The common main content target uses:

```tsx
<main id="main-content" tabIndex={-1}>
  <Outlet />
</main>
```

Individual layouts may apply additional component-specific styling.

The shared identifier establishes a consistent destination for programmatic focus management.

The negative tab index allows the main element to receive focus programmatically without introducing an additional stop in the ordinary sequential keyboard navigation order.

Only one of the shared layouts is rendered for a matched route.

This prevents duplicate main content identifiers under the current composition.

Feature-level page components should not introduce a nested `main` element inside the shared layout's main content region.

#### 6.6.2. Skip Link

The Main Layout and Management Layout use the shared `SkipLink` component.

Its responsibility is to allow keyboard users to bypass repeated navigation and move directly to the main content region.

The component is maintained in:

- `src/app/layouts/SkipLink.tsx`.
- `src/app/layouts/SkipLink.module.css`.

The skip link uses a native anchor with the destination `#main-content`.

The current click handler prevents the default fragment navigation and transfers focus programmatically to the main content element.

The current implementation therefore does not add a fragment-only navigation entry to the browser history.

The skip link remains keyboard-accessible while visually concealed until it receives focus.

It must not be hidden using mechanisms that remove it from sequential keyboard navigation.

The Reader Layout does not currently require this component because it does not contain repeated navigation before its main content.

#### 6.6.3. Navigation Focus Management

The Application Shell maintains an initial focus policy within `AppRouter`.

The current implementation observes the pathname through `useLocation`.

A React ref retains the previous pathname.

When the pathname changes, an effect transfers focus to the main content element.

The current policy is:

| Navigation Context         | Focus Behavior                    |
| -------------------------- | --------------------------------- |
| Initial application render | Preserve initial focus.           |
| Pathname change            | Focus the main content.           |
| Search parameter change    | Preserve current focus.           |
| Fragment-only change       | No pathname-based focus transfer. |

The policy intentionally distinguishes page navigation from URL search state updates.

This distinction supports future discovery interactions that update search parameters without unnecessarily interrupting keyboard focus.

The current effect uses the default focus behavior of the browser.

The implementation does not provide specialized scroll restoration or reading position restoration.

It also does not establish a complete focus management solution for:

- Asynchronous resource loading.
- Form validation.
- Dialogs.
- Confirmation interfaces.
- Reader controls.
- Route-level loading boundaries.
- Resource-specific interactions.

These responsibilities must be introduced when their corresponding features are implemented.

#### 6.6.4. Document Titles

The current temporary page heading component updates `document.title` through a React effect.

The home page uses:

```text
Metopa
```

Other implemented route representations use:

```text
Page title | Metopa
```

Examples include:

| Page                      | Document Title                  |
| ------------------------- | ------------------------------- |
| Home                      | Metopa                          |
| Login                     | Entrar \| Metopa                |
| Personal library          | Minha biblioteca \| Metopa      |
| Creator Studio            | Creator Studio \| Metopa        |
| Reader                    | Leitor \| Metopa                |
| Administrative moderation | Moderação \| Metopa             |
| Unknown route             | Página não encontrada \| Metopa |

The initial implementation derives the document title from the temporary page heading.

Future functional pages may require resource-specific document titles.

For example, public work details may use the actual work title after successful retrieval.

The document title responsibility should remain explicit as placeholder components are replaced.

No external document metadata dependency is currently required.

#### 6.6.5. Current Page and Active Section

The application distinguishes the current navigation page from an active management section.

General navigation uses React Router's `NavLink` to represent current-page navigation.

The home navigation link uses exact end matching.

The Studio navigation link also uses exact end matching for its `aria-current="page"` semantics.

A separate match against `/studio/*` controls the visual section highlight.

Consequently:

| Location                     | Studio Section Highlighted | Current Page |
| ---------------------------- | -------------------------- | ------------ |
| `/studio`                    | Yes                        | Yes          |
| `/studio/works/new`          | Yes                        | No           |
| `/studio/works/:workId`      | Yes                        | No           |
| `/studio/works/:workId/edit` | Yes                        | No           |

The visual section highlight must not be interpreted as a declaration that the linked Studio landing page is the current page.

The administrative moderation context uses its own navigation link.

This distinction provides a clearer semantic representation of navigation state.

#### 6.6.6. Accessibility Responsibility Boundaries

Application-level accessibility establishes shared navigation and structural conventions.

Feature-specific accessibility responsibilities remain with the corresponding feature or reusable component.

Examples include:

- Accessible form validation.
- Accessible operation feedback.
- Dialog focus containment and restoration.
- Reader control interaction.
- Accessible page reordering.
- Meaningful artwork alternatives.
- Asynchronous content announcements.

The current accessibility implementation is a foundation rather than a complete accessibility solution.

Detailed visual and accessibility requirements are maintained in the [Design System](./DESIGN_SYSTEM.md).

### 6.7. Application Shell Implementation Boundaries

The current Application Shell implementation establishes infrastructure rather than functional feature pages.

The application does not yet communicate with the backend.

The currently defined authenticated, owner-restricted, and administrative route representations are not protected by session or authorization guards.

These routes render placeholders only.

They do not retrieve private resources or expose protected business operations.

Actual frontend access handling must be introduced before the corresponding protected functionality becomes operational.

The backend remains authoritative for every protected resource and operation.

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

They do not need to correspond directly to individual backend modules.

The feature organization described in this section remains planned.

The corresponding directories will be introduced incrementally according to the implementation roadmap.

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

This is an illustrative structure rather than a mandatory directory template.

A small feature may initially require only a page, an API operation, and associated types.

As complexity grows, responsibilities may be separated into appropriate directories.

Tests and component-specific styles should remain colocated with their corresponding source files.

Feature-level public entry points should only be introduced when the corresponding external capabilities become necessary.

### 7.2. Authentication Feature

The `auth` feature owns user-facing authentication and registration interactions.

Its responsibilities include:

- Login page.
- Registration page.
- Authentication form components.
- Registration form components.
- Input validation.
- Authentication-related feedback.
- Account registration API operations.
- Login and logout interaction flows.

The authentication feature interacts with shared session infrastructure.

It must not maintain a separate, competing source of authenticated user state.

Shared session capabilities must remain available to other features without requiring them to import authentication form components.

The existing `/login` and `/register` route placeholders will be replaced by the corresponding authentication feature pages.

### 7.3. Discovery Feature

The `discovery` feature owns public work discovery and work details.

Its responsibilities include:

- Paginated public work collections.
- Title search.
- Genre filtering.
- Discovery URL state.
- Work summary presentation.
- Public work details.
- Published installment presentation.
- Discovery-related loading and error states.

Public discovery requests should remain within this feature.

Personalized actions displayed in public work details may compose capabilities exposed by the library, reader, and moderation features.

The discovery feature must not independently implement library mutations, progress persistence, or work reporting.

The home route and public work details route will compose the corresponding discovery feature pages.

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

Reader presentation components should remain reusable for authorized creator previews.

Reading progress must remain separate from the core presentation responsibilities of the reader.

Public reading must remain accessible without authentication.

The reader feature will operate within the established Reader Layout.

The layout itself does not own reader business behavior.

### 7.5. Library Feature

The `library` feature owns personal library behavior.

Its responsibilities include:

- Personal library page.
- Library membership retrieval.
- Library membership actions.
- Adding works.
- Removing works.
- Library-specific state and feedback.

Library membership must remain independent of reading progress.

Other features may use intentionally exposed library capabilities without accessing its internal implementation.

The existing `/library` route placeholder will be replaced by the corresponding authenticated library page.

### 7.6. Studio Feature

The `studio` feature owns creator-facing content management functionality.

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

Work and installment management may initially remain within the same feature.

The feature may introduce internal subdivisions if its responsibilities grow sufficiently complex.

A possible future internal organization is:

```text
studio/
├── works/
├── installments/
├── components/
└── api/
```

This subdivision is not required before the corresponding implementation needs emerge.

Creator previews should reuse reader presentation capabilities through an appropriate public feature boundary.

The Studio must remain responsible for retrieving owner-restricted resources and controlling preview access.

Studio management pages will use the Management Layout with the Studio presentation context.

Creator preview will use the Reader Layout.

### 7.7. Moderation Feature

The `moderation` feature owns work reporting and administrative moderation interactions.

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

Public-facing reporting and administrative moderation may share feature-specific types and API operations.

However, they must maintain distinct access requirements.

Administrative data and capabilities must never be exposed solely because a user can submit work reports.

The administrative moderation page will use the Management Layout with the moderation presentation context.

The existing administrative route placeholder does not establish authorization.

## 8. Shared Infrastructure

The `shared` area contains capabilities that are independent of specific application features.

It must not depend on the application composition area or feature implementations.

Shared code should be introduced when its responsibility is genuinely reusable or cross-cutting.

The shared infrastructure described in this section remains planned unless explicitly identified as implemented elsewhere in this document.

### 8.1. Shared HTTP Infrastructure

`shared/api` contains the common HTTP communication infrastructure.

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

Shared session-related endpoint operations may reside within the shared session infrastructure when required.

### 8.2. Shared Session Infrastructure

`shared/session` contains authentication session capabilities required across the application.

Its responsibilities may include:

- Current authenticated identity.
- Session initialization.
- Session state representation.
- Session refresh.
- Session invalidation.
- Shared authentication state access.
- Session-related backend operations.

Session infrastructure must remain independent of authentication page presentation.

It must not import application routing or individual feature implementations.

The application composition layer connects session infrastructure to protected navigation.

### 8.3. Shared UI Components

`shared/ui` contains reusable interface components that do not represent specific business functionalities.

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

Components should be introduced according to actual implementation needs.

Shared UI components must not directly retrieve feature-specific backend data.

They should receive the information and behavior required through explicit component properties.

The existing layout-specific `SkipLink` component does not require the immediate creation of a general-purpose shared UI directory.

Its location may be reviewed when the shared UI foundation is implemented.

### 8.4. Shared Styles

`shared/styles` contains application-wide styling infrastructure.

Responsibilities may include:

- Global styles.
- CSS reset or normalization rules.
- Design tokens.
- Theme definitions.
- Shared typography.
- Common accessibility-related styles.

Feature-specific styles should remain close to the corresponding feature or component.

CSS Modules provide component-scoped styling and are already used by the Application Shell.

The current global stylesheet remains in `src/index.css`.

Shared design tokens and theme infrastructure will be introduced through `feature/design-tokens`.

The visual conventions are defined in the [Design System](./DESIGN_SYSTEM.md).

### 8.5. Shared Hooks

`shared/hooks` contains reusable React Hooks with feature-independent responsibilities.

Hooks should not be moved into shared infrastructure solely because they might become reusable in the future.

A hook used exclusively by one feature should remain within that feature unless it represents a clearly shared architectural responsibility.

The current navigation focus behavior remains within `AppRouter`.

No separate global navigation hook is required by the current implementation.

### 8.6. Shared Types

`shared/types` contains types that genuinely represent shared application contracts or infrastructure.

Examples may include:

- Common pagination structures.
- Common API error representations.
- Shared infrastructure types.
- Cross-feature domain values when justified.

Feature-specific request and response types should remain within their corresponding features.

The shared types directory must not become a centralized collection of every application type.

Component-specific properties and temporary route representation types should remain colocated with their corresponding implementation.

### 8.7. Shared Utilities

`shared/utils` contains feature-independent utility functions.

Utilities should be small, explicit, and testable.

Feature-specific transformations and business-related presentation logic should remain within the appropriate feature boundary.

Utilities should only be introduced when they provide a meaningful implementation responsibility.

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

| Source     | Target                 | Rule                                                |
| ---------- | ---------------------- | --------------------------------------------------- |
| `app`      | `features`             | Allowed                                             |
| `app`      | `shared`               | Allowed                                             |
| `features` | `shared`               | Allowed                                             |
| Feature    | Its own implementation | Allowed                                             |
| Feature    | Another feature        | Allowed only through justified public capabilities. |
| `features` | `app`                  | Not allowed                                         |
| `shared`   | `features`             | Not allowed                                         |
| `shared`   | `app`                  | Not allowed                                         |

Dependency direction should remain understandable and consistent.

The current Application Shell has not introduced feature-to-feature dependencies.

Its internal dependencies follow the application composition structure.

### 9.2. Feature-to-Feature Dependencies

Features may need to compose capabilities from other features.

Examples include:

- Public work details composing a library membership action.
- Public work details composing a reading resumption action.
- Public work details composing a work reporting action.
- Creator Studio reusing reader presentation for draft preview.

These dependencies must be intentional.

A feature must not access another feature's private API implementation, internal state, or unrelated components.

Dependencies should target explicitly exposed capabilities.

### 9.3. Public Feature Boundaries

A feature may expose selected components, types, hooks, or functions through an `index.ts` file.

Example:

```text
features/
└── library/
    ├── components/
    ├── api/
    ├── hooks/
    └── index.ts
```

The public entry point should expose only capabilities intended for external use.

It must not automatically re-export every internal feature implementation.

A public entry point is not required until a feature needs to expose a meaningful capability.

Internal feature imports should not unnecessarily pass through the feature's own public entry point.

### 9.4. Circular Dependencies

Circular dependencies must be avoided.

If two features require each other's internal implementation, their responsibilities should be reviewed.

Possible resolutions include:

- Moving genuinely shared responsibilities into `shared`.
- Composing both capabilities within the `app` area.
- Exposing a smaller public feature capability.
- Redesigning the dependency direction.
- Passing information and behavior through component properties.

Shared infrastructure must not be used merely to conceal an architectural dependency problem.

### 9.5. Architectural Enforcement

The initial architecture is enforced through:

- Clear directory ownership.
- Explicit import conventions.
- Code review.
- Pull request review.
- Architectural documentation.

The existing ESLint and TypeScript validation infrastructure provides general code quality and type validation.

The current project does not have a dedicated automated feature-boundary enforcement mechanism.

Additional automated dependency-boundary enforcement may be introduced if the application grows sufficiently complex.

The current MVP does not require a dedicated architecture enforcement framework.

## 10. Component Architecture

### 10.1. Route-Level Components

Route-level components represent primary application screens.

Their responsibilities may include:

- Reading route parameters.
- Reading URL search parameters.
- Coordinating feature data retrieval.
- Composing relevant interface components.
- Handling screen-level states.
- Coordinating screen-specific user actions.

Route-level components should not accumulate unrelated responsibilities.

Complex behavior may be extracted into feature-specific hooks, components, or utilities when justified.

The current route-level representations remain temporary.

They will be replaced by feature-specific page components as corresponding functionality is introduced.

### 10.2. Feature Components

Feature components represent a specific functional capability or presentation responsibility.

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

Feature components may depend on relevant feature types and feature-specific hooks.

They should remain within the corresponding feature unless an intentional public boundary is required.

### 10.3. Presentation and Orchestration

Where appropriate, separate presentation from asynchronous operation orchestration.

Presentation components should receive the data and actions required to render their interface.

Orchestration may reside in:

- Route-level components.
- Feature-specific hooks.
- Feature API operations.
- Appropriate feature-level coordinating components.

A strict container/presentational component split is not required for every component.

The separation should be driven by actual complexity, reuse, or testability requirements.

Shared application layouts should remain independent of feature-specific orchestration.

### 10.4. Component Properties

Component properties should be explicitly typed.

Prefer passing the information required by the component rather than unrelated application state.

Avoid unnecessary propagation of large objects through multiple component levels.

Callbacks should describe meaningful interactions rather than expose unrelated internal state mutation.

The current Management Layout section property is an example of an explicit and narrowly scoped component interface.

It represents the management presentation context without requiring the layout to infer application permissions.

### 10.5. Component Reuse

Reuse should be introduced when components share meaningful behavior or responsibilities.

Similar appearance alone does not necessarily justify a shared abstraction.

A reusable component should have:

- A clear purpose.
- A reasonably small public interface.
- Predictable behavior.
- Appropriate accessibility.
- Relevant automated tests.

Avoid constructing universal components that attempt to support every possible future use case.

The current Application Shell reuses the Management Layout across creator and administrative contexts.

It also reuses the SkipLink component across layouts containing repeated navigation.

These abstractions correspond to existing implementation needs.

## 11. State Management

### 11.1. Local State

React local state is the default state management mechanism.

It is suitable for:

- Form inputs.
- Selected items.
- Dialog visibility.
- Temporary interaction state.
- Loading and error state.
- Component-specific presentation preferences.

State should remain as close as possible to its owning responsibility.

The current Application Shell does not require a general-purpose application state store.

### 11.2. Shared State

React Context may be used for state that genuinely needs to be accessed across application areas.

Initial shared state candidates include:

- Authentication session.
- Theme preference.

Context must not become a centralized store for all backend resources.

No application-level Context provider has been introduced by the current Application Shell implementation.

### 11.3. URL State

Shareable navigation state should be represented through the URL when appropriate.

Public discovery will use URL search parameters for:

- Title search.
- Genre filter.
- Current result page.

Resource identifiers are represented through route parameters.

URL state supports:

- Browser navigation history.
- Page refresh.
- Direct navigation.
- Shareable discovery locations.
- Navigation continuity.

The application should avoid maintaining unnecessary independent copies of URL-controlled state.

The current Application Shell establishes route matching and navigation infrastructure.

Feature-specific discovery search parameter handling remains planned.

The application-wide focus policy preserves focus when only URL search parameters change.

### 11.4. Derived State

Values that can be calculated from existing state should generally be derived rather than independently stored.

Examples include:

- Whether a form has required input.
- Whether previous or next page navigation is available.
- Whether the current reading position is the final page.
- Whether a management section matches the current route.

Derived state should remain consistent with its authoritative source.

The current Management Layout derives the Studio section highlight from the router match rather than maintaining separate navigation state.

### 11.5. Backend State

The backend remains the authoritative source for persisted business information.

Frontend representations of backend state should be updated after relevant successful operations.

Avoid maintaining multiple independent copies of the same resource state when doing so creates unnecessary synchronization problems.

The current Application Shell does not retrieve or maintain backend resource state.

### 11.6. Asynchronous State

Data retrieval and mutation operations should explicitly represent relevant states.

Common states include:

- Initial.
- Loading.
- Success.
- Error.

Empty collections and unavailable resources should be represented according to their specific meaning.

Mutations should prevent uncontrolled duplicate submissions.

Stale responses must not overwrite more recent user selections or resource information.

These asynchronous resource responsibilities will be introduced through HTTP integration and functional feature implementation.

### 11.7. External State Management

Redux, Zustand, and TanStack Query are not required for the initial MVP.

The initial implementation relies on:

- React local state.
- React Context where justified.
- URL state.
- Feature-specific hooks.
- Shared HTTP infrastructure.

External state management libraries may be reconsidered when actual application complexity justifies them.

### 11.8. Non-Rendering References

React refs may be used to retain values that do not independently require component rendering.

The current Application Shell uses a ref to retain the previous pathname for navigation focus management.

This value is not part of user-facing presentation state.

References should not replace state when a value affects rendered output.

## 12. HTTP Communication Architecture

The HTTP communication architecture remains planned for M03 and subsequent feature implementation.

### 12.1. Communication Flow

HTTP communication follows a feature-oriented structure.

```mermaid
flowchart TD
    Screen["Screen or Feature Component"]
    Orchestration["Feature Orchestration"]
    Operation["Feature API Operation"]
    Client["Shared HTTP Client"]
    Backend["Metopa REST API"]

    Screen --> Orchestration
    Orchestration --> Operation
    Operation --> Client
    Client <--> Backend
```

A feature-specific hook is not mandatory for every HTTP operation.

Simple feature components may directly coordinate a feature API operation when appropriate.

### 12.2. Shared HTTP Client

The shared HTTP client will use the native Fetch API.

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

The shared client must not contain feature-specific business decisions.

For example, it must not independently determine whether a work can be deleted or whether an installment can be published.

### 12.3. Feature API Operations

Feature API operations represent specific backend interactions.

They should define:

- The required endpoint.
- The HTTP method.
- Request parameters.
- Request body when applicable.
- Expected response representation.
- Feature-specific handling when necessary.

API operations should remain independently testable.

Their interfaces should communicate the intended operation rather than expose unnecessary transport implementation details.

### 12.4. Request and Response Types

Backend contracts should be represented using TypeScript types.

Feature-specific request and response types belong to their corresponding features.

Separate API transport types from presentation models when a meaningful transformation is required.

Do not introduce duplicate types or mapping layers when the backend response already satisfies the frontend's needs.

TypeScript types do not guarantee that runtime responses match their declared structure.

Runtime validation should be introduced where justified.

Exact backend contracts must be verified before implementing dependent frontend behavior.

### 12.5. Request Cancellation

Data retrieval operations should support cancellation where appropriate.

This is especially relevant for:

- Rapidly changing search criteria.
- Genre filter changes.
- Pagination changes.
- Route transitions.
- Resource selection changes.
- Component unmounting.

The frontend must also prevent stale request responses from replacing newer results.

### 12.6. Mutation Handling

Mutation operations should use explicit user intent.

The frontend should:

- Prevent accidental duplicate submissions.
- Communicate operation progress.
- Handle backend validation failures.
- Refresh authoritative resource state when appropriate.
- Communicate success only when the operation has been confirmed.

Failed or ambiguous mutations must not be automatically repeated without considering their consequences.

The API contract determines whether a particular operation is safely repeatable.

### 12.7. Error Representation

The shared HTTP infrastructure should provide a consistent representation of transport and HTTP failures.

Feature components remain responsible for presenting errors in their specific interaction context.

A failure during public discovery may require a different user response than a failure during installment publication.

Internal backend exception information must not be exposed directly to users.

Detailed HTTP contracts and status handling are defined in the [API Integration](./API_INTEGRATION.md) document.

## 13. Authentication Session Architecture

Authentication session infrastructure remains planned.

The current Application Shell does not initialize an authenticated session.

### 13.1. Session Ownership

The backend owns the authentication session.

The browser manages session cookies according to the backend and browser security configuration.

The frontend represents the current authentication state for user interface and navigation purposes.

It does not independently authenticate users or generate trusted authorization information.

### 13.2. Session State Model

The frontend session should distinguish at least the following states:

| State           | Meaning                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| Checking        | Current authentication state is being determined.                       |
| Authenticated   | A valid authenticated identity has been retrieved.                      |
| Unauthenticated | No valid authenticated session is available.                            |
| Error           | Session state could not be determined because of an unexpected failure. |

An unexpected network or server error must not automatically be interpreted as an unauthenticated session.

The checking state prevents premature rendering of protected content.

### 13.3. Session Initialization

Application initialization should retrieve the current authenticated identity when required.

The session provider makes the resulting state available to application composition and features.

Public application areas must remain usable when authentication is not required.

A session initialization failure should not unnecessarily prevent public discovery or reading.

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

CSRF information must be refreshed when required by the backend authentication lifecycle.

The diagram represents the architectural interaction rather than the complete HTTP contract.

### 13.5. Logout

Logout must invoke the appropriate backend authentication operation.

After confirmed logout:

- Clear the frontend authenticated identity.
- Clear session-dependent state where necessary.
- Prevent continued access to protected interfaces.
- Return to an appropriate accessible location.

A failed or ambiguous logout operation should not be presented as successfully completed without appropriate confirmation.

### 13.6. Expired Sessions

The application should handle expired sessions consistently.

Protected operations may require renewed authentication.

Public discovery and reading should remain available.

A session expiration must not automatically replay previously requested mutations after reauthentication.

### 13.7. CSRF Handling

The shared HTTP and session infrastructure must coordinate CSRF information according to the backend contract.

CSRF handling should remain centralized where appropriate.

The session infrastructure and HTTP client must not create circular dependencies.

Transport-level CSRF behavior should remain independent of application route configuration.

The exact endpoint sequence and token lifecycle are defined in the [API Integration](./API_INTEGRATION.md) document.

### 13.8. Sensitive Information

The frontend must not persist:

- User passwords.
- Session identifiers.
- Authentication credentials.
- Backend secrets.

Authentication information must not be duplicated into local storage.

Non-sensitive presentation preferences may use browser storage.

## 14. Route Access Architecture

The current application establishes route definitions and layout selection.

The access architecture described in this section defines the intended behavior when authentication and authorization infrastructure are introduced.

### 14.1. Public Routes

Public routes support discovery, work details, and published reading without authentication.

Public route rendering must not depend unnecessarily on successful authentication initialization.

Public reading remains available to unauthenticated visitors.

### 14.2. Authenticated Routes

Authenticated routes require a valid session.

Examples include:

- Personal library.
- Creator Studio.
- Work creation.

When authentication is required, the application may redirect the user to login.

The intended internal destination should be preserved when appropriate.

### 14.3. Owner-Restricted Resources

Creator management routes require resource ownership.

The frontend must retrieve owned resources through the appropriate protected backend endpoints.

Ownership must not be inferred solely from URL parameters or frontend state.

The backend determines whether access and requested mutations are permitted.

### 14.4. Administrative Routes

Administrative routes require backend-confirmed administrative authorization.

An authenticated session alone is not sufficient to grant administrative access.

The frontend may use authorization information returned by the backend to control navigation and presentation.

Administrative capabilities must not be inferred from usernames, email addresses, or client-side flags.

The exact identity and authorization representation must follow the available backend contract.

The Management Layout section property does not represent administrative authorization.

### 14.5. Access Handling Responsibilities

Application composition is responsible for route-level access handling.

Features remain responsible for contextual resource access and operation failures.

A route guard improves navigation behavior.

It does not replace backend authentication, authorization, or ownership validation.

Shared layouts should not become the primary implementation boundary for feature-specific authorization.

### 14.6. Safe Navigation Continuity

Authentication return destinations must be validated as internal application locations.

The frontend must avoid open redirect behavior.

Previously requested mutations must require appropriate renewed user intent.

Authentication-related navigation must preserve meaningful user context without automatically repeating consequential operations.

### 14.7. Current Access Implementation Boundary

The Application Shell currently defines public, guest-oriented, authenticated, owner-restricted, and administrative route representations.

The access classification describes their intended functional responsibility.

Frontend authentication guards and authorization checks have not yet been implemented.

The current private and administrative route representations contain placeholders only.

Direct access to these placeholders does not expose private resources or protected operations.

The following responsibilities remain assigned to M03:

- Session initialization.
- Authentication state representation.
- Authentication-required navigation.
- Session-aware general navigation.
- Safe authentication return destinations.
- Appropriate access-denied feedback.
- Administrative access handling based on verified backend information.

Owner-restricted resource access will also be validated during the corresponding Studio and creator preview implementation milestones.

No protected functional page should rely solely on the existence of its route or layout.

## 15. Reader Architecture

The reader is a central capability of Metopa.

Its architecture must support multiple presentation modes while maintaining a consistent reading experience.

The Application Shell currently provides the structural Reader Layout.

Functional reader presentation, resource retrieval, navigation, and progress behavior remain planned.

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

These responsibilities should not be unnecessarily combined into a single large component.

### 15.2. Reader Composition

The planned conceptual component structure includes:

- `Reader`.
- `PagedReader`.
- `ContinuousReader`.
- Reader controls.
- Reader navigation logic.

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

The Reader Layout is already established.

The remaining components represent planned functional responsibilities.

Their exact implementation may evolve while preserving the architectural separation.

### 15.3. Reader Coordinator

The `Reader` component coordinates the presentation of available page content.

Its responsibilities may include:

- Selecting the appropriate presentation mode.
- Receiving ordered page information.
- Coordinating the current position.
- Connecting reader controls.
- Applying the configured reading direction.
- Exposing meaningful reading position changes.

It should not independently determine whether the user is authorized to access a resource.

### 15.4. Paged Reader

`PagedReader` represents page-oriented reading.

Responsibilities may include:

- Displaying the active page or supported page arrangement.
- Navigating between available page positions.
- Respecting configured reading direction.
- Handling page loading and failure states.
- Supporting accessible navigation controls.

The initial implementation should follow the presentation capabilities supported by the backend and approved MVP requirements.

### 15.5. Continuous Reader

`ContinuousReader` represents continuous reading presentation.

Responsibilities may include:

- Displaying ordered pages in a continuous layout.
- Loading visual content progressively.
- Determining the current reading position.
- Preserving artwork proportions.
- Supporting appropriate reader navigation.

Continuous reading should avoid unnecessary resource loading where practical.

The current Reader Layout uses a minimum viewport height rather than a fixed viewport height, allowing future content to grow vertically.

### 15.6. Reader Navigation

Navigation logic should remain independently testable when possible.

Relevant responsibilities include:

- Valid page positions.
- Previous and next page behavior.
- Reading direction.
- First and last page boundaries.
- Adjacent installment availability.

Pure functions should be preferred for logic that does not require React state or browser APIs.

Reader-specific navigation and position restoration must be coordinated with the established application-wide navigation focus policy.

### 15.7. Public Reading

Public reading retrieves published installment information and public page content.

Public reading does not require authentication.

When a valid authenticated session exists, the reading context may coordinate progress retrieval and persistence.

Reading progress failures should not unnecessarily prevent publicly available reading content from being displayed.

### 15.8. Creator Preview

Creator preview retrieves owner-restricted installment and page information.

The preview context belongs to the Studio workflow.

It may reuse public reader presentation components through an intentional reader feature boundary.

The preview must:

- Use protected content access.
- Respect resource ownership.
- Clearly identify its preview context.
- Provide navigation back to the installment editor.
- Avoid personal reading progress mutations.

Public and private resource retrieval must not be interchangeable solely because presentation components are shared.

The current preview route uses the Reader Layout but does not yet retrieve protected content.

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

The common reader presentation receives the content and behavior appropriate to the current context.

Creator preview must not depend on progress persistence.

The shared Reader Layout does not change the separation between public and protected resource retrieval.

### 15.10. Reading Progress

Reading progress is managed within the reader feature but remains separate from core page presentation.

Progress persistence should:

- Apply only to authenticated public reading.
- Represent the meaningful current reading position.
- Avoid excessive duplicate requests.
- Avoid uncontrolled concurrent updates.
- Preserve the latest meaningful position.
- Handle unsuccessful updates appropriately.

The implementation should coordinate progress mutations to prevent older requests from overwriting newer reading positions.

Exact update timing and request coordination will be refined during implementation.

### 15.11. Image Loading

The reader should retrieve artwork directly through appropriate content endpoints.

The frontend should avoid unnecessarily storing all image data in application state.

Image loading may include:

- Progressive loading.
- Lazy loading where appropriate.
- Selective preloading of adjacent content.
- Contextual failure handling.

Artwork proportions and colors must be preserved.

The dedicated reading environment must not apply visual transformations to artwork solely to match the surrounding application theme.

## 16. Creator Studio Architecture

Creator Studio functionality remains planned.

The current Management Layout provides the structural foundation for creator-facing management pages.

### 16.1. Resource Hierarchy

Creator Studio manages the following conceptual resource hierarchy:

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

The hierarchy represents creator interaction responsibilities.

The backend remains authoritative for resource relationships and ownership.

### 16.2. Work Forms

Work creation and editing should reuse form components where their responsibilities overlap.

The form should represent:

- Required metadata.
- Supported work type.
- Reading direction.
- Presentation mode.
- Selected genres.
- Validation feedback.

Creation and editing contexts may have different API operations.

Reusable form presentation must not obscure those operation differences.

### 16.3. Cover Management

Cover management should remain a distinct responsibility within work management.

It coordinates:

- File selection.
- Local preview when appropriate.
- Upload.
- Replacement.
- Removal.
- Operation feedback.

Cover state must be synchronized with the backend following relevant mutations.

### 16.4. Installment Management

Installment management coordinates draft creation, metadata editing, page management, preview, and publication.

Draft and published installment states must remain distinguishable.

The frontend should present only operations appropriate to the available backend state.

The backend validates every requested operation.

### 16.5. Page Upload and Organization

Page management should separate:

- File selection.
- Upload coordination.
- Existing page presentation.
- Page ordering.
- Page removal.
- Operation status.

The initial upload implementation may coordinate multiple selected files through sequential backend requests.

Successful uploads must remain preserved if a later upload fails.

Page reordering must reflect the authoritative backend page order.

The implementation must not require drag-and-drop as the only available reordering mechanism.

### 16.6. Publication

Publication is an explicit user operation.

It must:

- Identify the affected installment.
- Present relevant confirmation.
- Prevent uncontrolled duplicate submissions.
- Submit the publication request.
- Handle backend validation.
- Refresh the resulting publication state.

The frontend must not independently assume that an installment has become publicly available before the backend confirms the relevant state.

### 16.7. Destructive Operations

Destructive operations must require appropriate explicit confirmation.

Examples include:

- Work deletion.
- Draft installment deletion.
- Draft page removal.
- Cover removal.

Work deletion must respect the backend rule that the work has no installments.

Frontend controls may reflect known resource constraints but cannot replace backend validation.

## 17. Moderation Architecture

Moderation functionality remains planned.

The Application Shell establishes the administrative moderation route and its management presentation context.

### 17.1. Work Reporting

Work reporting is exposed through the public work details interaction context.

The moderation feature owns:

- Report form presentation.
- Report input validation.
- Report submission.
- Reporting feedback.

Submitting a report requires authentication.

Report submission must not independently restrict a work.

### 17.2. Administrative Moderation

Administrative moderation is composed within the administrative route context.

The moderation feature owns:

- Report collection retrieval.
- Selected report representation.
- Contextual report details.
- Review initiation.
- Report resolution.
- Work restoration.

The report details panel should initially use the report information available through the backend administrative report collection contract.

A dedicated report detail endpoint must not be assumed.

Administrative content must only be retrieved after the corresponding access requirements have been satisfied.

### 17.3. Moderation State

The frontend represents the report and moderation states returned by the backend.

Available administrative actions must follow backend-defined state transitions.

The frontend must not independently construct a competing moderation state machine.

Presentation logic may determine which controls are appropriate for the known state.

The backend remains responsible for validating and applying every moderation action.

### 17.4. Restoration

Work restoration remains associated with the eligible moderation report.

A general-purpose administrative work management feature is outside the approved MVP scope.

Restoration does not independently guarantee public visibility when other publication requirements are not satisfied.

## 18. Form Architecture

Forms should use native HTML semantics and React state where appropriate.

The initial MVP does not require an external form management library.

### 18.1. Form Responsibilities

A form should coordinate:

- Input values.
- Relevant input constraints.
- Validation feedback.
- Submission state.
- Submission action.
- Success and failure handling.

### 18.2. Validation

Frontend validation improves usability by identifying invalid input before submission.

Backend validation remains authoritative.

Frontend constraints must align with supported backend values and limits.

Backend field-level errors should be associated with relevant form controls when possible.

### 18.3. Form Reuse

Forms may be shared between create and edit contexts when their field responsibilities overlap.

Operation-specific behavior should remain explicit.

Avoid introducing a universal form generator for the initial MVP.

### 18.4. Submission Behavior

Forms must avoid uncontrolled duplicate submissions.

Valid user input should be preserved when recoverable failures occur.

Success feedback must follow confirmed operation completion.

Form-specific focus management and validation feedback should remain independent of the general pathname-based navigation focus policy where appropriate.

## 19. Styling Architecture

The frontend uses native CSS and CSS Modules.

CSS Custom Properties are the selected mechanism for future shared design tokens and theme values.

The current Application Shell establishes component-scoped styling and provisional global styles.

### 19.1. Global Styles

Global styles should remain limited to application-wide concerns.

Examples include:

- Base typography.
- Box sizing.
- Document-level styles.
- Shared design tokens.
- Theme definitions.
- Common accessibility rules.

The current global stylesheet is maintained in:

`src/index.css`

It establishes the initial application-wide styling foundation.

The global stylesheet will be reviewed when design tokens and shared theme infrastructure are introduced.

### 19.2. Component Styles

Component-specific styles use CSS Modules where appropriate.

The current implementation includes:

- `MainLayout.module.css`.
- `ManagementLayout.module.css`.
- `ReaderLayout.module.css`.
- `SkipLink.module.css`.

CSS Modules provide component-scoped class names through the existing Vite integration.

No additional runtime styling dependency is required.

Styles should remain close to the component that owns their responsibility.

Example of a future feature component:

```text
WorkCard.tsx
WorkCard.module.css
WorkCard.test.tsx
```

Component-specific styles should not unnecessarily depend on unrelated component internals.

### 19.3. Design Tokens

Shared design values will be represented through CSS Custom Properties.

Components should use semantic design tokens instead of unnecessarily duplicating literal colors, spacing values, and other shared presentation values.

The current Application Shell contains provisional visual values.

These values will be reviewed during `feature/design-tokens`.

The design token implementation should preserve existing layout responsibilities and accessible navigation behavior.

The introduction of design tokens should not require changes to functional feature boundaries.

### 19.4. Theme Management

Theme management is a shared presentation responsibility.

The planned application theme infrastructure supports:

- Light theme.
- Dark theme.
- System theme preference.
- Explicit user theme selection.
- Persistence of non-sensitive theme preferences.

The initial theme should respect the system preference unless an explicit user preference has been established.

Non-sensitive theme preferences may be persisted using browser storage.

The current Application Shell uses initial browser-compatible color scheme behavior but does not provide explicit theme management or persisted user theme selection.

The Reader Layout currently establishes a dedicated dark presentation.

This presentation must remain independent of visual transformations to artwork.

A shared theme provider will be introduced only when the corresponding lifecycle and state responsibilities justify it.

Detailed visual rules are maintained in the [Design System](./DESIGN_SYSTEM.md).

### 19.5. Responsive Layout Architecture

Responsive behavior should be implemented through native CSS where practical.

The current Application Shell uses:

- Flexbox.
- Flexible navigation wrapping.
- CSS Grid.
- Responsive media queries.
- Minimum viewport height values.
- Flexible content columns.

The Main Layout uses flexible header and navigation organization.

The Reader Layout allows content to grow vertically.

The Management Layout uses a mobile-first workspace structure.

Its current provisional dimensions include:

| Property                        | Value   |
| ------------------------------- | ------- |
| Desktop layout breakpoint       | `48rem` |
| Desktop navigation column width | `14rem` |

On smaller viewports, the Management Layout uses a content-sized navigation row followed by a flexible main content row.

On larger viewports, the layout uses a navigation column and a flexible content column.

The current breakpoint, spacing, and visual values are implementation foundations rather than final design system constraints.

The application should avoid introducing JavaScript-based viewport state when native CSS can correctly handle the corresponding presentation behavior.

### 19.6. Accessibility-Related Styles

Accessibility-related styling should preserve:

- Visible keyboard focus.
- Accessible skip link behavior.
- Understandable current-page presentation.
- Understandable active-section presentation.
- Responsive content accessibility.

The current skip link uses system color values for its visible focused state.

It remains keyboard-accessible when visually concealed.

The current Application Shell does not establish a complete shared focus styling system.

Consistent focus indicators and theme-specific contrast values will be refined during the remaining visual foundation implementation.

Detailed accessibility requirements and visual values belong to the Design System.

## 20. Interface States and Error Handling

### 20.1. Shared State Presentation

Reusable UI components may represent:

- Loading.
- Empty collections.
- Request failures.
- Unavailable content.
- Confirmation.
- Access-related feedback.

Shared state presentation must remain independent of feature-specific business behavior.

These general-purpose interface components remain planned for the shared UI foundation and subsequent feature implementation.

### 20.2. Contextual Error Handling

Features should determine the appropriate response to failures within their responsibility.

Examples include:

- Retry a failed discovery request.
- Preserve form input after a failed submission.
- Identify a failed page upload.
- Continue public reading after a progress persistence failure.
- Prevent unauthorized administrative access.

A shared error representation should not remove the contextual responsibility of the corresponding feature.

### 20.3. Unexpected Rendering Errors

Application-level error handling may be introduced to prevent unexpected rendering failures from unnecessarily affecting the entire interface.

React error boundaries may be used when justified by application responsibilities.

They do not replace explicit asynchronous request error handling.

The current Application Shell does not introduce a dedicated application-wide error boundary.

The unknown route fallback is not a substitute for rendering error handling.

### 20.4. Logging

Development diagnostics may assist debugging.

Passwords, session identifiers, CSRF tokens, private user information, and sensitive backend responses must not be unnecessarily logged.

The MVP does not require an external paid frontend monitoring service.

### 20.5. Unknown Routes and Resource Errors

The current Application Shell provides a client-side unknown route fallback.

This fallback establishes recovery navigation when no application route matches the requested location.

Future features must distinguish unknown routes from resource-specific failures.

A matching work details route may still refer to:

- A missing work.
- An unpublished work.
- A restricted work.
- An inaccessible private resource.
- A failed backend request.

The corresponding interface behavior must follow the backend response and feature context.

A generic route fallback should not replace meaningful contextual error handling.

## 21. Testing Architecture

The frontend supports automated unit, component, and routing integration testing through Vitest and React Testing Library.

The current testing infrastructure uses jsdom and V8 coverage reporting.

### 21.1. Colocated Tests

Tests should remain close to the corresponding source files.

The current Application Shell follows this convention:

```text
src/
└── app/
    ├── layouts/
    │   ├── MainLayout.tsx
    │   ├── MainLayout.module.css
    │   ├── MainLayout.test.tsx
    │   ├── ManagementLayout.tsx
    │   ├── ManagementLayout.module.css
    │   ├── ManagementLayout.test.tsx
    │   ├── ReaderLayout.tsx
    │   ├── ReaderLayout.module.css
    │   └── ReaderLayout.test.tsx
    ├── router/
    │   ├── AppRouter.tsx
    │   └── AppRouter.test.tsx
    ├── App.tsx
    └── App.test.tsx
```

The SkipLink behavior is exercised through routing integration tests.

A separate test file is not required solely because the component has its own source file.

A future feature may organize tests as follows:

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

Test files use the established `.test.ts` and `.test.tsx` naming conventions.

The configured test discovery also supports `.spec.ts` and `.spec.tsx` files.

### 21.2. Shared Test Initialization

Shared test initialization remains in:

`src/test/setup.ts`

Its responsibilities currently include:

- DOM-specific assertions.
- Component cleanup after each test.

Additional shared testing utilities should only be introduced when repeated test requirements justify them.

The current layout and router tests retain small local rendering helpers.

These helpers do not require a centralized testing utility abstraction.

### 21.3. Unit Testing

Unit tests should prioritize independently testable logic.

Examples include:

- Reader navigation.
- Page ordering transformations.
- URL parameter handling.
- Form validation.
- HTTP error normalization.
- Request construction.

Pure logic should remain independently testable when its responsibilities do not require React rendering or browser APIs.

### 21.4. Component Testing

Component tests should prioritize observable behavior.

Relevant concerns include:

- Semantic rendering.
- Accessible interface controls.
- User interactions.
- Loading and error states.
- Validation feedback.
- Navigation actions.
- Operation confirmation.

Tests should avoid unnecessary coupling to internal React implementation details.

The current Application Shell component tests verify the behavior of the application composition and three shared layouts.

### 21.5. API Integration Testing

Feature API operations and shared HTTP behavior should be tested using controlled request and response scenarios.

The initial implementation may mock Fetch directly.

An additional request interception library may be considered if testing complexity justifies it.

API integration testing will be introduced alongside the corresponding HTTP infrastructure and functional features.

### 21.6. End-to-End Testing

Browser-based end-to-end testing will be introduced using Playwright.

E2E tests should remain separate from colocated unit and component tests.

A dedicated end-to-end test structure will be introduced when the E2E infrastructure is implemented.

E2E tests will validate relevant interactions using the actual frontend and backend.

The current Application Shell tests do not replace browser-based integration validation.

### 21.7. Routing Integration Testing

The separation between `App` and `AppRouter` enables independent routing integration tests.

Production composition uses `BrowserRouter`.

Focused routing and layout tests use `MemoryRouter`.

This allows tests to control the initial location without depending on the actual browser history.

The current routing test architecture follows this relationship:

```mermaid
flowchart TD
    Test["Routing Integration Test"]
    MemoryRouter["MemoryRouter"]
    AppRouter["AppRouter"]
    Layout["Matched Layout"]
    Content["Matched Route Content"]

    Test --> MemoryRouter
    MemoryRouter --> AppRouter
    AppRouter --> Layout
    Layout --> Content
```

The `App` component already composes a browser router.

Tests that render `App` should not unnecessarily introduce another router around it.

Tests that render `AppRouter` directly must provide an appropriate router context.

The current tests validate:

- All thirteen planned MVP URL patterns.
- Correct layout selection.
- Dynamic and static route matching.
- Unknown route handling.
- Shared navigation.
- Contextual management navigation.
- Navigation between layouts.
- Current-page semantics.
- Route-specific document titles.
- Main content focus management.
- Focus preservation during search parameter changes.
- Keyboard activation of skip links.
- Recovery navigation from unknown routes.

Parameterized tests are used where several routes share the same structural expectations.

### 21.8. Accessibility-Related Testing

The current Application Shell tests exercise accessibility-related structural and interaction behavior.

Relevant assertions include:

- Semantic content regions.
- Accessible navigation labels.
- Main content identifiers.
- Programmatically focusable main content.
- Current-page navigation semantics.
- Keyboard-accessible skip links.
- Focus transfer during route changes.
- Focus preservation during search parameter changes.

The tests use Testing Library's semantic queries, DOM assertions, and user interaction utilities.

These tests establish selected behavioral guarantees.

They do not independently validate:

- Actual visual focus indicators.
- Complete keyboard accessibility.
- Actual browser layout and responsive behavior.
- Complete screen reader compatibility.
- Theme-specific contrast.
- Complete WCAG conformance.

Manual browser validation and future browser-based automated tests complement these checks.

### 21.9. Current Application Shell Validation

The current locally validated Application Shell test suite consists of five test files and 33 passing automated tests.

The corresponding source reference is commit `343c68e`.

The integrated local validation and coverage-enabled test execution completed successfully.

Detailed test distribution, coverage measurements, validation commands, and known coverage limitations are maintained in the [Testing Strategy](./TESTING.md).

The remaining uncovered application entry point and conditional branch do not require artificial tests solely to increase coverage percentages.

The current test isolation configuration remains unchanged.

The Application Shell validation does not establish completed backend integration, functional feature behavior, or full accessibility conformance.

Remote validation and protected integration of the development branch remain pending.

## 22. Security Boundaries

The frontend must respect the following security principles:

- Backend authorization is authoritative.
- Frontend route protection is not an authorization boundary.
- Resource identifiers do not establish ownership.
- Session cookies remain browser-managed.
- CSRF protection follows the backend contract.
- Authentication credentials must not be persisted in browser storage.
- Client-side environment variables are public.
- External data must be treated as untrusted.
- User-generated content must be rendered safely.
- Administrative data must only be retrieved within authorized contexts.

React's normal escaped text rendering should be preferred for user-generated textual content.

Unsafe HTML rendering should not be introduced without a clearly justified requirement and appropriate sanitization.

Frontend architecture cannot independently guarantee the security of the complete system.

Deployment configuration and backend security controls remain essential.

### 22.1. Application Shell Security Boundary

The current Application Shell contains route representations for future protected functionalities.

These routes do not currently implement authentication or authorization guards.

They also do not retrieve private backend resources or execute protected business operations.

The existence of an administrative route or management layout section does not establish administrative access.

Protected functional capabilities must not be introduced without the corresponding authentication and authorization integration.

The current frontend navigation structure must never be interpreted as a replacement for backend security controls.

### 22.2. Dependency Security

Production dependencies should be introduced only when justified by implementation requirements.

Dependency versions and resolutions must remain reproducible through the committed dependency lockfile.

The Application Shell introduced React Router as its only additional direct production dependency.

The latest npm audit performed during the branch implementation reported zero known vulnerabilities.

No subsequent dependency changes were introduced during the accessibility implementation.

A successful dependency audit does not independently establish application security.

Dependency security, backend authorization, safe resource access, and production configuration remain distinct responsibilities.

## 23. Performance Principles

The architecture prioritizes practical performance rather than speculative optimization.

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
- Virtualization for sufficiently large collections.

These techniques should be introduced when application behavior or measurements justify them.

React memoization must not be applied indiscriminately.

### 23.1. Current Application Shell Performance Context

The current Application Shell uses eagerly imported layout components and declarative route definitions.

Route-level lazy loading has not been introduced.

The implemented navigation and placeholder components do not justify additional route-loading infrastructure at this stage.

The locally recorded production build provides an initial bundle reference for subsequent implementation.

The Application Shell implementation resulted in:

- 102 transformed production modules.
- A JavaScript bundle of 262.12 kB.
- A gzip-compressed JavaScript bundle of 82.97 kB.
- A CSS bundle of 2.10 kB.
- A gzip-compressed CSS bundle of 0.79 kB.

These measurements correspond to the validated code reference `343c68e`.

They are historical implementation measurements rather than mandatory performance budgets.

The project should evaluate bundle growth as actual feature implementations and additional dependencies are introduced.

### 23.2. Rendering and State Efficiency

The current navigation focus policy uses a React ref to preserve the previous pathname without introducing an additional state-driven render.

The Management Layout derives its active section presentation from router matching.

Responsive layout organization is handled through native CSS.

These implementation decisions avoid unnecessary state synchronization and additional dependencies.

They do not establish a comprehensive application performance optimization strategy.

Performance-sensitive functional behavior will be evaluated as the corresponding features become available.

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

Use Brazilian Portuguese for the user-facing interface.

Complete internationalization infrastructure remains outside the initial MVP scope.

### 24.2. Components

React components use PascalCase.

Established examples:

```text
App.tsx
AppRouter.tsx
MainLayout.tsx
ReaderLayout.tsx
ManagementLayout.tsx
SkipLink.tsx
```

Future examples:

```text
WorkCard.tsx
WorkDetailsPage.tsx
InstallmentEditor.tsx
PagedReader.tsx
```

Component names should communicate their primary responsibility.

### 24.3. Hooks

React Hooks use camelCase names beginning with `use`.

Examples:

```text
useSession.ts
usePublishedWorks.ts
useReadingProgress.ts
```

Hooks should represent meaningful reusable stateful behavior.

A custom hook is not required merely to wrap an existing React or React Router hook.

### 24.4. Functions and Utilities

Functions use descriptive camelCase names.

Examples:

```text
getPublishedWorks
createWork
updateReadingProgress
resolveReport
```

Names should communicate behavior and responsibility.

### 24.5. Types

TypeScript types and interfaces use PascalCase.

Established examples include:

```text
ManagementSection
ManagementLayoutProps
PageHeadingProps
PlaceholderPageProps
```

Future examples include:

```text
PublishedWork
CreateWorkRequest
ReadingProgressResponse
SessionState
```

Names should reflect the role of the represented information.

Avoid unnecessary prefixes or suffixes that do not improve understanding.

### 24.6. Directories

Feature and infrastructure directory names use consistent lowercase terminology.

Directories should describe actual responsibilities rather than generic organizational categories.

The current established directories include:

```text
app/
layouts/
router/
test/
```

Future directories should follow the approved feature-based reference organization when their responsibilities emerge.

### 24.7. Imports

Imports should respect architectural dependency boundaries.

Relative imports are sufficient for the initial project.

The current Application Shell uses relative imports for its internal source dependencies.

Path aliases may be introduced if directory depth or readability establishes a meaningful need.

Path aliases must not be used to conceal invalid architectural dependencies.

### 24.8. Component Styles and Test Files

Component-specific CSS Modules use the component name followed by `.module.css`.

Component test files use the corresponding component name followed by `.test.tsx`.

Examples:

```text
MainLayout.tsx
MainLayout.module.css
MainLayout.test.tsx
```

Files should remain colocated when they belong to the same component responsibility.

A component may be covered through a higher-level integration test when that test appropriately exercises its observable behavior.

## 25. Implementation Strategy

The planned architecture is introduced incrementally.

Implementation should follow actual feature and infrastructure requirements rather than create the complete target directory structure in advance.

### 25.1. Technical Foundation

**Status:** Completed.

M01 — Technical Foundation was formally completed on December 3, 2026.

The established foundation includes:

- React and TypeScript.
- Vite.
- ESLint.
- Prettier.
- EditorConfig.
- Vitest.
- React Testing Library.
- jsdom.
- V8 coverage reporting.
- Shared development conventions.
- Integrated local validation.
- Technical planning documentation.
- GitHub Actions continuous integration.
- Active main branch protection.
- Required frontend validation.
- Validated protected pull request integration.

The Technical Foundation provides the implementation and validation environment used by subsequent milestones.

### 25.2. Application Foundation

**Status:** In progress.

M02 — Visual Foundation and Navigation establishes:

- Application composition.
- Routing.
- Shared layouts.
- Initial responsive structure.
- Accessibility-related navigation behavior.
- Global style foundations.
- Design tokens.
- Theme management.
- Initial reusable UI components.

The milestone consists of three development branches.

| Branch                      | Architectural Responsibility               | Status      |
| --------------------------- | ------------------------------------------ | ----------- |
| `feature/application-shell` | Composition, routing, layouts, navigation. | In progress |
| `feature/design-tokens`     | Shared visual and theme foundations.       | Planned     |
| `feature/shared-ui`         | Initial reusable interface components.     | Planned     |

The Application Shell code implementation has been completed and locally validated.

Its documentation and protected pull request integration remain pending.

The current source organization establishes the `app` area without prematurely introducing feature or shared infrastructure directories.

The remaining M02 branches will establish shared visual conventions and reusable interface components.

### 25.3. Integration Foundation

**Status:** Planned.

Subsequent implementation introduces:

- Shared HTTP infrastructure.
- Authentication session management.
- Account registration.
- Login and logout.
- Protected navigation.
- Session-aware application navigation.
- Initial browser-based end-to-end testing infrastructure.

The integration foundation must preserve the backend session and CSRF security model.

The current route placeholders will be replaced by functional pages as their corresponding implementation responsibilities become available.

### 25.4. Functional Development

**Status:** Planned.

Features are introduced incrementally through:

- Public discovery.
- Public work details.
- Reading experience.
- Personal library.
- Reading progress.
- Creator work management.
- Installment management and publication.
- Reporting and moderation.

Architectural boundaries should evolve alongside implemented functionality.

Each functional milestone should preserve the established application composition, layout responsibilities, accessibility foundations, and dependency direction.

### 25.5. Stabilization

**Status:** Planned.

The final MVP stabilization milestone includes:

- Cross-feature integration review.
- End-to-end regression testing.
- Accessibility review.
- Responsive behavior review.
- Error handling review.
- Performance review.
- Security integration review.
- Documentation consistency.
- Release preparation.

The detailed implementation sequence is maintained in the [Frontend Roadmap](./ROADMAP.md).

### 25.6. Incremental Architectural Development

Architectural development follows focused implementation increments.

Meaningful progress may be committed and pushed daily, including when implementation continues within the same development branch.

A development branch may contain multiple related commits.

The Application Shell was implemented through separate increments covering:

- Routing dependency adoption.
- Application composition.
- Main Layout.
- Reader Layout.
- Management Layout.
- Initial routes and navigation.
- Accessibility foundations.

This approach supports focused validation, reviewability, and preservation of meaningful development history.

Architecture documentation should be updated when a significant responsibility has been established rather than after every individual commit.

Changes must be integrated through the established protected pull request workflow.

## 26. Architecture Decisions

The following decisions establish the approved architectural direction for the frontend MVP.

### 26.1. Established and Planned Decisions

| Decision                  | Selected Approach                                 | Implementation Status |
| ------------------------- | ------------------------------------------------- | --------------------- |
| Application architecture  | Simplified feature-based architecture.            | Partially established |
| Rendering                 | Client-side rendered SPA.                         | Established           |
| Repository organization   | Independent frontend and backend repositories.    | Established           |
| Application composition   | `app`.                                            | Established           |
| Functional capabilities   | `features`.                                       | Planned               |
| Shared infrastructure     | `shared`.                                         | Planned               |
| Routing                   | React Router in Declarative Mode.                 | Established           |
| Application layouts       | Main, Reader, and Management.                     | Established           |
| HTTP communication        | Native Fetch API.                                 | Planned               |
| API organization          | Shared transport and feature-specific operations. | Planned               |
| Authentication            | Existing backend session model.                   | Planned               |
| Shared session            | Dedicated shared session infrastructure.          | Planned               |
| State management          | Local React state, Context, and URL state.        | Selected              |
| Styling                   | Native CSS and CSS Modules.                       | Established           |
| Theme values              | CSS Custom Properties.                            | Planned               |
| Reader architecture       | Separate presentation, navigation, and progress.  | Planned               |
| Creator preview           | Reuse reader presentation with protected content. | Planned               |
| Testing                   | Colocated unit and component tests.               | Established           |
| Routing integration tests | MemoryRouter and behavior-oriented assertions.    | Established           |
| End-to-end testing        | Separate Playwright infrastructure.               | Planned               |
| Architectural enforcement | Import conventions and review initially.          | Established           |

An established architectural decision does not necessarily indicate that all corresponding future feature implementations are complete.

For example, the established Reader Layout does not imply that functional reader presentation is implemented.

### 26.2. Application Shell Decisions

The Application Shell establishes the following implementation decisions.

| Decision                  | Selected Approach                                |
| ------------------------- | ------------------------------------------------ |
| Router dependency         | Exact `react-router` production dependency.      |
| Router version            | 8.5.3.                                           |
| Router mode               | Declarative Mode.                                |
| Browser router ownership  | Application composition root.                    |
| Route configuration       | Dedicated `AppRouter` component.                 |
| Layout composition        | Independent layout route groups and `Outlet`.    |
| Temporary pages           | Reusable placeholder component.                  |
| Unknown routes            | Main Layout wildcard fallback.                   |
| Management context        | Explicit Studio or moderation section property.  |
| Main content focus target | Shared `main-content` identifier.                |
| Main content focusability | `tabIndex={-1}`.                                 |
| Skip link                 | Shared layout-specific component.                |
| Navigation focus policy   | Transfer focus when the pathname changes.        |
| Search parameter updates  | Preserve current focus.                          |
| Initial application focus | Preserve browser focus.                          |
| Document titles           | Temporary page heading-based title management.   |
| Active management section | Visual section match separate from current page. |
| Responsive workspace      | Mobile-first CSS Grid.                           |
| Component styling         | Colocated CSS Modules.                           |
| Router testing            | MemoryRouter-based integration tests.            |

These decisions reflect the locally validated implementation associated with commit `343c68e`.

### 26.3. Deferred Architectural Decisions

The current Application Shell does not require a final implementation decision for:

- Theme provider composition.
- Session provider composition.
- Shared HTTP client implementation.
- API response runtime validation.
- Feature-level asynchronous request coordination.
- Route-level lazy loading.
- General-purpose dialog infrastructure.
- Shared form components.
- Reader scroll restoration.
- Advanced client-side caching.
- Automated feature-boundary enforcement.

These responsibilities will be evaluated when corresponding implementation requirements emerge.

Deferring an implementation decision does not remove the applicable approved functional or architectural requirements.

## 27. Architectural Anti-Patterns

The following patterns should be avoided:

- A single application component containing every screen and operation.
- A centralized API file containing all feature-specific backend operations.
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
- Introducing infrastructure solely to imitate backend architectural patterns.
- Implementing feature-specific data retrieval directly in shared layouts.
- Treating route matching as confirmation of resource availability.
- Treating a management presentation context as authorization.
- Introducing nested main content regions within the established layouts.
- Adding a second router around components that already compose their own router.
- Moving focus unnecessarily during URL search parameter changes.
- Treating active-section presentation as current-page semantics.
- Applying visual theme transformations directly to artwork.
- Introducing artificial tests solely to improve code coverage percentages.
- Introducing visual or architectural dependencies without demonstrated need.

Temporary route-level representations should be progressively replaced by functional feature components.

They must not evolve into a permanent centralized implementation of feature behavior within `AppRouter`.

## 28. Architectural Evolution

The architecture is intended to support the current MVP requirements while allowing controlled future evolution.

Architecture changes should document:

1. The problem being addressed.
2. The limitations of the existing structure.
3. The alternatives considered.
4. The selected architectural approach.
5. Affected dependency boundaries.
6. Testing implications.
7. Backend integration implications.
8. Migration requirements when applicable.

Significant architectural changes must be reviewed through the pull request workflow.

The architecture must remain aligned with the approved functional requirements and application development roadmap.

Documentation should distinguish:

- Approved architectural direction.
- Currently implemented responsibilities.
- Locally validated behavior.
- Remotely validated behavior.
- Integrated changes.
- Deferred implementation decisions.
- Known limitations.

The current Application Shell establishes the initial composition, routing, layout, and accessibility-related navigation foundations.

The next planned architectural evolution introduces shared design tokens and theme management through `feature/design-tokens`.

The subsequent shared UI implementation will establish reusable interface components according to actual application requirements.

These changes should preserve existing routing behavior, layout separation, navigation semantics, and meaningful automated test coverage.

The architecture should evolve in proportion to actual implementation needs.

Its objective is not architectural complexity.

Its objective is to provide a maintainable, reliable, accessible, and content-focused frontend for Metopa.
