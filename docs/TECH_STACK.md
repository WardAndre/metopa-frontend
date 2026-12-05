# Frontend Technology Stack

## 1. Purpose

This document defines the technology stack, development tools, technical decisions, and dependency management strategy for the Metopa frontend MVP.

The selected technologies prioritize simplicity, maintainability, testability, accessibility, and independent frontend evolution.

The document distinguishes selected technologies from installed dependencies, implemented capabilities, and planned infrastructure.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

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
- Introduce additional technologies only when justified by actual project requirements.
- Preserve compatibility with the established development environment where practical.
- Evaluate maintenance and security implications before dependency adoption.

Technology adoption must be driven by project needs rather than popularity or speculative future requirements.

The Application Shell implementation follows these principles by introducing a single additional direct production dependency and relying on the existing React, TypeScript, Vite, testing, and native CSS infrastructure.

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

A monorepo, Git submodules, and shared build orchestration are not required for the frontend MVP.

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

The backend remains responsible for business rules, authentication, authorization, persistence, publication, moderation, and storage management.

The frontend must not access the database or backend file storage directly.

Backend implementation details should not create unnecessary coupling within the frontend application.

### 3.2. Current Implementation Context

M01 — Technical Foundation was formally completed on December 3, 2026.

All five Technical Foundation development branches have been completed and integrated into `main`.

The established foundation includes:

- React and TypeScript.
- Vite development and production build infrastructure.
- Reproducible npm dependency management.
- Code quality tooling.
- Automated testing infrastructure.
- V8 coverage reporting.
- GitHub Actions continuous integration.
- Active main branch protection.
- Required pull request validation.
- Validated protected pull request integration.

Frontend development is currently progressing through M02 — Visual Foundation and Navigation.

The planned code implementation of `feature/application-shell` has been completed and locally validated.

The latest validated code reference is:

`343c68e`

The Application Shell establishes:

- React Router.
- Declarative client-side routing.
- Application composition.
- Three shared layouts.
- Initial route definitions.
- Component-scoped CSS Modules.
- Responsive navigation foundations.
- Accessibility-related navigation behavior.
- Automated routing integration tests.

Documentation updates and protected pull request integration remain pending.

The application currently operates without backend communication.

Shared design tokens, explicit theme management, general-purpose shared UI components, HTTP integration, authentication, functional features, and browser-based end-to-end testing remain planned.

## 4. Frontend Stack Overview

### 4.1. Application Technologies

| Technology            | Responsibility                                   | Status      |
| --------------------- | ------------------------------------------------ | ----------- |
| React                 | Component-based user interface.                  | Established |
| React DOM             | Browser rendering integration.                   | Established |
| TypeScript            | Static typing and development-time validation.   | Established |
| Vite                  | Development server and production build.         | Established |
| React Router          | Client-side routing and navigation.              | Established |
| Native CSS            | Application styling and responsive behavior.     | Established |
| CSS Modules           | Component-scoped styling.                        | Established |
| CSS Custom Properties | Shared design tokens and theme values.           | Planned     |
| Fetch API             | HTTP communication with the backend.             | Planned     |
| React Context         | Shared application state where appropriate.      | Planned     |
| Web Storage API       | Non-sensitive user preferences when appropriate. | Planned     |

React Router and CSS Modules have been introduced through the Application Shell implementation.

Their established status refers to the locally validated development branch.

The corresponding changes have not yet been integrated into `main`.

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

The development and quality infrastructure established during M01 remains unchanged.

### 4.3. Testing Technologies

| Technology                 | Responsibility                             | Status      |
| -------------------------- | ------------------------------------------ | ----------- |
| Vitest                     | Automated unit and component testing.      | Installed   |
| React Testing Library      | Behavior-oriented React component testing. | Installed   |
| Testing Library DOM        | DOM queries and testing utilities.         | Installed   |
| Testing Library jest-dom   | DOM-specific test assertions.              | Installed   |
| Testing Library user-event | User interaction simulation.               | Installed   |
| jsdom                      | DOM testing environment.                   | Installed   |
| Coverage V8                | Code coverage measurement and reporting.   | Configured  |
| React Router MemoryRouter  | Controlled routing integration tests.      | Established |
| Playwright                 | Browser-based end-to-end testing.          | Planned     |

The Application Shell extends the existing testing infrastructure without introducing additional development dependencies.

React Router's `MemoryRouter` is provided by the installed `react-router` package.

It does not require an additional testing dependency.

### 4.4. Infrastructure Status

GitHub Actions was implemented in `ci/frontend-validation` and successfully validated through Pull Request #4.

The continuous integration branch has been merged into `main`, and the workflow has successfully executed on the default branch.

The `Protect main` repository ruleset is active and requires the `Frontend Validation` status check before pull request integration.

The first protected pull request integration was successfully completed through `docs/technical-foundation-completion`.

The Technical Foundation milestone is complete.

The Application Shell implementation will follow the same protected integration workflow.

Planned technologies will be introduced when required by the implementation roadmap.

## 5. Established Version Baseline

The following versions represent the resolved development environment after the Application Shell implementation.

The baseline preserves the technologies established during `chore/frontend-tooling` and adds React Router 8.5.3.

These versions describe the project baseline rather than the latest versions available upstream.

No npm dependencies were added or updated by the initial continuous integration implementation or repository protection configuration.

React Router is the only additional direct dependency introduced during Application Shell development.

### 5.1. Runtime and Application

| Technology        | Version |
| ----------------- | ------- |
| Node.js           | 22.23.5 |
| npm               | 10.9.9  |
| React             | 19.3.1  |
| React DOM         | 19.3.1  |
| React Router      | 8.5.3   |
| TypeScript        | 6.0.3   |
| Vite              | 8.4.0   |
| Vite React Plugin | 6.3.0   |

### 5.2. Type Definitions

| Package            | Version |
| ------------------ | ------- |
| `@types/node`      | 22.20.7 |
| `@types/react`     | 19.3.3  |
| `@types/react-dom` | 19.3.0  |

React Router provides its own TypeScript declarations.

No separate React Router type definition package has been introduced.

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

### 5.5. Production Dependencies

The production dependency declarations are:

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

React Router is declared as an exact production dependency.

The initial adoption uses the `react-router` package directly.

No separate `react-router-dom` dependency is required by the current implementation.

The corresponding TypeScript declarations are provided by the installed package.

### 5.6. Direct Dependency Inventory

The Application Shell dependency inventory contains:

| Dependency Category       | Total |
| ------------------------- | ----: |
| Production dependencies   |     3 |
| Development dependencies  |    19 |
| Total direct dependencies |    22 |

The direct dependency inventory was verified using:

```bash
npm ls --depth=0
```

The latest npm audit performed during Application Shell development reported zero known vulnerabilities.

No dependencies were modified during the subsequent accessibility implementation.

CSS Modules, native CSS layout capabilities, browser document APIs, and React Hooks do not introduce additional direct application dependencies.

The authoritative dependency declarations are maintained in `package.json`.

The resolved dependency tree is maintained in `package-lock.json`.

Versions for planned dependencies will be selected and validated when those dependencies are introduced.

## 6. Application Rendering Strategy

### 6.1. Client-Side Rendering

The frontend MVP is implemented as a Single-Page Application (SPA) using Client-Side Rendering (CSR).

React renders the user interface in the browser.

Vite provides the development environment and generates static production assets.

Client-side navigation is implemented through React Router in Declarative Mode.

Backend communication will occur through REST API requests.

This approach was selected because it:

- Provides a straightforward application architecture.
- Avoids introducing a separate frontend application server.
- Maintains a clear boundary between frontend and backend.
- Supports independent frontend builds and releases.
- Is appropriate for the planned interactive user journeys.
- Reduces initial infrastructure complexity.
- Allows static asset hosting in a future deployment.

The current Application Shell establishes the client-side rendering and navigation foundation for all thirteen planned MVP URL patterns.

The corresponding feature-specific pages remain primarily temporary placeholders.

### 6.2. Server-Side Rendering

Server-Side Rendering (SSR) is not included in the initial MVP.

The current frontend requirements do not justify introducing an additional server-side rendering runtime.

SSR could be reconsidered if future requirements establish a clear need for:

- Improved search engine indexing.
- Server-rendered public metadata.
- Different initial rendering performance characteristics.
- Server-side content generation.

Client-side rendering does not eliminate security risks.

Security must still be addressed through backend authorization, safe frontend rendering, session protection, dependency management, and appropriate deployment configuration.

The current route-specific document title implementation operates in the browser.

It does not provide server-rendered metadata or independently establish search engine indexing capabilities.

### 6.3. Static Production Assets

The production build generates static frontend assets in `dist/`.

These assets do not require a Node.js application server to execute the React application in the user's browser.

A future hosting environment must support:

- Static asset delivery.
- HTTPS.
- Client-side routing fallback.
- Appropriate security headers.
- Backend API connectivity.
- Correct session and cookie handling.

The production hosting provider and deployment configuration are not defined by this document.

The client-side unknown route fallback does not independently produce an HTTP 404 response from the hosting server.

Production hosting must correctly distinguish valid application routes, static resources, and backend API paths.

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

React-specific abstractions should not be introduced before a corresponding implementation need exists.

### 7.1. Established Application Composition

The Application Shell separates the React entry point from application composition and route configuration.

The current structure includes:

| Component       | Responsibility                     |
| --------------- | ---------------------------------- |
| `main.tsx`      | React initialization.              |
| `App.tsx`       | Application composition.           |
| `AppRouter.tsx` | Routing and navigation behavior.   |
| Shared layouts  | Structural interface presentation. |

The application composition root establishes the browser router.

Future application providers will be introduced when theme management, session state, or other shared responsibilities require them.

### 7.2. React Hooks

The current Application Shell uses React Hooks where appropriate to its existing responsibilities.

The navigation implementation uses:

- `useEffect` to synchronize browser document titles and navigation focus.
- `useRef` to retain the previous pathname without introducing additional state-driven rendering.

React Router hooks provide access to the current router location and route matching information.

Additional state, effect, and custom hook abstractions should be introduced according to actual feature requirements.

Effects should remain focused on synchronization with external systems or browser state.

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

External data must not be considered trustworthy solely because a TypeScript type has been declared.

TypeScript types do not provide runtime validation of backend responses.

Runtime checks should be introduced where required by the integration contract and observed reliability needs.

The project does not initially require an external schema-validation library.

### 8.1. Established Application Shell Typing

The current Application Shell uses explicit component property types.

Examples include:

```ts
type ManagementSection = 'studio' | 'moderation'

type ManagementLayoutProps = {
  section: ManagementSection
}
```

This type defines the supported management presentation contexts.

It does not represent authentication or authorization information.

Temporary page components also use explicitly typed properties.

Future feature-specific request and response types should follow verified backend contracts.

### 8.2. Type Validation

TypeScript validation is available independently through:

```bash
npm run typecheck
```

The production build also performs TypeScript validation before generating the production assets.

This preserves type validation when the production build is executed independently of the complete local validation workflow.

## 9. Vite

Vite is responsible for frontend development and production build generation.

Its responsibilities include:

- Local development server.
- Hot Module Replacement.
- React development integration.
- Module transformation.
- CSS processing.
- CSS Modules integration.
- Static asset processing.
- Production bundling.

The established Vite version is 8.4.0.

React integration is provided by `@vitejs/plugin-react`.

The Vite configuration also contains the existing Vitest configuration.

Development and testing configuration should remain simple and should not introduce unnecessary production dependencies.

### 9.1. Established CSS Modules Integration

The Application Shell uses Vite's existing CSS Modules support.

Component-specific styles are imported directly from `.module.css` files.

Example:

```tsx
import styles from './MainLayout.module.css'
```

This mechanism provides component-scoped class names without introducing a separate runtime styling framework.

No additional Vite plugin was required for the Application Shell styling implementation.

### 9.2. Development API Proxy

A development API proxy will be introduced when backend integration begins.

The proxy will support relative API requests from the frontend development server to the local backend.

The exact proxy configuration will follow verified backend integration requirements.

The current Application Shell does not require an API proxy.

The development proxy is not a production security boundary.

## 10. Routing and Navigation

React Router is the established client-side routing library.

It was introduced through `feature/application-shell` during M02 — Visual Foundation and Navigation.

The selected version is:

`react-router@8.5.3`

The application uses Declarative Mode.

### 10.1. Dependency Adoption

React Router was introduced using:

```bash
npm install --save-exact react-router@8.5.3
```

The dependency was added to `package.json`.

The corresponding dependency resolutions were recorded in `package-lock.json`.

The initial dependency adoption was committed as:

```text
fcf8100 chore: add React Router dependency
```

Before installation, package runtime and peer dependency requirements were reviewed.

The dependency was subsequently validated with the established application runtime and development tooling.

No forced dependency resolution was required.

The current application does not require an additional `react-router-dom` dependency.

### 10.2. Compatibility Validation

The selected React Router version was evaluated against the existing environment.

| Compatibility Area | Established Version |
| ------------------ | ------------------- |
| Node.js            | 22.23.5             |
| React              | 19.3.1              |
| React DOM          | 19.3.1              |
| TypeScript         | 6.0.3               |
| Vite               | 8.4.0               |
| React Router       | 8.5.3               |

The dependency installation completed successfully.

The initial installation reported three additional packages and zero known vulnerabilities.

The installed dependency tree was verified using npm.

The actual integration was subsequently validated through:

- TypeScript compilation.
- ESLint.
- Automated component tests.
- Automated routing integration tests.
- Production builds.
- Local browser execution.

Compatibility is established for the locally validated implementation.

Compatibility with every future dependency version, operating system, or browser is not implied.

Remote CI validation of the Application Shell development branch remains pending.

### 10.3. Declarative Routing

The current routing implementation uses:

- `BrowserRouter`.
- `Routes`.
- `Route`.
- `Outlet`.
- `Link`.
- `NavLink`.
- `useLocation`.
- `useMatch`.

The initial routing approach keeps route configuration explicit.

The application composition root establishes `BrowserRouter`.

The `AppRouter` component defines route groups and connects the corresponding layouts.

Shared layouts render their matching child routes through `Outlet`.

The application does not currently use React Router's Data Mode or Framework Mode.

More advanced routing capabilities should only be introduced when justified by implementation requirements.

No additional server-side routing framework is required.

### 10.4. Shared Layouts

The application establishes three shared layouts.

| Layout             | Responsibility                           |
| ------------------ | ---------------------------------------- |
| `MainLayout`       | General application navigation.          |
| `ReaderLayout`     | Dedicated reading and preview structure. |
| `ManagementLayout` | Creator and administrative management.   |

The layouts are independently selected by the route configuration.

The Management Layout receives an explicit Studio or moderation presentation context.

The current context is not an authorization mechanism.

Detailed layout responsibilities are maintained in the [Frontend Architecture](./ARCHITECTURE.md).

### 10.5. Implemented Route Responsibilities

The Application Shell establishes:

- Public route definitions.
- Authentication route definitions.
- Route definitions intended for authenticated users.
- Creator Studio route definitions.
- Administrative route definitions.
- Shared layout route groups.
- Dynamic resource identifiers.
- General application navigation.
- Contextual management navigation.
- Unknown route handling.

All thirteen planned MVP URL patterns have been introduced.

The route inventory is maintained in the [Screen Mapping](./SCREEN_MAPPING.md).

Feature-specific search parameter handling and authentication-related navigation continuity remain planned.

The current route definitions do not independently establish completed functional capabilities.

### 10.6. Unknown Route Handling

The routing configuration includes a wildcard fallback.

Unknown URLs render a dedicated not found representation within the Main Layout.

The fallback provides understandable feedback and recovery navigation.

This is a client-side application state.

It must not be confused with:

- An HTTP 404 status returned by the hosting environment.
- An unavailable backend resource.
- An authorization failure.
- A restricted work.
- An unpublished installment.

Resource-specific error handling will be introduced alongside the corresponding feature implementations.

### 10.7. Navigation State and Accessibility

The Application Shell uses React, React Router, semantic HTML, and browser document APIs to establish initial navigation accessibility.

Implemented behaviors include:

- Route-specific document titles.
- A consistent main content focus target.
- Programmatically focusable main content.
- Keyboard-accessible skip links.
- Focus transfer when the pathname changes.
- Focus preservation during search parameter changes.
- Semantic current-page identification.
- Visual active-section identification.

The implementation does not require an additional accessibility-specific production dependency.

The current navigation focus policy uses `useLocation`, `useRef`, and `useEffect`.

The Management Layout combines exact link matching with separate section matching to distinguish the current page from the active Studio section.

These behaviors do not establish complete WCAG conformance.

### 10.8. Route Testing

Routing integration tests use React Router's `MemoryRouter`.

This allows tests to control initial navigation state without depending on the actual browser location.

The current test suite verifies:

- Route resolution.
- Layout selection.
- Dynamic and static route matching.
- Navigation between layouts.
- Unknown route recovery.
- Document titles.
- Active navigation semantics.
- Programmatic focus management.
- Keyboard activation of skip links.

The existing Vitest and React Testing Library infrastructure is sufficient for these tests.

Browser-based routing and layout validation will be extended when Playwright is introduced.

### 10.9. Access Control Boundaries

Frontend route protection improves user experience but does not replace backend authorization.

The current Application Shell does not implement authentication guards or authorization checks.

Routes intended for authenticated users, resource owners, and administrators render temporary placeholders.

They do not retrieve private data or execute protected operations.

Actual session-aware navigation and route protection remain responsibilities of M03 — HTTP and Authentication.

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

Native CSS provides sufficient capabilities for the initial frontend MVP.

The Application Shell currently uses Flexbox, Grid, media queries, inherited visual values, and viewport-relative sizing.

The current global stylesheet is maintained in:

`src/index.css`

Its values remain provisional until the shared visual foundation is implemented.

### 11.2. CSS Modules

CSS Modules are established for component-specific styling.

They provide local class-name scoping and reduce unintentional style collisions.

Component styles should remain colocated with the corresponding component where appropriate.

The Application Shell currently contains:

```text
src/app/layouts/
├── MainLayout.module.css
├── ManagementLayout.module.css
├── ReaderLayout.module.css
└── SkipLink.module.css
```

The corresponding component implementations import their own stylesheet modules.

The established styling approach does not require an additional runtime styling dependency.

A future feature component may follow the same organization:

```text
WorkCard.tsx
WorkCard.module.css
WorkCard.test.tsx
```

Shared styles should not be duplicated across independent components.

### 11.3. Design Tokens

CSS Custom Properties will represent shared design values, including:

- Colors.
- Typography.
- Spacing.
- Border radii.
- Borders.
- Theme values.
- Other shared presentation values when required.

Design tokens will be introduced incrementally through:

`feature/design-tokens`

The current Application Shell provides the initial context for migration to shared design values.

Existing literal colors, spacing values, and structural dimensions should be reviewed during the design tokens implementation.

Not every component-specific value needs to become a global token.

Design tokens should represent meaningful shared visual responsibilities.

The visual conventions are defined in the [Design System](./DESIGN_SYSTEM.md).

### 11.4. Theme Management

The application will support light and dark themes.

The initial theme should respect the user's system preference.

An explicit user theme preference may be persisted through the browser's Web Storage API.

Theme persistence must not include authentication credentials, session identifiers, or sensitive information.

The current Application Shell establishes initial browser-compatible color scheme behavior but does not provide:

- Explicit theme selection.
- Shared semantic theme tokens.
- A dedicated theme provider.
- Persisted theme preferences.

The Reader Layout uses a provisional reading-specific dark presentation.

The future reader must preserve the original appearance of published artwork.

The next development branch will establish the shared theme foundation.

### 11.5. UI Component Strategy

The frontend will introduce reusable UI components incrementally.

An external UI component framework is not required for the initial MVP.

Shared components should be introduced when repeated interaction patterns or common accessibility responsibilities justify their existence.

The current `SkipLink` is a small reusable component associated with the application layouts.

It does not require introducing a general-purpose shared UI framework.

Reusable interface components will be introduced through:

`feature/shared-ui`

An icon library may be considered when an actual interface requirement emerges.

Lucide is a possible candidate, but it is not currently an installed or mandatory dependency.

### 11.6. Responsive Layout Foundations

The Application Shell establishes initial responsive layout behavior using native CSS.

The Main Layout uses flexible header and navigation organization.

The Management Layout uses CSS Grid with a mobile-first approach.

The Reader Layout provides a vertically extensible reading region.

Current provisional management dimensions:

| Property                        | Value   |
| ------------------------------- | ------- |
| Desktop layout breakpoint       | `48rem` |
| Desktop navigation column width | `14rem` |

On smaller viewports, management navigation is placed above the content.

On larger viewports, navigation is placed alongside the content.

The management workspace uses a content-sized navigation row and a flexible content row on smaller viewports.

Minimum viewport height uses the standard viewport unit with a dynamic viewport unit enhancement.

The current dimensions and spacing values are not definitive design system constraints.

Responsive behavior should be implemented through CSS rather than introducing JavaScript viewport state without a justified requirement.

### 11.7. Accessibility-Related Styling

The current styling implementation supports:

- Keyboard-accessible skip links.
- Visible focused skip link presentation.
- Current-page navigation styling.
- Active management section highlighting.
- Flexible interface layout.
- A dedicated reading environment.

The skip link uses native CSS and system color values.

The component remains accessible through keyboard navigation while visually concealed.

The current implementation does not establish a complete shared focus styling system.

Standardized focus indicators, semantic color combinations, and theme-specific contrast validation remain responsibilities of the subsequent visual foundation work.

## 12. HTTP Communication

The HTTP communication infrastructure remains planned for M03 and subsequent functional milestones.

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

A lightweight shared HTTP client will be introduced to centralize common request behavior.

Its responsibilities may include:

- API base path handling.
- Request construction.
- Response parsing.
- Empty response handling.
- HTTP status handling.
- CSRF header handling.
- Appropriate error normalization.
- Request cancellation support.

Feature-specific API operations should remain within their corresponding feature boundaries.

The shared HTTP client must not become a centralized implementation of every business operation.

Backend error responses must be evaluated explicitly.

The Fetch API does not automatically reject every unsuccessful HTTP status.

The current Application Shell does not introduce an HTTP client implementation.

### 12.3. File Uploads

Cover and page image uploads will use the browser's native `FormData` capabilities.

Multipart boundaries must be generated by the browser.

The frontend must not manually construct multipart boundaries or unnecessarily encode uploaded images as Base64.

The initial upload interface should communicate operation status and file-level progress where applicable.

Standard Fetch requests do not provide a straightforward, portable upload-byte progress event equivalent to `XMLHttpRequest.upload`.

Precise upload-byte progress is not required for the initial MVP.

An alternative upload mechanism may be considered if a validated requirement emerges.

### 12.4. Image Delivery

Published artwork will be retrieved using appropriate backend content endpoints.

Image elements should reference image resources directly where applicable.

The frontend should avoid loading every image into application state or converting image content to Base64 without a justified requirement.

Progressive loading and selective preloading should support the reading experience.

Public and creator-restricted content must use their appropriate access contexts.

The current Reader Layout establishes presentation structure only.

It does not retrieve or render backend artwork.

Detailed API behavior is defined in [API Integration](./API_INTEGRATION.md).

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

State should remain close to the components that own its responsibility.

The current Application Shell does not require a general-purpose application state store.

### 13.2. Shared Application State

React Context may be used when state must be shared across multiple application areas.

Initial candidates include:

- Authentication session state.
- Theme preferences.

Context should not be introduced for every feature or treated as a universal application data store.

The current Application Shell does not introduce shared session or theme context providers.

These responsibilities will be established during the corresponding implementation branches.

### 13.3. URL State

URL search parameters should represent shareable navigation state where appropriate.

Public discovery is expected to use URL state for:

- Title search.
- Genre filtering.
- Current result page.

This supports refresh, browser history, and navigation continuity.

The Application Shell establishes dynamic route matching and client-side navigation.

Feature-specific search parameter handling remains planned.

The current navigation focus policy intentionally preserves focus when only search parameters change.

This behavior has been covered by automated routing integration tests.

### 13.4. Backend-Owned State

The backend remains authoritative for:

- User identity.
- Authentication and authorization.
- Work metadata.
- Publication state.
- Personal library membership.
- Reading progress.
- Moderation state.

Frontend state represents the information required to display and interact with backend resources.

It must not independently redefine backend business state.

The current Application Shell does not retrieve or maintain backend-owned resource state.

### 13.5. External State Management Libraries

Redux, Zustand, and other external global state management libraries are not required for the initial MVP.

An external server-state management library is also not initially required.

TanStack Query or an equivalent library may be reconsidered if the application develops substantial requirements for:

- Shared request caching.
- Cache invalidation.
- Request deduplication.
- Background synchronization.
- Complex asynchronous data coordination.

Additional state management infrastructure must be introduced only when the existing approach becomes insufficient.

### 13.6. Derived State and References

Values derived from existing application or router state should not be independently duplicated without a justified requirement.

The current Management Layout derives its active Studio section from route matching.

The navigation focus implementation retains the previous pathname using a React ref.

The retained pathname does not independently require rendered state.

These approaches preserve simple state ownership and avoid additional state-driven rendering.

## 14. Authentication and Security Technologies

The frontend will integrate with the backend's existing session-based authentication model.

Authentication will not be implemented through an independent frontend authentication service.

The current Application Shell does not implement authentication or authorization.

### 14.1. Session Handling

The frontend must:

- Use the backend authentication endpoints.
- Retrieve the authenticated user identity.
- Represent the current session state.
- Handle logout.
- Handle expired sessions.
- Respect backend authorization decisions.

Session cookies remain managed by the browser and backend.

The frontend must not copy session identifiers into browser storage.

### 14.2. CSRF Protection

The frontend must respect the backend CSRF protection mechanism.

Protected mutation requests must include the appropriate CSRF information according to the backend contract.

CSRF handling will be centralized where appropriate within the shared HTTP infrastructure.

CSRF tokens must not be treated as substitutes for authentication or authorization.

### 14.3. Browser Storage

Browser storage may be used for non-sensitive presentation preferences.

It must not be used to persist:

- User passwords.
- Session identifiers.
- Authentication credentials.
- Sensitive administrative information.
- Private backend resource data without justification.

The planned theme preference persistence represents an appropriate initial browser storage responsibility.

The current Application Shell does not introduce persistent browser preference storage.

### 14.4. Frontend Environment Variables

Frontend environment variables may be used for non-sensitive application configuration.

Values exposed to client-side code must be considered public.

Database credentials, private API keys, and backend secrets must never be included in the frontend build.

### 14.5. Authentication Alternatives

JWT-based authentication, OAuth-based authentication, and external identity providers are not introduced by the frontend MVP.

The selected approach preserves the authentication contract already established by the backend.

Any future authentication architecture change must be coordinated with backend development.

### 14.6. Current Application Shell Security Boundary

The current implementation establishes route representations for future authenticated and administrative functionalities.

These representations do not retrieve protected backend resources.

The Management Layout section property controls presentation context only.

The existence of an administrative route must not be interpreted as administrative authorization.

Protected navigation and session integration remain planned for M03.

Backend ownership and authorization rules will also be verified throughout the corresponding functional milestones.

Dependency auditing and frontend navigation behavior do not independently establish application security.

## 15. Development Runtime and Package Management

### 15.1. Node.js

Node.js provides the runtime for frontend development tooling.

The established project baseline is Node.js 22.23.5.

The exact development runtime version is maintained in `.nvmrc`.

The supported Node.js version range is declared in `package.json`:

```json
{
  "engines": {
    "node": "^22.23.5"
  }
}
```

The Node.js runtime version must be reviewed before introducing dependencies with different runtime requirements.

Node.js is required for the development and build toolchain.

It is not required in the end user's browser.

The Application Shell implementation preserves the existing Node.js baseline.

No Node.js runtime migration was required to adopt React Router 8.5.3.

### 15.2. npm

npm is the selected package manager.

The project uses:

- `package.json` for dependency declarations and scripts.
- `package-lock.json` for resolved dependency versions.
- `npm install` for intentional dependency changes.
- `npm ci` for clean, reproducible dependency installations.

The lockfile must remain versioned.

The frontend CI workflow uses `npm ci` on a GitHub-hosted Linux runner.

The first successful execution validated clean dependency installation using the committed lockfile.

The established npm development version is 10.9.9.

The Application Shell implementation does not require a package manager migration.

### 15.3. Node Version Management

NVM is recommended for managing the local Node.js version.

Typical environment initialization:

```bash
nvm install
nvm use
npm ci
```

Developers using another version manager should use a runtime compatible with the project configuration.

Global installation of frontend development tools is not required.

Project-local dependencies and npm scripts should be preferred.

The CI workflow uses `actions/setup-node@v7` with `node-version-file: .nvmrc` to select the project runtime.

The workflow reports Node.js and npm versions in its logs.

The actual remote version output has not been separately recorded in this document.

### 15.4. Dependency Version Strategy

Existing application dependencies retain the version ranges established during project initialization.

Newly introduced formatting and testing dependencies use exact versions.

React Router was also introduced using an exact version declaration.

Exact resolved versions are maintained through `package-lock.json`.

Vitest and its coverage provider should be updated together using compatible versions.

Dependency changes should be intentional, reviewed, and validated.

The project should not automatically introduce breaking upgrades without evaluating their impact.

Forced dependency resolution should not be used to conceal unresolved compatibility problems.

### 15.5. Dependency Adoption Workflow

Before introducing a new dependency:

1. Identify the implementation requirement.
2. Evaluate available native or existing alternatives.
3. Review the candidate package.
4. Review runtime requirements.
5. Review peer dependency compatibility.
6. Evaluate maintenance and security considerations.
7. Select an appropriate version.
8. Install the dependency intentionally.
9. Review the resulting dependency declarations and lockfile.
10. Execute relevant local validation.
11. Review the Git diff.
12. Commit and push the coherent dependency change.

The following commands illustrate dependency evaluation and adoption:

```bash
npm view react-router@latest version engines peerDependencies dependencies --json
npm install --save-exact react-router@8.5.3
npm ls --depth=0
npm run check
npm audit
```

These commands document the Application Shell dependency adoption context.

They do not establish a policy of automatically installing the latest available package version.

The selected version must remain compatible with project requirements and the established development environment.

### 15.6. Dependency Change Review

Production and development dependency responsibilities must remain distinct.

Changes to `package.json` and `package-lock.json` should be reviewed together.

A dependency adoption commit may be separated from subsequent feature implementation when this improves reviewability.

React Router adoption was committed independently before the routing implementation was introduced.

No further direct dependency additions were required for the Application Shell.

## 16. Development Environment

### 16.1. Validated Local Environment

The initial frontend foundation and Application Shell implementation were developed and validated using the following environment:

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

This environment represents a validated development baseline rather than a mandatory hardware requirement.

The Application Shell implementation was successfully validated without replacing the existing local development environment.

The recorded validation includes:

- Dependency installation.
- Application compilation.
- Development server execution.
- Client-side routing.
- Automated component tests.
- Automated routing integration tests.
- V8 coverage generation.
- Production builds.

### 16.2. Validated Continuous Integration Environment

The first successful frontend CI execution was recorded on December 2, 2026, through Pull Request #4.

| Component               | Configuration              |
| ----------------------- | -------------------------- |
| Execution environment   | GitHub-hosted Linux runner |
| Runner label            | `ubuntu-24.04`             |
| Node.js version source  | `.nvmrc`                   |
| Dependency installation | `npm ci`                   |
| Dependency cache        | npm                        |
| Workflow                | `Frontend CI`              |
| Validation job          | `Frontend Validation`      |

The clean installation, automated tests, coverage generation, and production build completed successfully.

The configured runtime version source is known, but the exact remote Node.js and npm version output has not been separately recorded.

The runner architecture was not independently confirmed from the available execution evidence.

The initial Linux validation complements the established local macOS baseline.

It does not establish compatibility with every operating system or future dependency version.

The subsequent CI execution following the documentation update in Pull Request #4 also completed successfully.

After the pull request was merged, the workflow successfully executed on `main`.

The final Technical Foundation documentation pull request subsequently validated the protected integration workflow.

The `Frontend Validation` job is configured as a required status check for integration into the protected main branch.

The Application Shell branch has not yet established its own remote CI validation baseline.

The detailed repository protection configuration is maintained in Section 19.

### 16.3. Compatibility Considerations

The application and initial development tools have been validated on the existing Intel-based macOS environment.

However, operating system and runtime support may change as dependencies evolve.

Future upgrades must consider:

- Node.js support.
- Operating system compatibility.
- Native dependency compatibility.
- Browser testing requirements.
- Available memory and storage.

The project must not indefinitely retain unsupported or insecure dependency versions solely to preserve compatibility with older hardware.

A development environment migration may be required in the future.

The technology stack should remain capable of evolving when a newer development environment becomes available.

The current React Router adoption does not introduce a demonstrated requirement for immediate hardware or operating system migration.

### 16.4. Local Service Configuration

The planned local integration environment consists of:

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend development server and backend application run independently.

PostgreSQL remains managed through the backend development environment.

The frontend does not require a separate database.

The current Application Shell can run without starting the backend or PostgreSQL.

Backend services will become necessary when corresponding API-dependent functionality is introduced.

## 17. Code Quality Tools

### 17.1. ESLint

ESLint provides static code analysis.

The configuration uses the ESLint flat configuration format.

It includes support for:

- JavaScript recommendations.
- TypeScript recommendations.
- React Hooks rules.
- React Refresh integration.

ESLint configuration is maintained in `eslint.config.js`.

Generated build and coverage directories are excluded from static analysis.

The existing ESLint configuration has been preserved throughout Application Shell development.

### 17.2. Prettier

Prettier provides consistent source code formatting.

Formatting configuration is maintained in `.prettierrc.json`.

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

`eslint-config-prettier` disables conflicting formatting rules in ESLint.

Prettier is not executed as an ESLint rule.

The Application Shell does not introduce changes to the established formatting conventions.

### 17.3. EditorConfig

EditorConfig establishes basic conventions across compatible editors.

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

These versions were recorded in the local `Metopa Frontend` VS Code profile.

The extension recommendations do not pin extension versions.

The GitHub Actions extension provides workflow-specific editing, validation, contextual documentation, and execution monitoring.

Its default configuration is retained.

No additional shared workspace settings are required for this extension.

Prettier remains responsible for formatting.

The GitHub Actions extension does not replace remote workflow execution and is not required to run continuous integration.

The project does not require developers to use VS Code.

Formatting and quality validation remain available through npm scripts.

Personal editor preferences should not be unnecessarily committed to the repository.

### 17.5. Application Shell Tooling Validation

The Application Shell implementation has been validated using the established quality toolchain.

The local integrated validation workflow passed:

- Formatting validation.
- ESLint.
- TypeScript validation.
- Automated tests.
- Production build.

No additional linting, formatting, compilation, or editor tooling dependency was required.

The current configuration remains sufficient for the implemented application responsibilities.

## 18. Automated Testing Stack

### 18.1. Vitest

Vitest is the selected automated test runner.

It supports the frontend's Vite-based development environment and TypeScript source code.

The established testing infrastructure uses:

- Explicit imports of testing functions.
- Colocated test files.
- Shared test initialization.
- DOM-based component testing.
- Routing integration testing.
- V8 code coverage.

Test files follow the `.test.ts` and `.test.tsx` naming conventions.

The configured test discovery also supports `.spec.ts` and `.spec.tsx` files.

The established Vitest version is 5.1.2.

No Vitest configuration changes were required during Application Shell development.

### 18.2. React Testing Library

React Testing Library supports behavior-oriented component testing.

Tests should prioritize observable behavior rather than internal component implementation details.

Supporting packages provide:

- DOM queries.
- DOM-specific assertions.
- User interaction simulation.

The Application Shell uses these capabilities to verify:

- Semantic layout structure.
- Route-specific content.
- Navigation interactions.
- Current-page attributes.
- Document titles.
- Focus transfer.
- Keyboard activation of skip links.
- Focus preservation during search parameter changes.

Shared test initialization remains in:

`src/test/setup.ts`

The existing test initialization and cleanup behavior remain unchanged.

### 18.3. jsdom

jsdom provides the DOM environment for the initial automated component and routing integration tests.

It allows tests to execute without launching a real browser.

jsdom does not replace real browser testing.

Visual layout, browser-specific behavior, and complete application integration require appropriate additional validation.

The current Application Shell test suite uses the established jsdom version 31.0.1.

#### Test Environment Performance

Vitest reported diagnostic information about the cost of initializing jsdom environments during Application Shell validation.

These diagnostics did not represent failed tests.

The current test isolation configuration has been preserved.

No alternative worker pool or relaxed isolation setting has been introduced solely to reduce execution duration.

Potential optimizations may be evaluated if the growing test suite establishes a reproducible performance problem.

Reliable test isolation remains more important than speculative execution time improvements.

### 18.4. Coverage V8

The V8 coverage provider measures source code coverage during automated test execution.

Supported reporting formats:

- Text output in the terminal.
- HTML report.
- LCOV report.

Generated HTML and LCOV reports are stored in `coverage/`.

The CI workflow executes `npm run test:coverage` to run the configured test suite and generate coverage in a single operation.

Text coverage results and the Vitest test summary are available in GitHub Actions.

HTML and LCOV reports are generated in the runner but are not uploaded as persistent workflow artifacts.

Coverage calculations include production source files that have not yet been exercised by automated tests.

No mandatory coverage threshold is currently established.

Coverage is a quality indicator rather than an isolated implementation objective.

#### Application Shell Coverage Context

The Application Shell coverage report includes the React entry point, application composition, layouts, skip link implementation, and routing configuration.

The current local results are:

| Metric     | Coverage |
| ---------- | -------: |
| Statements |   95.45% |
| Branches   |   87.50% |
| Functions  |     100% |
| Lines      |   95.45% |

The remaining uncovered statement and line belong to `main.tsx`.

One conditional branch remains uncovered in `ManagementLayout.tsx`.

These limitations are retained in the coverage report.

Source files must not be excluded or artificial tests introduced solely to achieve a higher aggregate coverage percentage.

Detailed coverage interpretation is maintained in the [Testing Strategy](./TESTING.md).

### 18.5. Playwright

Playwright is selected for future end-to-end testing.

It will be introduced after the initial application navigation and authentication foundations are available.

Planned responsibilities include:

- Real browser interaction.
- Public discovery validation.
- Reading workflow validation.
- Authentication workflow validation.
- Creator Studio workflow validation.
- Administrative moderation validation.
- Frontend and backend integration validation.

The initial E2E environment will prioritize Chromium.

Additional browser coverage may be introduced as the application evolves.

A Linux-based continuous integration environment will be preferred for the initial E2E infrastructure because modern Playwright browser support may be limited on the existing macOS Monterey development environment.

The specific Playwright version will be selected and validated when introduced.

Playwright is not currently installed.

Browser-based end-to-end testing remains planned for M03 and subsequent functional milestones.

### 18.6. Routing Integration Testing

The Application Shell introduces focused routing integration tests through React Router's `MemoryRouter`.

The current approach uses:

- Controlled initial route entries.
- Parameterized route scenarios.
- Semantic DOM queries.
- Simulated user interactions.
- Observable navigation outcomes.
- Browser document state assertions.

The tests verify all thirteen planned MVP URL patterns and representative unknown routes.

They also verify the relationship between matched routes and their corresponding shared layouts.

The current implementation uses the existing React Testing Library and Vitest packages.

No additional router testing framework is required.

### 18.7. Established Test Suite

The current Application Shell test suite consists of:

| Test File                   | Tests |
| --------------------------- | ----: |
| `App.test.tsx`              |     2 |
| `MainLayout.test.tsx`       |     4 |
| `ReaderLayout.test.tsx`     |     2 |
| `ManagementLayout.test.tsx` |     4 |
| `AppRouter.test.tsx`        |    21 |
| **Total**                   |    33 |

All 33 automated tests passed in the local development environment.

The coverage-enabled test execution also completed successfully.

These tests establish confidence in the implemented application structure and selected interaction behaviors.

They do not replace:

- Complete browser-based testing.
- Backend integration validation.
- Assistive technology testing.
- Functional acceptance testing.
- Complete WCAG conformance evaluation.

Detailed testing conventions are maintained in the [Testing Strategy](./TESTING.md).

## 19. Continuous Integration

GitHub Actions provides the frontend continuous integration infrastructure.

The workflow was implemented through the dedicated `ci/frontend-validation` branch and successfully validated through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

The pull request has been merged, and the workflow has successfully executed on `main`.

The continuous integration infrastructure is operational and is integrated with the active main branch protection ruleset.

The first protected pull request integration has also been successfully completed.

The Application Shell does not introduce changes to the established CI workflow.

### 19.1. Workflow Configuration

The workflow is maintained in [`frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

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

The explicit runner label avoids relying on the moving `ubuntu-latest` alias.

Runner images may still receive updates.

The npm cache improves package retrieval without replacing clean dependency installation or caching `node_modules`.

### 19.2. Workflow Triggers and Concurrency

The workflow is configured to execute on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Pushes to development branches without an associated pull request do not independently trigger the workflow.

Draft pull requests may be used for early validation.

The workflow is present on the default branch, allowing authorized repository users to initiate manual workflow dispatch.

Concurrency groups are based on the workflow name and Git reference.

Earlier executions within the same group may be cancelled when a newer execution is triggered.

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

The workflow executes individual validation steps to make failures easier to identify.

The coverage-enabled test command avoids executing the same test suite twice.

The existing `npm run check` command remains the integrated local validation workflow.

Local validation complements continuous integration but does not replace the required GitHub Actions status check.

The Application Shell tests can be executed through the existing validation pipeline without introducing additional workflow steps.

### 19.4. Security and Infrastructure Boundaries

The workflow follows the principle of least privilege, using read-only repository contents permission and disabling checkout credential persistence.

The initial workflow does not require application-specific secrets, deployment permissions, or production infrastructure.

Actions are referenced by their major version tags.

Pinning external actions to immutable commit SHAs may be evaluated as an additional supply chain security improvement.

The frontend CI workflow remains independent from the backend CI workflow.

The current unit, component, and routing integration tests do not require:

- A running backend.
- PostgreSQL.
- Backend file storage.
- Playwright.
- Production infrastructure.

Backend services will only be required when automated tests depend on real backend integration.

The current CI workflow does not include deployment.

### 19.5. Reporting and Initial Validation

The first successful workflow execution was recorded on December 2, 2026, through Pull Request #4.

The complete workflow finished in 21 seconds and the `Frontend Validation` job finished in 17 seconds.

The automated test results, coverage metrics, and reported production asset sizes matched the local Technical Foundation baseline.

The dependency installation step reported zero known vulnerabilities at the time of execution.

Text coverage results and the Vitest test summary are available in GitHub Actions.

HTML and LCOV reports are not uploaded as persistent artifacts in the initial configuration.

Detailed historical results are maintained in Section 24 and in the [Testing Strategy](./TESTING.md).

### 19.6. Current Integration Status

The continuous integration workflow has been implemented, merged, and successfully validated through pull requests and execution on `main`.

The recorded integration stages are:

| Integration Stage                           | Status     |
| ------------------------------------------- | ---------- |
| Initial local CI branch validation          | Passed     |
| Initial pull request CI execution           | Passed     |
| Local validation after documentation update | Passed     |
| Final Pull Request #4 CI execution          | Passed     |
| Pull Request #4 integration                 | Merged     |
| Main branch CI execution                    | Passed     |
| Main branch protection configuration        | Active     |
| Required validation status check            | Configured |
| First protected pull request integration    | Validated  |
| Technical Foundation completion             | Completed  |

The final Technical Foundation documentation update was completed through:

`docs/technical-foundation-completion`

The corresponding pull request was successfully validated and integrated into `main`.

M01 — Technical Foundation was formally completed on December 3, 2026.

Individual execution times and detailed coverage measurements for subsequent successful CI runs have not been separately recorded in this document.

The historical first CI execution remains the detailed remote validation baseline.

#### Application Shell Integration Status

The current development branch is:

`feature/application-shell`

The code implementation and local validation are complete.

The remaining integration responsibilities include:

- Final documentation updates.
- Final integrated local validation.
- Git diff review.
- Pull request creation and review.
- Required remote validation.
- Protected integration into `main`.
- Validation of continuous integration following integration.

No changes to the established CI workflow are required by the current Application Shell implementation.

Its remote validation results must not be inferred from the successful local validation.

Playwright and real backend E2E integration remain planned for M03 — HTTP and Authentication.

### 19.7. Main Branch Protection

The frontend repository uses an active GitHub branch ruleset to protect its default branch.

Branch protection complements the automated validation implemented through GitHub Actions.

The workflow is responsible for executing validation.

The repository ruleset is responsible for enforcing the configured integration requirements.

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

The ruleset was configured after Pull Request #4 was merged and the workflow successfully executed on `main`.

The ruleset targets the repository's default branch rather than all development branches.

No bypass actors are configured.

Repository administrators retain the ability to manage repository settings according to their permissions, but no administrator bypass has been configured for this ruleset.

The configuration is maintained through GitHub repository settings rather than through an application dependency or a GitHub Actions workflow file.

#### 19.7.2. Active Branch Rules

The following four branch rules are enabled:

| Rule                                  | Responsibility                                |
| ------------------------------------- | --------------------------------------------- |
| Restrict deletions                    | Prevent deletion of the protected branch.     |
| Require a pull request before merging | Require integration through pull requests.    |
| Require status checks to pass         | Enforce the required frontend validation job. |
| Block force pushes                    | Protect the established branch history.       |

These rules protect the default branch without unnecessarily restricting development on ordinary feature, maintenance, testing, and documentation branches.

The remaining branch rules are not enabled by the initial protection configuration.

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

The absence of a mandatory reviewer approval does not eliminate the responsibility to review pull request changes.

Outstanding pull request review conversations must be resolved before integration.

Merge commits remain the selected integration strategy to preserve individual development commits.

Linear history is not required because it would conflict with the selected merge commit strategy.

#### 19.7.4. Required Status Check

The active ruleset requires the status check produced by the frontend validation job.

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Workflow                                         | `Frontend CI`         |
| Job identifier                                   | `validate`            |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require status checks to pass                    | Enabled               |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The required status check was selected from the checks available in the GitHub repository after successful workflow execution.

It corresponds to the job configured in [`frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

The required validation includes:

- Clean dependency installation.
- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated test execution.
- Code coverage generation.
- Production build validation.

The active ruleset does not establish a mandatory minimum coverage percentage.

No separate coverage threshold, browser-based E2E check, deployment check, or external quality platform is required by the initial protection configuration.

The required check must apply to the latest applicable pull request revision before integration.

#### 19.7.5. Branch Synchronization

Development branches must be up to date with `main` before pull request integration.

This requirement reduces the risk of integrating changes that were validated against an outdated target branch.

If `main` changes during development, the affected development branch must be updated before merging.

Any required validation resulting from the branch update must complete successfully.

The additional CI execution cost is appropriate for the initial focused and predominantly sequential development workflow.

The current CI infrastructure is intentionally lightweight and does not require backend services.

#### 19.7.6. Protection Boundaries

The active ruleset is intended to prevent:

- Direct updates to `main` outside the required pull request workflow.
- Integration without satisfying the required status check.
- Integration from an outdated development branch.
- Integration with unresolved review conversations.
- Force pushes to `main`.
- Deletion of `main`.

Development branches remain available for ordinary development, testing, documentation updates, and frequent commits and pushes.

Local validation does not override repository-level integration requirements.

Protection rules must not be temporarily disabled solely to bypass failed validation.

Changes to repository protection must be intentional, reviewed, and aligned with project requirements.

#### 19.7.7. Protected Integration Validation

The `Protect main` ruleset has been created and its active status confirmed.

The first practical validation of the protected integration workflow was completed through:

`docs/technical-foundation-completion`

The final documentation changes were locally validated.

The corresponding pull request satisfied the required validation and applicable integration requirements.

The pull request was successfully merged into `main`.

The local main branch was subsequently synchronized, and the resulting continuous integration execution was successfully validated.

The active configuration and its successful practical use represent distinct validation responsibilities.

Both responsibilities have been satisfied for the Technical Foundation milestone.

Successful ordinary protected integration does not establish that every possible prohibited operation has been individually attempted and rejected.

Destructive operations are not required to validate the ordinary protected development workflow.

Subsequent development branches must satisfy the same applicable integration requirements.

### 19.8. Repository Governance and Future Evolution

The frontend repository uses GitHub Actions and GitHub repository rulesets as complementary infrastructure.

The established protection strategy does not introduce:

- Additional npm dependencies.
- Additional application runtime requirements.
- External paid code quality services.
- External repository governance platforms.
- Production deployment infrastructure.

The current ruleset is intentionally limited to the established project validation requirements.

Potential future protection improvements include:

- Required browser-based end-to-end validation.
- Additional security-related validation.
- Mandatory coverage thresholds when justified.
- Additional reviewer requirements.
- Code ownership conventions.

These responsibilities are not currently mandatory.

Additional protection requirements should only be introduced when the corresponding infrastructure is operational and provides a meaningful quality or security benefit.

Repository governance should evolve alongside the application and its actual development requirements.

Detailed quality gates and pull request validation requirements are maintained in the [Testing Strategy](./TESTING.md).

Milestone completion requirements are maintained in the [Frontend Roadmap](./ROADMAP.md).

## 20. Development Commands

The following scripts remain available after the Application Shell implementation:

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

No additional npm scripts were introduced during Application Shell development.

### 20.1. Integrated Local Validation

The integrated validation workflow executes:

```mermaid
flowchart TD
    Format["Formatting Validation"] --> Lint["Static Analysis"]
    Lint --> Types["TypeScript Validation"]
    Types --> Tests["Automated Tests"]
    Tests --> Build["Production Build"]
```

The workflow stops when an operation fails.

Execute the complete local validation using:

```bash
npm run check
```

During development, focused validation may be executed when appropriate.

The complete workflow should be executed before finalizing a functional pull request.

### 20.2. Coverage Validation

Coverage generation remains available through a separate command for local use:

```bash
npm run test:coverage
```

The generated HTML report is available at:

`coverage/index.html`

On macOS, the report may be opened using:

```bash
open coverage/index.html
```

The CI workflow uses the coverage-enabled command instead of executing `npm run test:run` separately.

This preserves the existing local scripts and avoids duplicate CI test execution.

### 20.3. Dependency Validation

Useful dependency review commands include:

```bash
npm ls --depth=0
npm audit
```

Dependency audit findings should be reviewed before introducing changes.

Potentially breaking automated dependency upgrades should not be applied without evaluating their impact.

### 20.4. Documentation Validation

Documentation-only work may consolidate formatting and integrated validation after the affected documents have been updated.

The typical consolidated workflow is:

```bash
npm run format
npm run check
git --no-pager diff --check
git --no-pager diff --stat
```

Documentation changes must remain subject to the established protected pull request requirements.

Successful local validation does not independently satisfy the repository's required remote status check.

### 20.5. Future Commands

Future end-to-end testing scripts will be introduced when Playwright is configured.

Additional scripts should correspond to actual development or validation responsibilities.

Existing scripts should not be duplicated without an identifiable reason.

## 21. Integration and Deployment Architecture

### 21.1. Local Development

The planned local architecture consists of a Vite development server communicating with the backend.

```mermaid
flowchart LR
    Browser["Browser"] --> Frontend["Vite Development Server"]
    Frontend --> Backend["Metopa REST API"]
    Backend --> Database[("PostgreSQL")]
    Backend --> Storage["Backend File Storage"]
```

The development API proxy will provide an appropriate local integration mechanism.

The frontend must not directly access backend storage or database infrastructure.

The current Application Shell does not require backend communication.

Its local execution currently follows a simpler relationship:

```mermaid
flowchart LR
    Browser["Browser"] --> Vite["Vite Development Server"]
    Vite --> Application["React Application Shell"]
```

Backend integration will be introduced incrementally during M03 and subsequent functional milestones.

### 21.2. Planned Production Architecture

The preferred initial production architecture uses static frontend assets and backend API routing under the same public origin where practical.

```mermaid
flowchart TD
    Browser["Browser"] --> Origin["Public HTTPS Origin"]
    Origin --> Static["Static Frontend Assets"]
    Origin --> API["Metopa REST API"]
    API --> Database[("PostgreSQL")]
    API --> Storage["Backend File Storage"]
```

This architecture is intended to simplify browser integration with the existing session-based backend.

The exact production hosting and reverse proxy configuration remain outside the current implementation scope.

Client-side routing fallback must not intercept backend API routes or incorrectly replace backend error responses with frontend HTML.

The established application routing configuration introduces a future requirement for hosting environments to support direct navigation to valid frontend URLs.

Production deployment is not part of the current Application Shell development branch.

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

Infrastructure components may be introduced later when actual requirements justify their cost and complexity.

The Application Shell implementation preserves these infrastructure boundaries.

## 22. Alternatives Evaluated

### 22.1. Next.js

Next.js is not selected for the initial MVP.

Its additional framework capabilities are not required by the current client-side application architecture.

It may be reconsidered if server-side rendering, static generation, or other framework-specific capabilities become necessary.

This decision does not imply that Next.js is inherently less secure than a client-side React application.

The Application Shell validates the selected React, Vite, and declarative routing approach without introducing a separate rendering framework.

### 22.2. Angular and Vue

Angular and Vue are viable frontend technologies.

React was selected as the application library during frontend planning.

Maintaining a single selected frontend technology avoids unnecessary framework complexity.

### 22.3. Redux and Zustand

External global state management libraries are not initially required.

React local state and Context provide the planned initial state management capabilities.

The current Application Shell does not demonstrate a need for an external global state management library.

### 22.4. TanStack Query

An external server-state management library is not initially required.

The MVP will begin with lightweight HTTP infrastructure and feature-owned asynchronous state.

This decision may be revisited if data coordination becomes substantially more complex.

### 22.5. Axios

Axios is not selected for the initial MVP.

The native Fetch API provides the required HTTP communication capabilities.

An external HTTP client may be considered if future requirements cannot be addressed appropriately through the native implementation.

### 22.6. Tailwind CSS

Tailwind CSS is not selected for the initial styling strategy.

Native CSS, CSS Modules, and CSS Custom Properties provide the intended styling foundation.

The Application Shell successfully establishes responsive layout and navigation styling through native CSS and CSS Modules.

### 22.7. External UI Frameworks

Frameworks such as Bootstrap and Material UI are not required for the initial MVP.

The frontend will establish a minimal, content-focused design system using reusable application components.

The current Application Shell does not require an external UI component framework.

### 22.8. CSS-in-JS Libraries

Runtime CSS-in-JS libraries are not required.

CSS Modules provide component-level style scoping without introducing an additional runtime styling layer.

This approach is established in the current layout implementation.

### 22.9. Jest

Jest is not selected as the primary test runner.

Vitest was selected to align the automated testing infrastructure with the existing Vite environment.

Testing Library jest-dom remains compatible with the selected Vitest setup.

The Application Shell extends the existing Vitest infrastructure without requiring an alternative test runner.

### 22.10. Cypress

Cypress is not selected for the initial E2E infrastructure.

Playwright is the planned browser automation tool.

Maintaining multiple E2E frameworks is not justified by the current MVP scope.

### 22.11. External Search Engines

Elasticsearch and similar search infrastructure are not required for frontend discovery.

The frontend will consume the title search, genre filtering, and pagination capabilities provided by the backend.

Search implementation remains a backend responsibility.

### 22.12. Monorepo Tooling

Nx, Turborepo, and equivalent monorepo orchestration tools are not required.

The frontend and backend are intentionally maintained in independent repositories.

### 22.13. Advanced Routing Modes

React Router's Data Mode and Framework Mode are not required by the current implementation.

Declarative Mode provides the route matching, navigation, layout composition, and testability required by the Application Shell.

More advanced routing modes may be reconsidered if future requirements establish a meaningful need for their additional capabilities.

The project should not introduce additional routing complexity solely in anticipation of hypothetical requirements.

### 22.14. Additional Accessibility Dependencies

The Application Shell uses semantic HTML, native CSS, React Hooks, React Router, and browser document APIs to establish its initial accessibility behavior.

No additional accessibility-specific production dependency is currently required.

Specialized accessibility utilities or automated accessibility testing tools may be evaluated when the corresponding interface complexity or validation requirements justify them.

The absence of an accessibility library does not independently establish accessible behavior.

Accessibility must be validated through the implemented interface and its applicable interaction requirements.

## 23. Dependency Governance

Additional dependencies should be evaluated according to the following criteria:

1. A clearly identified project requirement.
2. Compatibility with the established runtime.
3. Compatibility with the existing dependency tree.
4. Maintenance and security considerations.
5. Production bundle impact where applicable.
6. Licensing suitability.
7. Testability.
8. Long-term maintenance cost.
9. Availability of an appropriate native alternative.

Development dependencies should remain separated from runtime dependencies.

Dependency installation and upgrades must be followed by appropriate local validation.

Security audit findings should be evaluated rather than automatically resolved through potentially breaking upgrades.

A successful security audit is not a guarantee that the application is free of security vulnerabilities.

### 23.1. Application Shell Dependency Adoption

React Router was introduced because client-side routing and shared layout composition became actual implementation requirements.

The dependency adoption preserved:

- The established Node.js baseline.
- The established React version.
- The established TypeScript configuration.
- The established Vite configuration.
- The established testing infrastructure.
- The existing code quality tooling.
- The existing continuous integration workflow.

React Router is the only additional direct production dependency introduced during the Application Shell implementation.

The dependency was introduced in a focused commit before application composition and route implementation.

The subsequent layout, navigation, responsive, and accessibility responsibilities did not require additional direct dependencies.

### 23.2. Dependency Review Evidence

The Application Shell development process established the following dependency-related evidence:

| Validation Responsibility   | Result     |
| --------------------------- | ---------- |
| Runtime requirement review  | Completed  |
| Peer dependency review      | Completed  |
| React Router installation   | Passed     |
| Direct dependency inventory | Verified   |
| TypeScript validation       | Passed     |
| Component testing           | Passed     |
| Routing integration testing | Passed     |
| Production build            | Passed     |
| Local browser execution     | Validated  |
| npm audit                   | 0 findings |

The npm audit result reflects the recorded audit at the time of execution.

The final accessibility implementation did not modify dependencies.

Remote clean installation and Application Shell CI validation remain pending until the corresponding pull request is executed.

### 23.3. Incremental Dependency Management

Dependency changes should be committed and pushed when they represent a coherent, validated implementation responsibility.

A development branch may contain separate commits for:

- Dependency adoption.
- Infrastructure implementation.
- Feature implementation.
- Relevant tests.
- Documentation updates.

Daily commits and pushes are encouraged whenever meaningful progress exists.

Artificial commits are not required.

This approach supports smaller reviews and reduces the accumulation of unrelated dependency and implementation changes.

## 24. Initial Technical Validation Baseline

The Technical Foundation and subsequent Application Shell implementation establish separate validation baselines.

Historical validation measurements should remain identifiable.

Newer measurements must not silently replace the original development and continuous integration references.

### 24.1. Local Foundation Baseline

The first two frontend foundation branches established and validated:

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

The initial testing and formatting infrastructure preserved the production JavaScript and CSS artifact filenames.

The recorded local npm audit for this baseline reported zero known vulnerabilities.

### 24.2. First Remote CI Baseline

The first successful frontend CI execution validated a clean installation and the existing application in the GitHub-hosted Linux environment.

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

The following comparison uses the local validation performed on the CI branch and its first successful remote execution.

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

Matching reported filenames and sizes do not independently establish byte-for-byte equality of all production artifacts.

The available evidence does not separately establish the actual remote Node.js and npm versions or runner architecture.

The configured runtime source remains `.nvmrc`.

These measurements describe the initial application rather than production performance guarantees or mandatory future limits.

Build durations from different execution environments should not be interpreted as a controlled performance benchmark.

The recorded audit results do not establish the absence of all security vulnerabilities.

### 24.4. Subsequent CI Integration Validation

After the first successful CI execution, the technical documentation was updated to reflect the implemented continuous integration infrastructure.

The final local validation of Pull Request #4 completed successfully.

Recorded results:

| Metric                    | Result |
| ------------------------- | -----: |
| Test files passed         |      1 |
| Automated tests passed    |      2 |
| Automated tests failed    |      0 |
| Transformed modules       |     16 |
| Production build duration | 262 ms |

The generated production asset filenames and reported sizes remained unchanged.

The subsequent pull request CI execution also completed successfully.

After Pull Request #4 was merged, the continuous integration workflow successfully executed on `main`.

The final Technical Foundation documentation branch was subsequently validated and integrated through the protected pull request workflow.

These executions confirm successful validation at additional integration boundaries.

Their individual remote execution times, detailed coverage metrics, and dependency audit results have not been separately recorded.

The first remote CI execution remains the documented historical baseline for detailed cross-environment comparison.

### 24.5. Repository Protection Baseline

After successful CI execution on `main`, the frontend repository protection infrastructure was established.

| Capability                         | Status      |
| ---------------------------------- | ----------- |
| Continuous integration workflow    | Operational |
| Pull request validation            | Validated   |
| Default branch validation          | Validated   |
| Repository branch ruleset          | Active      |
| Required pull request integration  | Configured  |
| Required frontend validation check | Configured  |
| Required branch synchronization    | Configured  |
| Required conversation resolution   | Configured  |
| Force push protection              | Configured  |
| Branch deletion protection         | Configured  |
| Merge commit integration           | Configured  |
| First protected PR integration     | Validated   |

The repository protection baseline establishes the configured integration requirements.

Successful ordinary CI execution before the ruleset was activated did not independently establish that the first protected pull request integration had been validated.

The final Technical Foundation documentation pull request provided the remaining protected integration validation.

M01 was formally completed on December 3, 2026.

No destructive branch operations were required to establish the ordinary development workflow baseline.

### 24.6. Application Shell Implementation Baseline

The Application Shell establishes the next frontend technical baseline.

Current development branch:

`feature/application-shell`

Latest validated code reference:

`343c68e`

The implementation was developed through seven focused code commits:

| Commit    | Responsibility                    |
| --------- | --------------------------------- |
| `fcf8100` | React Router dependency adoption. |
| `6f054f1` | Application composition.          |
| `a7e2112` | Main Layout.                      |
| `4dc4d15` | Reader Layout.                    |
| `b8ea5c6` | Management Layout.                |
| `bd78876` | Initial routes and navigation.    |
| `343c68e` | Application accessibility.        |

All seven implementation commits have been pushed to the corresponding remote development branch.

The implementation establishes:

- React Router 8.5.3.
- Declarative client-side routing.
- Three shared application layouts.
- All thirteen planned MVP URL patterns.
- Unknown route handling.
- Contextual navigation.
- CSS Modules.
- Responsive layout foundations.
- Accessibility-related navigation behavior.
- Automated routing integration tests.

No new development dependency or additional production dependency beyond React Router was required.

### 24.7. Application Shell Local Validation

The following results correspond to the locally validated Application Shell code reference.

| Metric                          |    Result |
| ------------------------------- | --------: |
| Test files passed               |         5 |
| Automated tests passed          |        33 |
| Automated tests failed          |         0 |
| Statement coverage              |    95.45% |
| Branch coverage                 |    87.50% |
| Function coverage               |      100% |
| Line coverage                   |    95.45% |
| Covered statements              |     21/22 |
| Covered branches                |       7/8 |
| Covered functions               |     13/13 |
| Covered lines                   |     21/22 |
| Transformed production modules  |       102 |
| HTML                            |   0.39 kB |
| HTML (gzip)                     |   0.26 kB |
| CSS                             |   2.10 kB |
| CSS (gzip)                      |   0.79 kB |
| JavaScript                      | 262.12 kB |
| JavaScript (gzip)               |  82.97 kB |
| Local production build duration |    399 ms |

The latest recorded production asset filenames are:

- `index-Db4bebGW.css`
- `index-BlRUO13Q.js`

The latest integrated local validation passed formatting, ESLint, TypeScript validation, automated tests, and the production build.

The coverage-enabled test execution also completed successfully.

The latest dependency audit performed during Application Shell development reported zero known vulnerabilities.

No dependencies were modified during the subsequent accessibility implementation.

The current measurements represent local validation evidence.

The Application Shell remote CI baseline has not yet been established.

### 24.8. Technical Baseline Evolution

The Technical Foundation and Application Shell local baselines provide an initial reference for technology and implementation evolution.

| Metric                          | Technical Foundation | Application Shell |
| ------------------------------- | -------------------: | ----------------: |
| Direct production dependencies  |                    2 |                 3 |
| Direct development dependencies |                   19 |                19 |
| Test files                      |                    1 |                 5 |
| Automated tests passed          |                    2 |                33 |
| Automated tests failed          |                    0 |                 0 |
| Statement coverage              |                  50% |            95.45% |
| Branch coverage                 |                 100% |            87.50% |
| Function coverage               |                 100% |              100% |
| Line coverage                   |                  50% |            95.45% |
| Transformed modules             |                   16 |               102 |
| HTML                            |              0.39 kB |           0.39 kB |
| CSS                             |              0.31 kB |           2.10 kB |
| CSS (gzip)                      |              0.20 kB |           0.79 kB |
| JavaScript                      |            219.15 kB |         262.12 kB |
| JavaScript (gzip)               |             68.55 kB |          82.97 kB |

The Application Shell introduces a meaningful increase in application behavior and tested responsibilities.

The lower aggregate branch coverage reflects additional conditional implementation paths.

It does not independently establish a quality regression.

The current implementation remains accepted without artificial coverage-driven tests.

#### Production JavaScript Evolution

The recorded JavaScript bundle measurements during Application Shell development are:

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

Installing the dependency without importing it did not change the recorded production JavaScript bundle.

Introducing application composition and declarative routing incorporated the required routing implementation into the production bundle.

The final Application Shell JavaScript bundle is 14.42 kB larger in gzip-compressed size than the initial Technical Foundation bundle.

The final compressed CSS bundle is 0.59 kB larger than the initial Technical Foundation CSS bundle.

These differences describe the recorded implementation evolution.

They do not establish mandatory performance budgets.

No controlled production performance benchmark has been performed.

### 24.9. Validation Interpretation

The established technical baselines demonstrate:

- Successful local dependency installation.
- Successful integration of the selected routing dependency.
- Compatibility with the established local development environment.
- Operational code quality infrastructure.
- Successful automated component and routing integration tests.
- Operational V8 coverage reporting.
- Successful production builds.
- Continued use of a limited direct dependency set.

The Technical Foundation additionally establishes successful Linux CI validation and protected pull request integration.

The current Application Shell local validation does not independently establish:

- Successful remote clean installation of the current branch.
- Successful Application Shell CI execution.
- Completed Application Shell integration.
- Compatibility with every supported browser.
- Complete responsive or accessibility conformance.
- Backend integration correctness.
- Functional MVP completion.
- Production deployment readiness.

These responsibilities must be evaluated through their corresponding implementation and validation activities.

## 25. Technology Evolution

The technology stack will evolve incrementally according to the [Frontend Roadmap](./ROADMAP.md).

New technologies must not be introduced solely in anticipation of hypothetical future requirements.

Changes to the selected stack should document:

- The problem being addressed.
- The limitations of the existing approach.
- Alternatives considered.
- The selected solution.
- Compatibility implications.
- Architectural implications.
- Testing and validation requirements.

The established continuous integration and repository protection infrastructure must remain aligned with the application's development and validation requirements.

Additional quality gates should be introduced only when the corresponding validation infrastructure is sufficiently reliable and provides meaningful project benefits.

### 25.1. Current Technology Evolution Status

The Technical Foundation established the initial development environment and validation infrastructure.

The Application Shell extends the technical foundation with:

- React Router.
- Declarative routing.
- Shared layouts.
- CSS Modules.
- Native responsive layout techniques.
- Browser-based document title synchronization.
- Initial navigation focus management.
- Keyboard-accessible skip links.
- Routing integration tests.

These capabilities establish the current structural application baseline.

The remaining M02 responsibilities include:

- Shared design tokens.
- CSS Custom Properties.
- Light and dark theme management.
- System preference handling.
- Explicit theme selection.
- Non-sensitive preference persistence.
- Initial reusable UI components.

### 25.2. Next Development Branch

Following the successful protected integration of `feature/application-shell`, development will proceed with:

`feature/design-tokens`

The branch will establish shared visual and theme foundations using the existing native CSS and React infrastructure.

The initial implementation should evaluate:

- Global styling organization.
- Semantic color values.
- Typography.
- Spacing.
- Borders.
- Border radii.
- Light and dark theme tokens.
- System color scheme preference.
- Explicit theme selection.
- Non-sensitive preference persistence.
- Consistent focus indicators.

The current Application Shell styles will be reviewed and migrated to shared visual values where appropriate.

Existing route resolution, layout responsibilities, navigation semantics, and accessibility-related behavior must remain operational.

Additional dependencies should only be introduced if the corresponding implementation demonstrates a meaningful requirement.

### 25.3. Shared UI Evolution

The subsequent development branch is:

`feature/shared-ui`

It will introduce reusable interface components according to actual frontend requirements.

The shared UI implementation should build upon the established design tokens, responsive conventions, and accessibility foundations.

An external component framework is not required by the current roadmap.

The exact initial component inventory should remain proportional to the implementation needs of subsequent functional milestones.

### 25.4. Integration Technology Evolution

M03 — HTTP and Authentication will introduce the initial backend integration technologies.

Planned responsibilities include:

- Fetch-based HTTP communication.
- Vite development proxy.
- Shared session infrastructure.
- React Context where justified.
- CSRF coordination.
- Session-aware navigation.
- Protected route handling.
- Initial Playwright infrastructure.

The selected technology versions and integration contracts must be verified when these responsibilities are implemented.

The current Application Shell does not require speculative adoption of those technologies.

### 25.5. Documentation and Validation Evolution

Technology documentation should remain synchronized with:

- Installed dependency versions.
- Verified runtime compatibility.
- Established development tools.
- Implemented application capabilities.
- Confirmed validation outcomes.
- Active repository configuration.
- Known technical limitations.
- Approved future technology decisions.

Historical validation baselines should remain distinguishable from current measurements.

Documentation should not declare technologies operational before their corresponding implementation and validation have been completed.

Documentation-only work should remain proportionate to its purpose and may consolidate validation before the corresponding commit and pull request.

The approved stack provides an initial foundation rather than an irreversible technology constraint.

The project should preserve the ability to adopt newer development environments, compatible runtime versions, and justified technical improvements without unnecessary architectural restructuring.

Technology evolution should support the maintainability, reliability, accessibility, and functional requirements of Metopa rather than increase complexity without a demonstrated benefit.
