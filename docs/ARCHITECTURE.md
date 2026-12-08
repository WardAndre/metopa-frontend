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

### 2.2. Backend Reference

The frontend MVP targets the following backend reference:

| Reference  | Value                |
| ---------- | -------------------- |
| Repository | `WardAndre/metopa`   |
| MVP tag    | `backend-mvp-v0.1.0` |
| Commit     | `4bfc47e`            |

Backend documentation:

- [Backend repository](https://github.com/WardAndre/metopa).
- [Backend architecture](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/ARCHITECTURE.md).
- [Backend API documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md).

The backend remains authoritative for authentication, authorization, resource
ownership, business validation, work and installment lifecycle, publication,
library membership, reading progress, moderation, file storage, reconciliation,
and data persistence.

Frontend presentation and validation must respect these responsibilities.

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

Backend resource access must follow the applicable HTTP contracts and
security requirements.

The current frontend operates independently of the backend. HTTP integration
remains planned for subsequent implementation milestones.

### 2.4. Current Implementation Context

M01 — Technical Foundation was completed on December 3, 2026.

Development is currently progressing through M02 — Visual Foundation and
Navigation.

| Branch                      | Status                             |
| --------------------------- | ---------------------------------- |
| `feature/application-shell` | Completed and integrated           |
| `feature/design-tokens`     | Code complete; integration pending |
| `feature/shared-ui`         | Planned                            |

The Application Shell was integrated through pull request #6, with merge
commit `3fa7fa5`.

The latest validated design tokens code reference is `1898b74`.

The current implementation establishes:

- Application composition and declarative routing.
- Main, Reader, and Management layouts.
- Navigation and structural accessibility foundations.
- Shared design tokens and semantic theme styles.
- Application-level theme management.
- Shared theme context and native preference selection.
- Browser-local preference persistence.
- Dedicated dark reader presentation.
- Responsive and visual accessibility foundations.
- Automated layout, routing, provider, and component tests.

Consolidated automated validation was successfully executed on December 7,
2026, against the existing code implementation and the documentation revision
available at that time.

Consolidated automated validation was successfully repeated on December 8,
2026, following documentation refinement.

Local browser inspection has been partially confirmed. Complete manual
browser validation and protected integration remain pending.

Detailed validation evidence is maintained in the
[Testing Strategy](./TESTING.md).

Functional features, general-purpose shared UI components, HTTP communication,
authentication, route protection, and browser-based end-to-end testing remain
planned.

The current application represents an architectural foundation rather than
a completed functional frontend MVP.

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

### 3.2. Separation of Responsibilities

Application composition, feature behavior, shared infrastructure, presentation,
HTTP communication, session management, and backend-owned business state
must have identifiable ownership boundaries.

Application layouts must remain independent of feature-specific business
operations.

Shared theme consumers depend on the theme context contract rather than the
application-level provider implementation.

### 3.3. High Cohesion and Low Coupling

Components, API operations, types, hooks, styles, and tests belonging to the
same functionality should remain close together.

Features should not depend on the private implementation of other features.

Shared infrastructure should represent genuinely reusable or cross-cutting
responsibilities.

Component-specific CSS Modules and tests should remain colocated with their
corresponding components.

### 3.4. Backend Authority

Frontend validation and access handling improve usability but do not replace
backend validation or authorization.

A matching route does not establish that a resource exists, is publicly
available, or belongs to the current user.

Frontend business constraints must remain consistent with verified backend
contracts.

### 3.5. Testability

Architectural decisions should support testing of observable behavior.

Pure logic should remain independent of React rendering when doing so improves
clarity and testability.

Application routing, shared contracts, and feature-specific operations should
be testable without unnecessary application composition.

### 3.6. Accessibility

Accessibility is a cross-cutting architectural responsibility.

Application composition and shared components should support semantic HTML,
keyboard navigation, accessible names, appropriate focus management,
understandable feedback, and responsive interfaces.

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
    Shared --> Backend["Metopa REST API"]
```

The backend communication relationship will be established through shared
HTTP infrastructure.

### 4.2. Current Source Structure

The following source organization represents the design tokens implementation
associated with commit `1898b74`.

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
│   │   ├── ThemeProvider.test.tsx
│   │   └── ThemeProvider.tsx
│   ├── router/
│   │   ├── AppRouter.test.tsx
│   │   └── AppRouter.tsx
│   ├── App.test.tsx
│   └── App.tsx
├── shared/
│   ├── styles/
│   │   ├── global.css
│   │   ├── themes.css
│   │   └── tokens.css
│   └── theme/
│       ├── themeContext.ts
│       ├── ThemeSelector.module.css
│       ├── ThemeSelector.test.tsx
│       └── ThemeSelector.tsx
├── test/
│   └── setup.ts
├── index.css
└── main.tsx
```

The application currently implements the `app` and `shared` architectural areas.

The `features` area has not yet been introduced because functional feature
responsibilities remain planned.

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
│   ├── session/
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

### 5.2. Composition Root

`src/app/App.tsx` acts as the application composition root.

The current implementation is:

```tsx
import { BrowserRouter } from 'react-router'
import ThemeProvider from './providers/ThemeProvider'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ThemeProvider>
  )
}
```

The ThemeProvider is positioned above BrowserRouter because it does not
depend on routing and its lifecycle should remain independent of individual
route and layout changes.

The established application composition is:

```mermaid
flowchart TD
    Entry["main.tsx"] --> StrictMode["StrictMode"]
    StrictMode --> App["App"]
    App --> ThemeProvider["ThemeProvider"]
    ThemeProvider --> BrowserRouter["BrowserRouter"]
    BrowserRouter --> AppRouter["AppRouter"]

    AppRouter --> Main["MainLayout"]
    AppRouter --> Reader["ReaderLayout"]
    AppRouter --> Studio["ManagementLayout: studio"]
    AppRouter --> Admin["ManagementLayout: moderation"]
```

The two management contexts reuse the same layout component.

The application composition root should not contain feature-specific business
behavior.

### 5.3. Routing

Routing is maintained in `src/app/router/AppRouter.tsx`.

The application uses React Router in Declarative Mode through the
`react-router` package.

The current implementation uses BrowserRouter, Routes, Route, Outlet, Link,
NavLink, `useLocation`, and `useMatch`.

Shared layout route groups do not introduce unnecessary URL segments.

The home route is represented by an index route within the Main Layout.

Reader and Management layout groups remain independent of the Main Layout.

All thirteen planned MVP URL patterns are established, together with a
wildcard fallback.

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
and navigation behavior before functional feature pages are introduced.

Feature-specific pages should progressively replace the corresponding
placeholders.

AppRouter must not become a centralized implementation of feature behavior.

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

Current primary navigation connects home, personal library, Creator Studio,
login, and registration.

The navigation is not yet session-aware and does not expose a direct
administrative moderation link.

#### Reader Layout

The Reader Layout provides a dedicated reading and preview structure.

It owns the primary content region, minimum viewport height, and a local
dark color-scheme context.

It does not render general application navigation, management navigation,
or the ThemeSelector.

A skip link is not currently required because no repeated navigation
precedes the main content.

Artwork retrieval, page navigation, reading direction, progress, and
preview authorization belong to functional features rather than the layout.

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

The Studio and moderation contexts expose their corresponding navigation
without exposing each other's links.

The section property represents presentation context, not authorization.

The workspace uses a mobile-first layout with navigation above the content
on smaller viewports and alongside the content on larger viewports.

### 5.7. Application Providers

Application providers compose cross-cutting state and lifecycle responsibilities.

The current provider is:

```text
src/app/providers/ThemeProvider.tsx
```

Its implementation supplies the shared theme context and coordinates browser
theme state, document synchronization, and persistence.

The provider remains mounted during ordinary navigation between application
layouts.

Future providers should be introduced only when their shared state or lifecycle
responsibilities justify them.

Providers that require routing must be composed within the appropriate router
context.

The exact placement of future session infrastructure will be determined
during authentication implementation.

The ThemeProvider must remain independent of authentication session state.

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
`main-content` identifier.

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
establish specialized scroll restoration.

Dialogs, forms, asynchronous content, reader controls, and reading position
restoration require their own appropriate focus behavior.

The temporary PageHeading component updates the document title.

The home page uses `Metopa`. Other pages use `Page title | Metopa`.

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

These features remain planned and will be introduced incrementally.

| Feature      | Responsibility                                               |
| ------------ | ------------------------------------------------------------ |
| `auth`       | Account registration and authentication interactions.        |
| `discovery`  | Public work discovery and public work details.               |
| `reader`     | Reading experience, reader navigation, and reading progress. |
| `library`    | Personal library management.                                 |
| `studio`     | Creator work and installment management.                     |
| `moderation` | Work reporting and administrative moderation.                |

Frontend features do not need to correspond directly to backend modules.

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
└── index.ts
```

This is an illustrative organization rather than a mandatory template.

A small feature may initially require only a page, an API operation, and
associated types.

Introduce internal subdivisions, shared hooks, and public entry points
according to actual implementation needs.

Tests and component-specific styles remain colocated.

### 6.2. Authentication

The `auth` feature owns:

- Login and registration pages.
- Authentication and registration forms.
- Input validation and operation feedback.
- Account registration operations.
- Login and logout interaction flows.

It consumes shared session infrastructure rather than maintaining an
independent authenticated identity.

Other features must be able to access session capabilities without importing
authentication forms.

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

| Location         | Responsibility                         | Status      |
| ---------------- | -------------------------------------- | ----------- |
| `shared/api`     | Shared HTTP transport                  | Planned     |
| `shared/hooks`   | General-purpose reusable hooks         | Planned     |
| `shared/session` | Shared authentication session          | Planned     |
| `shared/styles`  | Design tokens and global styling       | Implemented |
| `shared/theme`   | Theme contracts and preference control | Implemented |
| `shared/types`   | Genuinely shared types                 | Planned     |
| `shared/ui`      | General-purpose UI components          | Planned     |
| `shared/utils`   | Feature-independent utilities          | Planned     |

The absence of planned directories from the current source tree does not
represent an architectural inconsistency.

### 7.2. Shared HTTP and Session Infrastructure

Shared HTTP infrastructure centralizes transport behavior rather than
feature-specific API operations.

Shared session infrastructure provides authentication state and related
operations across application areas.

Session infrastructure must remain independent of login and registration
page presentation.

The corresponding architectural contracts are defined in Sections 10 and 11.

### 7.3. Shared UI

Shared UI components represent reusable interface behavior rather than
specific business functionality.

Potential components include buttons, inputs, selects, dialogs, loading
indicators, empty states, error states, confirmation dialogs, and pagination
controls.

The initial inventory should follow actual implementation requirements.

Shared UI components must receive relevant data and behavior through explicit
properties rather than directly retrieving feature-specific backend data.

The existing SkipLink remains within `app/layouts` because it depends on the
application layout contract.

The existing ThemeSelector remains within `shared/theme` because it represents
a theme-specific responsibility.

Neither component requires the immediate creation of a general-purpose
shared UI abstraction.

### 7.4. Shared Hooks, Types, and Utilities

Hooks, types, and utilities should remain within their owning feature or
infrastructure area unless they represent genuinely shared responsibilities.

Potential shared types include pagination structures, common API errors,
and cross-feature values when justified.

Feature-specific request and response types belong to their corresponding
features.

The `useTheme()` hook remains colocated with the theme context contract.

Navigation focus management remains within AppRouter.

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
```

The provider and consumers depend on the shared contract rather than each
other.

The runtime requirement for a provided context does not create a reverse
source-code dependency.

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

Create and edit contexts may share form presentation while preserving
operation-specific behavior.

Forms must prevent uncontrolled duplicate submissions, preserve valid user
input after recoverable failures, and report success only after confirmed
operation completion.

Form-specific focus management should remain independent of general
pathname-based navigation where appropriate.

## 9. State Management

### 9.1. Local State

React local state is the default mechanism for component-specific state.

It is suitable for form inputs, selected items, dialog visibility, temporary
interactions, loading states, and contextual presentation preferences.

State should remain as close as possible to its owning responsibility.

### 9.2. Shared State

React Context may be used for state that genuinely needs to be accessed
across application areas.

The current implemented shared state responsibility is application theme
preference.

Authentication session state remains planned.

Context must not become a centralized store for all backend resources.

### 9.3. URL State

Shareable navigation state should be represented through the URL when
appropriate.

Public discovery will use URL search parameters for title search, genre
filtering, and the current result page.

Resource identifiers use route parameters.

Avoid maintaining unnecessary independent copies of URL-controlled state.

The established navigation focus policy preserves focus during search
parameter changes.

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

Refs should not replace state when a value affects rendered output.

### 9.5. Backend and Asynchronous State

The backend remains authoritative for persisted business information.

Frontend resource state should be updated after relevant successful
operations.

Avoid maintaining competing copies of the same backend resource.

Asynchronous operations should represent relevant initial, loading, success,
and error states.

Empty collections and unavailable resources must retain their distinct
meanings.

Prevent uncontrolled duplicate mutations and stale responses replacing
newer state.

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

### 9.7. External State Management

Redux, Zustand, and TanStack Query are not required for the initial MVP.

The selected approach uses React local state, Context where justified, URL
state, native browser subscriptions, feature hooks, and shared HTTP
infrastructure when implemented.

External state management libraries may be reconsidered when actual
application complexity justifies them.

## 10. HTTP Communication Architecture

**Status:** Planned.

HTTP integration will be introduced during M03 and subsequent feature
implementation.

### 10.1. Communication Flow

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

A feature-specific hook is not mandatory for every operation.

Simple components may directly coordinate appropriate feature API operations.

### 10.2. Shared HTTP Client

The shared client will use the native Fetch API.

Its responsibilities include:

- API path resolution.
- Request configuration.
- Session-compatible requests.
- JSON and empty response handling.
- HTTP error representation.
- CSRF-related request configuration.
- Request cancellation where appropriate.

The client must remain independent of feature-specific business decisions
and application route configuration.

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

### 10.4. Cancellation and Mutations

Resource retrieval should support cancellation where appropriate, particularly
during search, filtering, pagination, route transitions, resource selection
changes, and component unmounting.

Stale responses must not overwrite more recent user selections or resource
information.

Mutations require explicit user intent.

The frontend must prevent duplicate submissions, represent operation
progress, handle backend validation, and refresh authoritative resource
state when appropriate.

Failed or ambiguous mutations must not be automatically repeated without
considering their consequences and the corresponding API contract.

Success feedback requires confirmed operation completion.

### 10.5. HTTP Error Handling

Shared infrastructure provides a consistent representation of transport
and HTTP failures.

Features remain responsible for contextual presentation and recovery.

Internal backend exception information must not be directly exposed to users.

Detailed endpoint contracts, request configuration, authentication flows,
CSRF behavior, and status handling are maintained in
[API Integration](./API_INTEGRATION.md).

## 11. Authentication, Route Access, and Security

**Status:** Authentication and protected route handling remain planned.

### 11.1. Session Ownership

The backend owns the authentication session.

The browser manages session cookies according to backend and browser
security configuration.

The frontend represents authentication state for interface and navigation
purposes.

It does not independently authenticate users or generate trusted
authorization information.

### 11.2. Shared Session State

Shared session infrastructure should distinguish at least:

| State           | Meaning                                            |
| --------------- | -------------------------------------------------- |
| Checking        | Authentication state is being determined.          |
| Authenticated   | A valid authenticated identity has been retrieved. |
| Unauthenticated | No valid authenticated session is available.       |
| Error           | Session state could not be determined.             |

Unexpected network or server failures must not automatically be interpreted
as an unauthenticated session.

The checking state prevents premature protected content rendering.

A future session provider will expose shared session capabilities to the
application and features.

Public discovery and public reading must remain usable when authentication
is not required.

The ThemeProvider must remain independent of session initialization.

### 11.3. Authentication Lifecycle

Authentication follows the backend contract.

The intended interaction is:

```mermaid
sequenceDiagram
    participant User
    participant Auth as Authentication Feature
    participant Session as Shared Session
    participant HTTP as Shared HTTP Client
    participant Backend

    User->>Auth: Submit credentials
    Auth->>Session: Request authentication
    Session->>HTTP: Prepare authentication request
    HTTP->>Backend: Retrieve required CSRF information
    Backend-->>HTTP: CSRF information
    HTTP->>Backend: Submit credentials
    Backend-->>HTTP: Authentication response
    HTTP->>Backend: Retrieve current identity
    Backend-->>HTTP: Authenticated identity
    HTTP-->>Session: Confirmed session information
    Session-->>Auth: Updated session state
    Auth-->>User: Continue authorized navigation
```

This diagram represents architectural interaction rather than the complete
HTTP contract.

CSRF information must be refreshed according to the backend authentication
lifecycle.

Shared HTTP and session infrastructure must avoid circular dependencies.

Confirmed logout clears frontend authenticated identity and relevant
session-dependent state, prevents continued access to protected interfaces,
and returns the user to an accessible location.

Failed or ambiguous logout must not be reported as successfully completed
without appropriate confirmation.

Expired sessions may require renewed authentication.

Previously requested mutations must not be automatically replayed after
reauthentication.

Non-sensitive theme preferences remain independent of login, logout, and
session expiration.

### 11.4. Route Access

The intended access model distinguishes:

| Access Context   | Responsibility                                  |
| ---------------- | ----------------------------------------------- |
| Public           | Discovery, work details, and published reading. |
| Guest-oriented   | Login and account registration interactions.    |
| Authenticated    | Personal library and creator entry points.      |
| Owner-restricted | Owned work, draft, and preview resources.       |
| Administrative   | Backend-authorized moderation capabilities.     |

Application composition owns route-level access handling.

Features own contextual resource access and operation failure handling.

Authentication-required navigation may redirect users to login while
preserving a validated internal return destination.

The frontend must avoid open redirects.

Resource ownership must be established through appropriate backend
operations, not inferred from URL parameters.

Administrative authorization must follow verified backend identity and
authorization information.

Usernames, email addresses, client-side flags, or management layout context
must not establish administrative access.

The current route representations contain placeholders only.

Authentication guards and authorization checks have not yet been implemented.

These placeholders do not retrieve private resources or execute protected
business operations.

Protected functional pages must not become operational before corresponding
authentication and authorization integration is established.

### 11.5. Security Boundaries

The following requirements apply throughout the architecture:

- Backend authorization is authoritative.
- Frontend route protection is not a security boundary.
- Resource identifiers do not establish ownership.
- Session cookies remain browser-managed.
- CSRF protection follows the backend contract.
- Authentication credentials must not be duplicated into local storage.
- Client-side environment variables must be treated as public.
- External data must be treated as untrusted.
- User-generated content must be rendered safely.
- Administrative data must only be retrieved within authorized contexts.

Passwords, session identifiers, authentication credentials, backend secrets,
and sensitive backend information must not be unnecessarily persisted or
logged.

React's ordinary escaped text rendering should be preferred for user-generated
text.

Unsafe HTML rendering requires a justified requirement and appropriate
sanitization.

The `metopa.theme` storage entry contains only a validated non-sensitive
presentation preference. It does not establish identity, authentication,
authorization, or ownership.

Browser storage remains client-controlled.

Dependency security, backend authorization, deployment configuration, and
safe resource access remain distinct responsibilities.

Frontend architecture alone cannot guarantee the security of the complete
system.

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

Creator preview belongs to the Studio workflow and retrieves owner-restricted
installment and page information.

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

Library membership and reading progress remain independent responsibilities.

### 12.6. Artwork Loading

Artwork should be retrieved through appropriate content endpoints.

Avoid unnecessarily storing complete image data in application state.

Potential loading techniques include progressive loading, lazy loading,
selective adjacent content preloading, and contextual failure handling.

Artwork colors, proportions, and page ordering must remain preserved.

Application themes must not recolor or invert artwork.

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

## 15. Styling, Accessibility, and Interface States

### 15.1. Styling Architecture

The frontend uses native CSS, CSS Modules, CSS Custom Properties, and native
browser color-scheme capabilities.

Global styles remain limited to application-wide visual foundations.

Component-specific styles remain colocated with their corresponding
components.

The architecture does not require a separate styling runtime, token
compilation process, or external UI framework.

The current design foundation contains structural and semantic tokens
consumed through shared CSS Custom Properties.

Components should consume stable semantic color names rather than duplicate
complete light and dark stylesheets.

Component-specific dimensions may remain local when they do not represent
shared design responsibilities.

The exact design token inventory, typography, spacing, palettes, and visual
conventions belong to the [Design System](./DESIGN_SYSTEM.md).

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

### 15.3. Responsive Architecture

Responsive behavior should use native CSS where practical.

The current application uses flexible headers and navigation, CSS Grid,
media queries, minimum viewport height, logical control sizing, and long
content wrapping.

The Management Layout uses a mobile-first workspace structure.

The Reader Layout supports vertically growing content.

Avoid JavaScript-based viewport state when native CSS can correctly handle
presentation behavior.

Exact responsive dimensions are maintained in the Design System.

### 15.4. Accessibility Responsibilities

Application composition owns structural navigation and focus conventions.

Shared styling establishes common visual accessibility foundations,
including focus indicators, semantic control borders, interactive target
sizing, and initial forced-colors adaptations.

Feature-specific components remain responsible for accessible form feedback,
dialog focus behavior, reader controls, page organization, meaningful
artwork alternatives, and asynchronous content announcements.

The established global focus convention uses a low-specificity
`:focus-visible` selector for common interactive elements.

The SkipLink retains its own focused presentation because it must become
visible whenever it receives focus.

The implementation preserves browser-managed forced-colors adjustments.

The project targets WCAG 2.2 Level AA without claiming established complete
conformance.

The current theme architecture relies on modern browser capabilities,
including CSS Custom Properties, `color-scheme`, `light-dark()`, media
query change events, and logical CSS properties.

A parallel legacy browser theme architecture has not been introduced.

Complete browser compatibility and visual accessibility require separate
validation.

### 15.5. Interface States

Reusable UI components may represent loading, empty collections, request
failures, unavailable content, confirmation, and access-related feedback.

Shared presentation must remain independent of feature-specific business
behavior.

Features determine appropriate contextual recovery.

Examples include retrying discovery requests, preserving form input,
identifying failed uploads, continuing public reading after progress
persistence failures, and handling denied administrative access.

### 15.6. Unexpected Errors and Diagnostics

React error boundaries may be introduced when justified by application
requirements.

The current application does not contain a dedicated application-wide error
boundary.

Rendering error boundaries do not replace asynchronous request handling.

The unknown route fallback does not replace resource-specific or rendering
error handling.

The explicit error produced by `useTheme()` outside its provider represents
invalid application composition rather than an ordinary recoverable resource
failure.

Development diagnostics should avoid unnecessary exposure of private or
sensitive information.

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

### 16.2. Unit and Component Testing

Pure logic should remain independently testable when practical.

Relevant future examples include reader navigation, page ordering,
URL handling, form validation, request construction, and HTTP error
normalization.

Component tests prioritize observable behavior, semantic rendering,
accessible controls, user interaction, and contextual state.

Avoid unnecessary coupling to internal React implementation details.

### 16.3. Routing Integration

Production application composition uses BrowserRouter.

Focused route and layout tests may use MemoryRouter to control the initial
location independently of actual browser history.

```mermaid
flowchart TD
    Test["Routing Integration Test"]
    Provider["ThemeProvider"]
    MemoryRouter["MemoryRouter"]
    Router["AppRouter"]
    Layout["Matched Layout"]
    Content["Matched Route Content"]

    Test --> Provider
    Provider --> MemoryRouter
    MemoryRouter --> Router
    Router --> Layout
    Layout --> Content
```

Tests rendering AppRouter directly must provide the required router and
theme contexts.

Tests rendering App should not unnecessarily introduce another provider
or router around its existing composition.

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

Application integration tests exercise the real provider, selector, router,
and layouts together.

Modified browser state and mocks must be restored between tests.

### 16.5. HTTP and End-to-End Testing

Future HTTP infrastructure and feature API operations should be tested
using controlled request and response scenarios.

The initial implementation may mock Fetch directly.

Additional request interception infrastructure should only be introduced
when testing complexity justifies it.

Browser-based end-to-end testing will use Playwright and remain separate
from colocated unit and component tests.

End-to-end scenarios will exercise the actual frontend and backend.

### 16.6. Validation Boundaries

The design tokens implementation contains seven automated test files and
55 passing tests in the consolidated local validation recorded on
December 7, 2026.

The current test isolation configuration remains unchanged.

The jsdom-based test suite establishes selected structural, interaction,
routing, and theme state behavior.

It does not independently establish actual CSS rendering, visual contrast,
responsive geometry, forced-colors presentation, complete browser
compatibility, assistive technology behavior, or WCAG conformance.

Manual browser validation and future browser-based automated testing
complement the current suite.

Coverage measurements and historical validation evidence are maintained in
the Testing Strategy rather than duplicated in this document.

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

| Element             | Convention                  | Example                    |
| ------------------- | --------------------------- | -------------------------- |
| React component     | PascalCase                  | `ThemeProvider`            |
| React hook          | camelCase with `use` prefix | `useTheme`                 |
| Function            | Descriptive camelCase       | `readThemePreference`      |
| Type or interface   | PascalCase                  | `ThemePreference`          |
| Directory           | Consistent lowercase naming | `shared/theme`             |
| CSS Custom Property | Descriptive kebab-case      | `--color-text-primary`     |
| CSS Module          | Component name and suffix   | `ThemeSelector.module.css` |
| Component test      | Component name and suffix   | `ThemeSelector.test.tsx`   |

Names should communicate actual responsibilities.

Shared visual token names should represent semantic responsibilities
rather than temporary literal values.

### 17.3. Imports and Colocation

Relative imports remain sufficient for the current project.

Path aliases may be introduced when directory depth or readability
establishes a meaningful need.

Path aliases must not conceal invalid architectural dependencies.

Component files, styles, and tests should remain colocated.

Example:

```text
ThemeSelector.tsx
ThemeSelector.module.css
ThemeSelector.test.tsx
```

A higher-level integration test may cover a component when that test
appropriately exercises its observable behavior.

## 18. Architecture Decisions and Evolution

### 18.1. Architectural Decision Summary

The following table summarizes the approved architectural direction and
its current implementation status.

| Responsibility       | Selected Approach                             | Status      |
| -------------------- | --------------------------------------------- | ----------- |
| Repository structure | Independent frontend and backend              | Established |
| Rendering            | Client-side rendered SPA                      | Established |
| Architecture         | Simplified feature-based organization         | Partial     |
| Composition          | Explicit application root and providers       | Established |
| Routing              | Declarative React Router                      | Established |
| Layouts              | Main, Reader, and Management                  | Established |
| State management     | Local state, Context, URL state               | Partial     |
| Styling              | Native CSS and CSS Modules                    | Established |
| Design tokens        | CSS Custom Properties                         | Established |
| Theme management     | Application provider and shared context       | Established |
| Theme subscription   | Native media query and `useSyncExternalStore` | Established |
| Theme persistence    | Non-sensitive local storage                   | Established |
| Shared UI            | Incremental application-owned components      | Planned     |
| HTTP communication   | Native Fetch API                              | Planned     |
| Authentication       | Existing backend session model                | Planned     |
| Route protection     | Application-level access handling             | Planned     |
| Reader behavior      | Separate presentation, navigation, progress   | Planned     |
| Creator preview      | Shared reader with protected content          | Planned     |
| Automated testing    | Colocated unit and component tests            | Established |
| End-to-end testing   | Separate Playwright infrastructure            | Planned     |
| Boundary enforcement | Import conventions and review                 | Established |

An established decision does not imply completion of every associated
functional capability.

The established Reader Layout, for example, does not imply that functional
reading behavior has been implemented.

### 18.2. Deferred Decisions

The current foundation does not require final implementation decisions for:

- Session provider composition.
- Detailed shared HTTP client implementation.
- Runtime API response validation.
- Feature-level request coordination.
- General-purpose dialog and form infrastructure.
- Reader scroll restoration.
- Route-level lazy loading.
- Advanced client-side caching.
- Automated feature-boundary enforcement.
- Cross-tab theme synchronization.
- Additional legacy browser theme fallbacks.
- Separate pre-render theme initialization.

These decisions will be evaluated when corresponding requirements or
observed limitations justify them.

Deferring an implementation decision does not remove approved functional
or architectural requirements.

### 18.3. Architectural Anti-Patterns

Avoid the following patterns:

- Centralized application components containing unrelated feature behavior.
- A single API module containing every feature-specific operation.
- Shared infrastructure importing application or feature implementations.
- Circular feature dependencies and access to private feature internals.
- Competing authentication, theme, or backend resource state.
- Frontend-only authorization enforcement.
- Business rules that contradict backend validation.
- Unnecessary abstractions or empty architecture directories.
- Universal components with excessive unrelated options.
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
- Treating theme preference storage as authenticated account state.
- Removing focus indicators without an appropriate replacement.
- Indiscriminate overflow suppression to conceal responsive problems.
- Artificial tests introduced solely to increase coverage.
- Treating automated coverage as proof of visual correctness.
- Dependencies introduced without demonstrated implementation need.

### 18.4. Incremental Evolution

The architecture evolves alongside the implementation roadmap.

The Technical Foundation established the development, validation, and
integration environment.

The Application Shell established composition, routing, layouts, and
navigation accessibility.

The design tokens implementation establishes shared visual infrastructure,
theme lifecycle management, and reusable theme contracts without changing
the approved functional scope or introducing additional dependencies.

The next development branch is `feature/shared-ui`, following successful
integration of `feature/design-tokens`.

Shared UI must consume established visual tokens and preserve theme,
accessibility, and dependency boundaries.

Subsequent milestones will introduce HTTP communication, session
management, protected navigation, and functional features.

Detailed branch history, milestone status, implementation dependencies, and
completion criteria are maintained in the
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

Historical implementation and validation details should remain in their
corresponding reference documents.

The architecture must remain proportional to actual application complexity.

Its objective is a maintainable, reliable, accessible, and content-focused
frontend rather than architectural complexity.
