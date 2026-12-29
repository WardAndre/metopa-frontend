# Frontend Testing Strategy

## 1. Purpose and Testing Principles

This document defines the testing strategy, automated validation, quality
gates, manual review procedures, regression responsibilities, and acceptance
criteria for the Metopa frontend MVP.

Testing prioritizes observable user behavior, reliable backend integration,
maintainability, accessibility, security, and regression prevention.

This document is the primary reference for frontend test scenarios,
coverage measurements, validation evidence, and quality requirements.

Detailed architectural decisions, endpoint contracts, dependency versions,
and implementation planning remain in their corresponding documents.

Related documentation:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Frontend Roadmap](./ROADMAP.md).

### 1.1. Testing Objectives

The testing strategy aims to:

- Verify functional requirements and important user journeys.
- Prevent regressions.
- Validate frontend and backend integration.
- Preserve authentication, authorization, and ownership boundaries.
- Verify reading, publication, and moderation workflows.
- Support accessible and responsive interface development.
- Maintain reliable application navigation and presentation state.
- Establish predictable reusable component behavior.
- Establish consistent HTTP request and response handling.
- Distinguish HTTP failures, transport failures, and cancellation.
- Support reproducible builds and independent frontend evolution.

### 1.2. Testing Principles

- Test observable behavior and explicit public contracts.
- Prefer deterministic and independently executable tests.
- Introduce tests alongside corresponding implementation changes.
- Cover successful and unsuccessful scenarios.
- Prefer meaningful assertions and appropriate semantic queries.
- Mock external boundaries rather than unnecessary internal components.
- Isolate tests from production data and infrastructure.
- Preserve meaningful regression coverage.
- Balance testing cost against implementation risk.
- Complement controlled tests with real integration when appropriate.
- Record only validation outcomes supported by actual evidence.

Test quantity and coverage percentages are quality indicators rather than
isolated implementation objectives.

A passing automated suite does not independently establish complete
functional, visual, accessibility, integration, or security correctness.

Mocked HTTP execution must remain distinguishable from actual network
communication.

Manual verification must remain distinguishable from automated end-to-end
testing.

### 1.3. Current Implementation Context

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

The integrated frontend branches established the following merge references:

| Pull Request                 | Merge Commit |
| ---------------------------- | ------------ |
| #6 — Application Shell       | `3fa7fa5`    |
| #7 — Design Tokens           | `f8ee835`    |
| #8 — Shared UI               | `a76394f`    |
| #9 — HTTP Client             | `28a8fba`    |
| #10 — Session Authentication | `492103f`    |
| #11 — User Registration      | `04a9398`    |

The Shared UI branch was integrated on December 9, 2026.
The HTTP Client branch was integrated on December 12, 2026.

Required pull request validation and post-merge continuous integration
completed successfully for the integrated M02 branches. The HTTP
Client branch and Session Authentication branch completed protected
integration with successful pre-merge and post-merge checks.

The historical validated session authentication code reference is:

```text
078cd5e feat: revalidate authenticated sessions on tab visibility changes
```

The consolidated local authentication validation completed successfully
on December 20, 2026, following real backend integration.

Session authentication was integrated through PR #10, merge commit
`492103f`, following its documentation commit `c9dd16c`.

The historical validated registration code reference is:

```text
f9941f8 feat: integrate registration routing and login navigation
```

The consolidated local registration validation completed successfully
on December 24, 2026, following operational browser validation.
Registration documentation was committed at `c52790f` and frontend
PR #11 was integrated at `04a9398` with successful pre- and post-merge CI.

The current protected navigation code reference is:

```text
4bf1b2a feat: implement role-based administrative route protection and navigation
```

Local automated and operational protected navigation validation was
completed on December 28–29, 2026, against the updated backend
reference `backend-mvp-v0.1.4`. The current branch is undergoing
documentation closure, before protected frontend integration.

The current automated suite contains:

| Scope                                                | Test Files | Passing Tests |
| ---------------------------------------------------- | ---------: | ------------: |
| Application composition, layouts, routing and guards |          8 |           122 |
| Theme infrastructure                                 |          2 |            21 |
| Shared UI                                            |          6 |            39 |
| Shared HTTP and CSRF infrastructure                  |          4 |            69 |
| Authentication and registration APIs                 |          2 |            64 |
| Authentication provider                              |          4 |            54 |
| Authentication and registration presentation         |          3 |            52 |
| Registration form validation                         |          1 |            48 |
| Authentication return destination validation         |          1 |            77 |
| **Total**                                            |     **31** |       **546** |

The preceding HTTP Client baseline contained 146 tests across 16
test files. Session authentication added 121 tests, reaching 267
in 24 files. Registration added 114 tests, reaching 381 in 27
files. Protected navigation adds 165 passing tests and four new
test files. Both ordinary and coverage-enabled execution passed
all 546 tests across 31 files.

The new or extended suites cover current identity roles, authentication
and role guards, protected-route and public-route behavior, strict
return destination validation, return navigation through login and
registration, and role-aware links in the shared layouts. Existing
session lifecycle tests were updated for the role-bearing identity
without replacing their established scenarios.

Overall V8 coverage reached 98.67% statements, 97.94% branches,
100% functions, and 98.65% lines. All four metrics reached 100%
for the two guards, AppRouter, AccessDeniedPage, returnDestination,
authApi and MainLayout. Complete coverage remains distinct from
complete browser behavior or backend authorization.

Initial real backend integration was performed on December 10–11,
2026, against the historical backend reference:

```text
backend-mvp-v0.1.0
4bfc47e
```

It established real HTTP communication, session authentication, CSRF
handling, registration, logout, cancellation, transport failure
classification, and connectivity recovery. It identified a backend
security response inconsistency involving HTTP 403 and HTTP 401.

The independent backend correction was integrated on December 15,
2026, through backend PR #41, merge commit `2c9134e`, with 504
passing tests, successful pre- and post-merge CI, and executable
JAR/HTTP validation.

The published session authentication integration reference was:

```text
backend-mvp-v0.1.1
2c9134e
```

The permanent frontend authentication implementation was validated
against that corrected reference on December 18–20, 2026, using
the actual browser interface, local PostgreSQL test database,
temporary backend storage, the backend JAR, and the Vite proxy.

The browser scenarios confirmed initialization, login, logout,
session persistence and navigation continuity, cross-tab session
invalidation detected on visibility revalidation, and recovery
from backend unavailability.

No further frontend implementation or backend source correction
was required during the operational validation.

Registration contract verification identified a backend password encoder
mismatch: the documented 12–128 UTF-16 code unit contract exceeded
the BCrypt limit of 72 UTF-8 bytes. The independent backend correction,
PR #42, integrated on December 22, 2026, with 522 passing tests and
successful pre-merge and post-merge CI.

The historical registration integration reference is:

```text
backend-mvp-v0.1.2
61c312a
```

Registration integration against the updated backend JAR was manually
validated on December 23–24, 2026, including functional account
creation, login continuity, duplicate account conflicts, password
boundary and preservation cases, recovery after backend interruption,
and local session cookie inspection.

The explicit SameSite setting was absent from the registration
cookie observation. The independent backend PR #43 corrected
this on December 26, 2026 (merge commit `0f14fdf`, tag
`backend-mvp-v0.1.3`), with 524 passing tests and successful real
HTTP and browser validation. No frontend code change was needed.

Protected navigation contract verification identified the need for
the effective role representation in the current identity response.
The independent backend PR #44 integrated that extension on
December 27, 2026, with 530 passing tests, no failures, errors or
skipped tests, and approved pre- and post-merge CI.

The current backend integration reference is:

```text
backend-mvp-v0.1.4
fd21ac09269271a8c7d859e2c9ba340e94405d3f
```

All four earlier backend tags remain preserved. Operational
protected navigation validation against v0.1.4 confirmed anonymous
redirects, safe internal destinations, regular and administrative
presentation, session loss and renewed authentication, and actual
administrative HTTP 401, 403 and 200 outcomes. See Sections 8.17
and 12.23–12.25.

Other resource-specific API integration and automated browser E2E
infrastructure remain planned. M03 remains in progress.

## 2. Testing Levels and Technology Stack

### 2.1. Testing Levels

The frontend testing strategy defines four complementary automated levels.

| Level            | Responsibility                                    | Current Status                                                |
| ---------------- | ------------------------------------------------- | ------------------------------------------------------------- |
| Unit             | Independently testable logic and transformations. | Implemented                                                   |
| Component        | Observable React interface behavior.              | Implemented                                                   |
| HTTP integration | Request construction and response interpretation. | Shared transport, authentication and registration implemented |
| End-to-end       | Complete workflows in a real browser environment. | Planned                                                       |

Routing, provider, and application composition tests are established
specializations of component testing.

Manual browser and real backend validation complement automated testing.

No fixed testing pyramid ratio is required.

The appropriate distribution depends on implementation complexity,
behavior, and risk.

### 2.2. Unit Testing

Unit tests should validate independently testable responsibilities such as:

- HTTP request construction.
- Relative API path validation.
- Response interpretation.
- Error normalization.
- Theme preference resolution.
- Search parameters and pagination.
- Form validation.
- Session state transitions.
- Reader navigation and page ordering.
- Reading position transformations.
- Reading progress coordination.

Pure functions should be preferred when they improve implementation clarity
and testability.

Unit tests must not require a running backend.

### 2.3. Component and Integration Testing

Component tests verify relevant rendering, semantics, user interactions,
application state, loading states, error feedback, navigation, and
confirmation behavior.

Routing integration tests exercise actual route configuration and shared
layouts through React Router.

Provider tests exercise the actual provider through its public consumption
contract.

Application composition tests verify that established providers, routing,
layouts, and shared components work together.

Shared UI tests exercise explicit component properties, native HTML
semantics, accessible queries, and simulated user interactions.

ErrorState and EmptyState exercise their composition with the actual
shared Button component.

Focused shared component tests do not require application-level providers
or backend services unless their explicit contracts require them.

### 2.4. HTTP Integration Testing

The shared HTTP infrastructure is tested through controlled Fetch behavior
using Vitest.

Established transport testing responsibilities include:

- HTTP methods, paths, parameters, headers, and bodies.
- Same-origin credential configuration.
- Explicit redirect handling.
- JSON serialization.
- Native form-encoded and multipart request bodies.
- JSON and empty response contracts.
- Native Response access.
- HTTP error normalization.
- Problem Details normalization.
- Transport and response-body reading failures.
- Dynamic CSRF header support.
- Native request cancellation.

The CSRF helper and authentication feature API now have dedicated
HTTP tests using controlled Fetch responses. These verify fresh
CSRF retrieval, runtime contract validation, form-encoded login,
empty logout responses, identity retrieval, and failure propagation.

Future resource-specific feature HTTP tests must verify operation-specific
request construction, state reconciliation, and contextual recovery.

Mocked HTTP tests do not independently establish compatibility with the
actual backend.

Initial real backend connectivity was therefore validated separately using
curl, Chrome DevTools, the Vite development proxy, and the actual shared
HTTP client.

Permanent authentication was then validated through the actual
frontend browser interface against the corrected backend tag.

The corresponding evidence is maintained in Sections 8.14 and 8.15.

### 2.5. End-to-End Testing

End-to-end tests will exercise important user journeys using a real browser,
the actual frontend, a pinned backend revision, and isolated test resources.

Playwright is the selected E2E framework.

Its implementation remains planned for:

```text
ci/e2e-foundation
```

This branch belongs to M03 — HTTP and Authentication.

E2E tests should complement rather than indiscriminately duplicate unit
and component tests.

Temporary component previews and manual browser console integration
do not constitute automated end-to-end testing infrastructure.

### 2.6. Established Testing Tools

| Technology                 | Recorded Version | Responsibility                  |
| -------------------------- | ---------------- | ------------------------------- |
| Vitest                     | 5.1.2            | Automated test execution.       |
| React Testing Library      | 16.3.3           | Component and Hook testing.     |
| Testing Library DOM        | 10.4.2           | Semantic DOM queries.           |
| Testing Library jest-dom   | 8.0.0            | DOM-specific assertions.        |
| Testing Library user-event | 14.6.13          | User interaction simulation.    |
| jsdom                      | 31.0.1           | DOM testing environment.        |
| Coverage V8                | 5.1.2            | Source code coverage reporting. |
| React Router               | 8.5.3            | Routing integration testing.    |

React Router is a production dependency that also provides MemoryRouter
for controlled routing tests.

React Testing Library provides renderHook for focused provider testing.

Vitest provides spies, mocks, browser global stubs, and lifecycle utilities.

Native browser and Fetch-compatible objects are used where appropriate
during HTTP testing.

The Design Tokens, Shared UI, HTTP Client, and Session Authentication
implementations introduce no additional testing dependencies.

The authoritative dependency inventory is maintained in
[Technology Stack](./TECH_STACK.md).

### 2.7. Planned and Optional Tools

| Tool                      | Status   | Responsibility                       |
| ------------------------- | -------- | ------------------------------------ |
| Playwright                | Planned  | Browser-based E2E testing.           |
| Mock Service Worker       | Optional | Request interception when justified. |
| axe-core or equivalent    | Optional | Additional accessibility automation. |
| Visual regression tooling | Optional | Automated visual comparison.         |

Additional tools should only be introduced when actual requirements
justify their adoption.

Mandatory paid testing services, competing test runners, multiple E2E
frameworks, and dedicated test management platforms are not required.

The established Shared UI implementation does not require Storybook,
a separate component testing framework, or permanent component preview
infrastructure.

The HTTP client does not require an additional HTTP mocking library
or a separate test runner.

## 3. Test Organization and Configuration

### 3.1. Test Organization

Unit, component, provider, routing, and HTTP tests remain colocated
with their corresponding source responsibilities.

Current test locations:

```text
src/
├── app/
│   ├── layouts/
│   │   ├── MainLayout.test.tsx
│   │   ├── ManagementLayout.test.tsx
│   │   └── ReaderLayout.test.tsx
│   ├── providers/
│   │   ├── AuthProvider.operations.test.tsx
│   │   ├── AuthProvider.refresh.test.tsx
│   │   ├── AuthProvider.test.tsx
│   │   ├── AuthProvider.visibility.test.tsx
│   │   └── ThemeProvider.test.tsx
│   ├── router/
│   │   ├── AppRouter.test.tsx
│   │   ├── AuthenticationReturnNavigation.test.tsx
│   │   ├── RequireAuthentication.test.tsx
│   │   └── RequireRole.test.tsx
│   └── App.test.tsx
├── features/
│   └── auth/
│       ├── api/
│       │   ├── authApi.test.ts
│       │   └── registrationApi.test.ts
│       ├── components/
│       │   └── AuthControls.test.tsx
│       ├── navigation/
│       │   └── returnDestination.test.ts
│       ├── pages/
│       │   ├── LoginPage.test.tsx
│       │   └── RegistrationPage.test.tsx
│       └── validation/
│           └── registrationValidation.test.ts
├── shared/
│   ├── api/
│   │   ├── csrf.test.ts
│   │   ├── httpClient.test.ts
│   │   ├── httpError.test.ts
│   │   └── httpRequestOptions.test.ts
│   ├── theme/
│   │   └── ThemeSelector.test.tsx
│   └── ui/
│       ├── Button/
│       │   └── Button.test.tsx
│       ├── Input/
│       │   └── Input.test.tsx
│       ├── Select/
│       │   └── Select.test.tsx
│       ├── LoadingIndicator/
│       │   └── LoadingIndicator.test.tsx
│       ├── ErrorState/
│       │   └── ErrorState.test.tsx
│       └── EmptyState/
│           └── EmptyState.test.tsx
└── test/
    ├── AuthContextFixture.tsx
    └── setup.ts
```

The current inventory contains thirty-one automated test files.
AuthContextFixture and setup are supporting test utilities rather
than independently discovered test files.

Each of the six general-purpose shared UI components has a dedicated
colocated automated test file.

The shared API infrastructure contains four test files associated
with three production implementation modules.

`httpRequestOptions.test.ts` separates request format and configuration
scenarios from the primary HTTP client suite.

SkipLink is exercised through routing integration tests.

The shared theme context is exercised through provider and selector tests.

The authentication context is exercised through provider tests and
consumer tests. Provider suites separate initialization, operations,
refresh, and visibility responsibilities.

The feature API, authentication and registration presentation, and
pure registration form validation suites remain colocated in
`src/features/auth`. The controlled context fixture
is available in `src/test` for focused route and layout tests.
Protected navigation tests exercise controlled role-bearing identity
states. AccessDeniedPage is exercised by its consuming guard and
routing tests instead of requiring a separate dedicated test file.
The pure return-destination helper has a colocated unit test suite;
the return-navigation integration suite exercises real authentication
pages and route guards using controlled session and API outcomes.

A dedicated test file is not required for every production source file
when its behavior is appropriately covered by a higher-level test.

Future feature tests should remain within their corresponding feature
boundaries.

Illustrative future organization:

```text
src/features/discovery/
├── api/
│   ├── works.ts
│   └── works.test.ts
├── components/
│   ├── WorkCard.tsx
│   ├── WorkCard.module.css
│   └── WorkCard.test.tsx
└── pages/
    ├── DiscoveryPage.tsx
    └── DiscoveryPage.test.tsx
```

This example does not represent currently implemented discovery files.

### 3.2. Test Naming

Preferred test file naming conventions:

- `*.test.ts`
- `*.test.tsx`

The configured discovery pattern also supports:

- `*.spec.ts`
- `*.spec.tsx`

Test descriptions use English and describe expected behavior.

Established examples include:

```text
renders the Metopa heading
preserves focus when only the search parameters change
follows system preference changes
allows theme selection when browser storage cannot be written
renders an accessible button
does not submit a form by default
supports explicit form submission
supports uncontrolled selection interactions
renders an accessible status with the default message
```

Implemented authentication examples include:

```text
establishes the unauthenticated state when the server returns HTTP 401
cancels session initialization when the provider is unmounted
serializes session revalidation and detects an expired session
does not automatically revalidate while login is pending
disables the form during login and navigates after identity confirmation
```

Future functional examples include:

```text
displays an empty state when no works are available
prevents duplicate publication submissions
```

Test names should remain understandable in terminal and CI reports.

### 3.3. Vitest Configuration

The established configuration is maintained in `vite.config.ts`.

The HTTP Client branch adds the development API proxy while preserving
the existing Vitest configuration.

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  test: {
    globals: false,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.{test,spec}.{ts,tsx}', 'src/test/**', 'src/**/*.d.ts'],
    },
  },
})
```

Vitest global test functions remain disabled.

Tests explicitly import the functions required by their implementation.

All HTTP test files are discovered through the existing test inclusion
pattern.

The Vite proxy supports real development integration but is not required
for the mocked HTTP test suite.

No additional test project, browser runner, worker configuration,
coverage exclusion, or test-specific Vite plugin was required.

### 3.4. Shared Test Setup

The established `src/test/setup.ts` contains:

```ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
```

The shared setup registers DOM-specific assertions and cleans up rendered
components after each test.

Additional shared initialization should remain limited to genuinely
shared responsibilities.

Feature-specific fixtures and browser substitutes should remain local
where practical.

A centralized rendering abstraction has not been introduced.

The Shared UI, HTTP client, and authentication tests reuse the
existing setup without modification.

AuthContextFixture was introduced as a focused rendering fixture,
not as global test initialization or a general-purpose rendering
abstraction. It supplies controlled session state and operation
behavior without maintaining a real session.

The availability of jest-dom does not imply that every conceivable
DOM assertion is provided as a registered matcher.

Tests should use supported assertions or relevant native DOM properties.

### 3.5. Test Environment

jsdom provides DOM functionality without launching a real browser.

It supports component rendering, DOM assertions, controlled browser state,
and simulated user interactions.

It does not establish actual browser layout, visual CSS correctness,
complete browser history behavior, or real backend integration.

In particular, the Shared UI tests do not independently validate:

- Actual component dimensions.
- Real browser color resolution.
- Native control appearance.
- CSS animation presentation.
- Reduced-motion rendering.
- Actual assistive technology announcements.
- Complete keyboard behavior across browser environments.

The HTTP tests do not independently validate:

- Actual browser cookie handling.
- Real network connectivity.
- Vite proxy behavior.
- Backend authentication filter behavior.
- Actual multipart transmission.
- Browser-specific transport diagnostics.
- Production infrastructure behavior.

Vitest reports informational diagnostics regarding jsdom environment
initialization costs.

These diagnostics do not represent test failures.

The existing isolation configuration remains unchanged.

Alternative worker pools, including `vmThreads`, reduced isolation,
or specialized non-DOM test environments should only be evaluated
when reproducible performance limitations justify the change.

Reliable test isolation remains a priority.

Detailed execution observations are maintained in Section 12.7.

## 4. Testing Conventions, Isolation, and Mocking

### 4.1. Semantic Queries and User Interactions

Prefer semantic queries such as:

- `getByRole`.
- `getByLabelText`.
- `getByText`.
- `findByRole`.
- `queryByRole`.

Test-specific identifiers should only be used when semantic queries are
insufficient or inappropriate.

Testing Library user-event should be preferred for meaningful interactions,
including clicking, typing, selecting options, keyboard navigation, and
form submission.

Asynchronous interactions must be awaited where appropriate.

Tests should wait for observable application state rather than use
arbitrary fixed delays.

Use parameterized tests when scenarios share equivalent expectations.

Use `within` when assertions must be scoped to a particular semantic
region.

Example:

```tsx
const header = screen.getByRole('banner')

expect(within(header).getByRole('combobox', { name: 'Tema' })).toBeInTheDocument()
```

Native shared controls should be identified through their accessible
roles and names whenever appropriate.

An accessible name may differ from a visually perceived string because
accessible name computation follows its own rules.

### 4.2. Assertion Strategy

Assertions should verify observable outcomes or explicit public contracts.

Relevant examples include:

- Expected content is rendered.
- A navigation destination is reached.
- A loading state is removed.
- A disabled action remains unavailable.
- Accessible error feedback is displayed.
- A consequential operation requires confirmation.
- The document title is updated.
- Keyboard focus reaches the expected element.
- The effective document theme is updated.
- A preference is persisted.
- A form control receives its expected value.
- A field description is associated with its control.
- An optional interface action invokes its supplied callback.
- An HTTP request uses the expected path and configuration.
- An error preserves the actual HTTP response status.
- A cancellation preserves the original reason.

Focused component tests may verify delegated callback behavior.

Application integration tests should verify the resulting application state.

CSS class and document attribute assertions do not independently establish
visual correctness.

Native selection state can be inspected through supported assertions
or appropriately typed DOM properties.

Examples:

```tsx
expect(select).toHaveValue('a')
```

```tsx
const option = screen.getByRole<HTMLOptionElement>('option', {
  name: 'Categoria A',
})

expect(option.selected).toBe(true)
```

Unsupported matchers must not be introduced under the assumption that
they are available through jest-dom.

### 4.3. Routing Test Context

Focused routing tests use MemoryRouter, the actual ThemeProvider,
and a controlled authentication context.

The historical HTTP Client rendering helper provided MemoryRouter and
ThemeProvider around AppRouter. The authentication implementation adds
the required authentication context through AuthContextFixture.

The current composition for focused routing tests is conceptually:

```mermaid
flowchart TD
    Test["Focused Routing Test"] --> Theme["ThemeProvider"]
    Theme --> Auth["AuthContextFixture"]
    Auth --> Router["MemoryRouter"]
    Router --> AppRouter["AppRouter"]
```

Tests rendering AppRouter directly must provide the required router,
theme, and authentication contexts. The fixture allows deterministic
session representations, including explicit effective roles for
authenticated users, without starting the real authentication provider
or issuing network requests. The router integration tests use actual
route elements and guards. Return navigation tests may supply a small
stateful test context to model session transitions, rather than
mocking navigation or duplicating the production provider.

Tests rendering App should use its existing ThemeProvider, AuthProvider,
and BrowserRouter composition, without adding duplicate application
providers or a router. Application integration tests control Fetch
when exercising the real authentication provider.

ReaderLayout tests may remain focused on the layout itself because its
dedicated color scheme is provided through CSS rather than shared
context consumption. The reader layout does not directly consume
the authentication controls.

### 4.4. Provider Test Context

ThemeProvider tests exercise its public `useTheme()` contract.

The established local helper follows this approach:

```tsx
function renderTheme() {
  return renderHook(() => useTheme(), {
    wrapper: ThemeProvider,
  })
}
```

State changes not initiated through Testing Library interactions are
coordinated through React's `act` when required.

Tests distinguish selected preference from effective theme.

Example assertions:

```tsx
expect(result.current.preference).toBe('dark')
expect(result.current.resolvedTheme).toBe('dark')

expect(document.documentElement).toHaveAttribute('data-theme', 'dark')

expect(window.localStorage.getItem('metopa.theme')).toBe('dark')
```

Private provider functions should not be exposed solely for testing.

AuthProvider tests exercise the provider through `useAuth()`
and its public state, operation, login, logout, and refreshSession
contract. Controlled feature API mocks and pending promises establish
deterministic lifecycle and operation scenarios.

Tests cover invalid context access, initialization, state transitions,
active-operation restrictions, cancellation, stale results under
StrictMode, explicit revalidation, and document visibility events.

React state updates are coordinated using Testing Library and React
act where appropriate. Test assertions should establish observable
state and operation consequences rather than manipulating provider
refs or exposing internal implementation details.

Visibility tests simulate the document visibility state and events,
restore modified browser state and mocks during cleanup, and verify
the listener lifecycle.

### 4.5. Shared Theme Component Testing

ThemeSelector tests provide controlled ThemeContext values and a mocked
preference change callback.

This avoids importing the application-level ThemeProvider into the
`shared` area.

The component is identified through its accessible name:

```tsx
screen.getByRole('combobox', { name: 'Tema' })
```

Selection interactions use:

```tsx
await user.selectOptions(screen.getByRole('combobox', { name: 'Tema' }), 'dark')
```

Focused tests verify the component's callback contract.

Application integration tests separately verify the actual provider,
document synchronization, preference persistence, and navigation continuity.

Tests must preserve the same architectural dependency direction as
production code.

### 4.6. Search Parameter Assertions

A routing test uses a local test-only component to observe search
parameters within MemoryRouter.

```tsx
function SearchParametersProbe() {
  const { search } = useLocation()

  return <output aria-label="Current search parameters">{search}</output>
}
```

The test verifies the initial search parameters, performs navigation,
confirms the updated parameters, and then verifies focus preservation.

Confirming navigation before checking focus prevents a false-positive
test caused by navigation not occurring.

### 4.7. Test Isolation

Each test must establish its own required state.

Relevant isolation responsibilities include:

- Rendered component cleanup.
- Mock and spy restoration.
- Stubbed browser global restoration.
- Browser storage cleanup.
- Independent router contexts.
- Browser history restoration where required.
- Relevant document title and root attribute state.
- Controlled time and randomness when applicable.
- Independent HTTP response fixtures.
- Fresh AbortController instances when required.

Tests must not depend on execution order.

The shared setup does not reset every browser property.

Tests that modify browser-owned state remain responsible for appropriate
local setup and cleanup.

### 4.8. ThemeProvider Cleanup Order

The ThemeProvider suite explicitly performs component cleanup before
restoring browser substitutes.

```tsx
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()

  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})
```

Unmounting the provider before restoring mocks allows subscription and
document cleanup to execute against the corresponding test environment.

The suite establishes clean preference and document state before
each test.

Other theme-aware application, layout, and routing tests isolate browser
storage and history state where required.

### 4.9. Browser Media Query Mocking

ThemeProvider tests use a controlled `matchMedia` substitute.

The substitute supports:

- Reading the current `matches` value.
- Registering change-event listeners.
- Removing change-event listeners.
- Dispatching controlled system preference changes.

An EventTarget supports listener behavior.

Vitest spies make listener registration and removal observable.

This approach permits deterministic testing without relying on actual
operating system settings.

Stubbed browser globals must be restored after the corresponding tests.

### 4.10. Storage Failure Mocking

Browser storage failures are simulated through spies on Storage methods.

The simulated failures use a `SecurityError` DOMException.

Read failure scenarios verify fallback to the system preference.

Write failure scenarios verify that theme selection remains available
in memory.

The tests exercise the actual provider error handling rather than
replace its persistence implementation.

### 4.11. Test Data and HTTP Mocking

Test data should be explicit, deterministic, limited to the scenario,
and representative of verified backend contracts.

Fixtures must not contain real credentials or sensitive personal
information.

Illustrative route identifiers such as `example-work` and
`example-installment` establish route matching only.

They do not identify actual backend resources.

Shared UI component labels, descriptions, error messages, option values,
and callbacks remain local test data.

They do not establish actual backend validation responses or supported
domain enumerations.

HTTP tests replace the Fetch boundary rather than mock the complete
shared HTTP client.

The primary HTTP client tests use a controlled Fetch mock with local
setup and cleanup.

The established pattern is:

```ts
const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
})
```

Native Response objects and request-related representations are used
where appropriate.

Mocked responses allow deterministic testing of HTTP statuses, content
types, response bodies, and request failure scenarios.

The Fetch mock must not remain active outside its intended test scope.

The CSRF and authentication API suites use the actual shared HTTP
client with controlled Fetch behavior. AuthProvider tests may mock
the authentication API module to isolate lifecycle coordination.
Authentication UI tests use controlled context operations; App tests
exercise the real provider and HTTP client using Fetch mocks.

A successful mocked request does not establish that the corresponding
backend operation exists or accepts the provided representation.

Request interception libraries may be introduced if actual testing
complexity justifies them.

### 4.12. Shared UI Component Testing

Button, Input, Select, LoadingIndicator, ErrorState, and EmptyState do
not require ThemeProvider, BrowserRouter, or a running backend for
their focused automated tests.

Shared visual values are resolved through CSS rather than through direct
component consumption of theme context.

Relevant testing techniques include:

- Semantic role and accessible name queries.
- Associated label queries.
- Native control property assertions.
- User interaction simulation.
- Explicit form submission tests.
- Disabled interaction prevention.
- Callback spies.
- Native identifier and reference assertions.
- Accessible description and invalid-state assertions.
- Controlled and uncontrolled control behavior.
- Message and live-region DOM assertions.

ErrorState and EmptyState reuse the actual shared Button.

Their tests evaluate contextual presentation and delegated actions
rather than duplicate every assertion maintained by the Button suite.

Consumer tests remain responsible for feature-specific consequences.

A Button test may establish that an action callback is invoked.

An authentication test must establish that the resulting login operation
follows the verified backend contract.

### 4.13. Native Control and Dynamic Feedback Assertions

Accessible names, descriptions, native properties, and contextual
message roles remain distinct testing responsibilities.

Relevant form control assertions include:

```tsx
expect(input).toBeRequired()
expect(input).toBeDisabled()
expect(input).toHaveAccessibleDescription('Informe um e-mail válido.')
expect(input).toHaveAttribute('aria-invalid', 'true')
```

The exact description must reflect the corresponding component
properties and rendered associations.

A field error is not necessarily accessible solely because its text
exists somewhere in the document.

The association with the affected control must also be verified.

LoadingIndicator provides status semantics.

ErrorState provides alert semantics for its message.

EmptyState provides status semantics for its message.

Illustrative queries:

```tsx
screen.getByRole('status')
screen.getByRole('alert')
```

Tests can establish that message regions exist, contain the expected
content, and remain appropriately represented when properties change.

They cannot independently establish actual screen reader announcement
timing or compatibility.

Decorative elements should be evaluated according to their explicit
accessibility contracts.

CSS animation behavior remains a browser validation responsibility.

### 4.14. HTTP Request and Response Assertions

HTTP tests should verify the observable request supplied to Fetch.

Relevant assertions include:

- Normalized relative API path.
- Explicit HTTP method.
- Default request behavior.
- Headers and caller-provided header preservation.
- Same-origin credentials.
- Redirect policy.
- Serialized JSON body.
- Native request body identity.
- AbortSignal forwarding.
- Number of Fetch invocations.

The original request headers must not be mutated.

Invalid request configuration should be rejected before Fetch is invoked.

Native body tests must distinguish preservation of a FormData or
URLSearchParams object from actual browser transmission.

For example, a test may establish that a FormData object reaches Fetch
without an explicitly assigned multipart content type.

It does not thereby prove that a real backend received and processed
the multipart request successfully.

Response tests should verify:

- Native Response identity where applicable.
- Successful JSON interpretation.
- Empty response behavior.
- Actual HTTP status preservation.
- Optional normalized Problem Details.
- Unexpected response handling.
- Preservation of underlying error causes.

The generic type parameter of `httpJson<T>()` does not establish runtime
schema validation.

The shared CSRF helper and authentication identity operation perform
additional focused runtime validation. Tests include malformed response
objects, missing fields, incompatible value types, and blank strings.
CSRF tests also cover malformed header names and values.

Mutation tests verify that fresh CSRF retrieval precedes the mutation,
that form-encoded credentials and dynamic headers are transmitted as
expected, and that unsuccessful or cancelled CSRF retrieval prevents
mutation submission.

Transport tests must not assume that Fetch rejects solely because a
response has an unsuccessful HTTP status.

### 4.15. Cancellation Testing

Cancellation tests must distinguish intentional request cancellation
from ordinary transport failures.

The shared HTTP client preserves the original cancellation reason
when cancellation is detected.

Tests should verify:

- Signal forwarding.
- Cancellation before request execution.
- Cancellation during relevant asynchronous operations.
- Preservation of the original cancellation reason.
- Absence of inappropriate transport error conversion.

For asynchronous cancellation assertions, the expected reason must
be established before the asynchronous operation changes the signal state.

Illustrative pattern:

```ts
const controller = new AbortController()
const reason = new DOMException('Request cancelled', 'AbortError')

controller.abort(reason)

expect(controller.signal.reason).toBe(reason)
```

The actual shared HTTP tests exercise cancellation through the
corresponding request and response handling scenarios.

Cancellation of a browser request does not guarantee interruption
of backend processing.

Prevention of stale application state updates remains a responsibility
of the consuming feature.

Mutation cancellation must not be treated as proof that a backend
mutation never executed.

Authentication API tests verify cancellation during the CSRF
prerequisite and preservation of the resulting cancellation reason.
Provider tests establish that cleanup cancels initialization or an
active operation and that obsolete StrictMode results do not overwrite
current state. The provider independently guards state transitions
and prevents overlapping authentication operations.

## 5. Established Automated Test Scenarios

### 5.1. Current Test Inventory

| Test File                                 | Application Shell | Design Tokens | Shared UI | HTTP Client | Session Authentication | User Registration | Protected Navigation |
| ----------------------------------------- | ----------------: | ------------: | --------: | ----------: | ---------------------: | ----------------: | -------------------: |
| `App.test.tsx`                            |                 2 |             3 |         3 |           3 |                      6 |                 6 |                    6 |
| `MainLayout.test.tsx`                     |                 4 |             4 |         4 |           4 |                      5 |                 5 |                    9 |
| `ReaderLayout.test.tsx`                   |                 2 |             2 |         2 |           2 |                      2 |                 2 |                    2 |
| `ManagementLayout.test.tsx`               |                 4 |             4 |         4 |           4 |                      5 |                 5 |                    9 |
| `AppRouter.test.tsx`                      |                21 |            21 |        21 |          21 |                     22 |                30 |                   51 |
| `ThemeProvider.test.tsx`                  |                 0 |            16 |        16 |          16 |                     16 |                16 |                   16 |
| `ThemeSelector.test.tsx`                  |                 0 |             5 |         5 |           5 |                      5 |                 5 |                    5 |
| `Button.test.tsx`                         |                 0 |             0 |         9 |           9 |                      9 |                 9 |                    9 |
| `Input.test.tsx`                          |                 0 |             0 |         8 |           8 |                      8 |                 8 |                    8 |
| `Select.test.tsx`                         |                 0 |             0 |         8 |           8 |                      8 |                 8 |                    8 |
| `LoadingIndicator.test.tsx`               |                 0 |             0 |         4 |           4 |                      4 |                 4 |                    4 |
| `ErrorState.test.tsx`                     |                 0 |             0 |         5 |           5 |                      5 |                 5 |                    5 |
| `EmptyState.test.tsx`                     |                 0 |             0 |         5 |           5 |                      5 |                 5 |                    5 |
| `httpClient.test.ts`                      |                 0 |             0 |         0 |          29 |                     29 |                29 |                   29 |
| `httpError.test.ts`                       |                 0 |             0 |         0 |           8 |                      8 |                 8 |                    8 |
| `httpRequestOptions.test.ts`              |                 0 |             0 |         0 |          15 |                     15 |                15 |                   15 |
| `csrf.test.ts`                            |                 0 |             0 |         0 |           0 |                     17 |                17 |                   17 |
| `authApi.test.ts`                         |                 0 |             0 |         0 |           0 |                     20 |                20 |                   34 |
| `AuthProvider.test.tsx`                   |                 0 |             0 |         0 |           0 |                     12 |                12 |                   12 |
| `AuthProvider.operations.test.tsx`        |                 0 |             0 |         0 |           0 |                     17 |                17 |                   17 |
| `AuthProvider.refresh.test.tsx`           |                 0 |             0 |         0 |           0 |                     12 |                12 |                   12 |
| `AuthProvider.visibility.test.tsx`        |                 0 |             0 |         0 |           0 |                     13 |                13 |                   13 |
| `LoginPage.test.tsx`                      |                 0 |             0 |         0 |           0 |                     13 |                13 |                   13 |
| `AuthControls.test.tsx`                   |                 0 |             0 |         0 |           0 |                     11 |                13 |                   13 |
| `registrationApi.test.ts`                 |                 0 |             0 |         0 |           0 |                      0 |                30 |                   30 |
| `registrationValidation.test.ts`          |                 0 |             0 |         0 |           0 |                      0 |                48 |                   48 |
| `RegistrationPage.test.tsx`               |                 0 |             0 |         0 |           0 |                      0 |                26 |                   26 |
| `RequireAuthentication.test.tsx`          |                 0 |             0 |         0 |           0 |                      0 |                 0 |                   13 |
| `RequireRole.test.tsx`                    |                 0 |             0 |         0 |           0 |                      0 |                 0 |                   13 |
| `returnDestination.test.ts`               |                 0 |             0 |         0 |           0 |                      0 |                 0 |                   77 |
| `AuthenticationReturnNavigation.test.tsx` |                 0 |             0 |         0 |           0 |                      0 |                 0 |                   19 |
| **Total**                                 |            **33** |        **55** |    **94** |     **146** |                **267** |           **381** |              **546** |

Implementation baseline:

| Implementation         | Test Files | Passing Tests | Additional Tests |
| ---------------------- | ---------: | ------------: | ---------------: |
| Technical Foundation   |          1 |             2 |                2 |
| Application Shell      |          5 |            33 |               31 |
| Design Tokens          |          7 |            55 |               22 |
| Shared UI              |         13 |            94 |               39 |
| HTTP Client            |         16 |           146 |               52 |
| Session Authentication |         24 |           267 |              121 |
| User Registration      |         27 |           381 |              114 |
| Protected Navigation   |         31 |           546 |              165 |

An unchanged test count does not imply that the corresponding test file
remains unchanged.

All thirty-one test files passed in both ordinary and coverage-enabled
execution in the latest consolidated protected navigation validation.
The historical registration baseline remains unchanged.

### 5.2. Application Composition

The current App suite contains six tests.

The original scenarios verify:

- Rendering the Metopa heading.
- Rendering the platform description.

The theme and session integration scenarios verify:

- Application rendering and session initialization.
- Public application availability when session retrieval fails.
- Theme preference selection, effective document theme, and persistence.
- Preservation of theme and session initialization across navigation
  between application layouts.
- Authentication controls and logout integration through the real provider.

The tests exercise actual application composition, including ThemeProvider,
AuthProvider, BrowserRouter, and the authentication feature API with
controlled Fetch behavior.

The application provider is not recreated merely because a route or
layout changes.

Session authentication replaced the login placeholder with LoginPage.
Registration replaces the existing registration placeholder with
RegistrationPage without adding a new URL pattern. The App suite
continues to exercise the existing composition rather than duplicating
page-specific tests.

The App suite tests the composition boundary rather than duplicating all
isolated authentication provider and presentation tests.

### 5.3. Shared Layout Tests

MainLayout contains nine tests covering general navigation, semantic
content structure, matched content, relevant header behavior,
authentication controls, and role-aware administrative navigation.

ManagementLayout contains nine tests covering contextual navigation,
matched child content, return navigation, Studio active-section
behavior, authentication controls, and conditional administrative
navigation. Each suite adds four tests to the registration baseline.
These focused layout suites verify presentation rather than backend
authorization.

Main and Management header assertions include the accessible theme
preference control and relevant session-aware controls. Focused tests
provide controlled authentication context values without executing
the session provider's HTTP lifecycle.

ReaderLayout contains two tests covering matched reading and preview
content within the primary semantic content region.

Routing integration tests additionally verify the absence of the
general header, application navigation, management navigation, skip link,
and ThemeSelector from reader routes.

Actual dark reader rendering remains a browser validation responsibility.

### 5.4. Routing Test Distribution

| Test Group                           |  Tests |
| ------------------------------------ | -----: |
| Main Layout routes                   |      5 |
| Reader Layout routes                 |      2 |
| Management Layout routes             |      6 |
| Unknown routes                       |      2 |
| Navigation between layouts           |      1 |
| Keyboard-accessible skip links       |      3 |
| Search parameter focus preservation  |      1 |
| Keyboard recovery from unknown route |      1 |
| Additional login route integration   |      1 |
| Registration and login navigation    |      8 |
| **Registration baseline**            | **30** |

The consolidated AppRouter suite now contains 51 tests, an increase
of 21 over the registration baseline. The added coverage includes
anonymous protected routes, session checking and recovery before
protected layouts mount, public access independently of session
verification, administrative denial and allowed access, and
role-aware navigation. Existing route and accessibility scenarios
were adapted to the appropriate authenticated or anonymous context.
The detailed protected navigation test inventory is in Section 5.17.

The suite exercises actual route matching and layout composition rather
than mocked navigation functions.

### 5.5. Route Test Matrix

All thirteen planned MVP URL patterns are represented.

| Tested Location                                                       | Expected Heading  | Layout     | Access context           |
| --------------------------------------------------------------------- | ----------------- | ---------- | ------------------------ |
| `/`                                                                   | Metopa            | Main       | Public                   |
| `/works/example-work`                                                 | Detalhes da obra  | Main       | Public                   |
| `/login`                                                              | Entrar            | Main       | Guest-oriented           |
| `/register`                                                           | Criar conta       | Main       | Guest-oriented           |
| `/library`                                                            | Minha biblioteca  | Main       | Authenticated            |
| `/works/example-work/read/example-installment`                        | Leitor            | Reader     | Public                   |
| `/studio/works/example-work/installments/example-installment/preview` | Pré-visualização  | Reader     | Authenticated            |
| `/studio`                                                             | Creator Studio    | Management | Authenticated            |
| `/studio/works/new`                                                   | Criar obra        | Management | Authenticated            |
| `/studio/works/example-work`                                          | Gerenciar obra    | Management | Authenticated            |
| `/studio/works/example-work/edit`                                     | Editar obra       | Management | Authenticated            |
| `/studio/works/example-work/installments/example-installment`         | Editar publicação | Management | Authenticated            |
| `/admin/moderation`                                                   | Moderação         | Management | Authenticated with ADMIN |

Representative unknown route scenarios:

| Tested Location   | Expected Heading      | Layout |
| ----------------- | --------------------- | ------ |
| `/unknown`        | Página não encontrada | Main   |
| `/studio/unknown` | Página não encontrada | Main   |

Route tests verify structural presentation, appropriate session and
role conditions, and authentication page integration with the layout
and context. They establish frontend protected navigation and role-aware
presentation, not backend resource availability or actual enforcement of
authorization. See Section 8.17 for independent real HTTP verification
of administrative authorization.

Neither the temporary Shared UI preview nor manual HTTP console testing
constitutes an additional permanent application route.

### 5.6. Navigation and Accessibility Scenarios

Established navigation assertions cover:

- Correct shared layout selection.
- Semantic main content regions.
- Accessible navigation labels.
- Contextual management navigation.
- Current-page semantics.
- Active Studio section identification.
- Route-specific document titles.
- Navigation between layouts.
- Unknown route recovery.
- Programmatic focus behavior.
- Keyboard activation of skip links.

Document title conventions:

| Context | Expected Title         |
| ------- | ---------------------- |
| Home    | `Metopa`               |
| Other   | `Page title \| Metopa` |

Focus policy:

| Navigation Context | Expected Behavior                 |
| ------------------ | --------------------------------- |
| Initial render     | Preserve initial focus.           |
| Pathname change    | Focus main content.               |
| Search change      | Preserve current focus.           |
| Fragment change    | No pathname-based focus transfer. |

Fragment-only behavior represents the established pathname focus
policy rather than a separate dedicated focus test. Return navigation
tests verify fragment preservation. Guard transitions are also tested
for main content focus when authenticated or authorized content becomes
available at the same pathname, and for accessible denial/recovery
presentation without nesting protected layouts.

The search parameter test verifies navigation from `?page=0` to `?page=1`
without transferring focus to main content.

The Studio landing link receives `aria-current="page"` only when its
linked page is current.

Descendant Studio routes retain active-section identification without
incorrect current-page semantics.

### 5.7. Skip Link Tests

The current suite verifies keyboard activation on:

- `/`
- `/studio`
- `/admin/moderation`

Each scenario verifies that:

1. The skip link targets `#main-content`.
2. Initial rendering does not automatically focus main content.
3. The first simulated Tab interaction focuses the skip link.
4. Enter activates the skip link.
5. Main content receives focus.

The main content region uses the established identifier and negative
tab index.

Visual concealment, focused presentation, and actual browser keyboard
behavior require browser validation.

### 5.8. ThemeProvider Test Scenarios

The ThemeProvider suite contains sixteen tests.

| Scenario                                          | Expected Behavior                                |
| ------------------------------------------------- | ------------------------------------------------ |
| Default system preference with light system theme | Resolve to light.                                |
| Default system preference with dark system theme  | Resolve to dark.                                 |
| Persisted light preference                        | Restore light independently of the system.       |
| Persisted dark preference                         | Restore dark independently of the system.        |
| Persisted system preference                       | Resolve using the current system preference.     |
| Invalid persisted preference                      | Fall back to system.                             |
| System preference changes                         | Update the effective theme in system mode.       |
| System change with explicit preference            | Preserve the explicit preference.                |
| Explicit preference persistence and remounting    | Restore the persisted preference.                |
| Returning to system                               | Resolve the current system theme.                |
| Storage read failure                              | Fall back to system.                             |
| Storage write failure                             | Preserve theme selection in memory.              |
| Unavailable `matchMedia`                          | Resolve system preference to light.              |
| Provider unmounting                               | Remove the listener and clean up document state. |
| Previously established document theme             | Restore the previous attribute during cleanup.   |
| Context access outside the provider               | Throw an explicit composition error.             |

The tests exercise the actual provider through its public context contract.

Recoverable browser capability limitations remain distinct from invalid
application composition.

### 5.9. ThemeSelector Test Scenarios

The ThemeSelector suite contains five tests.

| Scenario                     | Expected Behavior                                   |
| ---------------------------- | --------------------------------------------------- |
| Available preference options | Expose Sistema, Claro, and Escuro accessibly.       |
| Explicit dark preference     | Display the selected dark preference.               |
| Select light from system     | Invoke the preference change operation with light.  |
| Select dark from system      | Invoke the preference change operation with dark.   |
| Select system from dark      | Invoke the preference change operation with system. |

The native control is identified through its accessible name `Tema`.

Routing and layout tests verify appropriate selector placement.

Public reading and creator preview omit the selector.

The general-purpose Select implementation does not replace or modify
the established ThemeSelector tests.

### 5.10. Shared UI Component Test Scenarios

| Component        |  Tests | Latest Result |
| ---------------- | -----: | ------------- |
| Button           |      9 | Passed        |
| Input            |      8 | Passed        |
| Select           |      8 | Passed        |
| LoadingIndicator |      4 | Passed        |
| ErrorState       |      5 | Passed        |
| EmptyState       |      5 | Passed        |
| **Total**        | **39** | **Passed**    |

All six suites passed during the original Shared UI validation and
subsequent HTTP Client regression validation.

Detailed component contracts and visual conventions are maintained in
[Design System](./DESIGN_SYSTEM.md).

#### Button

Test file:

```text
src/shared/ui/Button/Button.test.tsx
```

The nine recorded test descriptions are:

1. `renders an accessible button`
2. `uses button as the default type`
3. `handles click interactions`
4. `prevents interactions when disabled`
5. `displays loading feedback and prevents interactions while loading`
6. `does not submit a form by default`
7. `supports explicit form submission`
8. `supports keyboard activation`
9. `supports additional native button properties`

The suite verifies accessible rendering, native button semantics,
interaction handling, default non-submit behavior, explicit submission,
disabled and loading states, keyboard activation, and additional
native properties.

The loading scenario also verifies the disabled state and applicable
`aria-busy` contract.

The initial focused execution identified a difference between expected
and computed accessible names.

Expected:

```text
Entrar (Carregando…)
```

Computed:

```text
Entrar(Carregando…)
```

The expectation was adjusted to reflect accessible name computation
while preserving meaningful loading and interaction assertions.

All nine tests subsequently passed.

Operation lifecycle management and duplicate mutation prevention remain
consumer responsibilities.

#### Input

Test file:

```text
src/shared/ui/Input/Input.test.tsx
```

The eight-test suite covers:

- Accessible text input rendering.
- Associated visible labels.
- Automatically generated and explicit identifiers.
- Relevant native references.
- Description and error associations.
- Required and disabled behavior.
- Additional native properties.
- Controlled and uncontrolled input behavior.

These responsibilities summarize the established scope rather than
reproduce all eight exact test descriptions.

Input uses the native HTML `input` element.

A supplied error establishes the applicable invalid-state representation.

The component does not determine feature-specific validation rules.

#### Select

Test file:

```text
src/shared/ui/Select/Select.test.tsx
```

The eight recorded test descriptions are:

1. `renders an accessible selection control with options`
2. `generates unique identifiers for different selects`
3. `supports explicit identifiers and native refs`
4. `associates descriptions and errors with the select`
5. `supports required and disabled states`
6. `supports additional native select properties`
7. `supports uncontrolled selection interactions`
8. `supports controlled selection values`

The initial combined Input and Select execution identified an unavailable
assertion matcher:

```text
Invalid Chai property: toBeSelected
```

The matcher was replaced with a supported native selection-state
assertion.

No additional assertion library was required.

All sixteen Input and Select tests subsequently passed.

The Select tests do not establish the correctness of future backend
enumeration values or domain-specific option requirements.

#### LoadingIndicator

Test file:

```text
src/shared/ui/LoadingIndicator/LoadingIndicator.test.tsx
```

The four recorded test descriptions are:

1. `renders an accessible status with the default message`
2. `supports a custom loading message`
3. `updates the message while preserving the status region`
4. `hides the decorative spinner from assistive technologies`

Default message:

```text
Carregando…
```

The suite establishes status semantics, custom messages, message region
preservation, and decorative spinner accessibility behavior.

The decorative spinner uses `aria-hidden="true"`.

Actual animation, reduced-motion rendering, and screen reader
announcements remain separate browser validation responsibilities.

#### ErrorState

Test file:

```text
src/shared/ui/ErrorState/ErrorState.test.tsx
```

The five-test suite covers default error presentation, custom titles
and messages, alert semantics, optional recovery actions, delegated
callbacks, and applicable message region behavior.

Default title:

```text
Não foi possível concluir a operação
```

The component requires a contextual message.

Its optional action composes the shared Button with primary presentation.

Interactive recovery actions remain outside the alert message region.

The recorded execution explicitly confirms the scenario:

```text
renders the default title and an accessible error message
```

The suite does not establish actual HTTP classification, request retry
behavior, mutation safety, or successful operation recovery.

#### EmptyState

Test file:

```text
src/shared/ui/EmptyState/EmptyState.test.tsx
```

The five-test suite covers default empty content presentation,
custom titles and messages, status semantics, optional actions,
delegated callbacks, and applicable message region behavior.

Default title:

```text
Nenhum conteúdo encontrado
```

The component requires a contextual message.

Its optional action composes the shared Button with secondary presentation.

Interactive actions remain outside the status message region.

The recorded execution explicitly confirms the scenario:

```text
renders the default title and an accessible status message
```

A legitimate empty result remains distinct from an operational failure.

The consuming feature determines the actual resource state.

#### Shared UI Test Boundaries

The six component suites establish focused presentation and interaction
coverage without requiring backend services or application providers.

Consumer tests remain responsible for:

- Feature-specific validation.
- Submission orchestration.
- Session and authentication behavior.
- HTTP operation lifecycle.
- Error interpretation.
- Recovery consequences.
- Duplicate mutation prevention.
- Resource state reconciliation.
- Feature-level focus management.
- Actual responsive composition.

### 5.11. Current Automated Validation Boundaries

The current suite establishes confidence in:

- Application composition and routing.
- Shared layouts and navigation.
- Structural accessibility.
- Theme management.
- Native controls and accessible field feedback.
- Loading and contextual interface states.
- Shared HTTP request construction.
- Response interpretation.
- Error normalization.
- Request cancellation.
- CSRF retrieval and authentication API request construction.
- Runtime validation of current identity and CSRF information.
- Session state and operation coordination.
- Login, logout, and session recovery presentation.
- Visibility-based revalidation and obsolete-result handling.

The registration suites additionally establish confidence in feature
request construction, runtime account identifier validation, pure
field validation, raw password preservation, contextual form feedback,
local operation cancellation and coordination, and success navigation
without automatic authentication.

It does not independently establish:

- Actual browser light and dark rendering.
- Responsive layout correctness.
- Native control appearance across browsers.
- Focus indicator geometry or visibility.
- Actual interactive target dimensions.
- Complete component-state contrast.
- Actual animation and reduced-motion behavior.
- Forced-colors rendering.
- Complete screen reader compatibility.
- Real backend authentication or authorization correctness.
- Actual browser session cookie behavior.
- Real multipart file transmission.
- Complete functional user journeys.
- Production deployment readiness.

The current 546 automated tests are not browser-based E2E tests.

The session authentication implementation now consumes appropriate
Shared UI components, the HTTP client, and the CSRF helper through
permanent application composition.

The protected navigation suites exercise effective role validation,
route and layout guards, safe return destination logic, and integrated
authentication navigation. Isolated and composition tests do not
replace real browser and backend authorization validation, or future
resource-specific and automated browser E2E coverage.

### 5.12. Shared HTTP Automated Test Scenarios

The original HTTP Client implementation introduced three focused automated
suites. The later CSRF helper tests are recorded in Section 5.14.

| Test File                    |  Tests | Latest Result |
| ---------------------------- | -----: | ------------- |
| `httpClient.test.ts`         |     29 | Passed        |
| `httpError.test.ts`          |      8 | Passed        |
| `httpRequestOptions.test.ts` |     15 | Passed        |
| **Total**                    | **52** | **Passed**    |

The suites exercise two production implementation files:

```text
src/shared/api/httpClient.ts
src/shared/api/httpError.ts
```

The production contracts are documented in
[API Integration](./API_INTEGRATION.md).

The following scenarios describe the established testing scope.

They are not presented as a verbatim inventory of every individual
test description.

#### HTTP Request Infrastructure

The `httpRequest()` scenarios verify:

- Default GET method.
- Default Accept header.
- Same-origin credentials.
- Explicit redirect rejection configuration.
- Native Response return behavior.
- Explicit request method preservation.
- Caller-provided request body preservation.
- Custom header preservation.
- Caller-provided Accept header preservation.
- Query parameter preservation.
- Original header object preservation.
- Native unsuccessful HTTP responses.
- Transport error normalization.
- Preservation of transport failure causes.
- Absence of automatic request retries.
- Rejection of unsupported request paths.
- Preservation of cancellation reasons.

Representative rejected paths include:

```text
/works
https://example.com/api/works
//example.com/api/works
/api/../login
/api/%2e%2e/login
```

The tests establish the expected application request boundary rather
than backend authorization.

#### JSON Response Handling

The `httpJson<T>()` scenarios verify:

- Successful JSON responses.
- Recognized JSON media types.
- Media type parameters and normalization.
- Rejection of empty successful responses.
- Rejection of incompatible successful response content types.
- Rejection of malformed JSON.
- Normalization of unsuccessful HTTP responses.
- Preservation of actual HTTP status.
- Structured Problem Details handling.
- Empty error bodies.
- Non-JSON error bodies.
- Invalid JSON error bodies.
- Unrecognized JSON error structures.
- Failure to read a successful response body.
- Failure to read an unsuccessful response body.
- Preservation of cancellation during body reading.

A successful JSON parse does not independently establish that the
result conforms to a feature-specific TypeScript schema.

#### Empty Response Handling

The `httpVoid()` scenarios verify:

| Scenario                      | Expected Behavior                |
| ----------------------------- | -------------------------------- |
| Empty HTTP 200 response       | Resolve without a return value.  |
| HTTP 204 response             | Resolve without a return value.  |
| Successful non-empty response | Reject with `HttpResponseError`. |

Real login and logout operations were subsequently validated against
the empty response contract.

#### HTTP Error Representations

The `httpError.test.ts` suite contains eight tests.

Its responsibilities include:

- Preservation of the actual HTTP status.
- Normalization of recognized Problem Details fields.
- Removal of unexpected fields.
- Support for partially populated problem information.
- Rejection of invalid status representations.
- Rejection of unsupported problem structures.

Normalized Problem Details may contain:

```ts
interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
}
```

The actual HTTP response status remains authoritative.

A malformed or missing error payload does not eliminate the underlying
HTTP failure.

#### Request Formats and Additional Options

The `httpRequestOptions.test.ts` suite contains fifteen tests.

Its established responsibilities include:

- JSON request serialization.
- Default JSON content type assignment.
- Explicit content type preservation.
- Handling supported falsy JSON values.
- Rejection of conflicting native and JSON body configurations.
- Rejection of unsupported JSON serialization results.
- Propagation of JSON serialization failures.
- Preservation of native URLSearchParams bodies.
- Preservation of native FormData bodies.
- Dynamic CSRF header configuration.
- Native request option forwarding.
- Additional cancellation and response media type scenarios.

The shared HTTP client must not:

- Forward its custom JSON option to Fetch.
- Assign a JSON content type indiscriminately to native request bodies.
- Manually generate multipart boundaries.
- Convert request configuration errors into ordinary transport errors.
- Convert intentional cancellation into a transport failure.

The automated request format tests establish native body handling.

Actual multipart upload transmission remains subject to creator
feature integration validation.

#### HTTP Error Classification

The implemented shared error representations are:

| Representation               | Responsibility                                                            |
| ---------------------------- | ------------------------------------------------------------------------- |
| `HttpError`                  | Unsuccessful HTTP response interpreted by a higher-level client function. |
| `HttpTransportError`         | Non-cancellation Fetch execution failure.                                 |
| `HttpResponseError`          | Unexpected response from an otherwise successful HTTP operation.          |
| Original cancellation reason | Intentional request cancellation.                                         |

The low-level `httpRequest()` function returns unsuccessful native HTTP
responses rather than automatically normalizing them into `HttpError`.

The shared client does not render messages, navigate, invalidate sessions,
or implement feature-specific retry policies.

### 5.13. HTTP Test Correction History

During the Response Handling and Error Normalization increment, the
initial focused execution reported:

| Metric             | Result |
| ------------------ | -----: |
| Test files         |      2 |
| Passing tests      |     36 |
| Failing tests      |      1 |
| Execution duration | 4.57 s |

The failing scenario concerned cancellation while reading a response body.

The assertion initially evaluated `controller.signal.reason` before
the asynchronous cancellation assigned its value.

The resulting expectation was therefore not synchronized with the
actual cancellation operation.

The correction established an explicit cancellation reason before the
asynchronous response-body reading scenario and reused that reason
when aborting the signal.

The corrected assertion preserved the requirement that the original
cancellation reason must be propagated.

During a subsequent partial test-file replacement, a missing closing
delimiter caused a formatting and parsing failure.

The complete test file was restored with the required test group
closure.

No production HTTP behavior needed to be weakened or changed to resolve
these test correction issues.

The corrected focused execution reported:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      2 |
| Tests passed       |     37 |
| Tests failed       |      0 |
| Execution duration | 5.27 s |

The consolidated suite subsequently passed all 131 tests.

Following the Request Formats, Cancellation and CSRF increment, all
52 shared HTTP tests passed.

The final consolidated validation passed all 146 tests.

This history demonstrates the importance of distinguishing production
defects from asynchronous assertion errors and source editing mistakes.

### 5.14. Session Authentication Automated Test Scenarios

The following scenarios describe the established authentication tests
at code reference `078cd5e`. They complement the existing transport
tests without independently repeating every HTTP client scenario.

| Test File                          |   Tests |
| ---------------------------------- | ------: |
| `csrf.test.ts`                     |      17 |
| `authApi.test.ts`                  |      20 |
| `AuthProvider.test.tsx`            |      12 |
| `AuthProvider.operations.test.tsx` |      17 |
| `AuthProvider.refresh.test.tsx`    |      12 |
| `AuthProvider.visibility.test.tsx` |      13 |
| `LoginPage.test.tsx`               |      13 |
| `AuthControls.test.tsx`            |      11 |
| **New dedicated suites**           | **115** |

Six additional tests extend App, AppRouter, MainLayout, and
ManagementLayout. The net suite increase is 121 tests.

#### Shared CSRF Infrastructure

The 17 tests in `src/shared/api/csrf.test.ts` verify:

- Retrieval and construction of the server-defined CSRF header.
- Support for a custom header name provided by the backend.
- Fresh token retrieval on every invocation.
- Rejection of null, primitive, and array payloads.
- Rejection of missing, non-string, and blank header names.
- Rejection of missing, non-string, and blank token values.
- Rejection of invalid native header names and values.
- Propagation of HTTP and transport failures without retrying.
- Signal forwarding and preservation of cancellation reasons.

These tests exercise the shared HTTP client through controlled Fetch
behavior. They do not establish actual backend token invalidation.

#### Authentication Feature API

The historical 20 tests in `src/features/auth/api/authApi.test.ts` cover
the v0.1.1 identity contract and authentication operations:

- Current username retrieval and runtime validation of the representation.
- Rejection of null, primitive, array, missing, non-string, or
  blank username responses.
- Propagation of HTTP 401, HTTP 403, and HTTP 500 identity errors
  without interpreting application authentication state.
- Fresh CSRF retrieval preceding form-encoded login.
- Propagation of login HTTP 401 and HTTP 403 failures.
- Fresh CSRF retrieval preceding an empty-response logout request.
- Propagation of logout HTTP 403 without retrying.
- Prevention of login or logout submission when CSRF retrieval fails
  or is cancelled.
- Separate CSRF retrieval for login and logout.

The feature API is responsible for request construction and response
validation. It does not independently establish authentication state.
The suite was subsequently expanded to 34 tests for the effective role
contract in v0.1.4 (Section 5.17).

#### Provider Initialization

The 12 tests in `src/app/providers/AuthProvider.test.tsx` verify:

- Rejection of authentication context access outside the provider.
- Checking state while initialization is pending.
- Valid authenticated identity and unauthenticated HTTP 401 outcomes.
- Indeterminate state after HTTP 403, HTTP 500, transport failure,
  invalid HTTP response, or invalid user response.
- Cancellation when the provider is unmounted.
- Rejection of obsolete initialization success and failure under
  StrictMode.

The checking, authenticated, unauthenticated, and error states
remain distinct. Non-401 identity failures do not establish logout.

#### Login and Logout Operations

The 17 tests in `AuthProvider.operations.test.tsx` exercise the
provider through its public context operations.

Coverage includes confirmed authentication only after identity
retrieval, contextual login and logout failure handling, preservation
of authenticated identity after logout HTTP 403, operation
serialization, invalid operation states, and lifecycle cancellation.

The provider independently enforces operation restrictions rather
than relying on disabled UI controls alone.

#### Explicit Session Revalidation

The 12 tests in `AuthProvider.refresh.test.tsx` verify:

- Serialized revalidation and detection of an expired or invalid
  session through HTTP 401.
- Recognition of a newly authenticated session after revalidation.
- Recovery from an indeterminate state as either authenticated or
  unauthenticated.
- Indeterminate state after HTTP 403, HTTP 500, or transport failure.
- A subsequent revalidation after a previous failure.
- Rejection while initialization, login, or logout is pending.
- Cancellation during provider unmount.

A mocked HTTP 401 models an invalid session response; it does not
measure an actual backend inactivity timeout.

#### Document Visibility Revalidation

The 13 tests in `AuthProvider.visibility.test.tsx` verify:

- No additional identity request on initialization or when the
  document becomes hidden.
- Identity revalidation when an authenticated tab becomes visible.
- Detection of an expired or terminated session through HTTP 401.
- Indeterminate state on automatic revalidation HTTP 403,
  HTTP 500, or transport failure.
- No automatic revalidation in unauthenticated, error, or checking
  states.
- No overlap with an automatic refresh, login, or logout.
- Removal of the visibility listener when the provider unmounts.

These tests simulate browser visibility events. They are not
a real multi-tab browser execution; that behavior was separately
validated in Section 8.15.

#### Login Page

The 13 tests in `src/features/auth/pages/LoginPage.test.tsx`
exercise login presentation, field validation and focus, native
control behavior, operation progress, contextual failure feedback,
identity confirmation, and the recovery interface.

The form is disabled during login. Navigation occurs after confirmed
identity, not simply after an empty successful login response.

HTTP 401 and HTTP 403 failures receive contextual user feedback.
A failed identity confirmation does not produce authenticated
navigation.

The checking and indeterminate session conditions are distinct
from the unauthenticated credential form. The recovery action
delegates session revalidation to the provider.

Tests do not establish real native browser layout or backend
credential validity.

#### Authentication Controls

The original 11 session authentication tests in
`src/features/auth/components/AuthControls.test.tsx`
verify session-aware presentation and interaction, including
unauthenticated links, authenticated identity and logout,
operation restrictions, failed logout feedback, and explicit
session recovery.

The controls use the feature context rather than independent
identity state. Login-page recovery does not duplicate the
header recovery interface.

MainLayout and ManagementLayout tests establish appropriate
composition of their authentication controls. The reader layout
remains unchanged.

### 5.15. Session Authentication Test Correction History

During the explicit session revalidation increment, a partial
source update introduced the context contract and its tests before
the provider file had been updated.

TypeScript reported that the required `refreshSession` property was
missing from the provider value (TS2741).

The complete provider implementation was then saved and type
checking passed. The focused revalidation suite passed all 12
tests, followed by successful execution of the directly affected
existing suites.

This was an incomplete source update during implementation, not
a reason to weaken the public context contract or remove the tests.

Subsequent visibility and consolidated validation passed.

### 5.16. User Registration Automated Test Scenarios

The consolidated registration implementation at `f9941f8` adds
114 tests relative to the integrated session authentication baseline.

| Test File                          | New Tests |
| ---------------------------------- | --------: |
| `registrationApi.test.ts`          |        30 |
| `registrationValidation.test.ts`   |        48 |
| `RegistrationPage.test.tsx`        |        26 |
| `AppRouter.test.tsx` (22 to 30)    |         8 |
| `AuthControls.test.tsx` (11 to 13) |         2 |
| **Total**                          |   **114** |

The feature reuses existing Vitest, React Testing Library, controlled
Fetch behavior, and authentication context fixtures. Existing
application layout, session provider, and login tests remain passing.
No additional dependency, test framework, or shared test setup change
was required.

#### Registration API — 30 Tests

`src/features/auth/api/registrationApi.test.ts` exercises the actual
shared HTTP client and CSRF helper with controlled Fetch responses.

Request contract — 3 tests:

- CSRF retrieval precedes account creation.
- Only username, email, displayName, and password are submitted.
- Identification fields retain their original values for backend normalization.

Password preservation — 5 tests:

- Leading and trailing spaces.
- 128 ASCII characters.
- 128 multibyte characters.
- Decomposed Unicode characters.
- Special characters.

Response validation — 11 tests:

- Null, primitive, and array representations.
- Missing, non-string, and blank identifiers.
- Incomplete UUID, invalid UUID characters, and surrounding whitespace.
- Empty successful body and invalid JSON.

Registration failures — 6 tests:

- HTTP 400, 403, 409, and 500 without automatic retry.
- Transport error without automatic retry.
- Preservation of cancellation during registration.

CSRF prerequisites — 5 tests:

- No mutation when token retrieval fails with an HTTP or transport error.
- No mutation when the token response is invalid.
- No mutation when token retrieval is cancelled.
- A fresh token is obtained for every registration request.

The backend contract is HTTP 201 with a UUID. The shared JSON helper
requires a successful response and valid JSON; the feature validates
the UUID-shaped identifier rather than separately rejecting all
successful non-201 statuses. The tests do not establish real session
cookie handling or backend account persistence.

#### Pure Registration Validation — 48 Tests

`src/features/auth/validation/registrationValidation.test.ts` exercises
the pure validation function without rendering React or calling Fetch.

| Scenario Group                              |  Tests |
| ------------------------------------------- | -----: |
| Valid complete form and all required fields |      2 |
| Username                                    |      9 |
| Email                                       |      9 |
| Display name                                |      7 |
| Password                                    |     15 |
| Password confirmation                       |      5 |
| Original input preservation                 |      1 |
| **Total**                                   | **48** |

Username scenarios cover blank and whitespace-only values, both length
limits, normalized input length, and lowercase conversion. Email scenarios
cover blank values, the basic required structure, identification
normalization, and the 254-unit boundary. Display name scenarios cover
blank values, one-character and 100-unit valid inputs, trimmed length,
and excessive length.

Password tests cover empty, ASCII-whitespace, Unicode-whitespace, and
tab-only inputs; lengths below and above the contract; 12 and 128 ASCII
units; 128 multibyte characters; 64 supplementary characters counting
as 128 UTF-16 units; decomposed Unicode; leading and trailing spaces;
special characters; and non-breaking spaces. The supplementary
character case above 128 UTF-16 units is rejected.

Confirmation is required and compared exactly, including whitespace,
case, and Unicode normalization differences. The validator does not
modify the original form values.

JavaScript string length tracks the backend's Java String.length()
contract in UTF-16 code units. The frontend does not impose the
former BCrypt byte limit, truncate passwords, or require extra
complexity. The local email check is deliberately basic; these
tests do not demonstrate complete Jakarta Validation parity.

#### Registration Page — 26 Tests

`src/features/auth/pages/RegistrationPage.test.tsx` exercises the
actual form with controlled session and registration API outcomes.

The session-state group covers:

- Accessible required fields and the complete registration form.
- No form during pending session initialization.
- Redirect of authenticated users to home in the historical direct registration scenario.
- Session recovery from an indeterminate state.
- Disabled session recovery during refresh.
- Preservation of the recovery interface after failed refresh.
- Disabled form during another authentication operation.

The validation group covers required field errors, focus on the first
invalid control, clearing a field error on change, mismatch feedback
and confirmation focus, and clearing the confirmation error when the
password changes.

The success and preservation group verifies valid submission and login
navigation without authenticating, plus leading/trailing spaces,
128 ASCII characters, 128 multibyte characters, and decomposed Unicode
passwords.

The operation and failure group verifies:

- Disabled form and duplicate submission prevention while pending.
- Appropriate contextual feedback for HTTP 400, 403, and 409.
- Unconfirmed creation outcome for HTTP 500, transport error,
  invalid HTTP response, and invalid registration response.
- A new explicit submission after failure.
- Cancellation when the page unmounts.

The tests exercise local disabled controls and operation-level
concurrency protection. They do not assert that cancellation rolls back
an already processed backend mutation. An ambiguous response must not
automatically trigger another account creation attempt.

#### Routing and Authentication Controls — 10 Additional Tests

At the registration baseline, AppRouter contained 30 tests including an eight-test
registration and login navigation group. The extension covers routing
among home, registration, and login; account creation confirmation;
and preservation of unauthenticated state through success navigation.
The router continues to use the existing layout and route inventory.

At that baseline, AuthControls contained 13 tests, extending guest-oriented navigation
and avoiding duplicated recovery presentation on the registration route.
Existing login, logout, and session recovery responsibilities remain
covered.

LoginPage keeps its 13-test suite. The existing context contract and
application composition are not replaced. A successful registration
carried a boolean confirmation flag in router state, not credentials,
the returned account UUID, or an authenticated identity. The protected
navigation implementation later adds an eligible return destination to
that state and preserves the independent confirmation behavior.

The controlled tests and real integration complement each other.
Operational registration validation is recorded in Section 8.16.

### 5.17. Protected Navigation Automated Test Scenarios

The validated protected navigation implementation reference is `4bf1b2a`
on `feature/protected-navigation`, against backend v0.1.4. The branch
extends the registration baseline without replacing the existing
testing infrastructure.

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
| **Total added**                           |             — |                           **165** |

Four new suites contribute 122 tests; four expanded suites contribute
43 more. Existing provider and authentication presentation fixtures were
updated to use CurrentUser with effective roles. No independent role
store or provider was introduced.

#### Current Identity Contract — 34 Tests

The expanded authentication API suite retains the established HTTP
and CSRF operation coverage and verifies the updated current identity
response. The feature owns runtime validation, while AuthProvider
interprets response failures as session outcomes.

Representative successful payloads:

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

Tests establish the username and effective role array contract,
including regular and administrative values; absence or malformation
of required identity data; invalid role entries or duplicate roles;
and no inference of additional privileges. Role arrays with no roles
or only ADMIN are structurally valid. The backend deterministically
orders recognized roles; the frontend does not infer a missing USER
role or require a particular order.

A missing or invalid role representation does not establish an
authenticated session. The API retains its no-store identity retrieval,
HTTP error propagation, CSRF prerequisite, and cancellation behavior.

Provider, page, layout and application tests use the role-bearing
CurrentUser contract without introducing new session operations.
The backend authority strings ROLE_USER and ROLE_ADMIN are not used
as frontend role values.

#### RequireAuthentication — 13 Tests

`src/app/router/RequireAuthentication.test.tsx` verifies:

- Protected content when authentication is confirmed, including without
  any effective roles.
- Preserved protected content during authenticated revalidation.
- Accessible session verification feedback while checking.
- Anonymous redirection to login.
- Indeterminate session recovery rather than inferred logout.
- Explicit revalidation, disabled duplicate recovery, and preserved
  recovery feedback after failure.
- Rendering and focusing protected content after checking or error
  resolves as authenticated.
- Removal of protected content and redirection after confirmed session loss.
- A public home link while the session remains indeterminate.

The tests use controlled context state and actual route composition.
The guard does not initiate a separate identity request merely because
a route changes. Resource ownership is not asserted by these tests.

#### Return Destination Validation — 77 Tests

`src/features/auth/navigation/returnDestination.test.ts` covers:

| Scenario group                          |  Tests |
| --------------------------------------- | -----: |
| Valid protected destinations            |     17 |
| Invalid destination values              |     12 |
| External and ambiguous destinations     |     20 |
| Paths outside protected route allowlist |     14 |
| Navigation state                        |     14 |
| **Total**                               | **77** |

Accepted destinations cover all eight protected patterns, valid dynamic
identifiers, a trailing slash, and preservation of original queries and
fragments, including encoded query or fragment values.

Rejected values cover missing and non-string input, relative paths,
external schemes, protocol-relative URLs, backslashes, ambiguous or
encoded path separators, dot segments, malformed escapes, control
characters, and paths outside the protected-route allowlist. Auth
pages, API paths, public work or reader paths, and unknown routes are
not accepted return destinations.

The navigation state tests validate the returnTo value and its coexistence
with the independent registrationSucceeded flag. Validation is pure,
does not perform authorization, and does not navigate or persist data.

#### Authentication Return Navigation — 19 Tests

`src/app/router/AuthenticationReturnNavigation.test.tsx` exercises controlled
authentication state transitions with the actual LoginPage,
RegistrationPage, AuthControls, route guards and MemoryRouter.

The scenarios include:

- Returning to the original library or Studio destination after login,
  including query strings and fragments.
- Direct login with home fallback, and invalid external or unapproved
  return destinations falling back safely.
- Preserving a valid destination alongside registration confirmation.
- Preserving the destination through form links and relevant header
  authentication navigation controls.
- Confirmed registration followed by explicit login and return to the
  destination, or home after direct registration.
- Rejecting unsafe return state during registration.
- Returning an administrator to the original administrative destination
  after confirmed login.
- Denying administrative access after login as USER without terminating
  the session.
- Denying administrative access after login with no effective roles
  without terminating the session.

The controlled registration success result is not proof of session
authentication. The test router models an explicit login transition rather
than trusting the requested destination.

#### RequireRole — 13 Tests

`src/app/router/RequireRole.test.tsx` verifies explicit required-role
membership, accepting the requested role without inferring others, and
denial when a role is absent or the effective role array is empty.

The scenarios additionally establish:

- Support for the regular USER role without inferring it from ADMIN.
- No protected authorization content for checking, unauthenticated,
  or indeterminate authentication states when testing the guard directly.
- Preservation of authorized content during a pending session refresh.
- Removing protected content when the role is lost.
- Rendering and focusing content when the required role becomes available.
- A public home link in access-denied feedback.

RequireAuthentication owns the non-authenticated states when the
guards are composed in AppRouter. The standalone AccessDeniedPage does
not issue an administrative request, clear the authenticated session or
manufacture an HTTP 403 response.

#### Router and Layout Regression

AppRouter has 51 tests. In addition to the earlier public, layout,
accessibility and registration scenarios, the suite verifies redirect of
anonymous access to all eight protected routes, absence of protected
layouts during identity verification or error, explicit recovery,
preserved public access, and administrative route outcomes.

MainLayout and ManagementLayout each have nine tests. The new tests
verify role-aware navigation using the confirmed effective identity.
Administrative links are not offered to anonymous, indeterminate or
non-ADMIN authenticated sessions. The Studio management context can
expose the moderation link to an administrator; the moderation context
maintains its contextual navigation.

The combined focused runs reported in Section 12.23 preserve the
session, registration, application and layout regressions. Neither
these component tests nor 100% guard coverage replaces actual backend
authorization checks. Real integration is recorded in Section 8.17.

## 6. Code Coverage Strategy and Baselines

### 6.1. Coverage Configuration

The project uses the Vitest V8 coverage provider.

Execute coverage through:

```bash
npm run test:coverage
```

The report includes statement, branch, function, and line coverage.

Production TypeScript and React files are included, including source
files that have not yet been exercised.

Established exclusions:

- Test files.
- Shared test initialization and supporting utilities in `src/test`.
- TypeScript declaration files.

CSS files remain outside the current V8 measurement scope.

The shared UI, HTTP, CSRF, and authentication implementation files
participate in the existing coverage configuration.

No additional inclusion or exclusion rule was introduced.

Coverage may include production source files that are not yet imported
into the production application tree.

High TypeScript coverage does not establish visual correctness,
complete runtime correctness, or backend security.

### 6.2. Coverage Reports

| Format | Destination           |
| ------ | --------------------- |
| Text   | Terminal output       |
| HTML   | `coverage/index.html` |
| LCOV   | `coverage/lcov.info`  |

Generated coverage reports are excluded from version control.

On macOS, open the HTML report using:

```bash
open coverage/index.html
```

The existing CI workflow generates coverage and exposes text results
through its execution logs.

HTML and LCOV reports are not currently uploaded as persistent workflow
artifacts.

An external coverage reporting service is not required.

### 6.3. Coverage Policy

No mandatory coverage percentage threshold is currently established.

Coverage review should:

1. Identify untested executable source code.
2. Determine whether meaningful scenarios are missing.
3. Evaluate the corresponding implementation risk.
4. Introduce relevant tests alongside development.
5. Preserve previously established regression coverage.

Production files must not be excluded solely to improve coverage
percentages.

Artificial tests should not be introduced solely to achieve 100% coverage.

The required Frontend Validation check requires successful coverage-enabled
test execution, not a particular percentage.

Thresholds may be introduced later when they provide meaningful regression
safeguards.

The current high coverage baseline does not establish a mandatory
requirement for every future implementation to achieve identical
percentages.

### 6.4. Historical Coverage Evolution

| Implementation Stage                  | Statements | Branches | Functions |  Lines |
| ------------------------------------- | ---------: | -------: | --------: | -----: |
| Technical Foundation                  |        50% |     100% |      100% |    50% |
| Initial Routes                        |     88.88% |     100% |      100% | 88.88% |
| Application Shell                     |     95.45% |   87.50% |      100% | 95.45% |
| Theme Management                      |     96.55% |   91.30% |      100% | 96.49% |
| Theme Preference Control              |     98.36% |   95.65% |      100% | 98.33% |
| Consolidated Design Tokens            |     98.36% |   95.65% |      100% | 98.33% |
| Shared Button                         |     98.41% |   96.96% |      100% | 98.38% |
| Shared Form Controls                  |     98.70% |   98.52% |      100% | 98.68% |
| Shared LoadingIndicator               |     98.71% |   98.55% |      100% | 98.70% |
| Shared Interface States               |     98.75% |   98.66% |      100% | 98.73% |
| Consolidated Shared UI                |     98.75% |   98.66% |      100% | 98.73% |
| Shared HTTP Request Infrastructure    |     98.88% |   98.80% |      100% | 98.87% |
| HTTP Response Handling and Errors     |     99.31% |   96.85% |      100% | 99.31% |
| HTTP Request Formats and Cancellation |     99.37% |   99.25% |      100% | 99.37% |
| Consolidated HTTP Client              |     99.37% |   99.25% |      100% | 99.37% |
| Shared CSRF Infrastructure            |     99.39% |   99.31% |      100% | 99.39% |
| Consolidated Session Authentication   |     98.20% |   97.15% |      100% | 98.19% |
| Consolidated User Registration        |     98.47% |   97.39% |      100% | 98.44% |
| Consolidated Protected Navigation     |     98.67% |   97.94% |      100% | 98.65% |

Historical code references:

| Implementation Stage                  | Reference |
| ------------------------------------- | --------- |
| Initial Routes                        | `bd78876` |
| Application Shell                     | `343c68e` |
| Theme Management                      | `7e74b9c` |
| Theme Preference Control              | `f4a27aa` |
| Consolidated Design Tokens            | `1898b74` |
| Shared Button                         | `6dbbc8c` |
| Shared Form Controls                  | `e6f86b5` |
| Shared LoadingIndicator               | `658d573` |
| Shared Interface States               | `8095882` |
| Consolidated Shared UI                | `8095882` |
| Shared HTTP Request Infrastructure    | `b7dc226` |
| HTTP Response Handling and Errors     | `f695011` |
| HTTP Request Formats and Cancellation | `dd04184` |
| Consolidated HTTP Client              | `dd04184` |
| Shared CSRF Infrastructure            | `d1fae85` |
| Consolidated Session Authentication   | `078cd5e` |
| Consolidated User Registration        | `f9941f8` |
| Consolidated Protected Navigation     | `4bf1b2a` |

The Development API Proxy increment did not introduce executable
application source files or new automated tests.

A separate fresh coverage measurement was not recorded for that
increment.

The Technical Foundation coverage results were reproduced in the first
successful Linux CI execution.

The Application Shell coverage report recorded the following absolute
totals on December 4, 2026:

| Metric     | Covered | Total |
| ---------- | ------: | ----: |
| Statements |      21 |    22 |
| Branches   |       7 |     8 |
| Functions  |      13 |    13 |
| Lines      |      21 |    22 |

The Theme Management increment achieved complete ThemeProvider coverage
while leaving the invalid-context-access path uncovered.

The Theme Preference Control increment introduced a meaningful test
for that contract.

The Shared UI implementation introduced six fully covered component
implementation files.

Relative to the Design Tokens baseline:

| Metric     | Design Tokens | Shared UI |    Change |
| ---------- | ------------: | --------: | --------: |
| Statements |        98.36% |    98.75% |  +0.39 pp |
| Branches   |        95.65% |    98.66% |  +3.01 pp |
| Functions  |          100% |      100% | Unchanged |
| Lines      |        98.33% |    98.73% |  +0.40 pp |

Relative to the Shared UI baseline:

| Metric     | Shared UI | HTTP Client |    Change |
| ---------- | --------: | ----------: | --------: |
| Statements |    98.75% |      99.37% |  +0.62 pp |
| Branches   |    98.66% |      99.25% |  +0.59 pp |
| Functions  |      100% |        100% | Unchanged |
| Lines      |    98.73% |      99.37% |  +0.64 pp |

Relative to the HTTP Client baseline:

| Metric     | HTTP Client | Session Authentication |    Change |
| ---------- | ----------: | ---------------------: | --------: |
| Statements |      99.37% |                 98.20% |  -1.17 pp |
| Branches   |      99.25% |                 97.15% |  -2.10 pp |
| Functions  |        100% |                   100% | Unchanged |
| Lines      |      99.37% |                 98.19% |  -1.18 pp |

Relative to the Session Authentication baseline:

| Metric     | Session Authentication | User Registration |    Change |
| ---------- | ---------------------: | ----------------: | --------: |
| Statements |                 98.20% |            98.47% |  +0.27 pp |
| Branches   |                 97.15% |            97.39% |  +0.24 pp |
| Functions  |                   100% |              100% | Unchanged |
| Lines      |                 98.19% |            98.44% |  +0.25 pp |

Relative to the User Registration baseline:

| Metric     | User Registration | Protected Navigation |    Change |
| ---------- | ----------------: | -------------------: | --------: |
| Statements |            98.47% |               98.67% |  +0.20 pp |
| Branches   |            97.39% |               97.94% |  +0.55 pp |
| Functions  |              100% |                 100% | Unchanged |
| Lines      |            98.44% |               98.65% |  +0.21 pp |

Changes are calculated from the rounded percentages reported by V8.

The session implementation introduces additional executable states,
operation guards, lifecycle paths, and interface behavior. The
lower aggregate percentages do not establish a regression in
previously tested behavior; all existing suites remain passing.

The uncovered authentication implementation lines were reviewed
against their source responsibilities, as recorded in Section 6.6.

The HTTP Response Handling increment temporarily reduced aggregate
branch coverage while introducing additional executable branches.

The subsequent Request Formats, Cancellation and CSRF increment
established complete coverage of the shared HTTP implementation.

The remaining application entry point and Management Layout coverage
findings were not eliminated.

Coverage percentages must be interpreted together with the executable
source code and tested behavior at each implementation stage.

### 6.5. Latest Consolidated Coverage

#### Protected Navigation — December 28–29, 2026

Validated frontend code reference: `4bf1b2a`.

The coverage-enabled execution passed all 546 tests across 31 files
after operational verification against `backend-mvp-v0.1.4`.

| File                        | Statements |   Branches | Functions |      Lines | Uncovered Lines |
| --------------------------- | ---------: | ---------: | --------: | ---------: | --------------: |
| `main.tsx`                  |         0% |       100% |      100% |         0% |               6 |
| `App.tsx`                   |       100% |       100% |      100% |       100% |               — |
| `MainLayout.tsx`            |       100% |       100% |      100% |       100% |               — |
| `ManagementLayout.tsx`      |       100% |     87.50% |      100% |       100% |              40 |
| `ReaderLayout.tsx`          |       100% |       100% |      100% |       100% |               — |
| `SkipLink.tsx`              |       100% |       100% |      100% |       100% |               — |
| `AuthProvider.tsx`          |     98.82% |     97.43% |      100% |     98.82% |              85 |
| `ThemeProvider.tsx`         |       100% |       100% |      100% |       100% |               — |
| `AppRouter.tsx`             |       100% |       100% |      100% |       100% |               — |
| `RequireAuthentication.tsx` |       100% |       100% |      100% |       100% |               — |
| `RequireRole.tsx`           |       100% |       100% |      100% |       100% |               — |
| `authContext.ts`            |       100% |       100% |      100% |       100% |               — |
| `authApi.ts`                |       100% |       100% |      100% |       100% |               — |
| `registrationApi.ts`        |       100% |       100% |      100% |       100% |               — |
| `AuthControls.tsx`          |        90% |     93.33% |      100% |        90% |          23, 67 |
| `returnDestination.ts`      |       100% |       100% |      100% |       100% |               — |
| `AccessDeniedPage.tsx`      |       100% |       100% |      100% |       100% |               — |
| `LoginPage.tsx`             |     96.42% |     92.50% |      100% |     96.29% |         62, 106 |
| `RegistrationPage.tsx`      |     98.70% |     95.55% |      100% |     98.63% |             163 |
| `registrationValidation.ts` |       100% |       100% |      100% |       100% |               — |
| `csrf.ts`                   |       100% |       100% |      100% |       100% |               — |
| `httpClient.ts`             |       100% |       100% |      100% |       100% |               — |
| `httpError.ts`              |       100% |       100% |      100% |       100% |               — |
| `ThemeSelector.tsx`         |       100% |       100% |      100% |       100% |               — |
| `themeContext.ts`           |       100% |       100% |      100% |       100% |               — |
| `Button.tsx`                |       100% |       100% |      100% |       100% |               — |
| `EmptyState.tsx`            |       100% |       100% |      100% |       100% |               — |
| `ErrorState.tsx`            |       100% |       100% |      100% |       100% |               — |
| `Input.tsx`                 |       100% |       100% |      100% |       100% |               — |
| `LoadingIndicator.tsx`      |       100% |       100% |      100% |       100% |               — |
| `Select.tsx`                |       100% |       100% |      100% |       100% |               — |
| **Overall**                 | **98.67%** | **97.94%** |  **100%** | **98.65%** |               — |

The report includes 31 production implementation files. Four new
production modules (the two guards, the return-destination helper and
AccessDeniedPage) report complete coverage. The full table above
transcribes the recorded December 29 coverage execution, expanding
truncated filenames using the current source inventory. Source-line
findings are recorded in Section 6.6. No new coverage threshold or
exclusion was introduced.

#### Historical User Registration — December 24, 2026

Validated frontend code reference: `f9941f8`.

The coverage-enabled execution passed 381 tests across 27 test files
after operational verification against `backend-mvp-v0.1.2`.

| File                        | Statements |   Branches | Functions |      Lines | Uncovered Lines |
| --------------------------- | ---------: | ---------: | --------: | ---------: | --------------: |
| `main.tsx`                  |         0% |       100% |      100% |         0% |               6 |
| `App.tsx`                   |       100% |       100% |      100% |       100% |               — |
| `MainLayout.tsx`            |       100% |       100% |      100% |       100% |               — |
| `ManagementLayout.tsx`      |       100% |        75% |      100% |       100% |              35 |
| `ReaderLayout.tsx`          |       100% |       100% |      100% |       100% |               — |
| `SkipLink.tsx`              |       100% |       100% |      100% |       100% |               — |
| `AuthProvider.tsx`          |     98.82% |     97.43% |      100% |     98.82% |              85 |
| `ThemeProvider.tsx`         |       100% |       100% |      100% |       100% |               — |
| `AppRouter.tsx`             |       100% |       100% |      100% |       100% |               — |
| `authContext.ts`            |       100% |       100% |      100% |       100% |               — |
| `authApi.ts`                |       100% |       100% |      100% |       100% |               — |
| `registrationApi.ts`        |       100% |       100% |      100% |       100% |               — |
| `AuthControls.tsx`          |     88.88% |     90.90% |      100% |     88.88% |          22, 63 |
| `LoginPage.tsx`             |     96.36% |     91.66% |      100% |     96.22% |         59, 103 |
| `RegistrationPage.tsx`      |     98.66% |     94.87% |      100% |     98.59% |             159 |
| `registrationValidation.ts` |       100% |       100% |      100% |       100% |               — |
| `csrf.ts`                   |       100% |       100% |      100% |       100% |               — |
| `httpClient.ts`             |       100% |       100% |      100% |       100% |               — |
| `httpError.ts`              |       100% |       100% |      100% |       100% |               — |
| `ThemeSelector.tsx`         |       100% |       100% |      100% |       100% |               — |
| `themeContext.ts`           |       100% |       100% |      100% |       100% |               — |
| `Button.tsx`                |       100% |       100% |      100% |       100% |               — |
| `Input.tsx`                 |       100% |       100% |      100% |       100% |               — |
| `Select.tsx`                |       100% |       100% |      100% |       100% |               — |
| `LoadingIndicator.tsx`      |       100% |       100% |      100% |       100% |               — |
| `ErrorState.tsx`            |       100% |       100% |      100% |       100% |               — |
| `EmptyState.tsx`            |       100% |       100% |      100% |       100% |               — |
| **Overall**                 | **98.47%** | **97.39%** |  **100%** | **98.44%** |               — |

The report includes 27 production implementation files. Three new
registration production modules were added. Registration API and
validation report complete coverage in all four metrics. RegistrationPage
retains one uncovered defensive handler return, described in Section 6.6.

The overall coverage comparison uses rounded V8 report values; no new
coverage exclusion or threshold was introduced. Shared API, Shared UI,
authentication API, and context coverage remain complete.

#### Historical Session Authentication Consolidated Coverage

Validation date:

```text
December 20, 2026
```

Validated frontend code reference:

```text
078cd5e
```

The execution followed completion of manual session authentication
integration against `backend-mvp-v0.1.1`.

| File                   | Statements |   Branches | Functions |      Lines |
| ---------------------- | ---------: | ---------: | --------: | ---------: |
| `main.tsx`             |         0% |       100% |      100% |         0% |
| `App.tsx`              |       100% |       100% |      100% |       100% |
| `MainLayout.tsx`       |       100% |       100% |      100% |       100% |
| `ManagementLayout.tsx` |       100% |        75% |      100% |       100% |
| `ReaderLayout.tsx`     |       100% |       100% |      100% |       100% |
| `SkipLink.tsx`         |       100% |       100% |      100% |       100% |
| `AuthProvider.tsx`     |     98.82% |     97.43% |      100% |     98.82% |
| `ThemeProvider.tsx`    |       100% |       100% |      100% |       100% |
| `AppRouter.tsx`        |       100% |       100% |      100% |       100% |
| `authContext.ts`       |       100% |       100% |      100% |       100% |
| `authApi.ts`           |       100% |       100% |      100% |       100% |
| `AuthControls.tsx`     |     88.23% |     90.47% |      100% |     88.23% |
| `LoginPage.tsx`        |     96.22% |        90% |      100% |     96.07% |
| `csrf.ts`              |       100% |       100% |      100% |       100% |
| `httpClient.ts`        |       100% |       100% |      100% |       100% |
| `httpError.ts`         |       100% |       100% |      100% |       100% |
| `ThemeSelector.tsx`    |       100% |       100% |      100% |       100% |
| `themeContext.ts`      |       100% |       100% |      100% |       100% |
| `Button.tsx`           |       100% |       100% |      100% |       100% |
| `Input.tsx`            |       100% |       100% |      100% |       100% |
| `Select.tsx`           |       100% |       100% |      100% |       100% |
| `LoadingIndicator.tsx` |       100% |       100% |      100% |       100% |
| `ErrorState.tsx`       |       100% |       100% |      100% |       100% |
| `EmptyState.tsx`       |       100% |       100% |      100% |       100% |
| **Overall**            | **98.20%** | **97.15%** |  **100%** | **98.19%** |

The report includes twenty-four production implementation files.
Files without applicable branches or functions may report complete
coverage for those metrics.

The original HTTP Client baseline included eighteen implementation
files and achieved 99.37% statements, 99.25% branches, 100%
functions, and 99.37% lines. Its historical aggregate measurement
is retained in Sections 6.4 and 12.15.

At that historical baseline, shared API coverage was 100% across all
four metrics, including the CSRF helper. All six initial Shared UI
files, the authentication API, and authentication context also
reported complete coverage. Current remaining coverage findings are
reviewed below.

### 6.6. Remaining Coverage Findings

#### Application Entry Point

The uncovered application initialization statement is reported in:

```text
src/main.tsx:6
```

Current component tests render application components directly rather
than execute the browser initialization entry point.

The file remains included in coverage reporting.

No artificial entry point test or coverage exclusion is currently
required.

Future real browser testing will exercise application startup.

That execution will not automatically contribute to Vitest coverage
unless corresponding instrumentation is deliberately introduced.

#### Management Layout Branch

The historical registration report identified an uncovered
conditional path at:

```text
src/app/layouts/ManagementLayout.tsx:35
```

The historical Application Shell report identified line 29; the
HTTP Client baseline identified line 32 before authentication
layout integration. The registration baseline reported line 35.
The protected navigation report now records 87.50% branch
coverage with all statements, functions and lines covered for
ManagementLayout. The new report identifies line 40. The old line
number remains historical; the precise branch responsibility still
requires inspection of the corresponding source-level coverage detail.

The likely uncovered alternative is associated with:

```tsx
className={studioMatch ? styles.sectionActive : undefined}
```

The precise conditional path should only be considered definitively
identified after reviewing the corresponding source-level coverage detail.

Unsupported synthetic route configurations should not be introduced
solely to increase coverage.

The remaining branch should be reconsidered when management navigation
evolves.

#### Shared UI Findings

The latest report identifies no uncovered executable statements, branches,
functions, or lines in the six initial shared component implementation
files.

This does not establish that every property combination, dynamic state,
browser behavior, or consumer interaction has been evaluated.

#### Shared HTTP Findings

The latest report identifies no uncovered executable statements, branches,
functions, or lines in `httpClient.ts`, `httpError.ts`, and
`csrf.ts`.

No HTTP-specific coverage exclusion was introduced.

The preceding Response Handling and Error Normalization increment
reported:

| Scope           | Statements | Branches | Functions | Lines |
| --------------- | ---------: | -------: | --------: | ----: |
| `shared/api`    |       100% |   94.23% |      100% |  100% |
| `httpClient.ts` |       100% |   92.30% |      100% |  100% |
| `httpError.ts`  |       100% |     100% |      100% |  100% |

The subsequent request options and cancellation tests completed the
remaining reported shared HTTP branch coverage.

Complete source coverage does not establish that every possible
request configuration, server response, browser condition, or network
failure has been evaluated.

Additional tests should follow meaningful requirements and discovered
regressions.

#### Authentication Findings

The historical session authentication report identified these source
lines, inspected after the corresponding final coverage execution:

| File               | Uncovered Lines | Responsibility                                   |
| ------------------ | --------------: | ------------------------------------------------ |
| `AuthProvider.tsx` |              85 | Reject operations on an inactive provider.       |
| `AuthControls.tsx` |          22, 62 | Guard logout and retry while busy.               |
| `LoginPage.tsx`    |          51, 95 | Guard submission and retry when invalid or busy. |

The historical registration report identifies the corresponding remaining
paths at AuthProvider line 85, AuthControls lines 22 and 63, and
LoginPage lines 59 and 103. The registration navigation changes
shifted line references; the historical inspection below describes
their existing defensive responsibilities.

AuthProvider line 85 throws an error when the provider is not
active. This is a defensive lifecycle guard. Initialization and
operation cleanup, cancellation, and obsolete-result prevention
are covered through observable scenarios.

AuthControls lines 22 and 62 return early when the operation state
is not idle, guarding logout and session retry handlers.

LoginPage line 51 returns early when the session is not
unauthenticated or the interface is disabled. Line 95 returns
early when session retry is requested while disabled.

The interface-level guards complement disabled controls and
the provider's independent operation coordination.

The historical reported paths were accepted for the corresponding
branch closure after reviewing their responsibilities. No artificial event
dispatch, inactive-provider invocation, exclusion, or source
refactoring was introduced solely to achieve 100% coverage.

#### Registration Findings

The historical consolidated registration report identifies the uncovered line:

```text
src/features/auth/pages/RegistrationPage.tsx:159
```

The developer inspected the source after coverage execution. The line
belongs to the defensive session-retry handler:

```tsx
async function handleRetrySession(): Promise<void> {
  if (isDisabled) {
    return
  }

  // Recovery continues for enabled interactions.
}
```

The return protects the handler against invocation while the interface is
disabled. Component tests already verify disabled recovery during active
refresh and recovery after a failed refresh. The uncovered return was
accepted for branch closure without artificial event dispatch or production
code refactoring. It does not demonstrate a missing user-facing interaction.

The registration API and pure validation module have no reported
uncovered executable lines. No coverage exclusion or mandatory threshold
was introduced.

Coverage measurements do not establish that every possible
interaction or concurrent failure has been exercised. Future
defects or new requirements may justify additional focused tests.

#### Protected Navigation Findings

The route guards, AccessDeniedPage, return-destination helper,
AppRouter, MainLayout and authentication API report complete
coverage. ManagementLayout branch coverage increased from 75%
to 87.50%. AuthControls, LoginPage and RegistrationPage retain
some uncovered statements or branches. The current source-level
locations reported by V8 are:

| File                 | Uncovered line references |
| -------------------- | ------------------------- |
| main.tsx             | 6                         |
| ManagementLayout.tsx | 40                        |
| AuthProvider.tsx     | 85                        |
| AuthControls.tsx     | 23, 67                    |
| LoginPage.tsx        | 62, 106                   |
| RegistrationPage.tsx | 163                       |

Production line numbers can change as navigation behavior evolves.
These are the reported locations, not a new source inspection of
every conditional path. Historical defensive guard findings remain
separate; do not assume a shifted line has the identical behavior
without inspecting the current source. No unsupported coverage exclusion, synthetic
event dispatch, or refactoring solely to increase a metric is
required. Meaningful behavior and confirmed regressions remain
the criteria for additional tests.

### 6.7. Coverage Interpretation

The current results do not demonstrate a need for artificial tests,
unnecessary refactoring, or additional coverage exclusions.

Actual browser behavior, CSS rendering, functional acceptance, backend
security, and accessibility conformance remain separate validation
responsibilities.

The real integration identified a backend security response inconsistency
despite complete shared HTTP coverage.

This finding illustrates that frontend coverage cannot establish the
correctness of the complete integrated system.

The shared UI and HTTP coverage results do not establish their production
bundle impact.

The original HTTP Client baseline preceded permanent functional
consumption of that infrastructure. Session authentication and
registration now use the relevant shared UI and API code within
the production application tree.

Registration contract verification also identified a backend password
encoder mismatch despite the previously high frontend coverage.
Independent backend testing and operational validation established
the corrected integration contract. Coverage cannot substitute for
testing actual cross-repository behavior.

Automated tests execute source implementations independently of
production bundling. Actual bundle impact is recorded separately.

Coverage and production asset measurements therefore represent
different technical responsibilities.

## 7. Planned Functional Test Strategy

The following scenarios define incremental testing responsibilities for
future frontend milestones.

They remain planned except where an implemented feature or recorded
manual integration result is explicitly identified. Session authentication
and registration are implemented; their established automated scenarios
are recorded in Sections 5.14 and 5.16.

Exact request and response assertions must follow verified backend
contracts.

### 7.1. Shared UI Evolution

The initial M02 Shared UI implementation is complete and integrated.

Its established component scenarios are maintained in Section 5.10.

Future reusable component tests should cover applicable:

- Native HTML semantics and accessible names.
- Supported properties and component states.
- Button and form control interactions.
- Disabled and loading behavior.
- Empty, error, and success states.
- Pagination behavior.
- Confirmation and cancellation.
- Dialog keyboard interaction.
- Focus handling and restoration.
- Relevant shared theme behavior.
- Specialized form controls.
- Consumer-specific component composition.

Additional components such as Textarea, Checkbox, Dialog,
ConfirmationDialog, Pagination, and Badge should receive appropriate
coverage when their implementation becomes necessary.

The complete candidate component inventory is not a prerequisite
for subsequent milestones.

Feature-level tests must verify contextual interactions and operation
consequences not established by isolated component tests.

### 7.2. HTTP Client — M03

The initial shared HTTP infrastructure has been implemented and
locally validated.

Its automated scenarios are maintained in Section 5.12.

| Responsibility       | Established Validation                   | Remaining Responsibility                 |
| -------------------- | ---------------------------------------- | ---------------------------------------- |
| Native HTTP requests | Automated and real integration           | Feature-specific operations              |
| JSON responses       | Automated and real integration           | Feature-specific response schemas        |
| Empty responses      | Automated and real login/logout          | Additional operation contracts           |
| JSON request bodies  | Automated and real registration          | Feature-specific request validation      |
| Form-encoded bodies  | Automated and real login                 | Preserve authenticated form integration  |
| Multipart bodies     | Automated body preservation              | Real creator uploads                     |
| HTTP errors          | Automated and selected real responses    | Feature-specific status handling         |
| Transport errors     | Automated, offline and session recovery  | Other feature recovery                   |
| Cancellation         | Shared HTTP and authentication tested    | Other feature response coordination      |
| CSRF headers         | Fresh retrieval before auth mutations    | Other mutations and obsolete-token tests |
| Backend availability | Manual interruption and session recovery | Other feature-level feedback             |
| Mutation safety      | Auth operation guards; no auto retries   | Other mutation coordination              |

The shared client remains independently testable without rendering
shared UI components.

The browser must generate multipart boundaries.

HTTP 403 responses must not trigger unconditional mutation retries.

Failed or ambiguous mutations must not be automatically replayed
without appropriate justification.

LoadingIndicator, ErrorState, and EmptyState remain presentation
responsibilities of consuming features.

The diagnosed backend security status inconsistency was corrected
independently at its owning backend boundary in
`backend-mvp-v0.1.1`.

Frontend tests must preserve the actual response status rather than
introduce an artificial 401-to-403 translation.

### 7.3. Authentication and Session — M03

Initial real integration confirmed the principal backend authentication
contracts.

Permanent frontend session authentication, registration and protected
navigation are implemented and locally validated.

Established automated scenarios are maintained in Sections 5.14, 5.16
and 5.17. Manual session authentication, registration and protected
navigation results are recorded in Sections 8.15–8.17.

#### Registration

The implemented registration suites verify:

- Required fields and contract-aligned frontend validation.
- Fresh CSRF retrieval and the exact four-field JSON representation.
- Runtime UUID shape validation and successful account creation response.
- Duplicate username or email conflict feedback, without guessing the field.
- Invalid account data and rejected CSRF feedback.
- Server, transport, and response failures as unconfirmed creation outcomes.
- Field focus, duplicate submission protection, and cancellation on unmount.
- Confirmed success feedback and login navigation without automatic login.
- Exact password preservation, confirmation equality, and length boundaries.

The backend registration contract defines a nonblank password length
of 12 to 128 UTF-16 code units inclusive, not UTF-8 bytes. The
backend encoder was corrected in `backend-mvp-v0.1.2`; the frontend
does not reproduce the legacy 72-byte BCrypt limit or introduce extra
complexity requirements. The complete verified constraints are
maintained in [API Integration](./API_INTEGRATION.md).

The registration API and component tests use controlled responses.
Manual integration confirmed valid creation, explicit login,
conflicts, password boundaries, and recovery from backend outage.
Live page-level HTTP 400 and 403 rejection scenarios and failures
after a mutation was transmitted remain complementary operational
validation responsibilities.

Successful registration must not establish an authenticated session.
The account UUID and success feedback are not identity confirmation.
An explicit login and valid current identity are still required.

Future automated browser E2E tests should establish reproducible
test account creation, existing-account conflict scenarios, session
continuity, and registration recovery with controlled isolated data.

#### Login

The implemented login tests verify credential fields, form-encoded
submission, fresh CSRF retrieval, successful login followed by
identity confirmation, invalid credentials, operation progress,
and contextual failure feedback.

The provider independently coordinates requests and prevents overlapping
operations. The page-level disabled states and guards complement
that responsibility.

Native field properties, autocomplete, validation and focus
remain important regression responsibilities.

A successful empty login response must not establish authenticated
navigation without confirmed current identity.

#### Session Initialization

The implemented session representation distinguishes:

- Checking.
- Authenticated.
- Unauthenticated.
- Error.

An HTTP 401 response from the identity endpoint indicates that the
corresponding request is unauthenticated.

Unexpected transport failures, invalid identity responses, HTTP
403, and other server errors establish an indeterminate session
rather than automatically becoming unauthenticated states.

An intermediary HTTP 502 response must not be treated as proof
of session expiration.

The provider cancels obsolete initialization and rejects stale
StrictMode outcomes.

The public application shell remains available during session
initialization or an identity failure. RequireAuthentication withholds
the protected layouts until identity is confirmed and provides explicit
recovery when the session is indeterminate. It redirects only confirmed
unauthenticated access to protected destinations.

#### CSRF Lifecycle

The implemented frontend tests verify:

- Fresh token retrieval before each registration, login, and logout mutation.
- Use of the server-provided header name.
- Runtime validation of token metadata and native header syntax.
- No mutation submission if CSRF retrieval fails or is cancelled.
- Separate retrieval before later mutations, including after login.
- Propagation of HTTP 403 and other failures without automatic retries.

The existing backend authentication transitions were exercised
manually, and the permanent login/logout flows were operationally
validated against the corrected backend.

The architecture intentionally does not retrieve an additional token
between successful login and the read-only current identity request.

Explicit obsolete-token rejection remains unverified in the frontend
browser scenarios. Token string comparison alone must not establish
lifecycle correctness because token masking may affect the returned
representation.

#### Logout and Session Expiration

The implemented automated tests verify confirmed logout,
authenticated identity removal, contextual logout rejection,
indeterminate state reconciliation, and explicit revalidation.

The HTTP 403 logout rejection scenario preserves the previously
confirmed authenticated identity in frontend state. This does not
independently prove server-side behavior for every rejected logout.

The actual browser validation confirms logout with fresh CSRF
information and subsequent HTTP 401 identity retrieval.

The provider automatically revalidates an idle authenticated
session on document visibility changes. Tests verify that this
does not initiate polling or overlap other operations. The
cross-tab browser scenario confirms invalidation detection on
returning to the previously authenticated tab.

Recovery from backend unavailability was also confirmed using
explicit session revalidation without reloading the frontend.

The independent backend v0.1.3 validation confirmed rejection of
operations without valid CSRF and successful logout. Remaining
complementary scenarios include operation-specific obsolete-token and
logout rejection verification, immediate cookie removal behavior,
measured inactivity timeout, and protected-resource data invalidation
when those features are implemented.

Previously requested mutations must not be automatically replayed.

Non-sensitive theme preferences remain independent of authenticated
session state.

#### Protected Navigation

Authentication and role-based route access are implemented with the
existing context and route guards, and effective roles are supplied by
the v0.1.4 current identity contract. The established tests cover public
access, checking and indeterminate states, redirects for the eight
protected destinations, strict return allowlisting, login and registration
continuity, administrative denial without logout, role-aware navigation,
and focus transitions.

Continue verifying:

- No protected layout or resource consumer before its access conditions.
- No redirect loop or request polling introduced by navigation.
- Exact preservation of accepted internal paths, searches and fragments.
- Rejection of open redirects and malformed navigation state.
- Regular and administrator route outcomes, including role changes on
  confirmed identity updates.
- Retention of the session after administrative denial and revalidation
  after session loss.
- Actual API HTTP 401, 403 and authorized responses separately from UI
  presentation.

The manual validation confirmed those selected real browser and backend
scenarios. Automated browser reproduction remains planned in the E2E
foundation. Fine-grained resource ownership, lifecycle and data
invalidation require subsequent resource feature integration.

Frontend route protection does not replace backend authorization.

### 7.4. Public Discovery — M04

Discovery tests should verify:

- Initial paginated retrieval.
- Work summary rendering.
- Title search.
- Genre filtering.
- Combined title and genre criteria.
- Pagination navigation and reset after criteria changes.
- URL-based search state.
- Empty collections.
- Missing cover presentation.
- Backend request failures.
- Request cancellation.
- Prevention of stale result replacement.
- Navigation to public work details.

The default public work collection was retrieved successfully during
initial real integration.

Permanent discovery screen integration, search, filtering, and work
details remain planned.

Work details tests should cover metadata, genres, reading configuration,
published installments, reading actions, unavailable works, and
contextual authenticated actions.

Public discovery and work details must remain accessible without
authentication.

Incomplete local collections must not replace backend search and filtering.

A successfully retrieved empty collection must remain distinguishable
from a failed request.

### 7.5. Reading Experience — M05

| Responsibility    | Required Test Scenarios                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Navigation logic  | Valid positions, first and last pages, previous and next calculations, reading direction, unavailable pages, adjacent installments. |
| Paged reader      | Active page, position indicator, controls, reading direction, unavailable actions, image loading and failure feedback.              |
| Continuous reader | Ordered pages, position changes, content loading, image failures, scrolling, navigation.                                            |
| Public reading    | Published installment retrieval, public page access, work and installment consistency, anonymous reading, unavailable content.      |

Navigation must not assume consecutive installment numbers.

Real browser validation is required for scrolling and intersection
behavior.

Artwork presentation must preserve original proportions, ordering, and
colors.

Shared UI components introduced into the reader must be evaluated
within its dedicated local dark color-scheme context.

### 7.6. Personal Library — M06

Verify:

- Authenticated library retrieval.
- Empty library presentation.
- Saved work rendering.
- Membership determination.
- Successful addition.
- Duplicate addition conflicts.
- Successful removal.
- Failed mutations.
- Unavailable saved works.
- Session expiration.
- Authoritative state reconciliation.

Library membership remains independent of reading progress.

Removing a work from the library must not independently remove its
reading progress.

### 7.7. Reading Progress — M06

Verify:

- Existing and missing progress retrieval.
- Saving and updating meaningful reading positions.
- Avoiding duplicate writes for the same position.
- Concurrent position change coordination.
- Retaining the latest pending position.
- Failed progress updates.
- Session changes.
- Resumption from a valid recorded position.
- Unavailable recorded pages or installments.

Tests must establish that:

- Public reading does not require progress persistence.
- Prior library membership is not required.
- Anonymous reading does not record progress.
- Creator preview does not record progress.
- Uncontrolled older mutations cannot overwrite newer confirmed positions.

Progress coordination should be tested independently where practical.

Progress persistence failures should not unnecessarily interrupt public
reading.

### 7.8. Creator Work Management — M07

| Responsibility   | Required Test Scenarios                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Owned works      | Authenticated access, retrieval, empty collection, navigation, publication and visibility information, failures.                     |
| Work creation    | Required metadata, types, genres, reading direction, presentation mode, validation, creation, confirmed navigation.                  |
| Work editing     | Existing metadata, eligible updates, backend validation failures, refreshed state.                                                   |
| Cover management | File selection, validation, multipart requests, upload, replacement, removal, confirmation, failures, refreshed cover state.         |
| Work deletion    | Eligible deletion, confirmation, cancellation, installment restrictions, backend conflicts, state refresh, navigation after success. |

Create and edit contexts should be tested independently even when they
reuse form components.

Local object URLs should be cleaned up where applicable.

Real multipart transmission must be verified using the backend file
upload contract.

The frontend must not attempt cascading installment or page deletion.

Additional specialized controls and confirmation components should
receive focused tests when introduced.

### 7.9. Creator Publication — M08

#### Installment Creation and Draft Management

Verify required metadata, supported values, successful creation,
duplicate or invalid metadata, editor navigation, owned draft retrieval,
eligible metadata changes, preservation of existing page information,
failed mutations, eligible draft deletion, and published content
restrictions.

#### Page Uploads

Verify file selection, multipart construction, page number association,
sequential upload coordination, file-level status, partial failures,
preservation of successful uploads, and duplication prevention during
retries.

Actual backend file processing and supported image constraints require
real integration validation.

#### Page Organization and Removal

Verify authoritative ordering, selected page movement, accessible
reordering controls, complete ordered identifier submission, duplicate
identifier prevention, rejected reordering, confirmation, cancellation,
page removal, and authoritative collection refresh.

Drag-and-drop must not be the only available reordering mechanism.

#### Creator Preview

Verify owner-restricted resource retrieval, correct presentation mode,
reading direction, preview identification, return navigation, and absence
of personal reading progress mutations.

Reusing reader components must not accidentally reuse public reading
persistence behavior.

#### Publication

Verify eligible publication actions, explicit confirmation, duplicate
submission prevention, successful publication, backend validation failures,
resulting installment state, relevant public availability, and published
content modification restrictions.

Publication does not independently guarantee public availability when
work visibility or moderation restrictions apply.

The backend remains authoritative.

### 7.10. Reporting and Moderation — M09

| Responsibility    | Required Test Scenarios                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Work reporting    | Authentication, supported reasons, required information, validation, successful and rejected submission, feedback, duplicate prevention. |
| Report collection | Administrative authorization, retrieval, pagination, status filters, empty results, contextual details, failures.                        |
| Review initiation | Eligible action, input validation, successful initiation, state update, rejected transitions.                                            |
| Report resolution | Resolution with and without restriction, confirmation, cancellation, backend errors, state reconciliation.                               |
| Work restoration  | Eligible action, confirmation, successful or rejected restoration, refreshed report and work information.                                |

Submitting a report must not independently restrict a work.

Restoring a work must not overwrite the original report resolution
decision.

Ordinary authenticated users must not gain administrative access through
frontend navigation or direct backend requests.

Hidden controls are not a security boundary.

### 7.11. Cross-Cutting Interface States

| Interface State                | Expected Validation                                   |
| ------------------------------ | ----------------------------------------------------- |
| Loading                        | Appropriate feedback for pending operations.          |
| Success                        | Feedback follows confirmed completion.                |
| Empty                          | Meaningful contextual information.                    |
| Validation error               | Accessible identification of invalid input.           |
| Request error                  | Appropriate failure and recovery feedback.            |
| Unavailable                    | Correct handling of inaccessible resources.           |
| Authentication required        | Protected interactions require authentication.        |
| Access denied                  | Protected data is not exposed.                        |
| Confirmation                   | Consequential actions require explicit intent.        |
| Cancellation before submission | The cancelled action does not initiate a mutation.    |
| Request cancellation           | No misleading failure feedback or stale state update. |
| Ambiguous mutation             | Authoritative resource state is reconciled.           |

Cancellation after a request has been initiated does not establish
that backend processing was interrupted.

The established shared components provide reusable presentation for
loading, validation errors, request errors, and empty content.

Their availability does not establish the corresponding functional
operation state.

The client-side unknown route fallback remains distinct from missing
backend resources, unpublished content, restricted content, HTTP failures,
authorization failures, and rendering errors.

Each responsibility requires contextual tests when implemented.

## 8. Accessibility, Responsive, and Manual Browser Validation

### 8.1. Accessibility Objectives

The frontend targets WCAG 2.2 Level AA.

Reference:
[Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).

Accessibility evaluation should combine:

- Semantic markup review.
- Automated interaction tests.
- Keyboard navigation.
- Actual focus presentation.
- Color contrast evaluation.
- Browser zoom and reflow.
- Interactive target dimensions.
- Forced-colors and reduced-motion behavior.
- Appropriate image alternatives.
- Screen reader review where practical.

The current test suite does not constitute a complete accessibility audit
or establish WCAG conformance.

Shared UI components introduce accessibility responsibilities through
native controls, loading messages, error feedback, and empty content
presentation.

HTTP error classifications must be translated into contextual and
accessible interface feedback by consuming features.

Semantic markup and successful DOM assertions do not replace actual
browser and assistive technology evaluation.

### 8.2. Contrast and Interactive Targets

Calculated palette contrast values and implemented visual tokens are
maintained in [Design System](./DESIGN_SYSTEM.md).

Applicable WCAG AA reference requirements include:

| Responsibility                        | Reference Requirement |
| ------------------------------------- | --------------------- |
| Ordinary text                         | 4.5:1                 |
| Large text                            | 3:1                   |
| Essential non-text visual information | 3:1                   |
| Applicable minimum target dimensions  | 24 × 24 CSS pixels    |

Relevant criteria include:

- 1.4.3 — Contrast (Minimum).
- 1.4.10 — Reflow.
- 1.4.11 — Non-text Contrast.
- 2.5.8 — Target Size (Minimum).

Applicability and defined exceptions must be considered.

The preferred control height of `2.75rem` corresponds to 44 CSS pixels
at a 16px root font size.

It is a design convention rather than a claim of complete target size
conformance.

Calculated contrast and declared CSS dimensions do not independently
establish actual rendered appearance.

Actual contrast and target evaluation must consider the rendered
component state and surrounding surface.

### 8.3. Browser Validation Environment

Start the frontend development server using:

```bash
nvm use
npm run dev
```

Representative routes:

```text
http://localhost:5173/
http://localhost:5173/studio
http://localhost:5173/admin/moderation
http://localhost:5173/unknown
http://localhost:5173/works/example-work/read/example-installment
http://localhost:5173/studio/works/example-work/installments/example-installment/preview
```

The actual Vite terminal output remains authoritative for the address.

The application shell and its remaining placeholder routes can be
evaluated without starting the backend or PostgreSQL.

Permanent login, logout, identity retrieval, and session recovery
require a reachable backend for successful real integration.
The frontend must preserve public shell availability and present
indeterminate session feedback if the backend is unavailable.

For session authentication integration, use the corrected backend
reference and the consistent loopback frontend origin described in
Section 8.15.

Illustrative resource identifiers establish route matching only.

The generated production build may also be inspected locally through:

```bash
npm run build
npm run preview
```

Vite preview is a local validation facility rather than the final
production hosting architecture.

The development API proxy configuration must not be assumed to establish
the complete production integration environment.

#### Temporary Component Previews

When newly implemented shared components are not yet consumed by
functional pages, an independent temporary preview may support browser
inspection.

The preview should:

- Render actual shared component implementations.
- Consume existing design tokens and global styles.
- Remain independent of permanent application routing.
- Avoid additional dependencies.
- Support relevant interaction and presentation states.
- Be removed when its validation responsibility is complete.

The Shared UI implementation used:

```text
shared-ui-preview.html
src/shared-ui-preview.tsx
```

Both files were removed following manual validation.

The temporary preview is distinct from the `npm run preview` command.

It does not constitute a permanent route or automated browser testing
framework.

### 8.4. Responsive Validation Matrix

| Category      | Reference Width |
| ------------- | --------------: |
| Small mobile  |           320px |
| Mobile        |           390px |
| Tablet        |           768px |
| Desktop       |          1280px |
| Large desktop |          1440px |

These widths are validation references rather than mandatory breakpoints.

Evaluate applicable combinations of viewport, theme, and layout.

Shared layout review should include Main Layout, Studio, moderation,
public reader, and creator preview.

Shared component review should additionally consider:

- Native input and select widths.
- Long labels and field descriptions.
- Long error messages and action labels.
- Loading message wrapping.
- Interface state container width.
- Optional action placement.
- Focus visibility within constrained layouts.

Unintended horizontal document overflow may be investigated through:

```js
document.documentElement.scrollWidth > document.documentElement.clientWidth
```

A `false` result indicates that this particular document-width check
did not detect horizontal overflow.

It does not independently establish complete responsive correctness.

### 8.5. Structural and Responsive Checklist

- [ ] General navigation remains usable at representative viewport widths.
- [ ] Header, navigation links, and theme controls wrap appropriately.
- [ ] ThemeSelector remains readable and usable at 320px.
- [ ] No unintended horizontal document overflow occurs.
- [ ] Management navigation remains compact below the desktop breakpoint.
- [ ] Management navigation becomes a sidebar at the applicable breakpoint.
- [ ] Main content remains accessible when available width decreases.
- [ ] Both reader contexts remain usable at representative viewport widths.
- [ ] Browser back and forward navigation work correctly.
- [ ] Route-specific document titles remain correct.
- [ ] Unknown route recovery works in the browser.
- [ ] Both ordinary themes remain usable at representative viewport widths.

The established Management Layout breakpoint is `48rem`, with a
`14rem` desktop navigation column.

Exact specifications remain in the Design System.

### 8.6. Theme Browser Checklist

- [ ] Default system preference follows the available system theme.
- [ ] Explicit light selection changes ordinary application presentation.
- [ ] Explicit dark selection changes ordinary application presentation.
- [ ] Returning to system restores system-dependent presentation.
- [ ] The selected preference survives a browser reload.
- [ ] The selected preference survives navigation between layouts.
- [ ] Main Layout displays ThemeSelector.
- [ ] Studio displays ThemeSelector.
- [ ] Moderation displays ThemeSelector.
- [ ] Unknown route recovery preserves Main Layout theme behavior.
- [ ] The native select remains readable in both themes.
- [ ] System changes update system-dependent presentation.
- [ ] Explicit preferences remain independent of system changes.
- [ ] Initial theme presentation has been evaluated.
- [ ] No unexpected browser console errors occur.

The current implementation does not include a separate pre-render
theme initialization script.

A brief difference between the initial browser color scheme and
persisted explicit preference remains possible.

A temporary component preview that directly changes the root document
theme attribute does not independently verify the complete ThemeProvider
lifecycle.

### 8.7. Reader Theme Checklist

- [ ] Public reader remains dark under the light application preference.
- [ ] Public reader remains dark under the dark application preference.
- [ ] Creator preview uses the same dedicated dark presentation.
- [ ] Neither reader context displays ThemeSelector.
- [ ] Entering or leaving reader routes preserves application preference.
- [ ] The reader remains usable at representative viewport sizes.
- [ ] Forced-colors preferences remain respected where supported.

The current reader uses placeholder content.

Actual artwork presentation, image loading, page proportions, scrolling,
and reading comfort require later functional validation.

### 8.8. Keyboard and Visual Accessibility Checklist

- [ ] Text remains legible in both ordinary themes.
- [ ] Essential interactive control boundaries remain identifiable.
- [ ] Tab and Shift+Tab follow an understandable focus order.
- [ ] Main Layout navigation focus remains visible.
- [ ] Management Layout navigation focus remains visible.
- [ ] ThemeSelector focus remains visible.
- [ ] ThemeSelector supports native keyboard interaction.
- [ ] Skip link becomes visible when focused.
- [ ] Skip link activation transfers focus to main content.
- [ ] Focus indicators remain visible near viewport boundaries.
- [ ] Applicable rendered target dimensions and spacing are adequate.
- [ ] Content and functionality remain available at 200% browser zoom.
- [ ] Applicable content reflows at a width equivalent to 320 CSS pixels.
- [ ] Forced-colors control boundaries remain identifiable.
- [ ] Forced-colors focus indicators remain identifiable.
- [ ] Forced-colors skip link remains readable.

A 1280 CSS pixel viewport at 400% browser zoom provides one applicable
reflow evaluation scenario.

Browser forced-colors emulation may support initial evaluation but
does not replace actual supported environment validation.

Dialog focus management, asynchronous announcements, image alternatives,
and reduced-motion behavior require appropriate review when corresponding
functional components are introduced.

### 8.9. Browser Compatibility

The current theme implementation relies on modern CSS capabilities.

Support for `light-dark()` may be inspected through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

Expected result in a compatible browser:

```text
true
```

The shared UI components additionally depend on applicable native HTML
control behavior, logical CSS dimensions, CSS animations, reduced-motion
preferences, and forced-colors adaptations.

The shared HTTP infrastructure uses native Fetch, Headers, URL,
URLSearchParams, FormData, and AbortController capabilities.

A complete cross-browser compatibility matrix has not been established.

Successful compilation and build generation do not independently
establish compatibility with every target browser.

### 8.10. Recording Manual Validation

Manual records should identify:

- Application revision and execution date.
- Backend revision where applicable.
- Browser and browser version.
- Operating system.
- Viewport, device, or zoom context where relevant.
- Theme preference where relevant.
- Tested scenario.
- Observed result.
- Known limitations or required corrections.

Illustrative template:

```text
Frontend revision:
Backend revision:
Date:
Browser and OS:
Viewport:
Theme:
Scenario:
Result:
Notes:
```

Appropriate results include passed, failed, not executed,
not applicable, and unconfirmed.

When an individual scenario outcome was not recorded, its status
should remain unconfirmed rather than be inferred from a broader
validation result.

Unavailable environments must be recorded as limitations rather than
successful checks.

The reusable checklists in this section are not completed validation
records.

Historical Design Tokens observations are maintained in Section 12.8.

The confirmed Shared UI browser review is maintained in Section 8.13.

The initial real HTTP integration is maintained in Section 8.14.

### 8.11. Artwork Accessibility

Generic page identification does not provide a complete textual
equivalent of visual storytelling content.

The backend MVP does not establish a complete artwork transcription
workflow.

This limitation must remain explicit during accessibility evaluation.

Additional automated accessibility tools may be introduced when
justified but cannot replace applicable human review.

### 8.12. Shared UI Browser Validation Checklist

The following checklist defines reusable validation responsibilities.

Individual items are not assertions that every scenario was separately
executed and recorded during the initial Shared UI review.

#### Button

- [ ] Primary and secondary variants remain identifiable and readable.
- [ ] Both variants remain usable in light and dark themes.
- [ ] Loading feedback remains visible and understandable.
- [ ] Disabled presentation remains distinguishable.
- [ ] Keyboard focus remains visible.
- [ ] Native keyboard activation behaves appropriately.
- [ ] Long action labels remain readable.
- [ ] Applicable target dimensions remain adequate.

#### Input

- [ ] The visible label remains associated with the input.
- [ ] Native input text remains readable in both themes.
- [ ] Placeholder text remains distinguishable.
- [ ] Required-field information remains understandable.
- [ ] Disabled presentation remains identifiable.
- [ ] Descriptions remain readable.
- [ ] Errors remain identifiable without relying on color.
- [ ] Focus indicators remain visible.
- [ ] Long contextual messages wrap appropriately.
- [ ] Control sizing adapts to the available container width.

#### Select

- [ ] The visible label remains associated with the select.
- [ ] The selected value remains readable.
- [ ] Native selection behavior remains available.
- [ ] Available options remain understandable.
- [ ] Native keyboard behavior remains usable.
- [ ] Required and disabled presentation remains identifiable.
- [ ] Descriptions and errors remain readable.
- [ ] Focus indicators remain visible.
- [ ] Control sizing adapts to the available container width.

#### LoadingIndicator

- [ ] Default and custom messages remain readable.
- [ ] The spinner remains identifiable in both themes.
- [ ] Animation remains proportionate to the loading state.
- [ ] Reduced-motion preferences disable non-essential rotation.
- [ ] The static indicator remains understandable.
- [ ] Long messages wrap without obscuring the spinner.
- [ ] Forced-colors presentation remains identifiable where supported.

#### ErrorState

- [ ] The contextual title and message remain readable.
- [ ] Presentation communicates operational failure.
- [ ] Optional recovery actions remain identifiable.
- [ ] Optional actions preserve visible keyboard focus.
- [ ] Long contextual messages wrap appropriately.
- [ ] The container adapts to available inline space.

#### EmptyState

- [ ] The contextual title and message remain readable.
- [ ] Presentation communicates legitimate absence of content.
- [ ] Optional contextual actions remain identifiable.
- [ ] Optional actions preserve visible keyboard focus.
- [ ] Long contextual messages wrap appropriately.
- [ ] The container adapts to available inline space.

#### Cross-Component Validation

- [ ] Components consume the applicable shared color scheme.
- [ ] Light, Dark, and System theme modes remain visually consistent.
- [ ] Shared design token values are available.
- [ ] Essential control boundaries remain identifiable.
- [ ] Text and actions remain usable at representative viewport widths.
- [ ] Applicable zoom and reflow behavior remains correct.
- [ ] Reduced-motion behavior remains appropriate.
- [ ] Forced-colors adaptations remain appropriate where supported.
- [ ] No unexpected application errors appear in the browser console.
- [ ] Native autocomplete properties are appropriate for consuming fields.
- [ ] Relevant dynamic feedback is evaluated with assistive technology
      where practical.

Functional screen integration must repeat applicable checks within the
actual consuming layout.

### 8.13. Recorded Shared UI Manual Browser Review

Validation date:

```text
December 8, 2026
```

Validated code reference:

```text
8095882
```

The review used a temporary independent Vite development preview that
rendered the actual implementations of all six shared UI components.

It consumed the existing visual foundation without requiring backend
connectivity.

#### Confirmed Presentation Results

| Theme Mode | Recorded Result |
| ---------- | --------------- |
| Light      | Confirmed       |
| Dark       | Confirmed       |
| System     | Confirmed       |

The temporary preview directly controlled the root document theme
attribute.

It therefore evaluated applicable CSS color-scheme presentation rather
than independently revalidating the complete ThemeProvider lifecycle.

#### CSS Custom Property Availability

| Measurement        | Result |
| ------------------ | -----: |
| Queried properties |     21 |
| Available values   |     21 |
| Missing values     |      0 |

The result does not represent exhaustive verification of all 33
declared design tokens.

It also does not independently establish every rendered property value,
component-state contrast ratio, or responsive dimension.

#### Browser Diagnostic

Chrome DevTools reported an autocomplete-related issue associated
with the temporary development preview.

The shared Input component already supports the native `autoComplete`
property.

Appropriate autocomplete configuration remains a responsibility of
consuming forms.

| Field Purpose             | Autocomplete Value |
| ------------------------- | ------------------ |
| Username                  | `username`         |
| Email address             | `email`            |
| Existing account password | `current-password` |
| New account password      | `new-password`     |

These examples define consumer conventions rather than implemented
authentication forms.

No permanent shared component correction was required as a result of
the recorded browser inspection.

#### Temporary Preview Cleanup

The following files were removed without being committed:

```text
shared-ui-preview.html
src/shared-ui-preview.tsx
```

No permanent route, component documentation application, additional
dependency, or build configuration was introduced.

The working tree was confirmed clean after preview removal.

The branch remained synchronized with its remote counterpart.

Subsequent consolidated validation passed all 94 tests across
13 test files.

#### Manual Validation Limitations

Individual scenario outcomes were not recorded separately.

Exact browser version and individual viewport or zoom measurements
are not reproduced in this record.

The confirmed review does not establish complete:

- Cross-browser compatibility.
- Responsive validation across every reference width.
- Screen reader compatibility.
- Live-region announcement behavior.
- Forced-colors compatibility.
- Reduced-motion validation across supported environments.
- Component-state contrast.
- Formal WCAG 2.2 Level AA conformance.
- ThemeProvider persistence through the temporary preview.
- Functional shared component integration within application pages.

### 8.14. Recorded Real Backend Integration

The initial real backend integration was performed on December 10–11, 2026,
during `feature/http-client`.

#### Validation References

| Reference               | Value                                              |
| ----------------------- | -------------------------------------------------- |
| Frontend repository     | `WardAndre/metopa-frontend`                        |
| Frontend branch         | `feature/http-client`                              |
| Frontend code reference | `dd04184`                                          |
| Backend repository      | `WardAndre/metopa`                                 |
| Backend branch          | `main`                                             |
| Backend reference tag   | `backend-mvp-v0.1.0`                               |
| Backend commit          | `4bfc47e`                                          |
| Operating system        | macOS Monterey 12.7.6                              |
| Architecture            | x86_64                                             |
| Browser                 | Google Chrome                                      |
| Validation tools        | curl and Chrome DevTools                           |
| HTTP execution          | Actual shared HTTP client and native browser Fetch |

The exact browser version is not reproduced in this validation record.

#### Environment Initialization

| Component      | Recorded Environment        |
| -------------- | --------------------------- |
| Java           | 25.0.4.1 LTS                |
| Spring Boot    | 4.1.1                       |
| Maven          | 3.9.16                      |
| PostgreSQL     | 18.6                        |
| Docker Engine  | 24.0.6                      |
| Docker Compose | 2.22.0 desktop distribution |
| Vite           | 8.4.0                       |

The backend used its existing Spring Boot Docker Compose integration.

The local environment consisted of:

| Service                     | Address                 |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The initial backend startup confirmed:

- Docker was operational.
- The required `.env` file existed.
- PostgreSQL started through Docker Compose.
- PostgreSQL connectivity was established.
- All 18 Flyway migrations were validated.
- Database schema version 18 was current.
- HikariCP initialized successfully.
- JPA initialization completed.
- Tomcat started on port 8080.

The first recorded Spring Boot application startup duration was
22.175 seconds.

A later restart with temporary Spring Security DEBUG logging completed
in 22.378 seconds.

These are local startup observations rather than controlled performance
benchmarks.

#### Reproduction Commands

Start the backend from its repository:

```bash
./mvnw spring-boot:run
```

Start the frontend from its repository:

```bash
nvm use
npm run dev -- --port 5173 --strictPort
```

Use a separate terminal for direct HTTP validation.

Representative public discovery request:

```bash
curl -sS \
  -w '\nHTTP %{http_code}\nContent-Type: %{content_type}\n' \
  'http://localhost:8080/api/works'
```

Equivalent request through the Vite proxy:

```bash
curl -sS \
  -w '\nHTTP %{http_code}\nContent-Type: %{content_type}\n' \
  'http://localhost:5173/api/works'
```

The actual shared HTTP module can be imported into Chrome DevTools
while the Vite development server is running:

```js
const { httpRequest, httpJson, httpVoid } = await import('/src/shared/api/httpClient.ts')
```

This temporary console-based validation requires no additional permanent
application route or React diagnostic component.

Console variables may be lost following navigation, page reload,
or JavaScript context recreation.

The loss of a console variable does not establish session expiration.

#### Direct and Proxied Communication

| Endpoint             | Direct Backend | Vite Proxy |
| -------------------- | -------------: | ---------: |
| `GET /api/works`     |            200 |        200 |
| `GET /api/auth/me`   |            401 |        401 |
| `GET /api/auth/csrf` |            200 |        200 |

The identity requests were intentionally unauthenticated.

The corresponding responses confirmed JSON success representations and
structured authentication errors.

The public discovery responses contained equivalent recorded data
through both access paths.

#### Public Discovery Representation

The shared HTTP client successfully retrieved and interpreted the
default paginated public discovery collection.

Representative final browser observation:

| Property               | Observed Value     |
| ---------------------- | ------------------ |
| Connection restored    | `true`             |
| HTTP status            | 200                |
| Native Response        | `true`             |
| Content-Type           | `application/json` |
| Collection is an array | `true`             |
| Collection length      | 20                 |
| Page                   | 0                  |
| Size                   | 20                 |
| Total elements         | 3146               |
| Total pages            | 158                |

The total element and page counts reflect the existing local database
at the time of validation.

They are not permanent API contract values or deterministic test
fixtures.

The default page size and zero-based page representation were confirmed.

Title search, genre filtering, boundary behavior, work details, and
binary cover retrieval remain subject to feature-specific validation.

#### Registration Validation

A regular development account was created using:

```http
POST /api/users
```

The request used the shared JSON serialization option and
backend-provided CSRF information.

The initial registration returned:

```http
400 Bad Request
Content-Type: application/problem+json
```

Observed representation:

```json
{
  "detail": "One or more account fields are invalid.",
  "instance": "/api/users",
  "status": 400,
  "title": "Invalid account data"
}
```

Backend source inspection confirmed the account validation constraints.

In particular, passwords must contain between 12 and 128 characters
according to the inspected validation annotations.

The developer identified insufficient password length as the likely
cause of the initial invalid registration.

The backend response did not identify the individual rejected field.

The subsequent registration using compliant input returned:

```http
201 Created
Content-Type: application/json
```

The response contained the generated account UUID.

The actual account credentials and identifier are not included in
this validation record.

Duplicate username and email responses were not separately reproduced.

The development account remains local test data rather than a controlled
automated fixture.

#### Authentication Validation

Invalid credentials with valid CSRF information returned:

```http
401 Unauthorized
Content-Type: application/problem+json;charset=UTF-8
```

Observed Problem Details:

```json
{
  "title": "Authentication failed",
  "status": 401,
  "detail": "Invalid username or password."
}
```

Successful authentication used native URLSearchParams and a dynamically
configured CSRF header.

The operation successfully resolved through `httpVoid()`.

Subsequent retrieval of:

```http
GET /api/auth/me
```

confirmed the authenticated username.

The verified identity representation contains only:

```json
{
  "username": "example-user"
}
```

The example username is illustrative.

The current response does not expose administrative roles or authorities.

#### Session Cookie Validation

The authenticated session cookie was inspected using Chrome DevTools.

| Attribute         | Observed Local Value |
| ----------------- | -------------------- |
| Name              | `JSESSIONID`         |
| Domain            | `localhost`          |
| Path              | `/`                  |
| Expires / Max-Age | Session              |
| HttpOnly          | Enabled              |
| Secure            | Not enabled          |
| SameSite          | Not explicitly shown |

The HttpOnly attribute was confirmed.

The local environment uses HTTP rather than production HTTPS.

Production cookie policies remain subject to separate deployment
and security validation.

During the manual integration, a previously authenticated session
subsequently returned HTTP 401.

Reauthentication succeeded.

Backend logs also contained HikariCP warnings concerning a substantial
elapsed-time irregularity and a retrograde clock change.

These observations were compatible with the development computer having
entered a period of suspension or inactivity.

The exact cause of the session loss was not independently established.

No verified session timeout measurement was recorded.

No persistent database connection failure was established.

#### CSRF Validation

The backend CSRF endpoint returned the following metadata:

| Property        | Observed Value |
| --------------- | -------------- |
| `headerName`    | `X-CSRF-TOKEN` |
| `parameterName` | `_csrf`        |
| Token type      | String         |
| Token present   | `true`         |

Confirmed transitions include:

- Retrieval before authentication.
- Use during account registration.
- Use during login.
- Retrieval after successful authentication.
- Use during authenticated logout.
- Retrieval after logout.

Actual CSRF token values were not retained in documentation.

The successful sequence does not establish exhaustive token
invalidation behavior.

Explicit rejection of obsolete tokens remains unverified.

#### Logout Validation

Successful logout was performed using backend-provided CSRF information.

The shared `httpVoid()` function resolved without a response value.

A subsequent identity request returned:

```http
401 Unauthorized
```

Observed Problem Details:

```json
{
  "title": "Authentication required",
  "status": 401,
  "detail": "Authentication is required to access this resource."
}
```

This confirms that the browser could no longer access authenticated
identity through the previous session.

CSRF information could be retrieved again after logout.

Immediate browser cookie removal was not independently recorded.

Explicit evidence of logout rejection without CSRF and preservation
of authentication after that rejected attempt remains incomplete.

#### Unexpected Response Validation

The following intentionally incompatible operation was executed:

```js
await httpVoid('/api/works')
```

The backend returned a successful JSON collection rather than an
empty response.

Observed error:

| Property | Value                           |
| -------- | ------------------------------- |
| Name     | `HttpResponseError`             |
| Status   | 200                             |
| Message  | Expected an empty HTTP response |

The result confirmed that the client distinguishes successful HTTP
communication from satisfaction of the expected response contract.

#### Real Cancellation Validation

Two browser cancellation scenarios were performed.

| Scenario                              | Error Name   | Original Reason Preserved | Transport Error |
| ------------------------------------- | ------------ | ------------------------- | --------------- |
| Cancellation before request execution | `AbortError` | `true`                    | `false`         |
| Cancellation after request initiation | `AbortError` | `true`                    | `false`         |

The browser reported the cancellation message:

```text
signal is aborted without reason
```

Both AbortSignal instances reported an aborted state.

The original cancellation reason was preserved.

The shared HTTP client did not convert cancellation into
`HttpTransportError`.

These tests establish browser-side cancellation behavior.

They do not establish that the backend interrupted an already
initiated operation.

#### Browser Transport Failure Validation

Chrome DevTools Network was temporarily configured to Offline.

The request explicitly bypassed ordinary cache reuse:

```js
await httpJson('/api/works', {
  cache: 'no-store',
})
```

The browser reported:

```text
net::ERR_INTERNET_DISCONNECTED
```

The shared client produced:

| Property                    | Observed Value                      |
| --------------------------- | ----------------------------------- |
| Name                        | `HttpTransportError`                |
| Message                     | HTTP request could not be completed |
| Cause name                  | `TypeError`                         |
| Cause message               | Failed to fetch                     |
| Numeric HTTP status present | `false`                             |

The client preserved the original failure cause.

After restoring the browser network configuration, the next request
returned HTTP 200.

No client or development server restart was required.

#### Backend Unavailability Validation

The Spring Boot process was intentionally stopped while the Vite
development server remained operational.

Direct backend access resulted in a refused connection.

curl reported:

```text
HTTP 000
```

This is a curl diagnostic indicating that no HTTP response was received.

It is not an actual HTTP response status.

The request through the Vite proxy returned:

```http
502 Bad Gateway
Content-Type: text/plain
```

The shared HTTP client produced:

| Property                | Observed Value            |
| ----------------------- | ------------------------- |
| Name                    | `HttpError`               |
| Message                 | HTTP request failed (502) |
| Status                  | 502                       |
| Problem Details present | `false`                   |
| Cause name              | Undefined                 |

The proxy response was correctly distinguished from a browser transport
failure.

The observed HTTP 502 status is specific to the tested development
configuration and must not be assumed for every intermediary server.

After restarting the backend, the client successfully retrieved
the public discovery collection again.

The Vite development server did not require a restart.

Historical proxy error messages remained visible in the terminal
following the intentional interruption.

Successful HTTP 200 retrieval established restored connectivity.

#### Backend Security Response Investigation

A login request without valid CSRF information returned HTTP 401
rather than the expected HTTP 403.

The behavior was reproduced through the Vite proxy and directly
against the backend.

Temporary Spring Security DEBUG logging was enabled using:

```bash
./mvnw spring-boot:run \
  '-Dspring-boot.run.arguments=--logging.level.org.springframework.security=DEBUG'
```

The missing-CSRF request was reproduced using dummy invalid credentials
without submitting CSRF information.

The recorded diagnostic sequence included:

```text
Securing POST /api/auth/login
Invalid CSRF token found
Responding with 403 status code
Securing GET /error
Set SecurityContextHolder to anonymous SecurityContext
```

The actual final HTTP response was:

```http
401 Unauthorized
Content-Type: application/problem+json;charset=UTF-8
```

The evidence confirms that:

- The CSRF filter rejected the request.
- The access-denied handler determined an initial HTTP 403 response.
- Internal error processing reached `/error`.
- The security filter chain processed that internal error dispatch.
- The final anonymous-client response was HTTP 401.

The observed behavior is consistent with `/error` being subject to
authentication requirements during internal error processing.

The identified defect concerns preservation of the original security
response status and its final error representation.

No CSRF bypass was identified in the investigated scenario.

The shared HTTP client correctly preserved the actual response
received from the backend.

No frontend status translation was introduced.

The finding led to the independent backend correction:

```text
fix/security-error-responses
```

At the time of this historical validation the correction was pending.
It was subsequently integrated through backend PR #41 on December 15,
2026, and published as `backend-mvp-v0.1.1`.

Regression responsibilities and the corrected backend validation
are recorded in Section 11.3. The observed historical HTTP 401
result above is preserved as evidence, not as the corrected contract.

#### Consolidated Error and Recovery Matrix

| Scenario                              | Observed Result                       |
| ------------------------------------- | ------------------------------------- |
| Invalid registration                  | HTTP 400                              |
| Unauthenticated identity              | `HttpError` — 401                     |
| Invalid login credentials             | `HttpError` — 401                     |
| Login without CSRF                    | Final HTTP 401; initial rejection 403 |
| Unexpected successful response        | `HttpResponseError` — 200             |
| Backend unavailable through proxy     | `HttpError` — 502                     |
| Browser offline                       | `HttpTransportError`                  |
| Cancellation before request           | Original `AbortError`                 |
| Cancellation after request initiation | Original `AbortError`                 |
| Network restored                      | HTTP 200                              |
| Backend restarted                     | HTTP 200                              |
| Logout completed                      | Subsequent identity HTTP 401          |

#### Environment Cleanup

The frontend development server and Spring Boot process were stopped.

The backend shutdown completed without a recorded failure.

Temporary Spring Security DEBUG logging ended with the backend process.

The final Docker Compose status listed no running containers for
the backend project.

Persistent PostgreSQL volumes were not intentionally removed.

The backend repository remained clean on:

```text
main
4bfc47e
backend-mvp-v0.1.0
```

The frontend repository remained clean and synchronized on:

```text
feature/http-client
dd04184
```

No permanent frontend or backend source code modification was required
during the manual integration increment.

The creation of a regular development account represents a local
database change rather than a source code change.

#### Manual Integration Limitations

The initial HTTP-client-only integration did not establish:

- Complete permanent frontend authentication behavior.
- Protected navigation behavior.
- Comprehensive administrative authorization.
- Complete real integration of all documented API operations.
- Duplicate account conflict handling.
- Explicit obsolete CSRF token rejection.
- Confirmed logout-without-CSRF behavior.
- Immediate browser cookie removal after logout.
- Exact server-side session timeout.
- Complete binary content retrieval.
- Real multipart file uploads.
- Cross-browser HTTP behavior.
- Production HTTPS and cookie policies.
- Automated browser-based end-to-end coverage.

The existing development database contains previously accumulated data.

It must not be treated as an isolated or deterministic automated test
environment.

Future E2E infrastructure must establish controlled accounts, isolated
database resources, and isolated backend file storage.

### 8.15. Recorded Session Authentication Integration

The permanent authentication implementation was operationally validated
on December 18–20, 2026, during `feature/session-authentication`.

#### Validation References and Environment

| Reference               | Value                            |
| ----------------------- | -------------------------------- |
| Frontend branch         | `feature/session-authentication` |
| Frontend code reference | `078cd5e`                        |
| Backend branch          | `main`                           |
| Backend reference tag   | `backend-mvp-v0.1.1`             |
| Backend commit          | `2c9134e`                        |
| Backend PR              | #41                              |
| Backend JVM             | Java 25.0.4.1 LTS                |
| Backend database        | PostgreSQL 18.6 — `metopa_test`  |
| Backend file storage    | Temporary directory              |
| Frontend runtime        | Node.js 22.23.5, npm 10.9.9      |
| Browser                 | Google Chrome                    |
| Frontend origin         | `http://127.0.0.1:5173`          |
| Backend origin          | `http://127.0.0.1:8080`          |

The backend HEAD and tagged commit were verified to be identical:

```text
2c9134eda8ed9c37f007ae32a0af984dcb7648db
```

The corrected backend version had passed 504 tests with zero
failures, errors, or skipped tests, successful pre- and post-merge
CI, and real HTTP validation on December 15.

The executable JAR was rebuilt successfully for this frontend
integration using:

```bash
./mvnw clean package -DskipTests
```

This was an artifact build rather than a new execution of the
backend's 504-test validation.

Docker Compose started PostgreSQL and `pg_isready` confirmed
that it accepted connections.

The JAR used the test database, temporary storage, credentials
retrieved from the local container without displaying them,
and a loopback HTTP binding. The normal development database
and storage were not used for this validation.

The exact reproducible startup commands are maintained in
[API Integration](./API_INTEGRATION.md). The Vite proxy
configuration and frontend source code remained unchanged.

A disposable regular test account was created through the backend
registration API. Credentials, session identifiers, and CSRF token
values are not retained in this document.

The accumulated local test database was not treated as a deterministic
fixture or isolated from every other historical backend test entry.

After the computer was restarted, the backend and frontend were
started again for the remaining browser scenarios.

#### Connectivity and Successful Authentication

Controlled curl requests confirmed:

| Request through frontend origin | HTTP Status |
| ------------------------------- | ----------: |
| Frontend root                   |         200 |
| `GET /api/auth/me` (anonymous)  |         401 |
| `GET /api/auth/csrf`            |         200 |

Browser interaction with the permanent login form confirmed
invalid-credential HTTP 401 feedback and successful authentication.

The successful request sequence observed through Chrome DevTools was:

| Request                | HTTP Status |
| ---------------------- | ----------: |
| `GET /api/auth/csrf`   |         200 |
| `POST /api/auth/login` |         200 |
| `GET /api/auth/me`     |         200 |

The identity appeared in the main application header with the
logout control after confirmation. The successful login redirected
to the home page.

The browser account identity was a disposable test account, not a
production user or a hard-coded frontend identity.

The developer also confirmed successful session persistence after
reload, navigation continuity across layouts, logout, and an
unauthenticated identity response after logout.

#### Session Revalidation and Cross-Tab Invalidation

The developer initially questioned whether identity requests
occurred periodically. Observation with no further visibility
change or explicit refresh confirmed no additional periodic
identity requests. No periodic polling is implemented.

Two tabs in the same private browser window were used with the
same frontend origin and shared browser session context.

The developer confirmed:

1. The two tabs represented the same authenticated session.
2. Logout in tab B invalidated the corresponding backend session.
3. Returning to the previously authenticated tab A, without page
   reload, triggered identity revalidation.
4. `GET /api/auth/me` returned HTTP 401.
5. Tab A updated its authentication presentation to the
   unauthenticated state.

This demonstrates visibility-based detection of a deliberately
invalidated session. It does not measure time-based inactivity
expiration or establish instantaneous synchronization while both
documents remain unchanged.

#### Backend Unavailability and Explicit Recovery

The developer confirmed the described operational recovery scenario:

1. Start with an authenticated tab and move to another tab.
2. Stop the backend JAR while keeping the frontend server available.
3. Return to the authenticated tab, triggering revalidation.
4. Observe indeterminate session feedback and an explicit retry action.
5. Retry while the backend is still unavailable and confirm that
   an error remains recoverable rather than becoming confirmed logout.
6. Restart the backend and retry without reloading the frontend.
7. Reconcile the current session and authenticate again when required.

The exact proxy or transport status observed during this later
outage was not separately recorded. The HTTP 502 response in
Section 8.14 belongs to the historical HTTP Client validation
and is not assumed for this scenario.

The behavior was confirmed without changing frontend authentication
implementation or backend code.

#### Recorded Outcomes and Validation Boundaries

| Scenario                                 | Recorded Outcome              |
| ---------------------------------------- | ----------------------------- |
| Anonymous startup                        | HTTP 401 identity             |
| CSRF retrieval                           | HTTP 200                      |
| Invalid credentials                      | HTTP 401                      |
| Valid login and identity confirmation    | HTTP 200 sequence             |
| Session continuity after browser reload  | Confirmed                     |
| Session continuity across layouts        | Confirmed                     |
| Logout and subsequent identity retrieval | Unauthenticated, HTTP 401     |
| Periodic identity polling                | Not observed                  |
| Cross-tab logout detection on visibility | HTTP 401 and identity cleared |
| Backend unavailable during revalidation  | Indeterminate state and retry |
| Explicit retry after backend restart     | Recovery without page reload  |
| Subsequent login                         | Successful                    |

This manual integration does not establish:

- Automated Playwright E2E coverage.
- Exact time-based session timeout.
- Instantaneous cross-tab synchronization.
- Exhaustive obsolete CSRF token rejection.
- A separate operational missing-CSRF logout/session-preservation test.
- Immediate cookie removal or replacement behavior after logout.
- An implemented frontend registration form.
- Protected navigation or administrative authorization presentation.
- All other backend resource operations.
- Complete cross-browser, visual, or accessibility acceptance.
- Production deployment and cookie security policies.

The servers can be stopped independently after testing. The
PostgreSQL container can be stopped with `docker compose stop`
without removing persisted database volumes. No new final backend
cleanup transcript is inferred from the frontend regression results.

### 8.16. Recorded Account Registration Integration

The complete registration interaction was operationally validated on
December 23–24, 2026, during `feature/user-registration`. The
developer confirmed the expected behaviors through the actual frontend
in the browser, including all expected behaviors in the manual validation sequence (6.1–6.8).

#### Validation References and Environment

| Reference               | Value                           |
| ----------------------- | ------------------------------- |
| Frontend branch         | `feature/user-registration`     |
| Frontend code reference | `f9941f8`                       |
| Frontend base merge     | `492103f`                       |
| Backend branch          | `main`                          |
| Backend reference tag   | `backend-mvp-v0.1.2`            |
| Backend commit          | `61c312a`                       |
| Backend PR              | #42                             |
| Backend JVM             | Java 25.0.4.1 LTS               |
| Backend database        | PostgreSQL 18.6 — `metopa_test` |
| Backend storage         | Temporary directory             |
| Frontend runtime        | Node.js 22.23.5, npm 10.9.9     |
| Browser                 | Google Chrome                   |
| Frontend origin         | `http://127.0.0.1:5173`         |
| Backend origin          | `http://127.0.0.1:8080`         |

The backend HEAD and tagged commit were confirmed identical:

```text
61c312a15fb705f4f146350e146e3a85676cfe9b
```

The backend had independently passed 522 tests, zero failures, errors,
or skipped tests, successful pre-merge and post-merge CI, and
operational executable JAR validation. This branch used a fresh
operational JAR build with `./mvnw clean package -DskipTests`, not
a new execution of all 522 backend tests.

The application used PostgreSQL through Docker Compose, the existing
test database, temporary storage, loopback binding, and the unchanged
Vite API proxy. The backend was restarted after the developer restarted
the computer. Reproducible startup instructions remain in
[API Integration](./API_INTEGRATION.md).

A private browser window and DevTools Fetch/XHR inspection were used.
Preserve log and disabled browser cache supported the manual observations.
Test account identifiers and secret values are not recorded here.
The database was not treated as a clean deterministic E2E fixture.

Connectivity checks through the frontend origin returned:

| Request                        | HTTP Status |
| ------------------------------ | ----------: |
| Frontend root                  |         200 |
| `GET /api/auth/me` (anonymous) |         401 |
| `GET /api/auth/csrf`           |         200 |

#### Conventional Registration and Explicit Authentication

The developer confirmed successful navigation from the public
application to the registration form, entry of valid account
information, fresh CSRF retrieval, and submission.

The expected successful sequence was confirmed:

| Request                                  | HTTP Status |
| ---------------------------------------- | ----------: |
| `GET /api/auth/csrf`                     |         200 |
| `POST /api/users`                        |         201 |
| `GET /api/auth/me` before explicit login |         401 |
| `GET /api/auth/csrf` before login        |         200 |
| `POST /api/auth/login`                   |         200 |
| `GET /api/auth/me` after login           |         200 |

Account creation led to the login route with a success message while
remaining unauthenticated. Explicit login established the username
and authenticated controls; logout then restored unauthenticated
identity. No automatic login, role assignment request, or credential
transfer through navigation state was required.

#### Local Validation and Password Length Limits

The developer confirmed the expected local validation behavior:

- Empty submission produces required-field errors for all five inputs,
  with focus on the first invalid control.
- A two-character username, malformed basic email input, and
  an eleven-character password are rejected.
- Mismatched password confirmation is rejected with appropriate focus.
- A password of 129 ASCII characters is not silently truncated.
  It is rejected locally without initiating registration.

The exact backend validation contract remains authoritative. These
checks are not a claim of exhaustive Unicode or email validation.

#### Duplicate Account Conflicts

The developer confirmed actual HTTP 409 feedback for duplicate
username, duplicate email, and an existing username represented
with different case.

The account conflict response did not establish which specific field
was rejected. Appropriate generic contextual feedback was shown,
identification values remained available for correction, and sensitive
password fields had been cleared. There was no automatic repeat
mutation.

#### Maximum-Length ASCII Password

A disposable account was registered with a password consisting of
128 ASCII characters. Registration succeeded. Login using a password
differing after the former BCrypt 72-byte boundary was rejected
with HTTP 401. Login with the exact original password succeeded,
identity was confirmed, and logout completed.

This checks the combined frontend and backend contract rather than
just the local input length calculation.

#### Maximum-Length Multibyte Password

The developer confirmed registration and login with 128 occurrences
of U+00E9, corresponding to 128 UTF-16 code units and 256 UTF-8 bytes.
A differing final character was rejected during authentication.
The exact password authenticated successfully, followed by confirmed
logout.

The result demonstrates that the previous byte-oriented BCrypt
limit is not reproduced in the registration implementation. It
does not exhaustively test every Unicode representation.

#### Password Whitespace Preservation

The developer confirmed that leading and trailing spaces were
preserved as part of a valid password. Login attempts with the
spaces removed (both sides or individually) were rejected.
Using the exact original password succeeded, and logout completed.

Credentials are not included in this record. The frontend must not
trim, lowercase, normalize, hash, or truncate the password.

#### Backend Unavailability During Registration

The backend JAR was stopped while the Vite frontend remained
available, before attempting registration. The CSRF prerequisite
failed and the account creation POST was not initiated.

The developer confirmed that the form recovered from the pending
state, identification fields remained available, password fields
were cleared, and the operation did not retry automatically.

The exact intermediary status was not separately recorded.
This scenario demonstrates failure before mutation transmission,
not a failure after the backend has accepted or committed an account.
Controlled component tests separately cover unconfirmed outcomes after
HTTP 500, transport failure, and malformed response.

#### Indeterminate Session and Explicit Recovery

Following a reload while the backend was unavailable, the developer
confirmed the indeterminate session interface, with a single
contextual retry action instead of an anonymous registration form.
Retry while unavailable preserved the recovery state.

After restarting the backend JAR, explicit retry without reloading
the frontend retrieved the unauthenticated identity (HTTP 401) and
restored the registration form. A subsequent registration succeeded
with HTTP 201.

The computer restart did not require new versioned frontend or
backend code changes. The expected recovery behavior was confirmed.

#### Browser Security Review

The developer inspected the login request and response through
DevTools and confirmed browser-managed JSESSIONID and CSRF behavior.

| Observation                                          | Recorded Result                     |
| ---------------------------------------------------- | ----------------------------------- |
| `Cookie` and `Set-Cookie` JSESSIONID                 | Observed                            |
| HttpOnly                                             | Confirmed                           |
| Session identifier rotation after successful login   | Confirmed                           |
| Session identifier available through document.cookie | Not observed                        |
| Credentials in URL                                   | Not observed                        |
| Credentials in submitted request payload             | Visible in DevTools                 |
| CSRF header                                          | Visible in DevTools                 |
| Explicit SameSite attribute                          | Not present in inspected Set-Cookie |

DevTools visibility of the local user's own request data does not
by itself demonstrate a vulnerability. The browser must send the
credentials to the backend for verification. HttpOnly limits script
access to the cookie, not inspection by the browser's user.
The local environment uses loopback HTTP and disposable credentials,
not validated production HTTPS.

The missing explicit SameSite attribute was recorded as an independent
backend hardening follow-up after registration integration. It was
subsequently implemented and verified in v0.1.3. See Section 11.3. The observation does not demonstrate a CSRF bypass,
and the existing CSRF protection remains required.

#### Recorded Outcomes and Boundaries

| Scenario                                           | Validation Evidence                                                                |
| -------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Registration request contract and HTTP 201         | Controlled tests and real browser                                                  |
| No automatic authentication                        | Controlled tests and real browser                                                  |
| Local required fields and length restrictions      | Controlled tests and real browser                                                  |
| Duplicate username, email, and normalized username | Real HTTP 409 and controlled tests                                                 |
| HTTP 400/403 page feedback                         | Controlled automated tests                                                         |
| Maximum ASCII and multibyte passwords              | Controlled tests and real browser                                                  |
| Wrong password beyond old byte limit               | Real HTTP 401                                                                      |
| Exact password whitespace                          | Controlled tests and real browser                                                  |
| Backend outage before CSRF prerequisite completes  | Real browser                                                                       |
| Ambiguous post-transmission mutation failure       | Controlled tests; no corresponding live capture                                    |
| Session recovery after backend restart             | Real browser                                                                       |
| Explicit cookie SameSite policy                    | Absent during registration; subsequently corrected and validated in backend v0.1.3 |

The expected behaviors of steps 6.1–6.8 were confirmed. The record above
summarizes the confirmed behaviors; complete individual network
captures were not retained. Live HTTP 400 and 403 rejection at the
permanent registration page boundary were not newly induced; historical
direct HTTP 400 and backend security validation are separate records.

The historical registration validation did not establish exhaustive
cookie expiry, obsolete-token rejection, production TLS or cookie
policies, race-free behavior across separate tabs, rate limiting,
protected navigation, authorization isolation, complete accessibility,
browser compatibility, or automated Playwright E2E coverage. Subsequent
protected navigation validation is recorded separately in Section 8.17.

No raw password, session cookie, CSRF token, or private network capture
is included in this document.

### 8.17. Recorded Protected Navigation Integration

Operational integration was performed on December 28–29, 2026.

#### Validation References and Environment

| Reference                      | Value                                                       |
| ------------------------------ | ----------------------------------------------------------- |
| Frontend branch                | `feature/protected-navigation`                              |
| Frontend implementation commit | `4bf1b2a`                                                   |
| Frontend base merge            | `04a9398`                                                   |
| Backend reference tag          | `backend-mvp-v0.1.4`                                        |
| Backend commit                 | `fd21ac09269271a8c7d859e2c9ba340e94405d3f`                  |
| Backend baseline tests         | 530 passed                                                  |
| Runtime                        | Backend executable JAR and frontend Vite development server |
| Database                       | Docker Compose PostgreSQL, `metopa_test`                    |
| Storage                        | Separate temporary backend storage                          |
| Frontend origin                | `http://127.0.0.1:5173`                                     |
| Backend origin                 | `http://127.0.0.1:8080`                                     |
| Browser                        | Chrome with separate test session contexts as required      |

Repository status and backend tag equality were verified before runtime
validation. The backend JAR was built using
`./mvnw clean package -DskipTests`. The 530 backend tests belong to
the previously validated reference, not a backend suite execution
performed during this frontend packaging step.

PostgreSQL was started through Docker Compose and the existing Vite
development proxy was used. The backend launch used the isolated test
database and temporary storage with credentials scoped to its subshell.
No passwords, cookie values, CSRF tokens, or private network captures
are retained here.

The administrator test account was created through public registration
and explicitly assigned ADMIN in the local test database. The assignment
was restricted to the disposable test account; public registration
does not accept an administrative role parameter. Regular account
and administrative account scenarios used distinct test identities.

#### Reproduction Preconditions

Confirm the explicit backend reference before launching the JAR:

```bash
git status --short --branch
git --no-pager log -1 --oneline
git rev-parse HEAD 'backend-mvp-v0.1.4^{commit}'
docker compose up -d
docker compose exec -T postgres pg_isready
./mvnw clean package -DskipTests
```

The two printed commit hashes must match the pinned reference. Wait
for PostgreSQL to accept connections. Use the previously documented
isolated backend launch procedure (Sections 8.15 and 8.16), replacing
only the integration reference as appropriate. Do not print the data
source password or run these scenarios against a production database.

From the frontend repository, select the pinned Node version and start
the development server:

```bash
nvm use
npm run dev -- --host 127.0.0.1
```

Use the same loopback frontend origin for all same-session browser
checks. The anonymous readiness checks use the actual proxy:

```bash
curl -sS -o /dev/null -w 'Frontend: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/
curl -sS -o /dev/null -w 'Proxy /api/auth/me: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/api/auth/me
curl -sS -o /dev/null -w 'Proxy /api/auth/csrf: HTTP %{http_code}\n' \
  http://127.0.0.1:5173/api/auth/csrf
```

Observed results: frontend HTTP 200, anonymous identity HTTP 401,
and CSRF HTTP 200.

#### Public and Anonymous Protected Navigation

Public home, work details and the public reader remained available.
Anonymous direct access to all eight protected destinations redirected
to login. The protected route examples used in the verification were:

| Protected route family                                                | Required frontend access |
| --------------------------------------------------------------------- | ------------------------ |
| `/library`                                                            | Authenticated            |
| `/studio`                                                             | Authenticated            |
| `/studio/works/new`                                                   | Authenticated            |
| `/studio/works/example-work`                                          | Authenticated            |
| `/studio/works/example-work/edit`                                     | Authenticated            |
| `/studio/works/example-work/installments/example-installment`         | Authenticated            |
| `/studio/works/example-work/installments/example-installment/preview` | Authenticated            |
| `/admin/moderation`                                                   | Authenticated with ADMIN |

A brief session verification transition and two anonymous identity
requests were observed during direct development-page navigation.
The HTTP 401 structured response was expected. The exact cause of
the duplicate observation was not isolated; it was not evidence of
recurring polling or redirect loops. In-app navigation from public home
to a protected destination was subsequently smooth, without a new
identity request or repeated redirects. No production timing claim
is made from these observations.

#### Authentication Return and Registration Continuity

The confirmed return paths included:

```text
/library?page=2#favorites
/studio/works/example-work/edit?tab=metadata#description
```

After authentication, the browser returned to the exact original
path, search and fragment. Direct login returned to public home when
no protected destination was present.

The registration flow preserved an eligible protected destination
through the guest-oriented form and header links, returned to login
with registration confirmation after HTTP 201, and did not authenticate
automatically. Explicit login and valid identity then restored the
original destination. Invalid or external return destinations are
covered by deterministic automated tests rather than inferred from
the manual successful flows.

#### Regular and Administrative Session Presentation

The real current identity response confirmed USER for a regular
account and USER plus ADMIN for an administrative account. Regular
users did not receive the administrative navigation link. Visiting
the administrative route directly, or returning to it after login,
rendered access-denied feedback at the intended URL without logging
the user out. The preserved destination
`/admin/moderation?status=pending#queue` was used in the administrative
return flow.

Administrative access rendered the permitted moderation route and
appropriate role-aware navigation. Confirmed identity and effective
roles were restored after reload. The route content remains a
placeholder; no report-fetching interface was implemented by this
branch.

#### Cross-Tab Session Loss and Renewed Authentication

Tabs sharing the same origin and browser session were used to
verify visibility-based revalidation. Returning to an authenticated
tab reconciled current identity. After logout from the other tab,
returning to the protected tab produced HTTP 401 on identity
revalidation, removed protected content, and redirected to login.

Explicit login restored the intended administrative destination
when the required ADMIN role was confirmed. This demonstrates the
existing visibility-based reconciliation and protected navigation
working together, not instantaneous cross-tab synchronization or a
measured inactivity timeout.

#### Independent Real Administrative API Authorization

The documented collection endpoint was verified through controlled
same-origin browser requests, independently of the hidden or visible
administrative links:

```http
GET /api/admin/moderation/reports?page=0&size=10
```

| Session context     | Actual HTTP outcome |
| ------------------- | ------------------: |
| Anonymous           |                 401 |
| Authenticated USER  |                 403 |
| Authenticated ADMIN |                 200 |

After the regular-user HTTP 403 response, GET /api/auth/me still
returned HTTP 200 for that authenticated regular user. Frontend
access-denied presentation is separate from an actual HTTP response;
it does not create a synthetic 403 or imply that the session ended.
The backend independently authorizes the protected API.

#### Confirmed Results and Boundaries

| Scenario                                      | Evidence                                                      |
| --------------------------------------------- | ------------------------------------------------------------- |
| Frontend/proxy connectivity                   | Actual HTTP 200/401/200 readiness results                     |
| Protected route redirects                     | All eight route families verified                             |
| Public route availability                     | Actual browser navigation                                     |
| Valid destination preservation                | Actual browser and controlled tests                           |
| Unsafe destination rejection                  | Controlled validation and integration tests                   |
| Creation confirmation without automatic login | Actual browser and controlled tests                           |
| USER denial and ADMIN access                  | Actual browser and controlled guard tests                     |
| Role-aware navigation                         | Actual browser and layout tests                               |
| Logout across tabs and return to login        | Actual browser and identity HTTP 401                          |
| Actual administrative authorization           | Real 401/403/200; USER session preserved                      |
| Explicit SameSite=Lax                         | Independently verified in backend v0.1.3; inherited by v0.1.4 |
| Automated E2E infrastructure                  | Planned, not implemented                                      |

The developer confirmed the expected operational behaviors. Complete
individual network captures were not retained. The selected checks
do not establish exhaustive resource ownership, report lifecycle,
all protected mutations, session expiry policies, live role editing
or immediate authority changes, production TLS/cookie configuration,
complete accessibility, or automated Playwright E2E coverage.

## 9. End-to-End Testing Strategy

### 9.1. Planned Infrastructure

Playwright will be introduced through:

```text
ci/e2e-foundation
```

The initial browser target is Chromium.

Additional Firefox and WebKit projects may be introduced according
to actual compatibility requirements.

Playwright WebKit testing does not replace all validation in actual
Safari environments.

The initial execution environment should prioritize Linux-based CI.

Compatibility with the existing Intel-based macOS Monterey development
environment must be evaluated when the Playwright version and browser
binaries are selected.

Playwright is not currently installed.

Neither temporary component previews nor manual HTTP console
integration establish automated E2E infrastructure.

### 9.2. Backend Integration Environment

The planned E2E environment includes:

```mermaid
flowchart TD
    Browser["Playwright Browser Tests"]
    Frontend["Metopa Frontend"]
    Backend["Pinned Metopa Backend"]
    Database[("Isolated PostgreSQL")]
    Storage["Isolated Test Storage"]

    Browser --> Frontend
    Frontend --> Backend
    Backend --> Database
    Backend --> Storage
```

Current proposed E2E backend reference:

| Reference  | Value                |
| ---------- | -------------------- |
| Repository | `WardAndre/metopa`   |
| Tag        | `backend-mvp-v0.1.4` |
| Commit     | `fd21ac0`            |

The exact backend revision must remain explicit and reproducible.

The original backend MVP tag `backend-mvp-v0.1.0` remains a
historical reference. The independent security response correction
established `backend-mvp-v0.1.1` for session authentication. The
password encoding correction established `backend-mvp-v0.1.2`,
the historical registration integration baseline. Explicit SameSite
configuration established v0.1.3; effective current identity roles
established v0.1.4 for protected navigation. The E2E branch must
consider any later independently validated correction before pinning
its compatible backend reference.

The automated E2E implementation must explicitly pin and verify
its selected compatible backend revision when it is introduced.

Tests must not silently follow an unpinned moving backend branch.

The environment requires compatible Java, PostgreSQL, backend migrations,
isolated storage, controlled data, compatible browser binaries,
and reliable application readiness checks.

### 9.3. Test Data and Accounts

The E2E environment must not depend on production data, personal
development accounts, existing library entries, existing reading
progress, or manually prepared moderation reports.

Controlled contexts and accounts should represent:

- An anonymous visitor.
- A regular authenticated user.
- A creator with owned resources.
- A second user for ownership validation.
- An authorized administrator.

Reader and creator accounts remain regular user accounts.

Administrative test accounts must be provisioned through an appropriate
backend-supported test setup mechanism.

Production authentication bypasses must not be introduced.

The development accounts created during manual HTTP and session
authentication integration are not approved deterministic E2E
fixtures.

### 9.4. Database and File Isolation

E2E tests must use isolated PostgreSQL resources and isolated backend
file storage.

Database initialization should follow the backend migration process.

Image fixtures should be small, deterministic, supported by the backend,
free of sensitive information, and original or appropriately licensed.

Test uploads must not modify ordinary development or production files.

Each independent scenario must establish its own required data.

Sequential execution may be used initially when parallel execution
cannot safely isolate shared resources.

Parallel execution should only be introduced when database, storage,
and account isolation are sufficient.

The initial real integration demonstrated the need to avoid relying
on accumulated local development data.

Isolation between backend automated tests, ordinary development data,
and future E2E execution must be reviewed explicitly.

### 9.5. E2E Conventions and Diagnostics

Browser tests should prioritize semantic locators, observable
interactions, appropriate waiting, deterministic setup, meaningful
outcomes, and independent scenarios.

Avoid unnecessary fixed delays.

Repeated failures should be investigated rather than concealed through
excessive retries.

Useful diagnostic artifacts include:

- HTML reports.
- Screenshots.
- Browser traces.
- Application and backend logs.
- Environment initialization diagnostics.

Artifacts should be retained when useful for debugging.

They must not be committed to version control or unnecessarily expose
credentials, session identifiers, CSRF values, or private information.

### 9.6. Planned E2E Organization

Illustrative future organization:

```text
e2e/
├── auth.spec.ts
├── discovery.spec.ts
├── reader.spec.ts
├── library.spec.ts
├── studio.spec.ts
├── moderation.spec.ts
└── fixtures/
```

The exact organization will be established during implementation.

Directories should not be created before their corresponding
responsibilities exist.

Planned commands:

| Command                   | Responsibility                   |
| ------------------------- | -------------------------------- |
| `npm run test:e2e`        | Execute browser-based E2E tests. |
| `npm run test:e2e:report` | Open the generated E2E report.   |

These commands are not currently available.

### 9.7. Planned E2E Scenario Groups

The approved MVP defines fifteen primary E2E scenario groups.

These represent regression coverage targets rather than a fixed count
of individual test cases.

| ID     | Scenario Group                                          | Related Journeys        |
| ------ | ------------------------------------------------------- | ----------------------- |
| E2E-01 | Public discovery, search, filtering, and pagination     | J-01                    |
| E2E-02 | Public reading and installment navigation               | J-01                    |
| E2E-03 | Account registration                                    | J-02                    |
| E2E-04 | Login, session continuity, and logout                   | J-02                    |
| E2E-05 | Personal library management                             | J-03                    |
| E2E-06 | Authenticated reading progress persistence              | J-04                    |
| E2E-07 | Resume reading from a stored position                   | J-04                    |
| E2E-08 | Creator work creation and metadata management           | J-06, J-09              |
| E2E-09 | Draft installment and page management                   | J-07, J-08, J-09        |
| E2E-10 | Protected creator preview                               | J-07, J-08              |
| E2E-11 | Installment publication and public availability         | J-07                    |
| E2E-12 | Eligible work deletion                                  | J-09                    |
| E2E-13 | Work report submission                                  | J-05                    |
| E2E-14 | Administrative moderation and work restoration          | J-10, J-11              |
| E2E-15 | Authentication, ownership, and authorization boundaries | All applicable journeys |

All fifteen groups remain planned.

The existing 146 automated tests do not represent implementation
of these browser-based scenario groups.

Manual registration, authentication, and logout validation do not
establish automated implementation of E2E-03 or E2E-04.

### 9.8. E2E Acceptance Scenarios

#### E2E-01 — Public Discovery

A visitor can access public discovery, view available works, search
by title, filter by genre, combine criteria, navigate result pages,
and open work details.

#### E2E-02 — Public Reading

A visitor can open a publicly available work, select a published
installment, view pages, navigate reading content, and access adjacent
published installments when available.

Cover both paged and continuous presentation with suitable test works.

Authentication must not be required.

#### E2E-03 — Account Registration

A visitor can access registration, provide valid information, submit
the registration, receive confirmed success feedback, and continue
to authentication without automatically establishing a session.
The functional path and duplicate account feedback have been manually
confirmed. Reproducible browser automation, isolated fixture creation,
and applicable error and recovery cases remain planned.

#### E2E-04 — Authentication Lifecycle

A registered user can authenticate, access protected functionality,
retain the session across an appropriate refresh, reach the intended
protected destination, log out, and lose protected access.

Invalid credentials, CSRF lifecycle, session invalidation on returning
to an authenticated tab, and applicable failure recovery have
automated component/provider coverage and selected manual browser
validation. They remain candidates for reproducible E2E regression
scenarios.

Protected return destinations now have automated component/router tests
and real browser validation. Reproduce those scenarios in the automated
E2E infrastructure, together with regular versus administrator
authorization and logout during protected navigation. Actual inactivity
timeout remains a separate validation responsibility.

Backend unavailability must not be incorrectly represented as
confirmed logout.

#### E2E-05 — Personal Library

An authenticated reader can add a public work to the library, retrieve
the saved work, remove it, and confirm updated membership state.

#### E2E-06 — Reading Progress Persistence

An authenticated reader can open published reading content, advance
through pages, persist a meaningful position, and retrieve that position.

Prior library membership must not be required.

#### E2E-07 — Reading Resumption

A reader with controlled existing progress can access a work, identify
the resumption action, and resume at the recorded installment and page.

The scenario must establish its own progress data rather than depend
on E2E-06.

#### E2E-08 — Creator Work Management

A creator can access Studio, create a work, open its management interface,
update metadata, manage a cover, and retrieve updated information.

Creating a work must not automatically publish its content.

#### E2E-09 — Draft and Page Management

A creator can create a draft installment, upload pages, edit eligible
metadata, reorder pages, remove an eligible page, leave the editor,
and reopen the persisted draft.

Eligible draft deletion requires additional independent coverage.

#### E2E-10 — Creator Preview

A creator can open an owned draft, access protected preview, view
uploaded pages, and return to the installment editor.

Preview must not create or update personal reading progress.

#### E2E-11 — Publication

A creator can access an eligible draft, request publication, confirm
the operation, retrieve the resulting state, and verify public
availability through a separate unauthenticated context.

Published content modification restrictions require appropriate coverage.

#### E2E-12 — Work Deletion

A creator can access an eligible owned work without installments,
request deletion, confirm the action, and verify removal from the
owned collection.

Additional independent cases must verify cancellation and rejection
when the work contains installments.

The test must not depend on cascading installment deletion.

#### E2E-13 — Work Reporting

An authenticated reader can open an eligible public work, access the
reporting interface, provide valid information, submit the report,
and receive confirmed feedback.

#### E2E-14 — Administrative Moderation

An administrator can:

1. Access submitted reports.
2. Inspect contextual report details.
3. Initiate review.
4. Resolve a report without restriction.
5. Resolve a separate eligible report with work restriction.
6. Verify resulting public unavailability.
7. Restore an eligible restricted work.
8. Verify resulting backend-controlled visibility.

Independent cases must establish their own required moderation state.

#### E2E-15 — Access Boundaries

Verify that:

- Anonymous visitors cannot access protected functionality.
- Regular users cannot perform administrative actions.
- One creator cannot manage another creator's resources.
- Unpublished content cannot be accessed publicly.
- Restricted content follows backend visibility rules.
- Logout prevents continued protected access.
- Protected mutations reject missing or invalid CSRF information.
- Security errors preserve the applicable backend contract.

Backend authorization responses must be verified independently of hidden
frontend controls.

### 9.9. Additional Browser Regression Responsibilities

Representative browser-level regression coverage may include:

- Direct navigation to SPA routes.
- Browser history behavior.
- Actual keyboard and focus behavior.
- Responsive layout behavior.
- Explicit theme selection.
- Theme persistence across browser reloads.
- System preference handling.
- Theme continuity between layouts.
- Dedicated reader presentation.
- Shared control interactions within functional forms.
- Loading feedback during actual asynchronous operations.
- Contextual error and empty content presentation.
- Applicable native form behavior.
- Browser session cookie continuity.
- Cross-tab session invalidation detected on visibility revalidation.
- CSRF transitions.
- Request cancellation during feature navigation.
- Recovery following backend unavailability.

These responsibilities complement the existing automated suite.

They do not introduce an additional primary E2E journey group.

Browser tests should not duplicate every isolated component assertion
without a concrete regression or integration benefit.

### 9.10. E2E Continuous Integration

The exact workflow or job organization will be established when
Playwright is introduced.

Browser-based validation may become an additional required status
check after:

- The execution environment is operational.
- Initial scenarios are sufficiently stable.
- Failures produce useful diagnostics.
- Execution cost remains appropriate.
- Repository protection has been deliberately updated.

The current ruleset does not require browser-based E2E validation.

## 10. Local Validation and Continuous Integration

### 10.1. Available Validation Commands

| Command                 | Responsibility                                 |
| ----------------------- | ---------------------------------------------- |
| `npm run format`        | Format supported project files.                |
| `npm run format:check`  | Validate formatting.                           |
| `npm run lint`          | Execute static analysis.                       |
| `npm run typecheck`     | Validate TypeScript types.                     |
| `npm test`              | Execute tests in watch mode.                   |
| `npm run test:run`      | Execute the test suite once.                   |
| `npm run test:coverage` | Execute tests and generate coverage reports.   |
| `npm run build`         | Validate types and generate production assets. |
| `npm run check`         | Execute integrated local validation.           |

No additional npm scripts were introduced during Design Tokens,
Shared UI, HTTP Client, or Session Authentication development.

### 10.2. Integrated Local Validation

The established command is:

```bash
npm run check
```

It executes:

```text
npm run format:check &&
npm run lint &&
npm run typecheck &&
npm run test:run &&
npm run build
```

Validation stops when an operation fails.

The production build independently performs TypeScript validation.

Coverage generation remains available through:

```bash
npm run test:coverage
```

Coverage should be reviewed at appropriate development and pull request
boundaries rather than repeated unnecessarily after every individual
change.

The Shared UI and HTTP Client code increments received applicable local
validation before their corresponding commits and pushes.

Final consolidated HTTP Client validation was repeated after completion
of the manual integration and shutdown of the development servers.

For session authentication, registration and protected navigation,
the implementation workflow favors the
new and directly affected tests, TypeScript checking, and targeted
ESLint during each coherent increment. The full `npm run check`
and `npm run test:coverage` executions are reserved for branch-closing
regression validation rather than unnecessarily repeated after
every individual edit.

Prettier formatting is normally applied through the established
editor configuration. Explicit formatting may be appropriate for
documents copied into the repository outside the editor.

The full frontend code suite and coverage execution passed on
December 20, 2026, after operational authentication validation.
The registration suite and coverage execution passed on December 24,
2026, with 381 tests in 27 files. The latest protected navigation
suite and coverage execution passed on December 28–29, 2026, with
546 tests in 31 files, together with the complete local quality command
and production build.

### 10.3. Focused Validation

Focused test execution provides faster implementation feedback.

Application and theme examples:

```bash
npm run test:run -- src/app/router/AppRouter.test.tsx
npm run test:run -- src/app/providers/ThemeProvider.test.tsx
npm run test:run -- src/shared/theme/ThemeSelector.test.tsx
```

Shared Button:

```bash
npm run test:run -- src/shared/ui/Button/Button.test.tsx
```

Shared form controls:

```bash
npm run test:run -- \
  src/shared/ui/Input/Input.test.tsx \
  src/shared/ui/Select/Select.test.tsx
```

Shared LoadingIndicator:

```bash
npm run test:run -- \
  src/shared/ui/LoadingIndicator/LoadingIndicator.test.tsx
```

Shared interface states:

```bash
npm run test:run -- \
  src/shared/ui/ErrorState/ErrorState.test.tsx \
  src/shared/ui/EmptyState/EmptyState.test.tsx
```

Shared HTTP infrastructure:

```bash
npm run test:run -- src/shared/api/
```

Individual HTTP suites:

```bash
npm run test:run -- src/shared/api/httpClient.test.ts
npm run test:run -- src/shared/api/httpError.test.ts
npm run test:run -- src/shared/api/httpRequestOptions.test.ts
```

Authentication API and CSRF:

```bash
npm run test:run -- src/shared/api/csrf.test.ts
npm run test:run -- src/features/auth/api/authApi.test.ts
```

Authentication provider:

```bash
npm run test:run -- src/app/providers/AuthProvider.test.tsx
npm run test:run -- src/app/providers/AuthProvider.operations.test.tsx
npm run test:run -- src/app/providers/AuthProvider.refresh.test.tsx
npm run test:run -- src/app/providers/AuthProvider.visibility.test.tsx
```

Authentication presentation and directly affected composition:

```bash
npm run test:run -- \
  src/features/auth/pages/LoginPage.test.tsx \
  src/features/auth/components/AuthControls.test.tsx \
  src/app/App.test.tsx
```

Registration API, validation, and page:

```bash
npm run test:run -- src/features/auth/api/registrationApi.test.ts
npm run test:run -- src/features/auth/validation/registrationValidation.test.ts
npm run test:run -- src/features/auth/pages/RegistrationPage.test.tsx
```

Directly affected navigation and authentication presentation:

```bash
npm run test:run -- \
  src/app/router/AppRouter.test.tsx \
  src/features/auth/components/AuthControls.test.tsx \
  src/features/auth/pages/RegistrationPage.test.tsx \
  src/features/auth/pages/LoginPage.test.tsx
```

Protected route guards and authentication return navigation:

```bash
npm run test:run -- \
  src/app/router/RequireAuthentication.test.tsx \
  src/app/router/RequireRole.test.tsx \
  src/app/router/AuthenticationReturnNavigation.test.tsx \
  src/app/router/AppRouter.test.tsx

npm run test:run -- src/features/auth/navigation/returnDestination.test.ts

npm run test:run -- \
  src/app/layouts/MainLayout.test.tsx \
  src/app/layouts/ManagementLayout.test.tsx
```

A successful focused execution does not establish that the entire
suite passes.

Complete integrated validation should be executed before finalizing
corresponding functional changes.

When a focused test fails, identify whether it concerns:

- Actual production behavior.
- An incorrect expectation.
- An unsupported assertion.
- An asynchronous assertion timing issue.
- An invalid fixture.
- A test source editing mistake.
- An environmental limitation.
- A configuration problem.

Corrections must preserve meaningful behavioral assertions.

Do not weaken a test solely to conceal incorrect application behavior.

### 10.4. Documentation Validation

Documentation-only work may consolidate validation after affected files
have been updated.

Typical branch-closing documentation validation, after the
consolidated code checks have passed and only documentation has
changed:

```bash
npm run format:check
git --no-pager diff --check
git --no-pager diff --stat
git status --short --branch
```

If source, test, dependency, or configuration changes follow the
consolidated validation, repeat the relevant code checks and
full regression validation as appropriate. Coverage-enabled
execution and production build remain mandatory in the remote
validation workflow.

Individual documentation revisions may use focused checks.

Example:

```bash
npx prettier --write docs/TESTING.md

npx prettier --check docs/TESTING.md

git --no-pager diff --check
git --no-pager diff --stat -- docs/TESTING.md
```

When consolidated code validation has already passed and subsequent
changes are exclusively documentation, focused intermediate checks may
be sufficient until final branch validation.

The complete automated validation workflow must execute against the
final submitted pull request revision.

Final documentation review must consider formatting, internal
consistency, relevant links, actual implementation status, validation
claims, approved scope, and unintended changes.

Prettier and automated application tests do not independently verify
every documentation statement or external link.

Documentation changes must not introduce unintended source, dependency,
configuration, or workflow modifications.

### 10.5. Continuous Integration

GitHub Actions provides the established frontend CI infrastructure.

Workflow:

[`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml)

| Reference | Value                 |
| --------- | --------------------- |
| Workflow  | `Frontend CI`         |
| Job       | `Frontend Validation` |
| Runner    | `ubuntu-24.04`        |

Detailed workflow configuration, action versions, permissions,
dependency caching, concurrency, and repository ruleset settings
are maintained in [Technology Stack](./TECH_STACK.md).

The workflow executes on pull requests targeting `main`, pushes to
`main`, and manual workflow dispatch.

Manual dispatch is configured but has not been separately validated
in the recorded evidence.

After checkout and Node.js initialization, CI executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

Coverage-enabled execution replaces ordinary test execution to avoid
running the same suite twice.

The current workflow does not require:

- Backend services.
- PostgreSQL.
- Backend file storage.
- Playwright.
- Browser binaries.
- External testing services.

The Shared UI and HTTP tests follow the established test discovery
and coverage conventions.

No additional CI job, reporting action, browser binary, or workflow
configuration was required.

Design Tokens and Shared UI pull request validation and post-merge
continuous integration completed successfully.

The HTTP Client branch was subsequently integrated through PR #9,
merge commit `28a8fba`, with successful checks.

The session authentication branch introduced no CI workflow or
test configuration changes and was integrated through PR #10 with
successful required and post-merge checks. The registration branch
also preserves the existing CI and test configuration. Its required
remote validation remains pending until the final pull request
revision is submitted.

### 10.6. CI Failure Handling

When validation fails:

1. Identify the unsuccessful workflow step.
2. Review its execution logs.
3. Reproduce the failure locally when practical.
4. Identify the affected responsibility.
5. Implement the appropriate correction.
6. Execute relevant local validation.
7. Push the corrected revision.
8. Review the resulting remote validation.

Repeated executions must not conceal deterministic failures.

A retry may be appropriate when evidence indicates a transient
infrastructure failure.

Cancelled or earlier successful executions do not validate a subsequently
modified revision.

Repository protection must not be disabled solely to bypass failed
validation.

### 10.7. Validation Boundaries

| Context                         | Responsibility                                           |
| ------------------------------- | -------------------------------------------------------- |
| Focused local tests             | Implementation feedback.                                 |
| Integrated local checks         | Local revision validation.                               |
| Coverage execution              | Executable source code measurement.                      |
| Manual browser checks           | Applicable browser and visual behavior.                  |
| Manual real backend integration | Actual transport and backend contract verification.      |
| Pull request CI                 | Applicable pull request validation.                      |
| Required status check           | Enforcement before integration.                          |
| Main branch CI                  | Validation of the integrated revision.                   |
| Automated E2E                   | Reproducible complete browser workflows once configured. |

Successful local validation does not independently satisfy the required
remote status check.

Pre-merge and post-merge validation remain distinct.

Manual real backend integration does not establish automated E2E
execution or production deployment readiness.

## 11. Quality Gates, Security, and Definition of Done

### 11.1. Established Mandatory Gates

| Quality Gate           | Requirement                          |
| ---------------------- | ------------------------------------ |
| Formatting             | No unresolved formatting violations. |
| Static analysis        | ESLint passes.                       |
| Type safety            | TypeScript validation passes.        |
| Automated tests        | All configured tests pass.           |
| Coverage generation    | Coverage-enabled execution succeeds. |
| Production build       | Production build succeeds.           |
| Pull request           | Protected integration is followed.   |
| Continuous integration | Required Frontend Validation passes. |

No minimum coverage percentage is currently enforced.

Browser-based E2E validation is not yet a mandatory repository gate.

Applicable functional, visual, security, and accessibility acceptance
requirements remain necessary independently of automated gate results.

### 11.2. Repository Integration Requirements

The active `Protect main` ruleset requires protected pull request
integration.

Established requirements include:

- Integration through a pull request.
- Successful required Frontend Validation.
- Synchronization with `main`.
- Resolution of outstanding review conversations.
- Use of the permitted merge commit strategy.

The initial solo-development configuration does not require mandatory
approval from an additional reviewer.

Meaningful review remains necessary.

Force pushes and deletion of the protected branch are restricted.

The repository ruleset enforces integration requirements but does not
execute tests.

Detailed ruleset settings remain in [Technology Stack](./TECH_STACK.md).

### 11.3. Security Validation

Functional and integration tests must verify applicable:

- Anonymous public content access.
- Authentication requirements for protected operations.
- Administrative authorization.
- Resource ownership restrictions.
- CSRF behavior.
- Session expiration.
- Logout.
- Rejection of unsafe return destinations.
- Safe rendering of user-generated text.
- Removal of private state following session changes.

Frontend security tests complement rather than replace backend security
testing.

Backend authorization remains authoritative.

The current login route and shared authentication controls manage
actual session authentication. Registration creates regular accounts
but does not independently establish an authenticated session or
authority. RequireAuthentication and RequireRole now establish
frontend presentation boundaries for the protected route placeholders
using effective backend identity roles. Safe internal return
destinations are validated before use, and administrative denial does
not itself clear a confirmed session.

The protected route placeholders do not yet implement resource-specific
authorization, creator ownership verification, protected resource
retrieval, or protected resource mutations. Actual backend administrative
authorization is enforced independently; the selected collection endpoint
returned 401 for anonymous access, 403 for USER and 200 for ADMIN.

The Management Layout section property establishes presentation context
rather than authorization.

Shared UI disabled states, loading states, hidden actions, and contextual
messages do not establish authorization, concurrency protection, or
mutation safety.

The authentication provider separately enforces compatible state
and single-operation coordination. The shared CSRF helper
retrieves fresh token information and prevents the authentication
mutation if the prerequisite fails or is cancelled.

The shared HTTP client's relative path validation is not a backend
security boundary.

Sensitive diagnostic information must not be exposed through component
error messages.

#### Historical Backend Security Response Defect and Correction

Initial real backend integration against `backend-mvp-v0.1.0`
identified an HTTP status inconsistency when submitting login without
valid CSRF information.

Backend logs established an initial HTTP 403 rejection followed by
internal `/error` processing. The final anonymous-client response
was HTTP 401.

The investigated request remained rejected. The frontend preserved
the actual response status.

The independent backend correction was implemented as:

```text
fix/security-error-responses
```

| Reference                 | Result                           |
| ------------------------- | -------------------------------- |
| Backend integration date  | December 15, 2026                |
| Backend pull request      | #41                              |
| Merge commit              | `2c9134e`                        |
| Corrected reference tag   | `backend-mvp-v0.1.1`             |
| Backend automated tests   | 504 passed                       |
| Failures, errors, skipped | 0                                |
| CI                        | Pre- and post-merge passed       |
| Operational validation    | Executable JAR and HTTP requests |

The corrected backend was operationally validated to distinguish HTTP
401 from HTTP 403 while preserving CSRF, session authentication,
and existing authorization rules. The original backend reference
remains preserved.

The regression strategy continues to require:

- Missing or invalid CSRF information results in the intended rejection.
- CSRF-related HTTP 403 responses retain their status.
- Unauthenticated protected requests retain appropriate HTTP 401 behavior.
- Invalid credentials with valid CSRF retain appropriate HTTP 401 behavior.
- Authenticated users without required authorization receive the intended denial.
- Protected operations remain inaccessible after security rejection.
- Internal error processing does not incorrectly replace security statuses.
- Problem Details accurately represent the applicable security response.
- Valid authenticated operations continue to succeed.

MockMvc-only validation may not reproduce all Servlet container error
dispatch behavior. Real HTTP server validation complements automated
backend tests.

The frontend must not introduce a status rewriting workaround. The
permanent authentication tests preserve and interpret contextual HTTP
statuses without weakening CSRF protection or backend authorization.

The corrected backend reference was established before implementing
permanent frontend session authentication. Its operational validation
does not automatically establish every future protected route,
resource, or E2E scenario.

#### Backend Password Encoding Contract Correction

The registration contract verification exposed a mismatch between the
public 12–128 UTF-16 code unit password range and the BCrypt encoder's
72-byte limit. The issue was reproduced through the actual backend
password encoder, including ASCII and multibyte inputs. This was
resolved in the backend, not by weakening the frontend contract.

| Reference                 | Recorded Result                       |
| ------------------------- | ------------------------------------- |
| Backend branch            | `fix/password-encoding`               |
| Integration date          | December 22, 2026                     |
| Backend PR                | #42                                   |
| Merge commit              | `61c312a`                             |
| Updated integration tag   | `backend-mvp-v0.1.2`                  |
| Backend tests             | 522 passed                            |
| Failures, errors, skipped | 0                                     |
| Added tests               | 18                                    |
| CI                        | Pre- and post-merge passed            |
| Operational validation    | Executable JAR and real HTTP requests |

The new default encoder is Argon2id through DelegatingPasswordEncoder,
with existing BCrypt hashes retained for verification. Bouncy Castle
`bcprov-jdk18on:1.87` is a backend dependency only. The backend
configuration uses 16-byte salt, 32-byte hash, one lane, 19456 KiB
(19 MiB) memory, and two iterations. No destructive migration, automatic
legacy hash update, or password reset was required.

The 18 added tests consist of 10 SecurityConfigurationTests and eight
UserRegistrationIntegrationTests. Operational testing verified:

- 128 ASCII units and 128 multibyte characters (256 UTF-8 bytes).
- Rejection of incorrect credentials differing beyond the former limit.
- Valid login and identity retrieval.
- Continued verification of existing BCrypt credentials and preservation
  of their stored hashes.
- Correct HTTP 401 and 403 status behavior.
- Argon2id hashes of 105 characters fitting the existing VARCHAR(255).

The backend performance evaluation included 60 measured authentications
and nine warm-up authentications; all succeeded. These observations
do not establish production performance guarantees.

The frontend sends passwords unchanged. Its tests verify exact input
preservation, UTF-16 length constraints, and no unintended credential
transformation. Detailed backend test and configuration evidence belongs
to the backend documentation; frontend manual results are in
Section 8.16.

#### Completed Session Cookie Hardening

The registration browser review confirmed HttpOnly, session rotation
after login, and the CSRF header in the login request. An explicit
SameSite attribute was absent in that historical Set-Cookie response.

The independent backend correction `fix/session-cookie-samesite`
was integrated on December 26, 2026, through backend PR #43.

| Reference                 | Result                                     |
| ------------------------- | ------------------------------------------ |
| Updated integration tag   | `backend-mvp-v0.1.3`                       |
| Merge commit              | `0f14fdf`                                  |
| Full merge commit         | `0f14fdfb5982feb7699fe1228b4c701c9e34163a` |
| Automated backend tests   | 524 passed                                 |
| Failures, errors, skipped | 0                                          |
| CI                        | Pre- and post-merge passed                 |
| Operational validation    | Executable JAR, real HTTP, Chrome DevTools |

The implemented native backend configuration is:

```properties
server.servlet.session.cookie.same-site=lax
```

Two real HTTP integration tests were added and the test configuration
was relocated to `src/test/resources/config/application.properties`.
No dependency, database migration, HTTP contract change or frontend
code change was required.

Operational validation confirmed the explicit cookie attribute,
HttpOnly, rotation, registration, login, authenticated reload, rejection
of operations without valid CSRF and session invalidation following
logout. The absence of the previous attribute alone did not establish
an exploitable vulnerability. SameSite complements rather than replaces
explicit CSRF protection.

Production validation must separately establish HTTPS, Secure and
HttpOnly cookie configuration, the selected SameSite policy, expiration,
hosting configuration, and applicable HSTS protections. Loopback HTTP
does not establish production network confidentiality. Passwords, raw
cookie values and CSRF tokens must not be included in persistent
frontend storage, URLs, telemetry, logs, or shared captures. Custom
frontend hashing or encryption does not replace TLS and backend password
verification.

#### Completed Effective Current User Roles Extension

Contract verification for protected navigation identified that the
previous username-only success response could not establish effective
administrative role presentation. The independent backend extension
`feature/current-user-roles` provided a minimal current identity
contract with recognized effective roles.

| Reference                 | Result                                     |
| ------------------------- | ------------------------------------------ |
| Backend pull request      | PR #44                                     |
| Integration date          | December 27, 2026                          |
| Updated integration tag   | `backend-mvp-v0.1.4`                       |
| Merge commit              | `fd21ac0`                                  |
| Full merge commit         | `fd21ac09269271a8c7d859e2c9ba340e94405d3f` |
| Automated backend tests   | 530 passed                                 |
| Failures, errors, skipped | 0                                          |
| CI                        | Pre- and post-merge passed                 |
| Operational validation    | Executable JAR and real HTTP requests      |

The backend exposes username and deterministic, duplicate-free public
USER/ADMIN role values derived from current authentication authorities.
Unknown authorities are not exposed and absent authorities are not
inferred. The frontend validates runtime role data without inventing
privileges or duplicating enforcement.

The backend operational checks confirmed USER access denied at the
administrative report collection, ADMIN allowed, independent sessions,
preserved authentication after denial, and existing CSRF, HttpOnly,
SameSite=Lax, rotation, and logout behavior. The frontend subsequently
validated role-aware routes, session transitions and the actual
administrative API outcomes independently (Section 8.17).

All earlier reference tags remain preserved. No administrative password,
session value, or role assignment should be inferred or persisted by
frontend consumers. Future resource-specific authorization tests must
remain independent of route presentation.

### 11.4. Dependency and Presentation State Security

Dependency-related validation may include:

```bash
npm ls --depth=0
npm audit
```

Audit findings should be evaluated when dependencies change and during
release preparation.

Advisory information may change independently of the dependency tree.

The recorded Application Shell audit reported zero known vulnerabilities
at the time of execution.

Design Tokens, Shared UI, HTTP Client, and Session Authentication
introduce no additional production or development dependencies.

The established direct dependency inventory contains:

- Three production dependencies.
- Twenty-one development dependencies.
- Twenty-four total direct dependencies.

A separate `npm audit` execution on December 12, 2026, reported
zero vulnerabilities at the time of that execution.

No new dependency audit result is established by the consolidated
session authentication or registration validation. A historical audit does not
guarantee the absence of subsequently disclosed vulnerabilities.

The current browser storage entry is:

```text
metopa.theme
```

Accepted values are `system`, `light`, and `dark`.

The theme infrastructure must not persist credentials, session identifiers,
identity, permissions, CSRF information, or private backend resources.

Browser storage and document attributes remain client-controlled.

Theme state is not trusted authentication or authorization information.

The shared HTTP infrastructure introduces no token persistence or
independent authentication storage mechanism.

The implemented frontend session state remains in React memory.
Browser-managed session cookies are not read or manually persisted by
the frontend. Fresh CSRF headers are obtained for applicable
authentication and registration mutations without a token cache.
Credentials are not persisted in browser storage. The registration
confirmation flag in router state contains neither credentials nor
account or session identifiers.

### 11.5. Definition of Done

The following checklist applies according to the nature and scope
of the change.

#### Functional and Interface Completion

- [ ] Approved requirements and user journeys are supported.
- [ ] Backend business rules and resource states are respected.
- [ ] Applicable loading, success, error, and empty states are handled.
- [ ] Relevant form validation is implemented.
- [ ] Consequential actions require confirmation.
- [ ] Applicable responsive and accessibility behavior is evaluated.
- [ ] The implementation remains within the approved MVP scope.

#### Integration Completion

- [ ] HTTP operations follow verified backend contracts.
- [ ] Authentication, authorization, and ownership constraints are respected.
- [ ] CSRF behavior is handled where required.
- [ ] Successful mutations reconcile authoritative state.
- [ ] Duplicate and ambiguous mutations are handled appropriately.
- [ ] Cancellation is distinguished from operational failure.
- [ ] Relevant real integration behavior is verified.
- [ ] Backend contract inconsistencies are explicitly recorded.

#### Testing and Technical Completion

- [ ] Relevant automated tests are implemented.
- [ ] Successful and unsuccessful scenarios are covered.
- [ ] Meaningful regression coverage is preserved.
- [ ] All configured automated tests pass.
- [ ] Coverage findings are reviewed where relevant.
- [ ] Applicable manual browser validation is completed.
- [ ] Applicable E2E tests pass once configured.
- [ ] Formatting, linting, and TypeScript checks pass.
- [ ] Production build succeeds.
- [ ] Architectural boundaries are respected.
- [ ] No unnecessary dependencies are introduced.
- [ ] Relevant documentation is updated.
- [ ] Known validation limitations are recorded.
- [ ] Temporary validation files and runtime configuration are removed.

#### Protected Integration

- [ ] Changes are committed and pushed to an appropriate development branch.
- [ ] A pull request contains accurate validation information.
- [ ] Pull request changes and known limitations are reviewed.
- [ ] Required validation applies to the latest revision.
- [ ] The development branch is up to date with `main`.
- [ ] Outstanding review conversations are resolved.
- [ ] Applicable repository protection requirements are satisfied.
- [ ] The permitted merge method is used.
- [ ] Local main is synchronized following integration.
- [ ] Post-merge CI execution is reviewed.

Documentation and infrastructure changes should satisfy applicable
technical, validation, documentation, and integration criteria.

Functional criteria must not be artificially applied to changes that
do not implement the corresponding functionality.

Infrastructure that has not been introduced must not be represented
as an existing mandatory gate.

### 11.6. Pull Request Validation

Pull request descriptions use English Markdown.

The established structure includes:

- Summary.
- Changes.
- Validation.
- Architecture Notes when applicable.
- Known Limitations when applicable.

Validation information should identify executed tests, results,
coverage changes, applicable manual checks, build results, backend
implications, and known limitations.

Planned validation must remain distinguishable from performed validation.

Meaningful, coherent progress should be committed and pushed regularly,
including intermediate development commits.

Manual validation without versioned file changes does not require
an artificial commit.

Its evidence should be recorded during the corresponding documentation
increment.

Before integration, review the complete intended scope and satisfy
the required remote validation.

After integration, review the resulting CI execution on `main`.

Unexpected post-merge failures should be corrected through the
established development branch and protected pull request workflow.

## 12. Recorded Testing and Validation History

Historical measurements remain associated with their actual implementation
stage and execution context.

Coverage history is maintained in Section 6.

Detailed production bundle evolution and dependency information remain
in [Technology Stack](./TECH_STACK.md).

Implementation branch history and milestone dependencies remain in
[Frontend Roadmap](./ROADMAP.md).

### 12.1. Technical Foundation

The Technical Foundation established automated component testing,
coverage reporting, local validation, CI, and protected integration.

The original application tests verified the Metopa heading and
platform description.

They were subsequently relocated from:

```text
src/App.test.tsx
```

To:

```text
src/app/App.test.tsx
```

The initial suite contained one test file and two passing tests.

| Metric     | Result |
| ---------- | -----: |
| Statements |    50% |
| Branches   |   100% |
| Functions  |   100% |
| Lines      |    50% |

The original local validation passed formatting, linting, type
validation, production build generation, and dependency audit review.

The recorded audit reported zero known vulnerabilities at the time
of execution.

### 12.2. First Remote CI Validation

The initial successful remote execution was recorded on December 2, 2026.

| Reference         | Recorded Result          |
| ----------------- | ------------------------ |
| Pull request      | #4                       |
| Branch            | `ci/frontend-validation` |
| Workflow          | `Frontend CI`            |
| Job               | `Frontend Validation`    |
| Runner            | `ubuntu-24.04`           |
| Workflow result   | Success                  |
| Workflow duration | 21 seconds               |
| Job duration      | 17 seconds               |

The first remote execution reproduced the recorded local results.

| Metric             | Local macOS | CI Linux |
| ------------------ | ----------: | -------: |
| Test files passed  |           1 |        1 |
| Tests passed       |           2 |        2 |
| Tests failed       |           0 |        0 |
| Statement coverage |         50% |      50% |
| Branch coverage    |        100% |     100% |
| Function coverage  |        100% |     100% |
| Line coverage      |         50% |      50% |

Clean installation, formatting, linting, TypeScript validation,
coverage, and production build generation completed successfully.

The recorded installation reported zero known vulnerabilities.

A Vitest test summary was observed in GitHub Actions without an
additional reporting action.

Subsequent local validation after the CI documentation update also
passed, with two tests completing in 3.78 seconds.

The final PR #4 execution and the first resulting main branch execution
completed successfully.

### 12.3. Technical Foundation Protected Integration

The `Protect main` ruleset was established after successful initial
continuous integration.

The first practical protected integration was completed through:

```text
docs/technical-foundation-completion
```

The workflow established local validation, required remote validation,
protected integration, main branch synchronization, and post-merge CI.

M01 was formally completed on December 3, 2026.

Successful ordinary protected integration does not independently
demonstrate that every prohibited operation has been attempted
and rejected.

No destructive branch operations were required.

### 12.4. Application Shell Baseline

| Reference           | Value                       |
| ------------------- | --------------------------- |
| Branch              | `feature/application-shell` |
| Code reference      | `343c68e`                   |
| Final branch commit | `d5b3923`                   |
| Local validation    | December 4, 2026            |
| Pull request        | #6                          |
| Merge commit        | `3fa7fa5`                   |
| Status              | Integrated into `main`      |

Recorded execution:

| Metric                      | Result |
| --------------------------- | -----: |
| Test files passed           |      5 |
| Automated tests passed      |     33 |
| Automated tests failed      |      0 |
| Ordinary test duration      | 6.99 s |
| Coverage execution duration | 6.92 s |

Formatting, static analysis, TypeScript, tests, coverage, and production
build responsibilities passed.

Detailed remote PR #6 execution metrics and a complete individual
manual browser record are not reproduced here.

### 12.5. Test Suite Evolution

| Implementation Stage                  | Test Files | Tests Passed |
| ------------------------------------- | ---------: | -----------: |
| Technical Foundation                  |          1 |            2 |
| Application composition               |          1 |            2 |
| Main Layout                           |          2 |            6 |
| Reader Layout                         |          3 |           10 |
| Management Layout                     |          5 |           15 |
| Initial routes                        |          5 |           28 |
| Application accessibility             |          5 |           33 |
| Shared design tokens                  |          5 |           33 |
| Light and dark themes                 |          5 |           33 |
| Application theme management          |          6 |           48 |
| Theme preference control              |          7 |           55 |
| Layout token migration                |          7 |           55 |
| Visual accessibility                  |          7 |           55 |
| Consolidated Design Tokens            |          7 |           55 |
| Shared Button                         |          8 |           64 |
| Shared Form Controls                  |         10 |           80 |
| Shared LoadingIndicator               |         11 |           84 |
| Shared Interface States               |         13 |           94 |
| Consolidated Shared UI                |         13 |           94 |
| Development API Proxy                 |         13 |           94 |
| Shared HTTP Request Infrastructure    |         14 |          104 |
| HTTP Response Handling and Errors     |         15 |          131 |
| HTTP Request Formats and Cancellation |         16 |          146 |
| Real Backend Connectivity             |         16 |          146 |
| Consolidated HTTP Client              |         16 |          146 |
| Shared CSRF Infrastructure            |         17 |          163 |
| Consolidated Session Authentication   |         24 |          267 |
| Consolidated User Registration        |         27 |          381 |
| Consolidated Protected Navigation     |         31 |          546 |

The Design Tokens implementation introduced:

- Fifteen initial ThemeProvider tests.
- One additional invalid-context-access test.
- Five ThemeSelector tests.
- One additional application integration test.

Existing routing and layout assertions were also extended.

The Shared UI implementation introduced:

| Component        | New Test Files | New Tests |
| ---------------- | -------------: | --------: |
| Button           |              1 |         9 |
| Input            |              1 |         8 |
| Select           |              1 |         8 |
| LoadingIndicator |              1 |         4 |
| ErrorState       |              1 |         5 |
| EmptyState       |              1 |         5 |
| **Total**        |          **6** |    **39** |

The HTTP Client implementation introduced:

| Test File                    | New Test Files |  Tests |
| ---------------------------- | -------------: | -----: |
| `httpClient.test.ts`         |              1 |     29 |
| `httpError.test.ts`          |              1 |      8 |
| `httpRequestOptions.test.ts` |              1 |     15 |
| **Total**                    |          **3** | **52** |

Session Authentication introduced eight dedicated test files and
115 tests, as described in Section 5.14.

The existing suites also received six additional tests:

| Existing Test File          | HTTP Client | Session Authentication | Added |
| --------------------------- | ----------: | ---------------------: | ----: |
| `App.test.tsx`              |           3 |                      6 |     3 |
| `AppRouter.test.tsx`        |          21 |                     22 |     1 |
| `MainLayout.test.tsx`       |           4 |                      5 |     1 |
| `ManagementLayout.test.tsx` |           4 |                      5 |     1 |
| **Total**                   |      **32** |                 **38** | **6** |

The session authentication suite contained 267 passing tests across
24 files. Registration adds 104 tests in three new files plus
ten tests in existing routing and authentication control suites
(Section 5.16), for 381 tests in 27 files. All previously
established suites remain passing.

No additional testing framework, coverage exclusion, or shared
test setup change was required.

Protected Navigation adds 165 tests, for 546 tests across 31 files.
The new suites and additions to existing API, router and layout suites
are itemized in Section 5.17.

### 12.6. Recorded Test Execution Durations

#### Application Shell and Design Tokens

| Implementation Stage                    | Ordinary Tests | Coverage |
| --------------------------------------- | -------------: | -------: |
| Application Shell                       |         6.99 s |   6.92 s |
| Theme preference control                |         9.32 s |        — |
| Layout token migration                  |        10.31 s |        — |
| Consolidated Design Tokens — December 7 |         9.46 s |   8.91 s |
| Consolidated Design Tokens — December 8 |        10.24 s |   8.73 s |

#### Shared UI Focused Executions

| Component Scope           | Test Files | Passing Tests | Duration |
| ------------------------- | ---------: | ------------: | -------: |
| Button                    |          1 |             9 |   4.39 s |
| Input and Select          |          2 |            16 |   2.20 s |
| LoadingIndicator          |          1 |             4 |   1.45 s |
| ErrorState and EmptyState |          2 |            10 |   4.31 s |

The Button and Input/Select measurements correspond to successful
focused executions following assertion corrections.

#### Shared UI Consolidated Executions

| Implementation Stage       | Ordinary Tests | Coverage |
| -------------------------- | -------------: | -------: |
| Shared Button              |         9.85 s |   9.58 s |
| Shared Form Controls       |        10.85 s |  12.01 s |
| Shared LoadingIndicator    |        11.22 s |  12.55 s |
| Shared Interface States    |        13.80 s |  17.04 s |
| Final Shared UI validation |        24.82 s |  23.71 s |

The final Shared UI execution followed removal of the temporary
development preview.

#### HTTP Client Focused Executions

| Implementation Stage                  | Test Files | Passing Tests | Duration |
| ------------------------------------- | ---------: | ------------: | -------: |
| Shared HTTP Request Infrastructure    |          1 |            10 |   5.16 s |
| HTTP Response Handling and Errors     |          2 |            37 |   5.27 s |
| HTTP Request Formats and Cancellation |          3 |            52 |   4.34 s |

The Response Handling measurement corresponds to the successful
execution following the asynchronous cancellation assertion correction.

#### HTTP Client Consolidated Executions

| Implementation Stage                  | Ordinary Tests | Coverage |
| ------------------------------------- | -------------: | -------: |
| Shared HTTP Request Infrastructure    |        14.99 s |  16.01 s |
| HTTP Response Handling and Errors     |        15.73 s |  17.36 s |
| HTTP Request Formats and Cancellation |        16.79 s |  17.88 s |
| Final real integration validation     |        20.74 s |  25.41 s |

#### Session Authentication Focused Executions

The following recorded successful executions describe selected
implementation increments and directly affected regressions. The
test counts in these rows are the actual selected files at the
time of execution; overlapping rows must not be added together.

| Scope                                           | Test Files | Passing Tests | Duration |
| ----------------------------------------------- | ---------: | ------------: | -------: |
| Shared CSRF helper                              |          1 |            17 |   4.21 s |
| Authentication feature API                      |          1 |            20 |   3.93 s |
| Provider initialization                         |          1 |            12 |   4.57 s |
| Provider and App composition                    |          2 |            17 |   6.04 s |
| Provider operations and directly affected tests |          3 |            34 |   5.80 s |
| Login page, router, and App                     |          3 |            38 |   6.35 s |
| AuthControls, layouts, router, and App          |          5 |            46 |   8.14 s |
| Explicit session revalidation                   |          1 |            12 |   4.33 s |
| Direct revalidation regression                  |          5 |            54 |   7.65 s |
| Login page and AuthControls recovery            |          2 |            24 |   6.78 s |
| Layout, router, and App regression              |          4 |            38 |   6.16 s |
| Visibility revalidation                         |          1 |            13 |   5.48 s |
| Direct visibility regression                    |          6 |            71 |   9.65 s |

#### Session Authentication Consolidated Executions

| Implementation Stage         | Ordinary Tests | Coverage |
| ---------------------------- | -------------: | -------: |
| Shared CSRF infrastructure   |        22.51 s |  21.81 s |
| Final session authentication |        28.68 s |  29.90 s |

The first execution contained 163 tests across 17 test files.
The final execution on December 20 contained 267 tests across 24
test files.

#### User Registration Focused Executions

| Scope                                          | Test Files | Passing Tests | Duration |
| ---------------------------------------------- | ---------: | ------------: | -------: |
| Registration API                               |          1 |            30 |   4.02 s |
| Registration form validation                   |          1 |            48 |   4.05 s |
| Registration page                              |          1 |            26 |   6.08 s |
| Registration API and validation regression     |          2 |            78 |   3.63 s |
| Router, controls, registration and login pages |          4 |            82 |   8.99 s |
| App and Main/Management layout regression      |          3 |            16 |   4.26 s |

These are the actual selected suites at each increment. Overlapping
executions must not be added together.

#### User Registration Consolidated Executions

| Implementation Stage          | Test Files | Passing Tests | Ordinary Tests | Coverage |
| ----------------------------- | ---------: | ------------: | -------------: | -------: |
| Final registration validation |         27 |           381 |        30.61 s |  33.28 s |

The final executions occurred on December 24, 2026.
Both passed the complete suite. The durations are Vitest measurements,
not the elapsed time of all npm validation steps.

A dash indicates that a corresponding execution duration is not
reproduced in the record.

These measurements are individual observations rather than controlled
performance benchmarks.

Execution duration can vary according to local environment conditions,
worker scheduling, resource availability, and initialization cost.

The recorded differences do not independently establish a reproducible
performance regression.

#### Protected Navigation Consolidated Executions

| Implementation Stage                  | Test Files | Passing Tests | Ordinary Tests | Coverage |
| ------------------------------------- | ---------: | ------------: | -------------: | -------: |
| Final protected navigation validation |         31 |           546 |        38.44 s |  42.00 s |

The final executions were recorded on December 29, 2026. Both use
Vitest 5.1.2 and the existing isolated test setup. The production
build took 473 ms. Focused execution results are recorded in
Section 12.23.

### 12.7. Test Environment Diagnostics

Vitest reports elapsed execution duration, jsdom environment creations,
aggregate environment initialization duration, and environment share
of tracked time.

#### Historical Application Shell Diagnostics

| Diagnostic                        | Ordinary Tests | Coverage |
| --------------------------------- | -------------: | -------: |
| Elapsed duration                  |         6.99 s |   6.92 s |
| jsdom environment creations       |              5 |        5 |
| Aggregate environment duration    |        10.11 s |   8.83 s |
| Environment share of tracked time |            57% |      55% |

#### Design Tokens Diagnostics

| Execution             | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| --------------------- | ------: | -----------: | -----------------------------: | ------------: |
| December 7 — Tests    |  9.46 s |            7 |                        14.06 s |           60% |
| December 7 — Coverage |  8.91 s |            7 |                        10.85 s |           53% |
| December 8 — Tests    | 10.24 s |            7 |                        15.22 s |           62% |
| December 8 — Coverage |  8.73 s |            7 |                        10.91 s |           54% |

#### Shared UI Ordinary Test Diagnostics

| Stage                      | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| -------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Shared Button              |  9.85 s |            8 |                        15.02 s |           59% |
| Shared Form Controls       | 10.85 s |           10 |                        16.13 s |           59% |
| Shared LoadingIndicator    | 11.22 s |           11 |                        17.20 s |           60% |
| Shared Interface States    | 13.80 s |           13 |                        20.88 s |           60% |
| Final Shared UI validation | 24.82 s |           13 |                        39.10 s |           61% |

#### Shared UI Coverage Diagnostics

| Stage                      | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| -------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Shared Button              |  9.58 s |            8 |                        12.54 s |           54% |
| Shared Form Controls       | 12.01 s |           10 |                        16.07 s |           56% |
| Shared LoadingIndicator    | 12.55 s |           11 |                        17.37 s |           56% |
| Shared Interface States    | 17.04 s |           13 |                        24.12 s |           57% |
| Final Shared UI validation | 23.71 s |           13 |                        33.32 s |           58% |

#### HTTP Client Diagnostics

| Execution                    | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| ---------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Response handling — Tests    | 15.73 s |           15 |                        26.11 s |           62% |
| Response handling — Coverage | 17.36 s |           15 |                        26.46 s |           59% |
| Request formats — Tests      | 16.79 s |           16 |                        26.94 s |           62% |
| Request formats — Coverage   | 17.88 s |           16 |                        25.59 s |           58% |
| Final integration — Tests    | 20.74 s |           16 |                        33.02 s |           62% |
| Final integration — Coverage | 25.41 s |           16 |                        39.75 s |           62% |

#### Session Authentication Diagnostics

| Execution                       | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| ------------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Shared CSRF — Tests             | 22.51 s |           17 |                        37.44 s |           65% |
| Shared CSRF — Coverage          | 21.81 s |           17 |                        30.56 s |           56% |
| Final authentication — Tests    | 28.68 s |           24 |                        47.34 s |           61% |
| Final authentication — Coverage | 29.90 s |           24 |                        44.89 s |           58% |
| Final registration — Tests      | 30.61 s |           27 |                        48.82 s |           60% |
| Final registration — Coverage   | 33.28 s |           27 |                        47.43 s |           55% |

#### Protected Navigation Diagnostics

| Execution                             | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| ------------------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Final protected navigation — Tests    | 38.44 s |           31 |                        58.92 s |           56% |
| Final protected navigation — Coverage | 42.00 s |           31 |                        55.59 s |           51% |

Aggregate environment durations may exceed elapsed execution duration
because work can occur across multiple workers.

The tracked environment share is a diagnostic measurement rather
than a direct percentage of total wall-clock duration.

The increasing test file inventory also increases the recorded
number of jsdom initializations.

These diagnostics did not represent failed tests.

Vitest suggests alternative worker pools or shared environments
when initialization becomes a significant execution cost.

No test isolation or worker configuration change is currently
required by the recorded results.

Any future optimization should address a reproducible limitation
while preserving meaningful test isolation.

### 12.8. Consolidated Design Tokens Validation

| Reference           | Value                   |
| ------------------- | ----------------------- |
| Branch              | `feature/design-tokens` |
| Code reference      | `1898b74`               |
| Final branch commit | `e07d273`               |
| Pull request        | #7                      |
| Merge commit        | `f8ee835`               |
| Integration date    | December 8, 2026        |
| Status              | Integrated into `main`  |

All six code increments and the documentation increment were completed,
pushed, and integrated.

#### Consolidated Executions

| Metric                 | December 7 | December 8 |
| ---------------------- | ---------: | ---------: |
| Test files passed      |          7 |          7 |
| Automated tests passed |         55 |         55 |
| Automated tests failed |          0 |          0 |
| Statements             |     98.36% |     98.36% |
| Branches               |     95.65% |     95.65% |
| Functions              |       100% |       100% |
| Lines                  |     98.33% |     98.33% |
| Ordinary tests         |     9.46 s |    10.24 s |
| Coverage execution     |     8.91 s |     8.73 s |
| Transformed modules    |        106 |        106 |
| Production build       |     419 ms |     410 ms |

Formatting, linting, TypeScript, automated tests, coverage generation,
production build, and Git whitespace verification passed.

The December 8 execution followed documentation refinement and
reconciliation of the direct dependency inventory.

The validated code reference remained `1898b74`.

The direct dependency inventory contained three production and
twenty-one development dependencies.

No dependency changes were introduced.

#### Browser Validation Observations

| Observation                                 | Recorded Result                                           |
| ------------------------------------------- | --------------------------------------------------------- |
| Development server                          | Vite connection established.                              |
| Development WebSocket                       | Disconnection associated with Back-Forward Cache entry.   |
| Production preview console                  | No visible errors or warnings in the provided inspection. |
| Development WebSocket diagnostic in preview | Not observed.                                             |
| Chrome DevTools Issues                      | Only third-party cookie issues detected.                  |

The specific origin of the third-party cookie issues was not established.

No application defect requiring a code correction was identified
through these observations.

Complete responsive, keyboard, theme, forced-colors, and accessibility
validation was not independently confirmed.

The production preview does not constitute a deployed production
environment.

#### Documentation and Integration

Documentation commit:

```text
e07d273 docs: document design tokens and theme foundations
```

Integrated through:

[Pull Request #7](https://github.com/WardAndre/metopa-frontend/pull/7).

Required remote validation and protected integration completed
successfully.

Local main synchronization and post-merge CI were confirmed.

Detailed remote execution durations and individual remote coverage
measurements are not reproduced here.

### 12.9. Design Tokens Completion Status

| Responsibility                            | Status                   |
| ----------------------------------------- | ------------------------ |
| Six code increments                       | Completed and integrated |
| Shared visual foundation                  | Implemented              |
| Theme provider and selector tests         | Implemented              |
| Existing layout and routing regression    | Preserved                |
| Consolidated automated validation         | Passed                   |
| Consolidated coverage measurement         | Confirmed                |
| Dependency additions                      | None                     |
| Testing configuration changes             | None                     |
| CI workflow changes                       | None                     |
| Complete individual manual browser review | Partially confirmed      |
| Documentation refinement                  | Completed                |
| Final documentation validation            | Completed                |
| Documentation commit and push             | Completed                |
| Required remote validation                | Passed                   |
| Protected integration                     | Completed — PR #7        |
| Local main synchronization                | Confirmed                |
| Post-merge CI review                      | Passed                   |

Complete individual browser scenario evidence and formal accessibility
conformance remain unestablished.

### 12.10. Shared UI Implementation Validation

| Reference           | Value                  |
| ------------------- | ---------------------- |
| Branch              | `feature/shared-ui`    |
| Code reference      | `8095882`              |
| Local validation    | December 8, 2026       |
| Final branch commit | `94b9657`              |
| Pull request        | #8                     |
| Merge commit        | `a76394f`              |
| Integration date    | December 9, 2026       |
| Status              | Integrated into `main` |

The Shared UI implementation contains four completed code increments.

| Increment | Commit    | Description                                |
| --------: | --------- | ------------------------------------------ |
|         1 | `6dbbc8c` | `feat: introduce shared button component`  |
|         2 | `e6f86b5` | `feat: introduce shared form controls`     |
|         3 | `658d573` | `feat: introduce shared loading indicator` |
|         4 | `8095882` | `feat: introduce shared interface states`  |

The implementation introduced six reusable components, six test files,
and four CSS Modules.

#### Initial Focused Failures

| Increment            | Initial Result      | Cause                              | Corrected Result |
| -------------------- | ------------------- | ---------------------------------- | ---------------- |
| Shared Button        | 8 passed, 1 failed  | Accessible name expectation        | 9 passed         |
| Shared Form Controls | 15 passed, 1 failed | Unsupported `toBeSelected` matcher | 16 passed        |

Initial unsuccessful execution durations:

| Scope            | Duration |
| ---------------- | -------: |
| Button           |   4.91 s |
| Input and Select |   2.25 s |

Successful corrected focused executions are maintained in Section 12.6.

No additional assertion library or production component redesign
was required to resolve these recorded failures.

#### Increment Validation Summary

| Increment               | Test Files | Tests Passed | Build Duration |
| ----------------------- | ---------: | -----------: | -------------: |
| Shared Button           |          8 |           64 |         421 ms |
| Shared Form Controls    |         10 |           80 |         383 ms |
| Shared LoadingIndicator |         11 |           84 |         429 ms |
| Shared Interface States |         13 |           94 |         494 ms |

All four increments passed applicable formatting, linting, TypeScript,
automated testing, coverage, and production build validation.

Each newly introduced component implementation achieved 100% coverage
across the four reported V8 metrics.

Detailed coverage history is maintained in Section 6.

The Shared UI implementation contributed 39 tests while preserving
all 55 previously established automated tests.

### 12.11. Final Consolidated Shared UI Validation

Validation date:

```text
December 8, 2026
```

Code reference:

```text
8095882
```

The final execution followed confirmed manual browser review and removal
of the temporary development preview.

| Validation Responsibility     | Result    |
| ----------------------------- | --------- |
| Formatting                    | Passed    |
| ESLint                        | Passed    |
| TypeScript                    | Passed    |
| Automated tests               | Passed    |
| Coverage generation           | Passed    |
| Production build              | Passed    |
| Git whitespace verification   | Passed    |
| Working tree                  | Clean     |
| Remote branch synchronization | Confirmed |

The clean working tree result applies to the validated code reference
before subsequent documentation changes.

| Metric                      |  Result |
| --------------------------- | ------: |
| Test files passed           |      13 |
| Automated tests passed      |      94 |
| Automated tests failed      |       0 |
| New Shared UI tests         |      39 |
| Preserved previous tests    |      55 |
| Ordinary test duration      | 24.82 s |
| Coverage execution duration | 23.71 s |
| Statements                  |  98.75% |
| Branches                    |  98.66% |
| Functions                   |    100% |
| Lines                       |  98.73% |

Production build:

| Metric              |    Result |
| ------------------- | --------: |
| Vite version        |     8.4.0 |
| Transformed modules |       106 |
| Build duration      |    626 ms |
| HTML                |   0.39 kB |
| HTML gzip           |   0.26 kB |
| CSS                 |   5.82 kB |
| CSS gzip            |   1.48 kB |
| JavaScript          | 263.75 kB |
| JavaScript gzip     |  83.47 kB |

Recorded artifacts:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

The reported asset sizes and filenames remained unchanged relative
to the Design Tokens baseline.

The six Shared UI components were not yet consumed by the production
application tree.

Their unchanged production bundle does not establish their future
runtime or bundle impact.

The confirmed manual review included Light, Dark, and System
presentation and availability of 21 queried CSS custom properties.

Detailed observations and limitations are maintained in Section 8.13.

No dependency, test configuration, coverage exclusion, test isolation,
CI workflow, or repository protection change was required.

### 12.12. Shared UI Completion Status

Documentation commit:

```text
94b9657 docs: document shared UI foundations
```

Integrated through:

[Pull Request #8](https://github.com/WardAndre/metopa-frontend/pull/8).

Integration date:

```text
December 9, 2026
```

Merge commit:

```text
a76394f
```

Recorded remote validation:

| Execution                      | Result  | Recorded Duration |
| ------------------------------ | ------- | ----------------: |
| Frontend CI — PR #8            | Success |              29 s |
| Frontend CI — Main after merge | Success |              40 s |

These durations are the recorded workflow execution observations.

Separate remote job duration and detailed remote source coverage
measurements are not reproduced here.

| Responsibility                           | Status                   |
| ---------------------------------------- | ------------------------ |
| Four code increments                     | Completed and integrated |
| Six shared components                    | Implemented              |
| Six component test files                 | Implemented              |
| Thirty-nine new tests                    | Passed                   |
| Previous fifty-five tests                | Preserved                |
| Consolidated automated validation        | Passed                   |
| Component coverage                       | 100% in all four metrics |
| Local manual browser review              | Confirmed                |
| Light, Dark, and System presentation     | Confirmed                |
| Queried CSS custom property availability | Confirmed — 21 of 21     |
| Temporary preview removal                | Completed                |
| Documentation closure                    | Completed                |
| Documentation commit and push            | Completed                |
| Required remote validation               | Passed                   |
| Protected integration                    | Completed — PR #8        |
| Local main synchronization               | Confirmed                |
| Post-merge CI review                     | Passed                   |

The initial Shared UI branch is complete.

Known browser and accessibility validation limitations remain
applicable to subsequent functional integration.

### 12.13. M02 Validation Closure

M02 — Visual Foundation and Navigation was formally completed on
December 9, 2026.

| Branch                      | Integration       |
| --------------------------- | ----------------- |
| `feature/application-shell` | Completed — PR #6 |
| `feature/design-tokens`     | Completed — PR #7 |
| `feature/shared-ui`         | Completed — PR #8 |

The completed M02 baseline established:

- Thirteen test files.
- Ninety-four passing automated tests.
- Thirty-nine Shared UI component tests.
- Complete reported coverage of the six shared component implementations.
- Shared layouts, routing, navigation, and theme validation.
- Confirmed local Shared UI browser review.
- Successful protected integration and post-merge CI.

M02 completion does not establish complete functional application
behavior, real backend integration, or formal accessibility conformance.

No additional standalone M02 closure branch was required.

The next milestone is M03 — HTTP and Authentication.

### 12.14. HTTP Client Implementation Validation

| Reference                       | Value                             |
| ------------------------------- | --------------------------------- |
| Branch                          | `feature/http-client`             |
| Base merge reference            | `a76394f`                         |
| Latest validated code reference | `dd04184`                         |
| Current milestone               | M03 — HTTP and Authentication     |
| Consolidated validation         | December 11, 2026                 |
| Final phase                     | Integrated through frontend PR #9 |

The branch contains six planned increments.

| Increment | Responsibility                            | Code Reference            |
| --------: | ----------------------------------------- | ------------------------- |
|         1 | HTTP Contracts and Development Proxy      | `1c317cf`                 |
|         2 | Shared HTTP Request Infrastructure        | `b7dc226`                 |
|         3 | Response Handling and Error Normalization | `f695011`                 |
|         4 | Request Formats, Cancellation and CSRF    | `dd04184`                 |
|         5 | Real Backend Connectivity                 | No versioned code changes |
|         6 | Documentation Closure                     | `d7c4cac`                 |

#### Increment 1 — HTTP Contracts and Development Proxy

Commit:

```text
1c317cf chore: configure development API proxy
```

The increment established the Vite development proxy and inspected
the principal backend HTTP and security contracts.

The existing `/api` prefix is forwarded to the backend without
path rewriting.

The integrated local check passed all 94 existing tests across
13 test files.

| Metric                    | Result |
| ------------------------- | -----: |
| Test files passed         |     13 |
| Tests passed              |     94 |
| Tests failed              |      0 |
| Production build duration | 575 ms |

No new automated test file was introduced.

A separate fresh coverage execution was not recorded for this increment.

Actual backend connectivity remained pending until Increment 5.

#### Increment 2 — Shared HTTP Request Infrastructure

Commit:

```text
b7dc226 feat: introduce shared HTTP request infrastructure
```

The increment established the shared request infrastructure using
native Fetch, relative API paths, default headers, same-origin
credentials, redirect handling, and transport failure classification.

| Metric                      |  Result |
| --------------------------- | ------: |
| New automated tests         |      10 |
| Test files passed           |      14 |
| Consolidated tests passed   |     104 |
| Failed tests                |       0 |
| Focused duration            |  5.16 s |
| Ordinary test duration      | 14.99 s |
| Coverage execution duration | 16.01 s |
| Statements                  |  98.88% |
| Branches                    |  98.80% |
| Functions                   |    100% |
| Lines                       |  98.87% |
| Production build duration   |  579 ms |

The HTTP client implementation achieved complete reported coverage
at this stage.

All 94 previously established tests remained passing.

#### Increment 3 — Response Handling and Error Normalization

Commit:

```text
f695011 feat: implement HTTP response handling and error normalization
```

The increment introduced JSON and empty response handling,
normalized HTTP error representations, Problem Details handling,
and response-body failure classification.

It also established relevant cancellation behavior during response
body reading.

The initial focused execution identified one asynchronous cancellation
assertion failure.

The assertion and subsequent test source delimiter issue were corrected
without requiring a production HTTP behavior change.

Detailed correction history is maintained in Section 5.13.

| Metric                      |  Result |
| --------------------------- | ------: |
| Additional automated tests  |      27 |
| Shared HTTP tests           |      37 |
| Test files passed           |      15 |
| Consolidated tests passed   |     131 |
| Failed tests                |       0 |
| Successful focused duration |  5.27 s |
| Ordinary test duration      | 15.73 s |
| Coverage execution duration | 17.36 s |
| Statements                  |  99.31% |
| Branches                    |  96.85% |
| Functions                   |    100% |
| Lines                       |  99.31% |
| Production build duration   |  545 ms |

The introduction of additional response handling branches temporarily
reduced aggregate branch coverage.

The remaining shared HTTP branch findings were addressed through
subsequent meaningful request and cancellation scenarios.

#### Increment 4 — Request Formats, Cancellation and CSRF

Commit:

```text
dd04184 feat: support HTTP request formats and cancellation
```

The increment established JSON request serialization, native request
body support, additional request option validation, dynamic CSRF
headers, and additional cancellation-related coverage.

It introduced:

```text
src/shared/api/httpRequestOptions.test.ts
```

Focused execution:

| Metric                   | Result |
| ------------------------ | -----: |
| Test files passed        |      3 |
| Shared HTTP tests passed |     52 |
| Failed tests             |      0 |
| Execution duration       | 4.34 s |

Consolidated validation:

| Metric                         |  Result |
| ------------------------------ | ------: |
| Additional automated tests     |      15 |
| Test files passed              |      16 |
| Automated tests passed         |     146 |
| Automated tests failed         |       0 |
| Ordinary test duration         | 16.79 s |
| Coverage execution duration    | 17.88 s |
| Statements                     |  99.37% |
| Branches                       |  99.25% |
| Functions                      |    100% |
| Lines                          |  99.37% |
| Transformed production modules |     106 |
| Production build duration      |  508 ms |

Both shared HTTP implementation files achieved 100% coverage across
all four reported metrics.

The previously established 94 tests remained passing.

The branch was committed, pushed, and confirmed synchronized with
its remote counterpart.

#### Increment 5 — Real Backend Connectivity

This increment validated the actual shared HTTP client against the
backend MVP.

The validation used curl, the Vite proxy, Chrome DevTools, and the
native browser Fetch API.

It established real backend connectivity, registration, session
authentication, CSRF retrieval and transmission, logout, cancellation,
error classification, and connectivity recovery.

It also identified and diagnosed the backend security response
inconsistency.

No permanent source code, dependency, or configuration change was
required during this increment.

Consequently, no artificial Git commit was introduced.

The validated frontend code reference remained `dd04184`.

The backend reference remained `4bfc47e`.

Detailed manual validation evidence is maintained in Section 8.14.

The increment completed after development server shutdown,
repository verification, and consolidated automated validation.

### 12.15. Final Consolidated HTTP Client Validation

Validation date:

```text
December 11, 2026
```

Validated code reference:

```text
dd04184
```

The consolidated execution followed completion of the initial real
backend integration.

The frontend development server and Spring Boot process had been
stopped.

Executed frontend commands:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check
git status --short --branch
git --no-pager log --oneline -6
```

#### Validation Results

| Responsibility                | Result    |
| ----------------------------- | --------- |
| Formatting                    | Passed    |
| ESLint                        | Passed    |
| TypeScript                    | Passed    |
| Automated tests               | Passed    |
| Coverage generation           | Passed    |
| Production build              | Passed    |
| Git whitespace verification   | Passed    |
| Working tree                  | Clean     |
| Remote branch synchronization | Confirmed |

#### Automated Test Results

| Metric                      |  Result |
| --------------------------- | ------: |
| Test files passed           |      16 |
| Test files failed           |       0 |
| Automated tests passed      |     146 |
| Automated tests failed      |       0 |
| Shared HTTP tests           |      52 |
| Preserved previous tests    |      94 |
| Pass rate                   |    100% |
| Ordinary test duration      | 20.74 s |
| Coverage execution duration | 25.41 s |

All sixteen test files passed during both ordinary and coverage-enabled
execution.

#### Consolidated Coverage

| Metric     | Overall | Shared API |
| ---------- | ------: | ---------: |
| Statements |  99.37% |       100% |
| Branches   |  99.25% |       100% |
| Functions  |    100% |       100% |
| Lines      |  99.37% |       100% |

Coverage remained unchanged relative to the Request Formats,
Cancellation and CSRF increment.

The two existing source-level coverage findings remained:

```text
src/main.tsx:6
src/app/layouts/ManagementLayout.tsx:32
```

Detailed source-level coverage is maintained in Section 6.

#### Production Build

The final production build completed successfully using Vite 8.4.0.

| Metric              |    Result |
| ------------------- | --------: |
| Transformed modules |       106 |
| HTML                |   0.39 kB |
| HTML gzip           |   0.26 kB |
| CSS                 |   5.82 kB |
| CSS gzip            |   1.48 kB |
| JavaScript          | 263.75 kB |
| JavaScript gzip     |  83.47 kB |
| Build duration      |    523 ms |

Recorded artifacts:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

The reported asset sizes and filenames remained unchanged relative
to the Shared UI baseline.

At this historical implementation reference the shared HTTP client
was not yet imported into the permanent functional application tree.

The unchanged production bundle did not establish that future HTTP
feature integration would have no runtime or bundle cost. The
session authentication implementation subsequently introduced real
production consumers; see Section 12.18.

#### Repository Verification

Frontend:

```text
## feature/http-client...origin/feature/http-client

dd04184 feat: support HTTP request formats and cancellation
f695011 feat: implement HTTP response handling and error normalization
b7dc226 feat: introduce shared HTTP request infrastructure
1c317cf chore: configure development API proxy
a76394f Merge pull request #8 from WardAndre/feature/shared-ui
```

Backend:

```text
## main...origin/main

4bfc47e
backend-mvp-v0.1.0
```

Both repositories were confirmed clean and synchronized with their
recorded remote references.

The backend MVP tag remained unchanged.

No running containers were listed by the backend project's final
Docker Compose status.

The clean working tree records apply to the validated code baseline
before the documentation increment.

#### Infrastructure Preservation

The HTTP Client implementation introduces:

- One Vite development API proxy configuration.
- Two shared HTTP production implementation files.
- Three shared HTTP automated test files.
- Fifty-two additional automated tests.

It introduces no:

- Additional production dependencies.
- Additional development dependencies.
- Dependency version changes.
- Package manifest changes.
- Lockfile changes.
- Additional npm scripts.
- Vitest test configuration changes.
- Shared test setup changes.
- Coverage configuration changes.
- Additional coverage exclusions.
- Test isolation changes.
- ESLint configuration changes.
- CI workflow changes.
- Repository protection changes.
- Permanent diagnostic application routes.

The Vite configuration changed to establish the development proxy.

The existing test configuration within that file remains preserved.

No new dependency audit result was recorded.

#### Validation Limitations

The final execution establishes successful local automated validation
of code reference `dd04184`.

It does not establish successful validation of documentation changes
introduced afterward.

The manual integration remains limited to the scenarios actually
recorded in Section 8.14.

At this historical validation reference the backend correction,
permanent frontend authentication, protected navigation, functional
feature integration, and automated E2E validation were still planned.

The backend correction and the permanent frontend session
authentication implementation were subsequently completed and
validated as described in Sections 11.3 and 12.17–12.19. The
remaining feature and E2E responsibilities are still planned.

### 12.16. HTTP Client Completion Status

| Responsibility                            | Status                                   |
| ----------------------------------------- | ---------------------------------------- |
| Development API proxy                     | Implemented and validated                |
| Shared HTTP request infrastructure        | Implemented and validated                |
| JSON and empty responses                  | Implemented and validated                |
| HTTP error normalization                  | Implemented and validated                |
| Transport failure classification          | Implemented and validated                |
| Unexpected response handling              | Implemented and validated                |
| JSON request serialization                | Implemented and validated                |
| Native form-encoded requests              | Automated and real validation completed  |
| Native multipart support                  | Automated body preservation validated    |
| Dynamic CSRF headers                      | Automated and real validation completed  |
| Request cancellation                      | Automated and real validation completed  |
| Fifty-two HTTP tests                      | Passed                                   |
| Existing ninety-four tests                | Preserved and passing                    |
| Shared HTTP coverage                      | 100% in all four metrics                 |
| Real backend connectivity                 | Validated                                |
| Registration and authentication contracts | Manually validated                       |
| Logout and loss of authenticated access   | Manually validated                       |
| Browser network failure and recovery      | Validated                                |
| Backend unavailability and recovery       | Validated                                |
| Security response inconsistency           | Diagnosed; later corrected independently |
| Backend correction                        | Integrated separately — backend PR #41   |
| Historical backend reference              | Preserved                                |
| Temporary security logging                | Removed with process shutdown            |
| Consolidated local code validation        | Passed                                   |
| Documentation closure                     | Completed                                |
| Final documentation validation            | Passed                                   |
| Final Git diff review                     | Completed                                |
| Documentation commit and push             | Completed — `d7c4cac`                    |
| Pull request integration                  | Completed — frontend PR #9               |
| Required remote validation                | Successful checks reported               |
| Protected integration                     | Completed — `28a8fba`                    |
| Local main synchronization                | Confirmed                                |

Recorded documentation commit:

```text
d7c4cac docs: document HTTP client and backend integration validation
```

The branch was integrated through frontend PR #9 on December 12, 2026. The local main branch was synchronized with the merge commit.

The independent backend security correction was subsequently
implemented and integrated in the backend repository, preserving
the original backend MVP tag and establishing
`backend-mvp-v0.1.1` before permanent frontend session
authentication.

### 12.17. Session Authentication Implementation Validation

| Reference                       | Value                            |
| ------------------------------- | -------------------------------- |
| Branch                          | `feature/session-authentication` |
| Base merge reference            | `28a8fba`                        |
| Latest validated code reference | `078cd5e`                        |
| Backend reference               | `backend-mvp-v0.1.1`             |
| Backend reference commit        | `2c9134e`                        |
| Current milestone               | M03 — HTTP and Authentication    |
| Consolidated validation         | December 20, 2026                |
| Phase at local validation       | Documentation closure            |

The implementation was developed incrementally with relevant focused
tests, type checking, targeted static analysis, and coherent commits
and pushes.

| Code Reference | Implementation Responsibility                      |
| -------------- | -------------------------------------------------- |
| `d1fae85`      | Shared CSRF request infrastructure                 |
| `c6d650a`      | Session authentication API                         |
| `2d11a84`      | Session initialization and application composition |
| `f22d01f`      | Provider login and logout operations               |
| `95327df`      | Functional login page and route integration        |
| `eae508b`      | Authentication controls in shared layouts          |
| `93d5584`      | Explicit session revalidation                      |
| `a400c97`      | Session recovery in authentication UI              |
| `078cd5e`      | Authenticated tab visibility revalidation          |

The initial CSRF increment passed all 17 new tests, type checking,
the complete 163-test suite, and coverage-enabled execution.

Subsequent coherent increments used focused tests and directly
affected regression suites. The complete suite was deferred until
the final branch-closing code validation rather than repeated
after every individual change.

The real backend integration introduced no additional versioned
code change. The backend JAR and Vite proxy were exercised against
the corrected backend reference. Browser results and operational
limitations are recorded in Section 8.15.

The eight new test files and extensions to existing App, AppRouter,
MainLayout, and ManagementLayout suites are described in Section 5.

Recorded execution durations and environment diagnostics are
maintained in Sections 12.6 and 12.7.

### 12.18. Final Consolidated Session Authentication Validation

Validation date:

```text
December 20, 2026
```

Validated code reference:

```text
078cd5e
```

Following operational authentication validation, the frontend was
validated locally through:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check main...HEAD
git --no-pager diff --stat main...HEAD
git status --short --branch
```

#### Validation Results

| Responsibility                | Result    |
| ----------------------------- | --------- |
| Formatting                    | Passed    |
| ESLint                        | Passed    |
| TypeScript                    | Passed    |
| Automated tests               | Passed    |
| Coverage generation           | Passed    |
| Production build              | Passed    |
| Git whitespace verification   | Passed    |
| Code working tree             | Clean     |
| Remote branch synchronization | Confirmed |

The code validation establishes the implementation baseline before
the current documentation-only changes. It is not a remote
pull request or post-merge CI result.

#### Automated Test Results

| Metric                            |  Result |
| --------------------------------- | ------: |
| Test files passed                 |      24 |
| Test files failed                 |       0 |
| Automated tests passed            |     267 |
| Automated tests failed            |       0 |
| Shared HTTP and CSRF tests        |      69 |
| Authentication API tests          |      20 |
| Authentication provider tests     |      54 |
| Authentication presentation tests |      24 |
| Net additional tests              |     121 |
| Net additional test files         |       8 |
| Pass rate                         |    100% |
| Ordinary test duration            | 28.68 s |
| Coverage execution duration       | 29.90 s |

Both ordinary and coverage-enabled execution reported all 24
test files and 267 tests passing.

#### Consolidated Coverage

| Metric     | HTTP Client Baseline | Session Authentication | Shared API |
| ---------- | -------------------: | ---------------------: | ---------: |
| Statements |               99.37% |                 98.20% |       100% |
| Branches   |               99.25% |                 97.15% |       100% |
| Functions  |                 100% |                   100% |       100% |
| Lines      |               99.37% |                 98.19% |       100% |

The authentication API, authentication context, shared UI components,
and shared API implementation files report complete coverage across
all four metrics.

The uncovered source lines were reviewed before documentation
closure:

```text
src/main.tsx:6
src/app/layouts/ManagementLayout.tsx:35
src/app/providers/AuthProvider.tsx:85
src/features/auth/components/AuthControls.tsx:22,62
src/features/auth/pages/LoginPage.tsx:51,95
```

The application entry point and layout finding predate session
authentication. The additional listed lines represent defensive
lifecycle and operation guards. No new coverage exclusion or
artificial test was introduced solely to eliminate these findings.

The source-level coverage report and review are maintained in Section 6.

#### Production Build

Vite 8.4.0 completed the production build successfully.

| Metric              | HTTP Client Baseline | Session Authentication |
| ------------------- | -------------------: | ---------------------: |
| Transformed modules |                  106 |                    122 |
| HTML                |              0.39 kB |                0.39 kB |
| HTML gzip           |              0.26 kB |                0.26 kB |
| CSS                 |              5.82 kB |                9.40 kB |
| CSS gzip            |              1.48 kB |                1.97 kB |
| JavaScript          |            263.75 kB |              275.95 kB |
| JavaScript gzip     |             83.47 kB |               87.05 kB |
| Build duration      |               523 ms |                 813 ms |

Recorded artifacts:

```text
dist/index.html
dist/assets/index-DbxM_bBb.css
dist/assets/index-DwpR6A9J.js
```

The JavaScript increase is 12.20 kB uncompressed and 3.58 kB gzip.
The CSS increase is 3.58 kB uncompressed and 0.49 kB gzip.

These are recorded local bundle measurements. They are not
controlled runtime performance benchmarks.

#### Repository Verification

The frontend code branch was confirmed clean and synchronized:

```text
## feature/session-authentication...origin/feature/session-authentication

078cd5e feat: revalidate authenticated sessions on tab visibility changes
a400c97 feat: integrate authentication session recovery into user interface
93d5584 feat: support authentication session revalidation
eae508b feat: integrate authentication controls into application layouts
95327df feat: implement session login page
f22d01f feat: manage login and logout operations in authentication provider
2d11a84 feat: initialize authentication state at application startup
c6d650a feat: implement session authentication API
d1fae85 feat: introduce shared CSRF request infrastructure
28a8fba Merge pull request #9 from WardAndre/feature/http-client
```

The code-only comparison against main reported:

```text
25 files changed, 3389 insertions(+), 44 deletions(-)
```

The whitespace verification produced no findings.

The backend reference was separately verified before operational
validation:

```text
2c9134e
backend-mvp-v0.1.1
```

The clean frontend working tree and synchronization records apply
to the implementation baseline before the documentation increment.

#### Infrastructure Preservation

The session authentication implementation adds:

- One shared CSRF production module and its tests.
- Authentication feature API, context, components, and page.
- Application-level authentication provider.
- Eight dedicated test files.
- A focused authentication context fixture.
- Six additional tests in existing application, route, and layout suites.

It preserves:

- Production and development dependency inventory.
- Package manifest and lockfile.
- Established npm scripts.
- Existing Vitest configuration and test discovery.
- Shared test setup and coverage exclusions.
- Test isolation and worker configuration.
- Existing ESLint and CI workflow configuration.
- Repository protection requirements.
- Shared HTTP client and error contracts.
- Theme infrastructure and reader layout.

No additional audit execution is established by this final code
validation.

#### Validation Limitations

The final execution establishes successful automated validation of
frontend code reference `078cd5e` before documentation closure.

The real session authentication integration remains limited to the
browser scenarios recorded in Section 8.15. It does not establish
a functional frontend registration interface, protected navigation,
complete resource integration, administrative authorization,
exact time-based expiry, cross-browser acceptance, production
readiness, or automated E2E execution.

These local results preceded the documentation commit and remote
validation. Successful integration was subsequently confirmed in
frontend PR #10, merge commit `492103f`, as recorded in Section
12.19. Local measurements do not establish exact remote durations
or remote coverage measurements.

### 12.19. Session Authentication Completion Status

| Responsibility                                         | Status                    |
| ------------------------------------------------------ | ------------------------- |
| Shared CSRF infrastructure                             | Implemented and validated |
| Authentication API and runtime identity validation     | Implemented and validated |
| Session initialization, login and logout               | Implemented and validated |
| Provider concurrency and cancellation                  | Implemented and validated |
| LoginPage and authentication controls                  | Implemented and validated |
| Explicit session recovery and visible-tab revalidation | Implemented and validated |
| Cross-tab invalidation detection                       | Manually confirmed        |
| Backend unavailability recovery                        | Manually confirmed        |
| Backend integration baseline                           | `backend-mvp-v0.1.1`      |
| New and affected automated tests                       | Passed                    |
| Full code validation                                   | Passed — 267 tests        |
| Coverage review                                        | Completed                 |
| Production build                                       | Passed                    |
| Code-only Git diff review                              | Completed                 |
| Documentation closure, commit and push                 | Completed — `c9dd16c`     |
| Frontend pull request and required checks              | Passed — PR #10           |
| Protected merge                                        | Completed — `492103f`     |
| Main synchronization and post-merge CI                 | Confirmed                 |

The session authentication implementation was integrated into main.
Its original local code and backend validation references remain
historical evidence, not current registration code references.

### 12.20. Registration Implementation Validation

| Reference                       | Value                         |
| ------------------------------- | ----------------------------- |
| Frontend branch                 | `feature/user-registration`   |
| Base merge reference            | `492103f`                     |
| Latest validated code reference | `f9941f8`                     |
| Backend reference               | `backend-mvp-v0.1.2`          |
| Backend reference commit        | `61c312a`                     |
| Milestone                       | M03 — HTTP and Authentication |
| Operational validation          | December 23–24, 2026          |
| Consolidated validation         | December 24, 2026             |
| Completion status               | Integrated — frontend PR #11  |

The frontend branch paused during backend registration contract
verification to allow the independent backend password encoding
correction to be implemented and integrated. It resumed against
the corrected tag rather than introducing a conflicting frontend
password policy.

| Code Reference | Implementation Responsibility             |
| -------------- | ----------------------------------------- |
| `cff3bcb`      | Account registration API                  |
| `812667c`      | Registration form validation              |
| `5a48398`      | User registration page                    |
| `f9941f8`      | Registration routing and login navigation |

The implementation used incremental focused tests, TypeScript checks,
targeted ESLint, and commits and pushes at coherent boundaries.
The registration API passed 30 tests, validation passed 48 tests,
and the page passed 26 tests. The directly affected routing
and presentation suite passed 82 tests across four files;
the App and layout regression passed 16 tests across three files.
All existing scripts and infrastructure were retained.

The manual validation against the corrected backend JAR is recorded
in Section 8.16. The cookie configuration observation was assigned
to a separate backend follow-up, subsequently completed through
backend PR #43. No frontend credential transformation or backend
change was required during the operational registration validation.

### 12.21. Final Consolidated User Registration Validation

Validation date:

```text
December 24, 2026
```

The frontend code branch was clean and synchronized with its remote
before documentation changes:

```text
## feature/user-registration...origin/feature/user-registration
f9941f8 feat: integrate registration routing and login navigation
5a48398 feat: implement user registration page
812667c feat: implement registration form validation
cff3bcb feat: implement account registration API
492103f Merge pull request #10 from WardAndre/feature/session-authentication
```

Node.js 22.23.5 and npm 10.9.9 were selected through the existing
.nvmrc and nvm environment.

The code-only comparison against main reported:

```text
12 files changed, 1814 insertions(+), 21 deletions(-)
```

The code-only `git --no-pager diff --check main...HEAD`
produced no findings. These measurements exclude the subsequent
documentation revision.

#### Integrated Local Validation

```bash
npm run check
npm run test:coverage
```

| Validation                    | Result                     |
| ----------------------------- | -------------------------- |
| Prettier                      | Passed                     |
| ESLint                        | Passed                     |
| TypeScript                    | Passed                     |
| Vitest ordinary execution     | 27 files; 381 tests passed |
| Production build              | Passed                     |
| V8 coverage-enabled execution | 27 files; 381 tests passed |
| Failed tests                  | 0                          |
| Ordinary Vitest duration      | 30.61 s                    |
| Coverage execution duration   | 33.28 s                    |

Both executions used Vitest 5.1.2. The full quality command completed
successfully. These are local code validation results, not the
required remote pull request check.

Relative to the integrated session authentication baseline:

| Metric     | Session Authentication | User Registration |    Change |
| ---------- | ---------------------: | ----------------: | --------: |
| Test files |                     24 |                27 |        +3 |
| Tests      |                    267 |               381 |      +114 |
| Statements |                 98.20% |            98.47% |  +0.27 pp |
| Branches   |                 97.15% |            97.39% |  +0.24 pp |
| Functions  |                   100% |              100% | Unchanged |
| Lines      |                 98.19% |            98.44% |  +0.25 pp |

The passing test inventory increased by approximately 42.7%.
Registration API and pure validation achieved 100% coverage in
all four metrics. RegistrationPage coverage was 98.66% statements,
94.87% branches, 100% functions, and 98.59% lines. The remaining
defensive line 159 was inspected and accepted without creating
artificial tests or coverage exclusions.

#### Production Build

Vite 8.4.0 completed the production build in 513 ms, transforming
126 modules.

| Asset               | Session Authentication | User Registration |
| ------------------- | ---------------------: | ----------------: |
| HTML                |                0.39 kB |           0.39 kB |
| HTML gzip           |                0.26 kB |           0.26 kB |
| CSS                 |                9.40 kB |           9.40 kB |
| CSS gzip            |                1.97 kB |           1.97 kB |
| JavaScript          |              275.95 kB |         281.76 kB |
| JavaScript gzip     |               87.05 kB |          88.45 kB |
| Transformed modules |                    122 |               126 |

The new JavaScript includes permanent registration code. These
individual local observations do not establish runtime performance.

#### Infrastructure Preservation

Registration introduces three dedicated test files, extends existing
router and controls tests, and adds the corresponding production
feature modules. It preserves the existing application-level session
provider, shared transport and CSRF helper, theme state, native controls,
Vitest discovery and initialization, worker isolation, coverage
exclusions, npm scripts, CI configuration, repository protection, and
frontend dependency inventory. No new audit result is inferred.

#### Validation Scope

The local code validation and real browser scenarios establish the
implemented registration and explicit login behavior under the recorded
test conditions. They do not establish all backend security outcomes,
live invalid CSRF responses at the registration boundary, losses after
successful mutation transmission, production deployment, browser E2E
infrastructure, or protected route integration. The registration run
preceded the separately implemented SameSite configuration correction.
Subsequent validation evidence is recorded in Sections 11.3 and 8.17.

Documentation and remote checks were separate closure responsibilities
and were subsequently completed for registration.

### 12.22. User Registration Completion Status

| Responsibility                                     | Status                                            |
| -------------------------------------------------- | ------------------------------------------------- |
| Backend contract verification                      | Completed                                         |
| Backend password encoding correction               | Integrated — backend PR #42                       |
| Registration integration reference                 | `backend-mvp-v0.1.2`                              |
| Account registration API and response validation   | Implemented and validated                         |
| Pure registration form validation                  | Implemented and validated                         |
| Registration page and local operation coordination | Implemented and validated                         |
| Registration routing and login confirmation        | Implemented and validated                         |
| Manual registration validation (6.1–6.8)           | Confirmed                                         |
| New and affected automated tests                   | Passed                                            |
| Full code validation                               | Passed — 381 tests                                |
| Coverage review                                    | Completed                                         |
| Production build                                   | Passed                                            |
| Code-only Git diff review                          | Completed                                         |
| Documentation closure                              | Completed — `c52790f`                             |
| Documentation formatting and review                | Completed                                         |
| Documentation commit and push                      | Completed                                         |
| Frontend PR and checks                             | Passed — PR #11                                   |
| Protected merge and post-merge CI                  | Passed — `04a9398`                                |
| Backend explicit SameSite correction               | Independently integrated — backend PR #43, v0.1.3 |

The registration branch completed protected integration through frontend
PR #11, merge commit `04a9398`. The developer confirmed successful
pre-merge and post-merge checks and synchronized local main.
The historical code-only validation and preceding documentation
closure remain separate evidence.

### 12.23. Protected Navigation Implementation Validation

| Reference                       | Value                          |
| ------------------------------- | ------------------------------ |
| Frontend branch                 | `feature/protected-navigation` |
| Base merge reference            | `04a9398`                      |
| Latest validated code reference | `4bf1b2a`                      |
| Backend reference               | `backend-mvp-v0.1.4`           |
| Backend reference commit        | `fd21ac0`                      |
| Milestone                       | M03 — HTTP and Authentication  |
| Operational validation          | December 28–29, 2026           |
| Current phase                   | Documentation closure          |

Contract verification initially used the v0.1.3 backend.
The frontend branch paused while the backend effective identity
roles extension was independently implemented, tested and integrated
through backend PR #44. Development resumed against v0.1.4 rather
than inventing frontend administrative privileges.

| Code reference | Implementation responsibility                             |
| -------------- | --------------------------------------------------------- |
| `98f1a4c`      | Effective roles integrated into current user identity     |
| `3c67856`      | Authentication guard and protected application routes     |
| `b007ba0`      | Safe return destinations across authentication flows      |
| `4bf1b2a`      | Role-based administrative route protection and navigation |

#### Recorded Focused Executions

The developer executed the new and affected test suites, TypeScript
checking, targeted ESLint, and Git whitespace checks at coherent
implementation boundaries. The following are recorded passing
focused groups, not disjoint totals:

| Implementation or regression group                                | Test files | Passing tests | Duration |
| ----------------------------------------------------------------- | ---------: | ------------: | -------: |
| Effective identity API                                            |          1 |            34 |   4.00 s |
| Provider and authentication presentation role contract regression |          6 |            80 |   9.69 s |
| App, router, layouts and registration role contract regression    |          5 |            72 |   9.82 s |
| RequireAuthentication isolated                                    |          1 |            13 |   4.46 s |
| Authentication guard, AppRouter and App                           |          3 |            63 |   5.99 s |
| Return destination validation                                     |          1 |            77 |   4.09 s |
| Return navigation and authentication presentation                 |          4 |            68 |  11.95 s |
| Router, App and layout regression                                 |          4 |            60 |   8.02 s |
| RequireRole isolated                                              |          1 |            13 |   5.36 s |
| Router, role and authentication guards                            |          3 |            75 |   7.97 s |
| Return navigation and App regression                              |          2 |            22 |   7.25 s |
| Layout and AppRouter role-aware navigation                        |          3 |            69 |   8.64 s |
| App and authentication controls regression                        |          2 |            19 |   4.62 s |
| Final affected return navigation, guards and AppRouter            |          4 |            96 |  10.22 s |

The 68-test return navigation group was recorded before the final
administrative return tests expanded AuthenticationReturnNavigation
from 16 to 19 tests. Similarly, the earlier AppRouter groups used
the then-current 44 or 49 tests before the final 51-test suite.
Focused execution totals overlap and must not be summed into a
combined suite count.

An intermittent focus-test failure was observed during validation.
The focused reruns and final ordinary and coverage-enabled executions
passed. The exact cause was not independently established; the
reported final result does not imply that intermittent timing issues
cannot recur. Retain the behavioral focus assertions and investigate
any reproducible recurrence instead of weakening them.

The operational manual browser and actual API authorization validation
is recorded in Section 8.17.

### 12.24. Final Consolidated Protected Navigation Validation

The implementation branch was synchronized with its remote before
documentation work. The verified implementation history was:

```text
## feature/protected-navigation...origin/feature/protected-navigation
4bf1b2a feat: implement role-based administrative route protection and navigation
b007ba0 feat: preserve safe return destinations across authentication flows
3c67856 feat: protect authenticated application routes
98f1a4c feat: integrate effective roles into current user identity
04a9398 Merge pull request #11 from WardAndre/feature/user-registration
```

Node.js 22.23.5 and npm 10.9.9 were selected through the existing
.nvmrc. The complete code validation was performed after the
operational tests. Final branch-wide documentation diff validation
is a separate closure responsibility.

#### Integrated Local Validation

```bash
npm run check
npm run test:coverage
```

| Validation                       | Reported result            |
| -------------------------------- | -------------------------- |
| Prettier                         | Passed                     |
| ESLint                           | Passed                     |
| TypeScript                       | Passed                     |
| Vitest ordinary execution        | 31 files; 546 tests passed |
| Production build                 | Passed                     |
| V8 coverage-enabled execution    | 31 files; 546 tests passed |
| Failed tests in final executions | 0                          |
| Ordinary Vitest duration         | 38.44 s                    |
| Coverage execution duration      | 42.00 s                    |

The ordinary and coverage-enabled executions used Vitest 5.1.2.
The full quality command passed. These results describe local
implementation validation, not a frontend PR check or post-merge CI.

Relative to the registration baseline:

| Metric     | User Registration | Protected Navigation |    Change |
| ---------- | ----------------: | -------------------: | --------: |
| Test files |                27 |                   31 |        +4 |
| Tests      |               381 |                  546 |      +165 |
| Statements |            98.47% |               98.67% |  +0.20 pp |
| Branches   |            97.39% |               97.94% |  +0.55 pp |
| Functions  |              100% |                 100% | Unchanged |
| Lines      |            98.44% |               98.65% |  +0.21 pp |

The passing test inventory increased by approximately 43.3%.
Coverage highlights and remaining findings are recorded in Section 6.5
and Section 6.6. No artificial 100% target or new exclusion is inferred
from the reported measurements. The exact execution durations and
current uncovered source-line references were transcribed from
the December 29 terminal record. No complete re-execution was
performed during this Markdown-only revision.

#### Production Build

Vite 8.4.0 completed the production build in 473 ms, transforming
132 modules.

| Asset               | User Registration | Protected Navigation |
| ------------------- | ----------------: | -------------------: |
| HTML                |           0.39 kB |              0.39 kB |
| HTML gzip           |           0.26 kB |              0.26 kB |
| CSS                 |           9.40 kB |             10.04 kB |
| CSS gzip            |           1.97 kB |              2.12 kB |
| JavaScript          |         281.76 kB |            285.60 kB |
| JavaScript gzip     |          88.45 kB |             89.32 kB |
| Transformed modules |               126 |                  132 |

These are local build observations. They do not establish runtime
performance, browser loading metrics, or production network latency.

#### Infrastructure Preservation and Validation Scope

The implementation preserves existing dependency boundaries,
authentication provider lifecycle, shared transport and CSRF
orchestration, theme state, test discovery and setup, coverage
exclusions, npm validation scripts, and CI configuration. No new
frontend dependency or test framework was introduced.

The current validation establishes the effective identity representation,
route access and return navigation, and selected actual backend
administrative authorization for the tested reference. It does not
establish all resource-specific operations, exhaustive backend security,
production deployment, a measured inactivity timeout, or automated
browser E2E infrastructure.

### 12.25. Protected Navigation Completion Status

| Responsibility                                                   | Status                      |
| ---------------------------------------------------------------- | --------------------------- |
| Route access and authorization contract verification             | Completed                   |
| Backend effective current user roles                             | Integrated — backend PR #44 |
| Current backend integration reference                            | `backend-mvp-v0.1.4`        |
| Effective identity API and context integration                   | Implemented and validated   |
| Authentication-required route guards                             | Implemented and validated   |
| Safe authentication return destinations                          | Implemented and validated   |
| Administrative role protection and navigation                    | Implemented and validated   |
| Manual protected navigation and backend authorization validation | Confirmed                   |
| Focused and affected automated tests                             | Passed                      |
| Full code validation                                             | Passed — 546 tests          |
| Coverage execution                                               | Passed — 546 tests          |
| Production build                                                 | Passed                      |
| Implementation commits and pushes                                | Completed                   |
| Documentation closure                                            | In progress                 |
| Final cross-document formatting and diff review                  | Pending                     |
| Documentation commit and push                                    | Pending                     |
| Frontend pull request and required checks                        | Pending                     |
| Protected merge and post-merge CI                                | Pending                     |
| Initial Playwright E2E foundation                                | Planned                     |

Remaining protected navigation branch-closure responsibilities:

1. Complete the six affected documentation updates.
2. Review cross-document consistency, references and limitations.
3. Validate document formatting and the final Git diff.
4. Confirm that changes after code validation remain documentation-only.
5. Commit and push documentation.
6. Create and review the frontend pull request.
7. Confirm required remote validation for that revision.
8. Satisfy protected integration requirements and merge into main.
9. Synchronize local main and review post-merge CI.

The full code suite and coverage execution have passed. Repeating the
complete suite after every Markdown-only change is not required if the
executable source, tests, dependencies and configuration remain unchanged.
The required protected CI checks remain mandatory. M03 completion also
depends on the remaining E2E foundation branch.

## 13. Regression Strategy and Testing Evolution

### 13.1. Regression Testing

When a defect reveals missing behavioral coverage:

1. Identify the observed incorrect behavior.
2. Determine the affected responsibility and owning repository.
3. Introduce a reproducing test where practical.
4. Implement the appropriate correction.
5. Verify corrected behavior.
6. Execute relevant existing tests.
7. Document the change through the pull request workflow.

Regression tests should remain unless their underlying functionality
is intentionally removed.

Existing expectations may evolve when intended behavior changes.

Assertions must not be weakened solely to make incorrect implementations
pass.

Temporary placeholder content should not be preserved solely to avoid
updating tests.

The Shared UI assertion corrections demonstrate the importance of
distinguishing actual component defects from incorrect expectations
or unsupported assertion mechanisms.

The HTTP cancellation assertion correction demonstrates the importance
of accounting for asynchronous state changes.

The diagnosed backend security response inconsistency demonstrates
the importance of testing actual runtime integration in addition
to controlled frontend and backend tests.

A frontend workaround must not conceal a backend-owned contract defect.

### 13.2. Existing Regression Responsibilities

Subsequent development should preserve the following established
behavior.

#### Application and Navigation

- Application composition and supported routes.
- Correct layout selection and unknown route recovery.
- General and contextual navigation.
- Document titles.
- Current-page and active-section semantics.
- Keyboard-accessible skip links.
- Navigation focus transfer.
- Search parameter focus preservation.

#### Theme and Presentation

- System, light, and dark preferences.
- Explicit preference priority.
- System theme subscription behavior.
- Preference persistence and storage failure handling.
- Provider cleanup and context contracts.
- Accessible native theme selection.
- Theme continuity between layouts.
- Dedicated reader presentation.

#### Shared UI

- Native Button semantics and default non-submit behavior.
- Explicit Button form submission.
- Disabled and loading interaction prevention.
- Native Input and Select behavior.
- Accessible label and identifier associations.
- Relevant native control properties and references.
- Accessible descriptions and invalid-state representation.
- Controlled and uncontrolled control behavior.
- LoadingIndicator message semantics.
- Decorative spinner accessibility behavior.
- ErrorState alert presentation.
- EmptyState status presentation.
- Optional contextual component actions.

#### Shared HTTP

- Relative API path validation.
- Default and explicitly supplied request options.
- Same-origin credential behavior.
- Redirect rejection configuration.
- Caller-provided header preservation.
- Native Response return behavior.
- JSON request serialization.
- Native request body preservation.
- JSON response interpretation.
- Successful empty response handling.
- Actual HTTP status preservation.
- Problem Details normalization.
- Underlying error cause preservation.
- Distinction between HTTP and transport failures.
- Unexpected response classification.
- Native cancellation support.
- Preservation of original cancellation reasons.
- Dynamic CSRF header support.
- Fresh validated CSRF headers before applicable authentication mutations.
- Absence of unconditional automatic mutation retries.
- Independence from React presentation and session providers.

#### Session Authentication

- Current identity validation of username and effective public role array,
  without inferred roles.
- Authentication context access and provider composition.
- Startup checking, authenticated, unauthenticated, and error states.
- Distinguishing HTTP 401 from HTTP 403 and other identity failures.
- CSRF prerequisite failure preventing mutation submission.
- Login identity confirmation before authenticated navigation.
- Logout success, contextual rejection, and uncertain-outcome handling.
- Mutual exclusion of initialization, login, logout, and refresh where applicable.
- Cancellation and obsolete StrictMode result protection.
- Explicit session recovery after failed revalidation.
- Visibility-based checks for authenticated idle sessions only.
- No periodic polling or uncontrolled duplicate identity requests.
- Session-aware controls and contextual login/recovery feedback.
- Session and theme continuity across layout navigation.

Preserve real cross-tab invalidation and backend recovery behavior
through relevant browser checks and future automated E2E coverage.

#### User Registration

- Fresh CSRF prerequisite and no mutation after failed token retrieval.
- Four-field JSON contract and runtime UUID response validation.
- Required fields and backend-aligned identification validation.
- Password length measured in UTF-16 code units, with exact preservation
  of raw input and confirmation comparison.
- No legacy encoder byte restriction, additional complexity rule,
  password transformation, or automatic truncation.
- Account conflict feedback without identifying an unsupported field.
- Local field feedback and invalid field focus.
- Independent local request coordination, duplicate submission
  prevention, cancellation, and obsolete outcome protection.
- Contextual error and ambiguous-outcome handling without automatic retry.
- Registration confirmation and explicit login rather than inferred
  identity or authorization.
- Session checking, authenticated redirect, and indeterminate recovery
  on both guest-oriented routes, without duplicate header actions.

Preserve the real browser registration, long-password authentication,
conflict, whitespace, and backend recovery behavior through relevant
manual regression checks and future automated E2E coverage. The
backend correction and any future cookie policy changes require
independent backend integration validation.

#### Protected Navigation

Preserve the following implemented behavior:

- Public home, work details, public reader and not-found presentation
  independently of session verification.
- Authenticated route gating for library, all Studio routes and creator
  preview, including loading and recovery without a mounted protected layout.
- Explicit session recovery and identity-confirmed outlet transitions.
- Internal allowlisted destinations, safe fallback, preserved query and
  fragment, and no external, encoded ambiguous or unapproved redirects.
- Login, registration and header links preserving eligible authentication
  return state without credentials or inferred authentication.
- Exact administrative role membership without role inference, role-aware
  navigation, standalone denial feedback, and preserved session after
  denial.
- Removal of inaccessible protected content when the confirmed session
  or effective role changes.
- Appropriate focus transfer after guard state transitions without
  redundant navigation focus changes.
- No route-triggered duplicate session initialization, redirect loops,
  global HTTP interceptors or automatic session polling.
- Actual backend administrative response distinctions independently of
  client-side guards; 401 anonymous, 403 USER with session retained,
  200 ADMIN in the recorded report collection checks.
- Existing explicit SameSite=Lax, CSRF, HttpOnly, rotation and logout
  guarantees through appropriate backend and browser regression checks.

Automated browser E2E infrastructure should reproduce the selected real
scenarios without depending on pre-existing local test accounts.

Shared token and CSS changes require relevant automated regression
checks and applicable browser validation.

A CSS-only change can introduce a visual regression while preserving
all existing TypeScript and React test results.

A backend security or infrastructure change can alter real HTTP
behavior while preserving all mocked frontend test results.

Feature-level tests must verify behavior introduced by their consumers.

### 13.3. Test-Driven Development

Test-Driven Development may be applied when it improves implementation
clarity.

It is particularly appropriate for independently testable logic,
request construction, error normalization, session state transitions,
reading navigation, page ordering, progress coordination, form validation,
and URL state transformations.

Strict test-first development is not mandatory for every interface
change.

Meaningful tests should be introduced alongside implementation rather
than postponed until the entire MVP is complete.

The incremental development workflow permits focused implementation
and test commits whenever a coherent responsibility has been completed
and validated.

### 13.4. Performance Validation

Performance evaluation should evolve with actual functionality.

Relevant responsibilities include:

- Production bundle size.
- Unnecessary API requests.
- Discovery response coordination.
- Cancellation of obsolete requests.
- Image loading and selective preloading.
- Reader responsiveness.
- Sequential upload behavior.
- Unnecessary component rendering.
- Continuous reader memory usage.
- Initial theme presentation.
- Automated test execution cost.

Build duration and bundle size are not complete measures of end-user
performance.

Historical Shared UI and HTTP Client production assets remained
unchanged before the corresponding code was consumed by permanent
functional screens.

Session authentication and registration now consume Shared UI and
shared API infrastructure in the production tree. Their measured
bundle growth is recorded in Sections 12.18 and 12.21 without
interpreting asset sizes as runtime performance guarantees.

Consolidated local execution durations vary between development
increments and subsequent validation.

The recorded jsdom initialization diagnostics remain informational.

An isolated slower execution does not establish a reproducible
performance regression.

The project does not currently define mandatory performance budgets,
require reduced test isolation, or introduce dedicated performance
monitoring infrastructure.

Optimization should address reproducible limitations while preserving
meaningful validation.

### 13.5. Testing Roadmap

| Milestone                                   | Testing Responsibility                                         | Current Status |
| ------------------------------------------- | -------------------------------------------------------------- | -------------- |
| M01 — Technical Foundation                  | Component tests, coverage, local validation, CI, protection.   | Completed      |
| M02 — Visual Foundation and Navigation      | Layouts, routing, navigation, themes, shared components.       | Completed      |
| M03 — HTTP and Authentication               | HTTP, sessions, authentication, protected access, initial E2E. | In progress    |
| M04 — Public Discovery                      | Search, filtering, pagination, work details.                   | Planned        |
| M05 — Reading Experience                    | Navigation, presentation modes, reader behavior.               | Planned        |
| M06 — Personal Library and Reading Progress | Membership, progress persistence, resumption.                  | Planned        |
| M07 — Creator Work Management               | Work forms, metadata, covers, deletion.                        | Planned        |
| M08 — Creator Publication                   | Drafts, uploads, ordering, preview, publication.               | Planned        |
| M09 — Reporting and Moderation              | Reporting, moderation decisions, restoration.                  | Planned        |
| M10 — MVP Stabilization                     | Complete applicable regression and integration review.         | Planned        |

The shared HTTP infrastructure was implemented, validated, and
integrated through frontend PR #9, merge commit `28a8fba`.

The independent backend security correction was integrated through
backend PR #41, establishing the session authentication baseline
`backend-mvp-v0.1.1`. Frontend session authentication was integrated
through PR #10, merge commit `492103f`, with 267 passing tests.

Backend PR #42 established `backend-mvp-v0.1.2` by resolving the
password encoder contract mismatch, with 522 passing backend tests.
Both earlier backend tags remain preserved.

Frontend registration was integrated through PR #11 at merge commit
`04a9398`, with 381 passing tests in 27 files and successful pre- and
post-merge CI. Backend PR #43 established explicit SameSite=Lax in
v0.1.3 with 524 passing tests. Backend PR #44 established the current
effective role contract in v0.1.4 with 530 passing tests.

The current frontend branch is:

```text
feature/protected-navigation
```

Its implementation and manual integration have been validated with
546 passing tests in 31 files. Remaining current branch responsibilities
are documentation closure, protected pull request integration, and
post-merge validation.

The remaining planned M03 frontend branch after protected navigation
integration is:

| Branch              | Primary Testing Responsibility                     |
| ------------------- | -------------------------------------------------- |
| `ci/e2e-foundation` | Isolated browser-based integration infrastructure. |

The existing Vitest infrastructure should be reused whenever sufficient.

Mocked HTTP tests, manual backend validation, and future automated E2E
execution must remain distinguishable.

Detailed milestone responsibilities remain in
[Frontend Roadmap](./ROADMAP.md).

### 13.6. Testing Infrastructure Boundaries

The current MVP does not require:

- Artificial 100% code coverage.
- A separate test file for every production source file.
- A fixed testing pyramid ratio.
- Artificial tests for unsupported configurations.
- Multiple competing test frameworks.
- Mandatory paid testing services.
- Comprehensive automated visual snapshot coverage.
- A mandatory external coverage platform.
- Persistent coverage artifacts.
- A permanent standalone component documentation application.
- An additional HTTP mocking library without demonstrated need.
- A global HTTP testing provider.
- A mandatory E2E status check before the infrastructure is established.
- An automated replacement for manual accessibility evaluation.

The Shared UI, HTTP Client, Session Authentication, User Registration
and Protected Navigation implementations demonstrate that the existing testing
infrastructure supports reusable native controls, contextual interface
states, shared HTTP contracts, runtime validation, pure form validation,
and complex session or page-local lifecycle coordination without
additional dependencies.

Additional quality gates should only become mandatory when corresponding
infrastructure is operational, reliable, and justified by actual
requirements.

### 13.7. Testing Strategy Maintenance

Testing infrastructure changes should document the implementation problem,
limitations of the existing approach, selected solution, dependency
and runtime implications, CI impact, repository protection implications,
maintenance cost, and expected quality benefit.

Validation records must distinguish:

- Implemented testing infrastructure.
- Implemented test scenarios.
- Successful focused local execution.
- Successful consolidated local execution.
- Coverage measurements.
- Manual browser observations.
- Actual backend integration.
- Identified defects and unimplemented corrections.
- Successful remote execution.
- Protected integration.
- Post-merge validation.
- Functional acceptance.

Individual execution times must remain associated with their actual
implementation reference and execution context.

Historical coverage measurements must remain distinguishable from
current results.

A new successful local execution must not retroactively establish
unrecorded browser or remote validation outcomes.

Manual checklists define validation responsibilities rather than
automatically completed scenarios.

Temporary validation infrastructure must remain distinguishable
from permanent application capabilities.

Sensitive integration data must not be retained in documentation.

Documentation should preserve significant implementation evidence
without creating unnecessary repetitive administrative work.

The objective is not to maximize test quantity, coverage percentages,
or validation tools.

The objective is to provide meaningful confidence that Metopa remains
reliable, maintainable, accessible, secure, and functionally correct
throughout incremental development.
