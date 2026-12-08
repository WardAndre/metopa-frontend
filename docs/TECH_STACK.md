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

Development is currently progressing through M02 — Visual Foundation and
Navigation.

| Development Branch          | Status                             |
| --------------------------- | ---------------------------------- |
| `feature/application-shell` | Completed and integrated           |
| `feature/design-tokens`     | Code complete; integration pending |
| `feature/shared-ui`         | Planned                            |

The Application Shell was integrated through pull request #6, with merge
commit `3fa7fa5`.

The latest validated design tokens code reference is `1898b74`.

The design tokens implementation extends the existing stack through native
CSS, React Context, React Hooks, and browser APIs without introducing
additional npm dependencies.

Consolidated automated validation was successfully executed on December 7,
2026, against the existing code implementation and the documentation revision
available at that time.

Consolidated automated validation was successfully repeated on December 8,
2026, following documentation refinement.

Local browser inspection has been partially confirmed. Complete manual
browser validation and protected integration remain pending.

Detailed validation evidence is maintained in the
[Testing Strategy](./TESTING.md).

HTTP communication, authentication, general-purpose shared UI components,
functional feature interfaces, and browser-based end-to-end testing remain
planned.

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

### 2.2. Backend Reference

The frontend MVP targets the completed backend MVP.

| Reference  | Value                |
| ---------- | -------------------- |
| Repository | `WardAndre/metopa`   |
| Tag        | `backend-mvp-v0.1.0` |
| Commit     | `4bfc47e`            |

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
- [Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md).

The backend remains authoritative for business rules, authentication,
authorization, persistence, publication, moderation, and storage management.

The frontend must not access PostgreSQL or backend file storage directly.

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
and a wildcard fallback, while feature-specific pages remain placeholders.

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

The SPA fallback must not intercept backend API routes or incorrectly
replace backend error responses with frontend HTML.

The client-side unknown route representation does not independently produce
an HTTP 404 status from the hosting server.

The production hosting provider, reverse proxy configuration, and deployment
infrastructure remain undefined.

The current implementation requires no dedicated frontend application
server, backend-for-frontend service, frontend database, external
authentication service, distributed frontend cache, image transformation
service, separate search engine, or mandatory paid cloud service.

## 3. Technology and Version Baseline

The following versions represent the recorded project baseline rather than
the latest versions available upstream.

React Router was the only additional direct production dependency introduced
during Application Shell development.

The design tokens implementation preserves the established dependency and
development tooling baseline.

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

### 3.2. Type Definitions

| Package            | Recorded Version |
| ------------------ | ---------------- |
| `@types/node`      | 22.20.7          |
| `@types/react`     | 19.3.3           |
| `@types/react-dom` | 19.3.0           |

React Router provides its own TypeScript declarations.

A separate React Router type definition package is not required.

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
correspond to direct dependency declarations in the current package manifest.

The authoritative sources are:

- `package.json` for direct dependency declarations.
- `package-lock.json` for the resolved dependency tree.
- `npm ls --depth=0` for the installed top-level dependency inventory.

The design tokens implementation introduces no dependency additions,
removals, or version updates.

The previously documented count of nineteen development dependencies was
incorrect and has been reconciled with the actual package manifest.

### 3.7. Planned Technologies

| Technology or Capability | Intended Responsibility           |
| ------------------------ | --------------------------------- |
| Fetch API                | Backend HTTP communication.       |
| FormData                 | Multipart file uploads.           |
| AbortController          | Appropriate request cancellation. |
| Vite development proxy   | Local backend API integration.    |
| Browser session handling | Existing backend authentication.  |
| Playwright               | Browser-based end-to-end testing. |

These capabilities will be introduced during M03 and subsequent functional
milestones.

Fetch, FormData, AbortController, and browser session handling are native
platform capabilities rather than additional npm dependencies.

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

| Hook                   | Responsibility                            |
| ---------------------- | ----------------------------------------- |
| `useState`             | Local state and theme preference.         |
| `useContext`           | Shared theme context consumption.         |
| `useEffect`            | Document titles, focus, and persistence.  |
| `useLayoutEffect`      | Effective document theme synchronization. |
| `useRef`               | Retaining the previous pathname.          |
| `useSyncExternalStore` | Browser system theme subscription.        |

The ThemeProvider demonstrates that React's existing state and lifecycle
capabilities are sufficient for the current shared presentation requirements.

Detailed component composition, provider lifecycle, and dependency
boundaries are maintained in the
[Frontend Architecture](./ARCHITECTURE.md).

### 4.2. TypeScript

TypeScript provides static typing for component properties, state, supported
domain values, and future backend request and response contracts.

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
- Production build generation.

React integration is provided by `@vitejs/plugin-react`.

The existing Vite configuration also contains the Vitest configuration.

Application Shell and design tokens development required no additional
Vite plugin or separate CSS processing infrastructure.

A development API proxy will be introduced when backend integration begins.

The proxy configuration must follow verified backend integration requirements.

The development proxy is not a production security boundary.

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

The current routes do not implement authentication guards, authorization,
or protected backend resource retrieval.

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

Component styles remain colocated with their corresponding components.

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

Exact token definitions, visual palettes, contrast calculations, layout
dimensions, and component design conventions are maintained in the
[Design System](./DESIGN_SYSTEM.md).

### 5.2. Native Platform Capabilities

| Capability                 | Current Responsibility                     |
| -------------------------- | ------------------------------------------ |
| CSS Custom Properties      | Shared design tokens and semantic colors.  |
| CSS Flexbox                | Flexible headers and navigation.           |
| CSS Grid                   | Responsive management workspace.           |
| CSS media queries          | Responsive and accessibility behavior.     |
| CSS `color-scheme`         | Effective color-scheme context.            |
| CSS `light-dark()`         | Native semantic theme color resolution.    |
| CSS `:focus-visible`       | Shared interactive focus styling.          |
| CSS `forced-colors`        | Initial accessibility color adaptations.   |
| CSS system colors          | Forced-colors presentation.                |
| Dynamic viewport units     | Responsive minimum viewport height.        |
| Logical CSS sizing         | Interactive target and control dimensions. |
| `window.matchMedia()`      | System theme detection and subscription.   |
| `window.localStorage`      | Theme preference persistence.              |
| `document.documentElement` | Root document theme synchronization.       |
| `document.title`           | Route-specific document titles.            |
| `HTMLElement.focus()`      | Programmatic navigation focus.             |
| Native HTML `select`       | Accessible theme preference selection.     |

These capabilities do not introduce additional npm dependencies.

Native implementations must still be evaluated for compatibility,
accessibility, reliability, failure handling, and maintainability.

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

No external theme management library, custom selection widget, separate
theme persistence service, or additional backend endpoint is required.

Account-synchronized preferences and live cross-tab synchronization have
not been implemented.

A separate pre-render theme initialization script has not been introduced.

A brief difference between the initial browser color scheme and a persisted
explicit preference remains possible.

### 5.4. Shared UI Strategy

Reusable UI components will be introduced incrementally through
`feature/shared-ui` and subsequent functional milestones.

The established approach uses React, TypeScript, native HTML, CSS Modules,
and shared design tokens.

An external component framework is not currently required.

Lucide remains a possible icon library candidate rather than an installed
or mandatory dependency.

Additional CSS analysis, accessibility, iconography, or component
documentation tools may be evaluated when actual requirements justify them.

### 5.5. Browser Compatibility

The current styling and theme implementation targets modern browsers.

Native CSS feature support remains distinct from Node.js compatibility
and successful production compilation.

Support for the selected native color function can be inspected through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

The expected result in a compatible browser is `true`.

The application does not currently maintain a parallel legacy theme system.

Successful builds and DOM-based automated tests do not establish:

- Actual browser color resolution.
- Responsive layout correctness.
- Native control appearance.
- Focus indicator visibility.
- Interactive target dimensions.
- Forced-colors compatibility.
- Complete WCAG 2.2 Level AA conformance.

The project targets WCAG 2.2 Level AA without claiming complete conformance.

A complete browser compatibility policy and validation matrix have not yet
been established.

Additional browser fallbacks should be introduced only when supported
browser requirements justify their complexity.

## 6. HTTP Integration and Security Technologies

**Status:** Planned.

### 6.1. Native HTTP Communication

The native Fetch API is selected for communication with the backend.

It provides the initial capabilities required for REST requests, JSON
handling, form submissions, multipart uploads, session-compatible requests,
HTTP status inspection, and request cancellation.

A lightweight shared HTTP client will centralize:

- API base path handling.
- Common request construction.
- JSON and empty response handling.
- HTTP status evaluation.
- Appropriate error normalization.
- CSRF-related request configuration.
- Request cancellation.

Fetch does not automatically reject every unsuccessful HTTP response status.

The shared HTTP client must explicitly handle relevant error responses.

Feature-specific API operations remain within their corresponding feature
boundaries.

Axios or another external HTTP client is not initially required.

### 6.2. File Uploads and Image Delivery

Cover and page image uploads will use native `FormData`.

Multipart boundaries must be generated by the browser.

The frontend must not manually construct multipart boundaries or encode
uploaded images as Base64 without justification.

The initial upload interface should communicate operation status and
file-level progress where applicable.

Standard Fetch requests do not provide a straightforward, portable
upload-byte progress event equivalent to `XMLHttpRequest.upload`.

Precise upload-byte progress is not required by the initial MVP.

An alternative upload mechanism may be evaluated if an actual requirement
emerges.

Artwork should be retrieved through appropriate backend content endpoints.

Image elements should reference image resources directly where applicable.

Progressive loading and selective preloading should support the reading
experience.

Public artwork and creator-restricted content retain distinct access
requirements.

### 6.3. Authentication and Session Handling

The frontend will preserve the backend's existing session-based
authentication model.

Session cookies remain managed by the browser and backend.

The planned implementation will retrieve authenticated identity, represent
session state, support login and logout, handle expired sessions, and
respect backend authorization decisions.

CSRF protection must follow the backend contract.

JWT-based authentication, OAuth-based authentication, and external identity
providers are not introduced by the initial frontend MVP.

Any future authentication architecture change must be coordinated with
backend development.

### 6.4. Browser Storage and Client-Side Security

Browser storage may contain non-sensitive presentation preferences.

It must not contain passwords, session identifiers, authentication
credentials, sensitive administrative information, or unjustified private
backend resource data.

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

Detailed HTTP contracts and security integration responsibilities are
maintained in the [API Integration](./API_INTEGRATION.md) and
[Frontend Architecture](./ARCHITECTURE.md).

## 7. Development Environment and Package Management

### 7.1. Recorded Local Environment

The following environment was used for Technical Foundation, Application
Shell, and design tokens development.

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

The environment has supported dependency installation, development server
execution, client-side routing, automated tests, coverage generation, and
production builds.

No immediate hardware or operating system migration was required for the
recorded implementation and automated validation.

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

Dependency upgrades must remain intentional, reviewed, and validated.

### 7.4. Local Service Configuration

The planned local integration environment uses:

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend and backend run independently.

PostgreSQL remains managed by the backend development environment.

The current placeholder-based frontend operates without the backend or
PostgreSQL.

The actual Vite terminal output remains authoritative for the development
server address.

### 7.5. Environment Evolution

Future dependency and runtime upgrades must consider:

- Node.js support.
- Operating system compatibility.
- Native dependency compatibility.
- Browser availability and support.
- Modern CSS feature support.
- Playwright browser requirements.
- Available memory and storage.

The project must not indefinitely retain unsupported or insecure dependency
versions solely to preserve compatibility with older hardware.

The existing Intel-based macOS environment may eventually require
migration.

The architecture and dependency management strategy should support a newer
development environment without unnecessary application restructuring.

## 8. Code Quality and Testing Toolchain

### 8.1. ESLint

ESLint provides static code analysis through its flat configuration format.

The configuration is maintained in `eslint.config.js`.

It includes JavaScript and TypeScript recommendations, React Hooks rules,
and React Refresh integration.

Generated build and coverage directories are excluded from static analysis.

The Application Shell and design tokens implementations preserve the
existing ESLint configuration.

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

### 8.4. Automated Testing Technologies

Vitest provides the selected unit, component, provider, and routing
integration testing infrastructure.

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

`MemoryRouter` and `renderHook` are supplied by existing dependencies.

No separate router or provider testing framework is required.

The shared test initialization remains in `src/test/setup.ts`.

Test discovery supports `.test.ts`, `.test.tsx`, `.spec.ts`, and
`.spec.tsx` files according to the established configuration.

The design tokens implementation preserves the existing Vitest and coverage
configuration.

### 8.5. Test Environment Limitations

jsdom supports DOM-based testing without launching a real browser.

Browser APIs may be simulated through controlled test doubles.

Theme tests use media query substitutes, storage failure simulation,
native event behavior, and document attribute assertions.

Vitest has reported informational diagnostics regarding jsdom environment
initialization cost.

These diagnostics do not represent test failures.

The existing test isolation configuration remains unchanged.

Alternative worker pools or relaxed isolation should only be considered
when a reproducible performance problem justifies the change.

Reliable test isolation remains more important than speculative execution
time improvements.

V8 coverage reports are available in terminal, HTML, and LCOV formats.

Generated reports are stored in `coverage/`.

CSS files remain outside the current TypeScript and React coverage scope.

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
- Public discovery and reading.
- Creator Studio workflows.
- Administrative moderation.
- Frontend and backend integration.
- Representative browser-level theme regression testing.

Playwright is not currently installed.

Its introduction remains planned for M03 and subsequent functional
milestones.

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

The current implementation requires no additional npm scripts.

Vite preview is intended for local build validation rather than final
production hosting.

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

### 9.3. Infrastructure Boundaries

The workflow uses read-only repository contents permission and disables
checkout credential persistence.

The current workflow does not require application-specific secrets,
deployment permissions, backend services, PostgreSQL, backend file storage,
browser binaries, or external testing services.

Actions are referenced by major version tags.

Pinning external actions to immutable commit SHAs may be evaluated as an
additional supply chain security improvement.

The frontend workflow remains independent of backend continuous integration.

No deployment stage is currently configured.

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

### 9.5. Integration History and Current Status

The initial CI workflow was successfully validated through pull request #4
and subsequent execution on `main`.

The first protected pull request integration was completed through
`docs/technical-foundation-completion`.

M01 was formally completed on December 3, 2026.

The Application Shell was subsequently integrated through pull request #6.

The design tokens implementation preserves the existing CI workflow and
repository protection configuration.

Its required remote validation and protected integration remain pending.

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

| Alternative                            | Selected Approach and Rationale                                                                |
| -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Next.js                                | React and Vite provide the required CSR architecture without another rendering framework.      |
| Angular and Vue                        | React is the established application library.                                                  |
| Redux and Zustand                      | Local state and Context satisfy current state management requirements.                         |
| TanStack Query                         | Lightweight HTTP infrastructure and feature-owned asynchronous state are sufficient initially. |
| Axios                                  | Native Fetch provides the intended HTTP capabilities.                                          |
| Tailwind CSS                           | Native CSS, CSS Modules, and Custom Properties provide sufficient styling capabilities.        |
| Bootstrap and Material UI              | Application-owned components support the selected editorial design direction.                  |
| Runtime CSS-in-JS                      | CSS Modules provide component style scoping without an additional styling runtime.             |
| Jest                                   | Vitest aligns with the existing Vite and TypeScript environment.                               |
| Cypress                                | Playwright is the selected future browser automation tool.                                     |
| Elasticsearch                          | Public search remains a backend responsibility.                                                |
| Nx and Turborepo                       | Independent repositories do not require monorepo orchestration.                                |
| Advanced React Router modes            | Declarative Mode satisfies current routing and layout requirements.                            |
| Accessibility-specific libraries       | Native semantics and browser capabilities support the initial implementation.                  |
| External theme libraries               | React Hooks, Context, browser APIs, and native CSS satisfy current theme requirements.         |
| Sass, Less, and token generation tools | Native CSS Custom Properties provide sufficient shared visual infrastructure.                  |
| Custom theme selection widgets         | Native HTML select provides the required semantic and interaction foundation.                  |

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

Storybook may also be considered if future component complexity or
documentation requirements justify dedicated infrastructure.

No additional technology should be adopted solely because it is popular
or might become useful in the future.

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

The design tokens implementation introduces:

- No production dependency additions.
- No development dependency additions.
- No dependency version updates.
- No Node.js or npm migration.
- No Vite configuration changes.
- No Vitest or coverage configuration changes.
- No ESLint configuration changes.
- No CI workflow changes.
- No repository protection changes.

The previous audit remains historical evidence rather than a current
security guarantee.

A successful dependency audit does not establish the absence of all
application vulnerabilities.

Dependency auditing should remain part of appropriate dependency review
and security maintenance.

Repeated audits are not required solely because CSS or documentation
files have changed.

### 11.4. Incremental Dependency Management

Dependency adoption may be separated from corresponding implementation
when doing so improves reviewability.

Meaningful progress should be committed and pushed regularly.

Artificial commits are not required.

The introduction of a native CSS capability, React Hook, or browser API
does not independently justify adding a new dependency.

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

### 12.3. Design Tokens Bundle Evolution

The design tokens implementation extends the visual foundation without
introducing new dependencies.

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

### 12.4. Consolidated Technical Baseline

| Metric                  | Technical Foundation | Application Shell | Design Tokens |
| ----------------------- | -------------------: | ----------------: | ------------: |
| Production dependencies |                    2 |                 3 |             3 |
| Transformed modules     |                   16 |               102 |           106 |
| HTML                    |              0.39 kB |           0.39 kB |       0.39 kB |
| HTML (gzip)             |              0.26 kB |           0.26 kB |       0.26 kB |
| CSS                     |              0.31 kB |           2.10 kB |       5.82 kB |
| CSS (gzip)              |              0.20 kB |           0.79 kB |       1.48 kB |
| JavaScript              |            219.15 kB |         262.12 kB |     263.75 kB |
| JavaScript (gzip)       |             68.55 kB |          82.97 kB |      83.47 kB |

The current package manifest declares 21 direct development dependencies,
as verified on December 7, 2026.

The design tokens implementation introduces no dependency changes.

The current production bundle measurements do not establish a demonstrated
requirement for immediate optimization.

### 12.5. Latest Local Validation

The latest validated design tokens code reference is `1898b74`.

Consolidated automated validation was executed on December 8, 2026, against
the code implementation and documentation revision available at that time.

| Validation Responsibility | Result |
| ------------------------- | ------ |
| Formatting validation     | Passed |
| ESLint                    | Passed |
| TypeScript validation     | Passed |
| Automated tests           | Passed |
| V8 coverage generation    | Passed |
| Production build          | Passed |
| Git diff whitespace check | Passed |

All 55 automated tests across seven test files passed.

The consolidated coverage execution confirmed the previously recorded
coverage percentages from the theme preference control increment.

Detailed current and historical coverage measurements are maintained in
the [Testing Strategy](./TESTING.md).

The latest consolidated production build recorded:

| Metric              |    Result |
| ------------------- | --------: |
| Transformed modules |       106 |
| HTML                |   0.39 kB |
| HTML (gzip)         |   0.26 kB |
| CSS                 |   5.82 kB |
| CSS (gzip)          |   1.48 kB |
| JavaScript          | 263.75 kB |
| JavaScript (gzip)   |  83.47 kB |
| Build duration      |    410 ms |

Recorded production artifacts:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

The reported asset sizes remain consistent with the sixth code increment.

No new dependency audit result is established by this validation record.

### 12.6. Validation Boundaries

Successful local validation does not independently establish:

- Successful remote validation of the final branch revision.
- Completed protected integration.
- Complete cross-browser compatibility.
- Complete responsive and visual correctness.
- Absence of initial theme presentation differences.
- Complete accessibility conformance.
- Backend integration correctness.
- Functional MVP completion.
- Production deployment readiness.

Complete manual browser validation remains unconfirmed.

Documentation refinement and consolidated automated validation were
completed on December 8, 2026.

The final validation evidence update requires formatting and Git diff
verification before protected integration.

The current project does not define mandatory production bundle size
limits or require a dedicated performance monitoring platform.

Performance improvements should address observed and reproducible
application requirements.

### 12.7. Next Technology Evolution

Following protected integration of `feature/design-tokens`, development
will proceed with `feature/shared-ui`.

Shared UI development should reuse the established React, TypeScript,
CSS Modules, native HTML, and design token infrastructure.

Additional dependencies should only be introduced when corresponding
implementation responsibilities justify them.

M03 — HTTP and Authentication will introduce the initial Fetch-based HTTP
client, development API proxy, shared session infrastructure, CSRF
coordination, protected navigation, and Playwright foundation.

The theme context remains independent of authentication and session state.

### 12.8. Technology Change Management

Significant technology changes should document:

- The problem being addressed.
- Limitations of the existing approach.
- Alternatives considered.
- The selected solution.
- Runtime and dependency compatibility.
- Architectural implications.
- Testing and validation requirements.
- Maintenance and security implications.

Technology documentation must remain synchronized with actual dependency
versions, verified compatibility, established tooling, implemented
capabilities, recorded validation, and known limitations.

Historical measurements must remain distinguishable from current results.

The approved technology stack provides an initial foundation rather than
an irreversible constraint.

The project should remain capable of adopting newer development environments,
compatible runtime versions, and justified improvements without unnecessary
architectural restructuring.

Technology evolution should support the maintainability, reliability,
accessibility, and functional requirements of Metopa.
