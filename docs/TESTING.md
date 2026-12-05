# Frontend Testing Strategy

## 1. Purpose

This document defines the testing strategy, quality standards, automated validation workflow, continuous integration requirements, and acceptance criteria for the Metopa frontend MVP.

The testing strategy prioritizes observable user behavior, reliable backend integration, maintainability, accessibility, and regression prevention.

Implemented testing capabilities, recorded validation results, and planned testing responsibilities must remain distinguishable throughout frontend development.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Frontend Roadmap](./ROADMAP.md).

## 2. Testing Objectives

The frontend testing strategy aims to:

- Verify functional requirements.
- Validate important user interactions.
- Prevent functional regressions.
- Verify frontend and backend integration behavior.
- Validate HTTP request and response handling.
- Verify authentication-related navigation.
- Preserve resource access boundaries.
- Validate reading and publication workflows.
- Support accessible interface development.
- Maintain reliable production builds.
- Support independent frontend evolution.
- Preserve reliable application navigation.
- Support incremental architectural development.

Automated tests should provide meaningful confidence in application behavior.

Test quantity and code coverage must not become isolated implementation objectives.

### 2.1. Current Testing Context

M01 — Technical Foundation was formally completed on December 3, 2026.

The milestone established:

- Automated component testing.
- Shared test initialization.
- Code coverage reporting.
- Integrated local validation.
- GitHub Actions continuous integration.
- Active main branch protection.
- Required frontend validation.
- Validated protected pull request integration.

Frontend development is currently progressing through M02 — Visual Foundation and Navigation.

The planned code implementation of `feature/application-shell` has been completed and locally validated.

The latest validated code reference is:

`343c68e`

The Application Shell extends the established testing infrastructure with:

- Application composition tests.
- Shared layout tests.
- Routing integration tests.
- Navigation behavior tests.
- Unknown route recovery tests.
- Document title assertions.
- Accessibility-related interaction tests.
- Programmatic focus assertions.

The current test suite contains five test files and 33 passing automated tests.

Documentation updates and protected pull request integration remain pending.

HTTP integration, authentication, feature-specific business behavior, and browser-based end-to-end testing remain planned.

## 3. Testing Principles

Frontend testing follows these principles:

- Test observable behavior rather than unnecessary implementation details.
- Prefer deterministic and independently executable tests.
- Introduce tests alongside functional changes.
- Keep tests understandable and maintainable.
- Cover successful and unsuccessful interaction scenarios.
- Avoid unnecessary mocking.
- Isolate tests from production data and infrastructure.
- Prevent tests from depending on execution order.
- Prefer meaningful assertions over superficial assertions.
- Maintain a practical balance between testing cost and confidence.
- Preserve meaningful regression coverage.
- Distinguish automated validation from manual verification.
- Keep validation claims aligned with actual execution evidence.

Tests should evolve with the application.

Unnecessary test abstractions should not be introduced before repeated testing responsibilities justify them.

A passing test suite does not independently establish that every functional, visual, accessibility, or security requirement has been satisfied.

## 4. Testing Technology Stack

### 4.1. Established Tools

| Technology                 | Version | Responsibility                     |
| -------------------------- | ------- | ---------------------------------- |
| Vitest                     | 5.1.2   | Automated test runner.             |
| React Testing Library      | 16.3.3  | React component testing.           |
| Testing Library DOM        | 10.4.2  | DOM queries and testing utilities. |
| Testing Library jest-dom   | 8.0.0   | DOM-specific assertions.           |
| Testing Library user-event | 14.6.13 | User interaction simulation.       |
| jsdom                      | 31.0.1  | DOM testing environment.           |
| Coverage V8                | 5.1.2   | Source code coverage measurement.  |
| React Router               | 8.5.3   | Routing integration testing.       |

These versions represent the established frontend testing baseline.

The authoritative dependency declarations and resolutions are maintained in `package.json` and `package-lock.json`.

React Router was introduced as a production dependency during Application Shell development.

Its `MemoryRouter` capability is used to support controlled routing integration tests.

No additional development dependency was required.

GitHub Actions provides the established continuous integration infrastructure.

The initial `Frontend CI` workflow was successfully validated through Pull Request #4 and subsequently integrated into `main`.

Continuous integration execution on `main` has also been successfully validated.

The active GitHub repository ruleset named `Protect main` requires the `Frontend Validation` status check before pull request integration into the protected branch.

The first practical protected pull request integration was successfully completed through `docs/technical-foundation-completion`.

The workflow executes automated validation, while the repository ruleset enforces the configured integration requirements.

Repository protection does not require additional testing dependencies.

### 4.2. Planned Tools

| Technology                            | Responsibility                                  | Status   |
| ------------------------------------- | ----------------------------------------------- | -------- |
| Playwright                            | Real browser end-to-end testing.                | Planned  |
| Automated accessibility testing tools | Additional accessibility checks when justified. | Optional |
| Mock Service Worker                   | Request interception when justified.            | Optional |
| Visual regression tooling             | Automated visual comparison when justified.     | Optional |

Additional testing tools must be introduced only when actual requirements justify their use.

An external paid testing service is not required for the initial MVP.

### 4.3. Application Shell Tooling Stability

The Application Shell implementation preserves the existing:

- Vitest configuration.
- Testing Library configuration.
- Shared test initialization.
- jsdom environment.
- V8 coverage configuration.
- ESLint configuration.
- TypeScript configuration.
- npm validation scripts.
- GitHub Actions workflow.

The increased test coverage results from additional tested application behavior rather than changes to coverage exclusions or measurement configuration.

## 5. Testing Levels

The frontend uses four complementary testing levels.

Routing integration testing is currently implemented within the component testing infrastructure.

### 5.1. Unit Testing

Unit tests validate independently testable logic.

Potential unit testing responsibilities include:

- Reader navigation calculations.
- Page ordering.
- Reading position transformations.
- Search parameter construction.
- Pagination calculations.
- Form validation.
- HTTP request construction.
- Error normalization.
- Theme preference resolution.
- Resource state presentation decisions.

Unit tests should remain independent of React rendering when the tested behavior does not require React.

Pure functions should be preferred when they improve clarity and testability.

Unit tests must not depend on a running backend.

### 5.2. Component Testing

Component tests validate React components through their observable interface behavior.

React Testing Library provides the established component testing infrastructure.

Component tests should verify relevant:

- Semantic rendering.
- Accessible headings and labels.
- User interactions.
- Form input behavior.
- Validation feedback.
- Loading states.
- Empty states.
- Error states.
- Conditional actions.
- Confirmation and cancellation behavior.
- Navigation interactions.
- Document state changes.
- Keyboard focus behavior.

Component tests should not depend on a running backend.

Network interactions should be controlled through appropriate test doubles when required.

#### 5.2.1. Routing Integration Testing

Routing integration tests validate the relationship between route configuration, shared layouts, rendered content, and navigation behavior.

The Application Shell uses React Router's `MemoryRouter` to establish controlled routing contexts.

The current routing integration tests verify:

- Initial route resolution.
- Static and dynamic route matching.
- Correct shared layout selection.
- Rendering of matched child routes.
- Shared navigation.
- Contextual management navigation.
- Unknown route handling.
- Document title synchronization.
- Navigation between layouts.
- Keyboard activation of skip links.
- Focus transfer during pathname navigation.
- Focus preservation during search parameter changes.

These tests exercise actual application routing components rather than replacing the router with mocked navigation functions.

Routing integration tests do not require a running backend.

They do not establish complete browser history, production hosting, or backend integration behavior.

### 5.3. HTTP Integration Testing

HTTP integration tests validate the interaction between frontend API operations and shared HTTP infrastructure.

Initial responsibilities include:

- HTTP methods.
- Endpoint paths.
- Query parameters.
- Request headers.
- Request bodies.
- Credential behavior.
- CSRF information.
- Response parsing.
- HTTP error handling.
- Request cancellation.
- Mutation reconciliation.

The initial strategy uses controlled Fetch responses.

These tests do not establish that the real backend implements the expected contract.

Real backend compatibility must also be validated through appropriate integration execution.

HTTP integration tests remain planned for M03 and subsequent functional milestones.

### 5.4. End-to-End Testing

End-to-end tests validate important user journeys through a real browser.

Playwright is the selected E2E testing tool.

The planned E2E environment uses:

- The actual frontend application.
- The actual Metopa backend.
- An isolated PostgreSQL test database.
- Isolated backend file storage.
- Controlled test accounts and resources.
- Reproducible environment configuration.

E2E tests should prioritize critical workflows rather than duplicate every unit and component test.

Playwright has not yet been installed.

Browser-based E2E infrastructure remains planned for M03 — HTTP and Authentication.

## 6. Testing Strategy Distribution

```mermaid
flowchart TD
    Unit["Unit Tests"]
    Component["Component Tests"]
    Routing["Routing Integration Tests"]
    HTTP["HTTP Integration Tests"]
    E2E["End-to-End Tests"]
    Quality["Frontend Quality Confidence"]

    Unit --> Quality
    Component --> Quality
    Routing --> Quality
    HTTP --> Quality
    E2E --> Quality
```

The testing responsibilities complement one another.

Unit tests provide focused validation of individual logic.

Component tests establish confidence in user-facing behavior.

Routing integration tests establish confidence in route composition, layout selection, and navigation behavior.

HTTP integration tests establish confidence in request construction and response interpretation.

End-to-end tests establish confidence in complete workflows and real application integration.

Routing integration is an established specialization of the current component testing infrastructure rather than a separate testing framework.

No fixed testing ratio is required.

The appropriate distribution depends on the complexity, risk, and behavior of the implemented functionality.

The project should not introduce additional tests merely to satisfy an arbitrary testing pyramid distribution.

## 7. Test Organization

### 7.1. Colocated Tests

Unit, component, and routing integration tests should remain close to their corresponding source files.

The current Application Shell follows this organization:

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

The SkipLink component is exercised through routing integration tests.

A dedicated test file is not mandatory for every production source file when its observable behavior is appropriately covered by a higher-level test.

An illustrative future feature organization is:

```text
src/
└── features/
    └── discovery/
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

Colocation helps maintain clear relationships between implementation and testing responsibilities.

Tests must respect frontend feature boundaries.

### 7.2. Test Naming

The preferred test file naming conventions are:

- `*.test.ts`
- `*.test.tsx`

The configured test discovery also supports:

- `*.spec.ts`
- `*.spec.tsx`

Test descriptions should use English.

Names should describe expected behavior.

Examples:

```text
renders the Metopa heading
renders the shared header and management navigation
preserves focus when only the search parameters change
displays an empty state when no works are available
prevents duplicate publication submissions
preserves public reading when progress persistence fails
```

Test descriptions should remain understandable when presented in terminal output or continuous integration reports.

### 7.3. Shared Test Infrastructure

Shared test initialization is maintained in:

`src/test/setup.ts`

Its current responsibilities include:

- Registering DOM-specific assertions.
- Cleaning up rendered components after each test.

Additional shared testing utilities may be introduced when repeated test setup requirements justify them.

Feature-specific test fixtures should remain within their corresponding feature whenever practical.

The Application Shell currently uses small local rendering helpers in layout and routing tests.

A centralized rendering abstraction has not been introduced.

### 7.4. Planned E2E Organization

Browser-based tests will remain separate from colocated unit and component tests.

An illustrative future organization is:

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

The exact organization will be established when Playwright is introduced.

Directories must not be created before their corresponding responsibilities exist.

### 7.5. Current Test Distribution

The Application Shell test suite consists of:

| Test File                   | Responsibility                          | Tests |
| --------------------------- | --------------------------------------- | ----: |
| `App.test.tsx`              | Application composition and rendering.  |     2 |
| `MainLayout.test.tsx`       | General layout and navigation.          |     4 |
| `ReaderLayout.test.tsx`     | Reading and preview layout behavior.    |     2 |
| `ManagementLayout.test.tsx` | Contextual management layout behavior.  |     4 |
| `AppRouter.test.tsx`        | Routing, navigation, and accessibility. |    21 |
| **Total**                   |                                         |    33 |

The original application tests established during M01 remain preserved.

They have been relocated from `src/App.test.tsx` to `src/app/App.test.tsx` as part of application composition restructuring.

All 33 tests passed in the recorded local Application Shell validation.

## 8. Current Vitest Configuration

Vitest shares the existing Vite configuration.

The configuration is maintained in:

`vite.config.ts`

The established configuration is:

```ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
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

This configuration reflects the established Technical Foundation baseline.

It has been preserved throughout Application Shell development.

It may evolve as actual testing requirements grow.

### 8.1. Explicit Test Imports

Vitest global test functions are disabled.

Test files explicitly import the functions required by their implementation.

Example:

```ts
import { describe, expect, it } from 'vitest'
```

Explicit imports preserve clear dependencies and avoid relying on implicit global functions.

### 8.2. DOM Environment

The initial test environment uses jsdom.

jsdom provides DOM functionality without launching a real browser.

It is suitable for many unit, component, and routing integration testing scenarios.

It does not reproduce every browser behavior, layout calculation, visual rendering characteristic, or complete network integration condition.

Real browser behavior requires appropriate additional validation.

### 8.3. Shared Setup

The established shared test setup is:

```ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
```

The setup provides DOM-specific assertions and explicit component cleanup.

Additional global setup should remain limited to genuinely shared testing responsibilities.

### 8.4. Routing Test Context

The production application composition uses `BrowserRouter`.

Focused layout and routing integration tests use `MemoryRouter`.

This distinction allows routing tests to establish a controlled initial location without depending on the actual browser location.

Example:

```tsx
function renderRouter(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
  )
}
```

Tests rendering `AppRouter` directly must provide a router context.

Tests rendering `App` must not unnecessarily introduce a second router because the application already establishes its own `BrowserRouter`.

The routing integration tests exercise actual application route configuration.

### 8.5. Test Environment Performance

Vitest reported jsdom environment initialization diagnostics during Application Shell validation.

The diagnostics suggested potential alternatives involving worker pool configuration or reduced test isolation.

These messages did not represent failed tests.

The current Vitest execution and isolation configuration remains unchanged.

The recorded results do not demonstrate a need to introduce alternative worker pools or disable isolation.

Future optimization should be justified by reproducible evidence.

Reliable test isolation must remain a priority.

## 9. Component Testing Conventions

### 9.1. Semantic Queries

Component tests should prefer queries that represent how users and assistive technologies identify interface elements.

Preferred queries include:

- `getByRole`
- `getByLabelText`
- `getByText`
- `findByRole`
- `queryByRole`

The appropriate query depends on the tested interaction and expected state.

Test-specific identifiers should be used only when semantic queries are insufficient or inappropriate.

### 9.2. User Interaction Simulation

Testing Library user-event should be preferred for meaningful user interactions.

Relevant interactions include:

- Clicking navigation links.
- Entering form values.
- Submitting forms.
- Selecting options.
- Activating confirmation controls.
- Navigating through keyboard focus.
- Activating links and controls through the keyboard.

Asynchronous interaction methods must be awaited where appropriate.

Tests should assert the resulting observable behavior rather than only verify that an event handler was invoked.

### 9.3. Asynchronous Assertions

Use asynchronous queries and appropriate waiting utilities when behavior requires asynchronous state transitions.

Avoid unnecessary fixed delays.

Tests should wait for meaningful application state rather than arbitrary time intervals.

Expected immediate behavior may use synchronous assertions when appropriate.

### 9.4. Assertion Strategy

Assertions should verify meaningful behavior.

Examples include:

- Expected content becomes available.
- A loading state is removed.
- A navigation destination is reached.
- A disabled action remains unavailable.
- An error message is displayed.
- A consequential operation requires confirmation.
- The current document title is updated.
- Keyboard focus is transferred to the expected element.

Implementation-specific assertions should remain limited to cases where the tested attribute or class represents an explicit component contract.

CSS class assertions do not establish visual correctness.

### 9.5. Example Component Test

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the Metopa heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Metopa',
      }),
    ).toBeInTheDocument()
  })
})
```

This example illustrates behavior-oriented testing through semantic DOM queries.

### 9.6. Scoped Queries

Testing Library's `within` utility may be used to constrain assertions to a meaningful semantic region.

Example:

```tsx
const main = screen.getByRole('main')

expect(
  within(main).getByRole('heading', {
    level: 1,
    name: 'Minha biblioteca',
  }),
).toBeInTheDocument()
```

Scoped queries improve assertion precision when similar content may exist in different application regions.

They also help verify that route-specific content is rendered inside its intended layout.

### 9.7. Parameterized Tests

Parameterized tests should be used when multiple scenarios share equivalent structural expectations.

The Application Shell uses parameterized tests for:

- Main Layout routes.
- Reader Layout routes.
- Management Layout routes.
- Unknown routes.
- Keyboard-accessible skip links.

Example:

```tsx
it.each([
  ['/', 'Metopa'],
  ['/login', 'Entrar'],
  ['/register', 'Cadastro'],
])('renders %s within the main layout', (path, heading) => {
  renderRouter(path)

  expect(
    within(screen.getByRole('main')).getByRole('heading', {
      level: 1,
      name: heading,
    }),
  ).toBeInTheDocument()
})
```

Parameterized tests should not combine unrelated scenarios merely to reduce test file length.

### 9.8. Testing Navigation Semantics

Navigation tests should distinguish between:

- Current-page identification.
- Active-section identification.
- Actual navigation destinations.
- Authorization.

The current Application Shell uses `aria-current="page"` to identify the current linked page.

The Management Layout separately identifies the active Studio section on descendant routes.

A nested Studio route must not incorrectly mark the Studio landing page as the current page.

The corresponding layout test verifies the active section class and the absence of an inappropriate `aria-current` attribute.

This class assertion verifies an explicit styling contract.

Actual visual highlighting remains a browser validation responsibility.

### 9.9. Testing Document Titles

Route integration tests should verify the expected document title.

The current title conventions are:

- Home: `Metopa`.
- Other pages: `Page title | Metopa`.

The current test suite verifies document titles for all thirteen planned route patterns and representative unknown routes.

Navigation tests also verify that the title changes when the application moves between layouts.

Future functional pages may establish resource-specific document titles.

Tests must evolve accordingly.

### 9.10. Testing Navigation Focus

The current Application Shell transfers focus to the main content region when the pathname changes.

The corresponding tests verify:

```tsx
expect(screen.getByRole('main')).toHaveFocus()
```

The tests also verify that:

- Initial rendering does not automatically focus the main content.
- Keyboard activation of the skip link focuses the main content.
- Navigation between Main and Management layouts transfers focus.
- Unknown route recovery transfers focus.
- Search parameter changes preserve the currently focused element.

The main content target is identified through the shared `main-content` identifier and `tabIndex={-1}`.

### 9.11. Testing Search Parameter Navigation

The current routing integration test uses a small test-only component to observe the router's search parameters.

Conceptually:

```tsx
function SearchParametersProbe() {
  const { search } = useLocation()

  return <output aria-label="Current search parameters">{search}</output>
}
```

This approach observes the location managed by `MemoryRouter`.

The test verifies the initial search parameters, performs a navigation interaction, and confirms that the search parameters have changed.

Only after confirming the navigation outcome does it verify that the initiating element retains focus.

This avoids a false-positive test that could pass simply because navigation did not occur.

The helper remains local to the routing integration test file.

It does not introduce production application behavior.

## 10. Test Isolation

Tests should remain independent.

### 10.1. Component Isolation

Rendered components must be cleaned up between tests.

Tests must not rely on DOM content created by a previous test.

The established shared setup explicitly invokes Testing Library cleanup after each test.

### 10.2. Mock Isolation

Mocks and test doubles must be restored or reset when appropriate.

A mock configured for one scenario must not unexpectedly affect another scenario.

### 10.3. Browser Storage Isolation

Tests that use local storage or other browser storage must establish and restore the relevant test state.

Authentication credentials and session identifiers must not be stored through test-specific shortcuts that contradict production behavior.

Theme preference tests will need to isolate persisted preference state.

### 10.4. Time and Randomness

Tests should control time and random behavior when those values affect expected results.

Uncontrolled time-dependent assertions should be avoided.

### 10.5. Test Execution Order

Tests must not depend on an implicit execution order.

A test should remain valid when executed individually or as part of the complete test suite.

### 10.6. Router Isolation

Focused routing tests should establish their own router context and initial location.

Tests must not rely on a location produced by a previous test.

`MemoryRouter` provides the current mechanism for isolated routing scenarios.

Browser history behavior must be evaluated separately when real browser tests are introduced.

### 10.7. Document State Isolation

Some application behaviors intentionally modify browser document state.

Examples include:

- `document.title`.
- Focused elements.
- Future theme-related document attributes.

Tests should establish or restore the relevant document state when their assertions depend on it.

The current route components explicitly establish their corresponding document title when rendered.

The current shared setup does not independently reset every document property after each test.

Additional cleanup should be introduced when a concrete isolation requirement emerges.

### 10.8. Test Environment Isolation Policy

The existing Vitest isolation behavior remains enabled through the established configuration.

Application Shell validation reported the cost of initializing jsdom environments.

No configuration changes were introduced solely to reduce that cost.

Disabling test isolation may introduce unintended state sharing between test files.

Alternative worker configurations should be evaluated separately if the growing test suite demonstrates a meaningful performance problem.

Performance improvements must preserve deterministic and independent test execution.

## 11. Test Data and Mocking

### 11.1. Test Data

Test data should be:

- Explicit.
- Deterministic where appropriate.
- Representative of valid backend contracts.
- Independent from production data.
- Limited to the information required by the scenario.

Test fixtures must not contain real user credentials or sensitive personal information.

The current routing integration tests use illustrative identifiers such as `example-work` and `example-installment`.

These identifiers establish route matching scenarios.

They do not represent actual backend resources.

Future feature integration tests must use identifiers and response structures consistent with verified backend contracts.

### 11.2. Backend Response Fixtures

Mocked backend responses should reflect verified API contracts.

Fixtures must not invent unsupported fields or hide known backend limitations.

When backend contracts change, relevant fixtures and tests must be reviewed.

### 11.3. Fetch Mocking

The initial HTTP integration tests may mock the native Fetch API using Vitest.

Mocked scenarios should verify both request construction and response interpretation.

The implementation should avoid mocking the entire API feature when the behavior under test is its HTTP communication.

### 11.4. Request Interception Libraries

Mock Service Worker or an equivalent request interception library may be introduced if testing complexity justifies it.

An additional request interception dependency is not required by the initial testing foundation.

### 11.5. Mocking Boundaries

Mocks should be introduced at appropriate external boundaries.

Excessive mocking of internal application components can reduce confidence in actual application behavior.

The current Application Shell uses actual routing and layout components rather than mocked navigation implementations.

## 12. HTTP Client Test Strategy

The shared HTTP client is a critical cross-cutting responsibility.

Its implementation remains planned for M03.

The corresponding tests should cover the following scenarios.

### 12.1. Successful Responses

- Parse a successful JSON response.
- Handle a successful empty response.
- Preserve relevant HTTP response information.
- Support appropriate non-JSON responses.
- Avoid attempting to parse an empty `204 No Content` response as JSON.

### 12.2. Request Construction

- Construct the correct relative API path.
- Use the expected HTTP method.
- Encode query parameters correctly.
- Serialize JSON request bodies.
- Construct form-encoded requests where required.
- Construct multipart requests.
- Preserve session-compatible credential behavior.
- Apply appropriate request headers.
- Allow the browser to construct multipart boundaries.

### 12.3. Error Responses

- Handle HTTP 400 responses.
- Handle HTTP 401 responses.
- Handle HTTP 403 responses.
- Handle HTTP 404 responses.
- Handle HTTP 409 responses.
- Handle unexpected server errors.
- Handle structured Problem Details responses.
- Handle empty or malformed error bodies.
- Handle network failures.

### 12.4. Request Cancellation

- Forward `AbortSignal` where appropriate.
- Distinguish cancelled requests from ordinary failures.
- Prevent stale responses from overwriting newer state.

### 12.5. CSRF Handling

- Include the backend-provided CSRF header.
- Avoid attaching stale authentication-related information.
- Refresh CSRF information when required.
- Distinguish authorization failures from known CSRF failures.
- Prevent unconditional mutation retries following HTTP 403.
- Preserve the backend authentication-related CSRF lifecycle.

### 12.6. Mutation Safety

- Prevent uncontrolled duplicate submissions.
- Handle ambiguous mutation completion.
- Reconcile authoritative backend state where appropriate.
- Avoid reporting success before confirmation.
- Avoid automatically repeating mutations without appropriate justification.

The exact assertions must follow the verified backend contract.

See the [API Integration](./API_INTEGRATION.md) document.

## 13. Authentication and Session Testing

Authentication tests should cover the complete frontend session lifecycle.

The current Application Shell only establishes the corresponding route representations.

Authentication tests remain planned.

### 13.1. Account Registration

- Render required registration fields.
- Validate required input.
- Submit the expected registration representation.
- Handle successful registration.
- Handle duplicate or invalid account information.
- Handle backend and network failures.

Successful registration must not automatically establish an authenticated session unless confirmed by the backend.

### 13.2. Login

- Render username and password fields.
- Submit form-encoded credentials.
- Obtain required CSRF information.
- Handle successful authentication.
- Retrieve authenticated identity.
- Handle invalid credentials.
- Handle unexpected authentication failures.
- Prevent duplicate submissions.

### 13.3. Session Initialization

The session infrastructure must distinguish:

- Checking.
- Authenticated.
- Unauthenticated.
- Error.

Tests should verify that an unexpected network failure does not automatically become an unauthenticated state.

Protected content must not be prematurely rendered during session initialization.

Public discovery and reading should remain accessible where authentication is not required.

### 13.4. Logout

- Submit the backend logout operation.
- Clear confirmed authenticated identity.
- Invalidate relevant session-dependent state.
- Prevent continued access to protected interfaces.
- Handle unsuccessful or ambiguous logout operations.

### 13.5. Session Expiration

- Recognize relevant authentication failures.
- Update the session representation.
- Request renewed authentication when necessary.
- Preserve access to public discovery and reading.
- Avoid automatically replaying previous mutations.

### 13.6. Protected Navigation

- Allow anonymous public navigation.
- Redirect unauthenticated users from protected routes.
- Preserve appropriate internal return destinations.
- Reject unsafe external return destinations.
- Prevent unauthorized administrative navigation.
- Display appropriate access-related feedback.

Frontend route tests do not replace backend authorization testing.

### 13.7. Current Application Shell Boundary

The current routing integration tests verify that authentication, personal library, Studio, and administrative route placeholders render within their intended layouts.

They do not verify:

- Successful registration.
- Successful authentication.
- Session persistence.
- Session expiration.
- Administrative authorization.
- Creator ownership.
- Protected backend access.

These responsibilities remain assigned to their corresponding implementation milestones.

## 14. Public Discovery Testing

Discovery tests should cover:

- Initial paginated work retrieval.
- Work summary rendering.
- Title search.
- Genre filtering.
- Combined title search and genre filtering.
- Pagination navigation.
- Pagination reset after search changes.
- URL-based search state.
- Empty result collections.
- Missing cover presentation.
- Backend request failure.
- Request cancellation.
- Prevention of stale result replacement.
- Navigation to public work details.

Public work details tests should cover:

- Work metadata.
- Genres.
- Reading configuration.
- Published installment collection.
- Available reading actions.
- Unavailable work handling.
- Contextual authenticated actions.

Public discovery and work details must remain accessible without authentication.

The frontend must not independently replace backend search and filtering behavior using incomplete local collections.

The current Application Shell establishes the home and public work details route representations.

It also establishes focus preservation during search parameter changes.

Actual discovery requests, search state, filtering, pagination, and work details functionality remain planned for M04.

## 15. Reader Testing

The reader requires dedicated testing because it represents a central Metopa capability.

### 15.1. Reader Navigation Logic

Unit tests should cover:

- Valid page positions.
- First page behavior.
- Last page behavior.
- Previous and next page calculations.
- Configured reading direction.
- Empty or unavailable page collections.
- Adjacent installment availability.

Navigation logic must not assume that installment numbers are consecutive.

### 15.2. Paged Reader

Component tests should cover:

- Active page presentation.
- Page navigation controls.
- Current reading position.
- Configured reading direction.
- Unavailable navigation actions.
- Image loading and failure feedback.

### 15.3. Continuous Reader

Tests should cover:

- Ordered page presentation.
- Relevant current position changes.
- Appropriate content loading behavior.
- Image failure feedback.
- Reader navigation.

Browser-specific scrolling and intersection behavior require real browser validation.

### 15.4. Public Reading

Public reader tests should verify:

- Published installment retrieval.
- Public page content access.
- Work and installment relationship consistency.
- Reading without authentication.
- Navigation between available installments.
- Contextual unavailable-content behavior.

### 15.5. Creator Preview

Preview tests should verify:

- Use of owner-restricted resource operations.
- Correct reader presentation configuration.
- Clear preview context.
- Return navigation to the installment editor.
- No personal reading progress mutations.

Reusing reader presentation must not accidentally reuse public reading persistence behavior in creator previews.

### 15.6. Established Reader Layout Tests

The Application Shell establishes two dedicated Reader Layout tests.

These tests verify that the layout renders matched content in its primary semantic content region for reading and preview contexts.

Routing integration tests additionally verify the two planned reader route patterns.

The current Reader Layout tests confirm the structural absence of general application and management navigation.

They do not validate:

- Artwork retrieval.
- Image presentation.
- Reader navigation controls.
- Reading direction.
- Presentation modes.
- Current reading position.
- Reading progress persistence.
- Preview authorization.

Functional reader testing remains assigned to M05, M06, and M08.

## 16. Personal Library Testing

Library tests should cover:

- Authenticated library retrieval.
- Empty library presentation.
- Saved work rendering.
- Library membership determination.
- Successful work addition.
- Duplicate addition conflict handling.
- Successful work removal.
- Failed library mutations.
- Unavailable saved works.
- Session expiration.
- State reconciliation after mutations.

Tests must verify that library membership remains independent of reading progress.

Removing a work from the personal library must not independently remove its reading progress.

The current `/library` route renders a temporary representation.

Functional library testing remains planned for M06.

## 17. Reading Progress Testing

Reading progress tests should cover:

- Retrieval of existing progress.
- Missing progress represented by the documented response.
- Saving a meaningful reading position.
- Updating an existing position.
- Avoiding duplicate writes for the same position.
- Coordinating concurrent position changes.
- Retaining the latest pending position.
- Handling failed progress updates.
- Handling session changes.
- Resuming from a valid recorded page.
- Handling an unavailable recorded page or installment.

The progress coordination mechanism should be tested independently where practical.

Tests should verify that:

- Public reading does not require progress persistence.
- Library membership is not a prerequisite.
- Progress is not recorded for unauthenticated users.
- Progress is not recorded during creator preview.
- Older progress requests cannot overwrite newer confirmed reading positions through uncontrolled concurrent mutations.

A progress persistence failure should not unnecessarily interrupt public reading.

Reading progress tests remain planned for M06.

## 18. Creator Studio Testing

### 18.1. Owned Work Collection

Tests should cover:

- Authenticated Studio access.
- Owned work retrieval.
- Empty owned work collection.
- Work navigation.
- Available publication and visibility information.
- Backend request failure.

### 18.2. Work Creation and Editing

Tests should cover:

- Required work metadata.
- Supported work types.
- Supported genres.
- Reading direction.
- Presentation mode.
- Frontend validation.
- Successful creation.
- Successful metadata updates.
- Backend validation failures.
- Navigation after confirmed operations.

Create and edit contexts should be tested independently even when they reuse form components.

### 18.3. Cover Management

Tests should cover:

- File selection.
- Appropriate file validation.
- Multipart request construction.
- Cover upload.
- Cover replacement.
- Cover removal.
- Confirmation and cancellation.
- Failed uploads.
- Updated cover state.
- Local object URL cleanup when applicable.

### 18.4. Work Deletion

Tests should cover:

- Deletion of an eligible owned work.
- Explicit user confirmation.
- Cancellation without mutation.
- Ineligibility when installments exist.
- Backend deletion conflict.
- State refresh following rejected deletion.
- Navigation following successful deletion.

The frontend must not attempt cascading installment or page deletion.

### 18.5. Established Management Layout Tests

The Application Shell establishes four dedicated Management Layout tests.

These tests cover:

- Shared header and contextual management navigation.
- Rendering of matched child content.
- Active Studio section identification on descendant routes.
- Return navigation to the public application.

Routing integration tests additionally verify the Studio route patterns.

These tests establish structural navigation behavior.

They do not establish authenticated access, resource ownership, work management functionality, or backend integration.

Functional Creator Studio testing remains planned for M07 and M08.

## 19. Installment and Publication Testing

### 19.1. Installment Creation

- Render required installment metadata fields.
- Validate supported values.
- Submit installment creation.
- Handle duplicate or invalid metadata.
- Navigate to the editor after confirmed creation.

### 19.2. Draft Management

- Retrieve an owned draft.
- Edit eligible metadata.
- Preserve existing page information.
- Handle unsuccessful mutations.
- Delete an eligible draft after confirmation.
- Prevent inappropriate published content actions.

### 19.3. Page Uploads

- Select page files.
- Construct the correct multipart request.
- Associate each upload with its page number.
- Coordinate sequential uploads.
- Display file-level upload status.
- Preserve confirmed successful uploads.
- Handle partial upload failures.
- Prevent duplication during retries.

### 19.4. Page Organization

- Render the authoritative page order.
- Move a selected page.
- Support accessible reordering controls.
- Submit the complete ordered identifier collection.
- Prevent duplicate identifiers.
- Handle rejected reordering.
- Refresh authoritative page order.

Drag-and-drop must not be the only available reordering mechanism.

### 19.5. Page Removal

- Identify the selected page.
- Present confirmation.
- Cancel without mutation.
- Remove an eligible page.
- Handle unsuccessful removal.
- Refresh the page collection.

### 19.6. Creator Preview

- Retrieve owner-restricted content.
- Render available pages using the configured presentation mode.
- Respect the configured reading direction.
- Provide an appropriate preview context.
- Return to the installment editor.
- Avoid reading progress persistence.

### 19.7. Publication

- Represent available publication actions.
- Request explicit confirmation.
- Prevent duplicate publication submissions.
- Handle successful publication.
- Handle backend publication validation failures.
- Refresh the resulting installment state.
- Verify relevant public availability.
- Respect published content modification restrictions.

Publication tests must not assume that every published installment is publicly accessible regardless of work visibility or moderation state.

The backend remains authoritative for public availability.

Functional installment and publication tests remain planned for M08.

## 20. Moderation Testing

### 20.1. Work Reporting

Tests should cover:

- Authenticated reporting requirements.
- Supported report reasons.
- Required report information.
- Input validation.
- Successful report submission.
- Rejected report submission.
- Appropriate operation feedback.
- Prevention of uncontrolled duplicate submissions.

Submitting a report must not independently restrict a work.

### 20.2. Administrative Report Collection

Tests should cover:

- Administrative authorization requirements.
- Report collection retrieval.
- Pagination.
- Status filtering.
- Empty report collections.
- Contextual report details.
- Request failure.

### 20.3. Review Initiation

Tests should cover:

- Eligible report review action.
- Required input validation.
- Successful review initiation.
- Updated report state.
- Rejected state transitions.

### 20.4. Report Resolution

Tests should cover:

- Resolution without work restriction.
- Resolution with work restriction.
- Confirmation of consequential restriction.
- Cancellation without mutation.
- Backend validation failures.
- Report state reconciliation.

### 20.5. Work Restoration

Tests should cover:

- Eligible restoration action.
- Explicit confirmation.
- Successful restoration.
- Rejected restoration.
- Updated report and work information.

Restoration must not overwrite the original report resolution decision.

### 20.6. Administrative Access Boundaries

Tests should verify that ordinary authenticated users cannot access administrative functionality through normal frontend navigation.

Real backend integration tests must independently verify that unauthorized administrative requests are rejected.

Hidden controls are not a security boundary.

### 20.7. Current Moderation Route Boundary

The Application Shell routing integration tests verify that `/admin/moderation` renders within the Management Layout using the moderation presentation context.

The corresponding navigation must not expose unrelated Studio navigation.

This structural test does not establish administrative authorization.

The current route renders a temporary placeholder without retrieving administrative backend data.

Functional moderation testing remains planned for M09.

## 21. Cross-Cutting Interface Testing

Relevant feature tests should cover:

| Interface State         | Expected Validation                                          |
| ----------------------- | ------------------------------------------------------------ |
| Loading                 | Pending operations provide appropriate feedback.             |
| Success                 | Confirmed operations display accurate results.               |
| Empty                   | Empty collections provide meaningful contextual information. |
| Validation error        | Invalid input is identified accessibly.                      |
| Request error           | Failures provide appropriate feedback.                       |
| Unavailable             | Inaccessible resources are handled appropriately.            |
| Authentication required | Protected interactions require authentication.               |
| Access denied           | Unauthorized access does not expose protected data.          |
| Confirmation            | Consequential operations require explicit user intent.       |
| Cancellation            | Cancelled confirmations do not execute mutations.            |

Cross-cutting behavior should be tested in representative interaction contexts.

Every shared component does not need to be retested exhaustively within every feature.

### 21.1. Unknown Route Handling

The current Application Shell establishes a client-side unknown route fallback.

The implemented tests cover:

- An unknown general application route.
- An unknown route under the Studio URL prefix.
- Rendering within the Main Layout.
- An understandable page heading.
- A recovery link to the home route.
- The expected document title.
- Keyboard activation of recovery navigation.
- Focus transfer after returning to the home route.

The unknown route fallback must remain distinguishable from:

- Missing backend resources.
- Restricted content.
- Unpublished content.
- Failed HTTP requests.
- Unauthorized resource access.
- Unexpected rendering errors.

These resource-specific and application failure states require their own contextual tests when implemented.

## 22. Design System Testing

Shared interface components should include appropriate automated tests.

Potential responsibilities include:

- Button behavior.
- Accessible input labels.
- Disabled and loading states.
- Dialog behavior.
- Confirmation and cancellation.
- Error message presentation.
- Empty state presentation.
- Pagination controls.
- Theme preference behavior.

Shared component tests should verify meaningful behavior rather than visual implementation details.

CSS class names alone do not establish that a component is visually correct.

Visual consistency requires browser-based or manual validation.

### 22.1. Established Structural Foundations

The Application Shell establishes:

- Semantic layout regions.
- General and contextual navigation.
- Component-scoped styling.
- Initial responsive structure.
- Keyboard-accessible skip links.
- Navigation focus behavior.
- Current-page navigation semantics.

The current tests verify selected structural and interaction behavior associated with these foundations.

The definitive visual values remain provisional.

### 22.2. Planned Design Tokens Testing

The `feature/design-tokens` development branch should introduce relevant tests for the selected theme implementation.

Expected scenarios include:

- Default theme resolution.
- System theme preference handling.
- Explicit light theme selection.
- Explicit dark theme selection.
- Return to system preference.
- Persistence of non-sensitive theme preferences.
- Restoration of previously selected preferences.
- Appropriate handling of invalid persisted values.
- Theme-related document state updates.
- Reaction to system preference changes when applicable.

The exact test cases must follow the implemented theme architecture.

Visual contrast and theme presentation require browser-based or manual evaluation.

### 22.3. Planned Shared UI Testing

The `feature/shared-ui` development branch should introduce tests alongside the implemented shared components.

Tests should verify:

- Accessible element semantics.
- Component properties and meaningful states.
- User interaction behavior.
- Disabled and loading behavior when applicable.
- Appropriate keyboard behavior.
- Confirmation and cancellation behavior.
- Relevant focus handling.

The exact initial shared component inventory must remain proportional to actual project requirements.

## 23. Accessibility Testing

The frontend targets WCAG 2.2 Level AA.

Accessibility validation should combine automated and manual evaluation.

### 23.1. Automated Accessibility-Oriented Tests

Component tests should verify relevant:

- Semantic elements.
- Accessible names.
- Heading structure.
- Form labels.
- Keyboard interactions.
- Dialog semantics.
- Validation feedback.
- Accessible operation states.
- Current-page navigation semantics.
- Focus behavior.

### 23.2. Manual Accessibility Review

Manual review should include:

- Keyboard-only navigation.
- Visible focus indicators.
- Logical focus order.
- Dialog focus management.
- Browser zoom and text resizing.
- Color contrast.
- Light and dark theme behavior.
- Reduced motion preferences.
- Appropriate image alternatives.
- Screen reader behavior where practical.

### 23.3. Additional Automated Tools

An accessibility testing library such as axe-core may be introduced when the application contains sufficient interface complexity to justify additional automation.

The specific integration will be evaluated when required.

Automated accessibility checks do not establish complete WCAG conformance.

### 23.4. Artwork Accessibility

Generic page identification does not provide a complete textual equivalent of visual storytelling content.

The backend MVP does not establish a complete artwork transcription workflow.

This limitation must remain explicit during accessibility evaluation.

### 23.5. Established Application Shell Accessibility Behavior

The Application Shell establishes selected accessibility-related structural and interaction behaviors.

The current automated validation includes:

| Responsibility          | Automated Validation                                     |
| ----------------------- | -------------------------------------------------------- |
| Semantic content region | Each matched layout exposes a primary main region.       |
| Navigation labeling     | General and management navigation use accessible labels. |
| Main content target     | The expected identifier and negative tab index exist.    |
| Skip link               | Keyboard activation transfers focus to the main region.  |
| Document titles         | Titles correspond to the matched route.                  |
| Navigation focus        | Pathname navigation transfers focus.                     |
| Search parameter state  | Search parameter changes preserve the current focus.     |
| Current page            | Exact current-page semantics are represented.            |
| Active section          | Nested Studio routes retain section identification.      |
| Unknown route recovery  | Keyboard navigation returns to the home route.           |

These responsibilities are exercised through the existing layout and routing integration tests.

### 23.6. Skip Link Validation

The Main and Management layouts include a shared SkipLink component.

The automated test scenarios verify keyboard activation on:

- `/`
- `/studio`
- `/admin/moderation`

Each scenario verifies that:

1. The skip link targets `#main-content`.
2. The main content does not receive focus during initial rendering.
3. The first simulated Tab interaction focuses the skip link.
4. Enter activates the skip link.
5. The main content receives focus.

The Reader Layout does not contain the skip link because its current structure does not include repeated navigation before the main content.

The absence of a skip link in the current reader routes is also covered by routing integration tests.

Visual concealment and visible focused presentation must be evaluated in an actual browser.

### 23.7. Navigation Focus Validation

The current focus policy distinguishes pathname changes from search parameter changes.

| Navigation Context | Expected Behavior |
| ------------------ | ----------------- |
| Initial render     | Preserve focus.   |
| Pathname change    | Focus main.       |
| Search change      | Preserve focus.   |

The routing integration suite verifies representative pathname transitions between Main and Management layouts.

It also verifies an actual search parameter transition from `?page=0` to `?page=1` without transferring focus to the main content.

This establishes an initial regression safeguard for future search, filtering, and pagination behavior.

Specialized focus handling for forms, dialogs, asynchronous content, and reading position restoration remains planned.

### 23.8. Document Title Validation

The current automated tests verify document titles for:

- All five Main Layout routes.
- Both Reader Layout routes.
- All six Management Layout routes.
- Both representative unknown routes.

Navigation tests also verify title changes during transitions between layouts.

The initial title implementation uses the temporary page heading as its source.

Future feature-specific titles should be tested as functional page implementations replace placeholders.

### 23.9. Current Page and Active Section Validation

The current Studio navigation differentiates:

- Exact current-page matching.
- Active Studio section presentation.

The expected behavior is:

| Current Location             | Studio Section Highlighted | `aria-current="page"` |
| ---------------------------- | -------------------------- | --------------------- |
| `/studio`                    | Yes                        | Present               |
| `/studio/works/new`          | Yes                        | Absent                |
| `/studio/works/:workId`      | Yes                        | Absent                |
| `/studio/works/:workId/edit` | Yes                        | Absent                |

The current tests verify the semantic distinction.

Actual visual rendering of the section highlight requires browser validation.

### 23.10. Accessibility Validation Boundaries

The Application Shell establishes selected accessibility-related automated guarantees.

It does not independently establish:

- Complete keyboard accessibility.
- Complete focus order correctness across all future screens.
- Actual visual focus indicator appearance.
- Screen reader compatibility.
- Theme-specific contrast compliance.
- Browser zoom compatibility across all interfaces.
- Complete artwork accessibility.
- Complete WCAG 2.2 Level AA conformance.

The current Application Shell accessibility tests must not be represented as a complete accessibility audit.

Applicable manual browser validation remains necessary.

## 24. Responsive and Visual Validation

The application is intended to support mobile, tablet, and desktop viewports.

Responsive validation should cover:

- Primary navigation.
- Discovery collections.
- Work details.
- Authentication forms.
- Personal library.
- Paged reader.
- Continuous reader.
- Creator forms.
- Page organization.
- Administrative moderation.

Illustrative viewport references:

| Category      | Reference Width |
| ------------- | --------------: |
| Small mobile  |           320px |
| Mobile        |           390px |
| Tablet        |           768px |
| Desktop       |          1280px |
| Large desktop |          1440px |

These widths represent validation references rather than mandatory CSS breakpoints.

Responsive evaluation should verify:

- Legible content.
- Accessible interaction targets.
- Appropriate content wrapping.
- No unintended horizontal overflow.
- Available navigation.
- Preserved artwork proportions.
- Appropriate layout adaptation.

Visual regression automation may be introduced when justified by actual interface complexity.

A screenshot comparison service is not required for the initial MVP.

### 24.1. Application Shell Responsive Responsibilities

The current Application Shell introduces native CSS-based responsive layout foundations.

Relevant structures include:

- Flexible header navigation.
- Wrapping navigation links.
- Vertically extensible reader content.
- A mobile-first management workspace.
- Content-sized management navigation on smaller viewports.
- Sidebar navigation on larger viewports.
- Flexible management content columns.

The current Management Layout uses a provisional breakpoint of `48rem`.

Its desktop navigation column uses a provisional width of `14rem`.

These values remain subject to review during design tokens implementation.

### 24.2. Application Shell Browser Validation Checklist

The following checks apply to the current Application Shell:

- [ ] General navigation remains usable on small mobile viewports.
- [ ] Navigation links wrap without unintended horizontal overflow.
- [ ] Reader Layout remains usable across representative viewport sizes.
- [ ] Management navigation remains compact on mobile.
- [ ] Management navigation becomes a sidebar on larger viewports.
- [ ] Main content remains accessible when available width decreases.
- [ ] Skip link becomes visible when focused.
- [ ] Skip link transfers focus to the main content.
- [ ] Focus indicators remain visible.
- [ ] Document titles follow route navigation.
- [ ] Browser back and forward navigation operate correctly.
- [ ] Unknown route recovery works in the browser.
- [ ] The interface remains usable at 200% browser zoom.

This checklist defines applicable manual validation responsibilities.

The checklist must only be marked as completed when the corresponding browser validation has actually been performed and confirmed.

The automated test results do not establish completion of these visual checks.

### 24.3. Current Validation Boundary

The current jsdom-based tests validate semantic structure and selected interaction behavior.

They do not perform actual browser layout calculations.

Responsive CSS correctness, visual focus indication, and browser-specific behavior remain separate validation responsibilities.

These responsibilities should be reviewed again when design tokens and shared UI components are introduced.

## 25. End-to-End Testing Strategy

### 25.1. Playwright Adoption

Playwright will be introduced after the initial navigation and authentication foundations are available.

The initial E2E infrastructure should remain small and focused.

Additional scenarios will be introduced alongside the corresponding features.

The planned implementation branch is:

`ci/e2e-foundation`

This branch belongs to M03 — HTTP and Authentication.

### 25.2. Browser Coverage

The initial automated browser target is Chromium.

Additional browser projects may include:

- Firefox.
- WebKit.

Browser coverage should expand according to compatibility findings, application requirements, and available infrastructure.

Playwright WebKit testing does not replace all validation in actual Safari environments.

### 25.3. Execution Environment

The initial E2E infrastructure should prefer Linux-based continuous integration.

The existing local development environment uses macOS Monterey on Intel architecture.

Compatibility with future Playwright versions and browser binaries must be evaluated when E2E testing is introduced.

A compatible local Playwright environment must not be assumed before validation.

### 25.4. Backend Integration

E2E tests should use a controlled instance of the Metopa backend.

Initial backend reference:

- Repository: `WardAndre/metopa`.
- Tag: `backend-mvp-v0.1.0`.
- Commit: `4bfc47e`.

The exact backend revision used by E2E tests must remain explicit and reproducible.

If the frontend requires a validated backend contract extension, the E2E backend reference must be updated accordingly.

The backend revision must not silently follow an unpinned moving branch.

### 25.5. Test Database

E2E tests must use an isolated PostgreSQL database.

The test environment must not depend on:

- Production data.
- Personal development accounts.
- Existing personal library entries.
- Existing personal reading progress.
- Manually created moderation reports.

Database state must be established through controlled test setup.

Backend schema initialization should follow the established backend migration process.

### 25.6. Test File Storage

E2E tests involving covers and pages must use isolated file storage.

Test uploads must not modify or delete ordinary development or production files.

Test image fixtures should be:

- Small.
- Deterministic.
- Suitable for supported backend formats.
- Free of sensitive personal information.
- Original or appropriately licensed.

### 25.7. Test Accounts

The E2E environment should support controlled accounts representing:

- An unauthenticated visitor.
- A regular authenticated user.
- A creator with owned content.
- A second user for ownership validation.
- An authorized administrator.

Reader and creator accounts remain regular user accounts.

Administrative test accounts must be provisioned through an appropriate backend-supported test setup mechanism.

The test environment must not introduce an authentication bypass into the production application.

### 25.8. Test Data Lifecycle

Test data should be isolated between independent scenarios.

The initial implementation may use sequential execution where shared backend resources make parallel execution unsafe.

Parallel execution should only be introduced when database, file storage, and account isolation are sufficient.

Tests must not require another test to execute successfully before they can run.

### 25.9. Browser Test Conventions

E2E tests should prioritize:

- Semantic locators.
- Observable user interactions.
- Appropriate waiting for application state.
- Deterministic test data.
- Meaningful outcome assertions.
- Clear test descriptions.
- Independent scenarios.

Avoid unnecessary fixed delays.

Repeated test failures must be investigated rather than concealed through excessive automatic retries.

### 25.10. Diagnostic Artifacts

E2E execution may generate:

- HTML reports.
- Screenshots of failed scenarios.
- Browser traces.
- Other relevant diagnostic artifacts.

Artifacts should be retained when useful for debugging failed executions.

Artifacts must not be committed to version control.

Sensitive test information should not be unnecessarily exposed through artifacts.

### 25.11. Relationship to Application Shell Tests

The existing Application Shell routing tests provide a useful regression foundation before Playwright is introduced.

Browser-based E2E validation should complement rather than indiscriminately duplicate these tests.

Relevant additional browser responsibilities include:

- Direct navigation to application routes.
- Browser history behavior.
- Actual focus and keyboard navigation.
- Responsive layout behavior.
- Real authentication session behavior.
- Real backend resource retrieval.
- Complete user journeys.

The current 33 automated tests are component and routing integration tests, not browser-based E2E tests.

## 26. Planned End-to-End Scenarios

The frontend MVP defines fifteen primary E2E scenario groups.

These groups establish initial regression coverage targets rather than a fixed number of individual test cases.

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

All fifteen E2E scenario groups remain planned.

### 26.1. E2E-01 — Public Discovery

Validate that a visitor can:

1. Access public discovery.
2. View available works.
3. Search by title.
4. Filter by genre.
5. Combine search and filtering.
6. Navigate result pages.
7. Open work details.

### 26.2. E2E-02 — Public Reading

Validate that a visitor can:

1. Open a publicly available work.
2. Select a published installment.
3. View its pages.
4. Navigate through reading content.
5. Access adjacent published installments when available.

Authentication must not be required.

Paged and continuous presentation should be covered using appropriate test works.

### 26.3. E2E-03 — Account Registration

Validate that a visitor can:

1. Access registration.
2. Provide valid account information.
3. Submit registration.
4. Receive successful registration feedback.
5. Continue to authentication.

### 26.4. E2E-04 — Authentication Lifecycle

Validate that a registered user can:

1. Authenticate.
2. Access protected functionality.
3. Retain the session across an appropriate page refresh.
4. Navigate to the intended protected destination.
5. Log out.
6. Lose access to protected interfaces.

Invalid credentials and session expiration should receive appropriate additional coverage.

### 26.5. E2E-05 — Personal Library

Validate that an authenticated reader can:

1. Access public work details.
2. Add a work to the library.
3. View the saved work in the library.
4. Remove the work.
5. Confirm the updated membership state.

### 26.6. E2E-06 — Reading Progress Persistence

Validate that an authenticated reader can:

1. Open published reading content.
2. Advance through available pages.
3. Persist a meaningful reading position.
4. Retrieve the persisted position.

The scenario must not require prior library membership.

### 26.7. E2E-07 — Reading Resumption

Validate that a reader with controlled existing progress can:

1. Access the corresponding work.
2. View the available resumption action.
3. Resume at the recorded installment and page.

The scenario must establish its own progress data rather than depend on E2E-06.

### 26.8. E2E-08 — Creator Work Management

Validate that a creator can:

1. Access Creator Studio.
2. Create a work.
3. Access its management interface.
4. Update metadata.
5. Manage a cover image.
6. Retrieve the updated work information.

Creating a work must not automatically publish its content.

### 26.9. E2E-09 — Draft and Page Management

Validate that a creator can:

1. Create a draft installment.
2. Upload page images.
3. Edit eligible metadata.
4. Reorder pages.
5. Remove an eligible page.
6. Leave the editor.
7. Reopen the persisted draft.

Additional independent coverage should verify eligible draft deletion.

### 26.10. E2E-10 — Creator Preview

Validate that a creator can:

1. Access an owned draft.
2. Open its protected preview.
3. View the uploaded pages.
4. Return to the installment editor.

The scenario must verify that preview does not create or update personal reading progress.

### 26.11. E2E-11 — Publication

Validate that a creator can:

1. Access an eligible draft.
2. Request publication.
3. Confirm publication.
4. Retrieve the updated installment state.
5. Verify public availability through a separate unauthenticated context.

Published content modification restrictions should also receive appropriate coverage.

### 26.12. E2E-12 — Work Deletion

Validate that a creator can:

1. Access an eligible owned work without installments.
2. Request deletion.
3. Confirm the destructive operation.
4. Verify successful deletion.
5. Confirm that the work is no longer present in the owned collection.

Additional scenarios must verify cancellation and rejection of deletion when the work contains installments.

The test must not depend on cascading installment deletion.

### 26.13. E2E-13 — Work Reporting

Validate that an authenticated reader can:

1. Access an eligible public work.
2. Open the reporting interface.
3. Provide valid report information.
4. Submit the report.
5. Receive confirmed submission feedback.

### 26.14. E2E-14 — Administrative Moderation

Validate the supported administrative workflows:

1. Access submitted reports.
2. Inspect contextual report details.
3. Initiate review.
4. Resolve a report without restriction.
5. Resolve a separate eligible report by restricting a work.
6. Verify resulting public unavailability.
7. Restore an eligible restricted work.
8. Verify the resulting backend-controlled visibility.

Restriction and restoration scenarios must use controlled test data.

Independent test cases should establish their own required moderation state.

### 26.15. E2E-15 — Access Boundaries

Validate that:

- Visitors cannot access protected functionality.
- Regular users cannot perform administrative actions.
- One creator cannot manage another creator's resources.
- Unpublished content cannot be accessed publicly.
- Restricted content follows backend visibility rules.
- Logout prevents continued protected access.

Backend authorization responses must be validated independently of hidden frontend controls.

## 27. Code Coverage Strategy

### 27.1. Coverage Provider

The frontend uses the Vitest V8 coverage provider.

Coverage is generated through:

```bash
npm run test:coverage
```

### 27.2. Coverage Metrics

The coverage report includes:

- Statement coverage.
- Branch coverage.
- Function coverage.
- Line coverage.

Each metric provides a different indication of executed source code.

Coverage does not establish that every assertion or business scenario is meaningful.

A reported 100% coverage value for a particular metric must be interpreted according to the number and nature of the corresponding executable elements.

### 27.3. Coverage Scope

Production TypeScript and React source files are included in coverage calculations.

The following are excluded:

- Test files.
- Shared test initialization.
- TypeScript declaration files.

Untested production source files must remain included.

Production code should not be excluded solely to improve coverage percentages.

CSS files are not measured by the current TypeScript and React source coverage configuration.

High source code coverage therefore does not establish visual CSS correctness.

### 27.4. Coverage Reports

The established reporting formats are:

| Format | Destination           |
| ------ | --------------------- |
| Text   | Terminal output       |
| HTML   | `coverage/index.html` |
| LCOV   | `coverage/lcov.info`  |

Generated coverage reports are excluded from version control.

The `Frontend CI` workflow executes `npm run test:coverage`.

Text coverage results are available in the workflow logs.

HTML and LCOV reports are generated on the runner but are not uploaded as persistent workflow artifacts.

Coverage generation is part of the required `Frontend Validation` status check.

The requirement to execute coverage-enabled tests must remain distinct from enforcement of a minimum coverage percentage.

On macOS, the generated HTML report may be opened using:

```bash
open coverage/index.html
```

### 27.5. Initial Coverage Baseline

The Technical Foundation established the following coverage baseline:

| File        | Statements | Branches | Functions |   Lines |
| ----------- | ---------: | -------: | --------: | ------: |
| `App.tsx`   |       100% |     100% |      100% |    100% |
| `main.tsx`  |         0% |     100% |      100% |      0% |
| **Overall** |    **50%** | **100%** |  **100%** | **50%** |

The same coverage results were recorded locally and in the first successful Linux CI execution through Pull Request #4.

The application entry point remained included in coverage calculations.

Its executable statements were not exercised by the initial component tests.

Files without applicable branches or functions may report complete coverage for those metrics.

This baseline remains preserved as a historical reference.

### 27.6. Coverage Thresholds

No mandatory coverage threshold is established during the initial foundation.

The initial strategy is to:

1. Generate coverage reports.
2. Review untested production code.
3. Identify meaningful missing scenarios.
4. Improve coverage alongside feature development.
5. Evaluate appropriate thresholds after a representative application baseline exists.

Thresholds may be introduced when they provide a meaningful regression safeguard.

The project does not require artificial tests solely to reach an arbitrary percentage.

The active repository ruleset requires successful execution of the coverage-enabled validation job.

It does not impose a separate coverage threshold.

Any future coverage threshold must be intentionally defined and validated before becoming mandatory.

### 27.7. Application Shell Coverage Baseline

The Application Shell establishes the next recorded coverage baseline.

Validated code reference:

`343c68e`

Local validation date:

December 4, 2026.

The aggregate coverage results are:

| Metric     | Covered | Total | Coverage |
| ---------- | ------: | ----: | -------: |
| Statements |      21 |    22 |   95.45% |
| Branches   |       7 |     8 |   87.50% |
| Functions  |      13 |    13 |     100% |
| Lines      |      21 |    22 |   95.45% |

Coverage by source file:

| File                   | Statements |  Branches | Functions |      Lines |
| ---------------------- | ---------: | --------: | --------: | ---------: |
| `main.tsx`             |         0% |      100% |      100% |         0% |
| `App.tsx`              |       100% |      100% |      100% |       100% |
| `MainLayout.tsx`       |       100% |      100% |      100% |       100% |
| `ManagementLayout.tsx` |       100% |       75% |      100% |       100% |
| `ReaderLayout.tsx`     |       100% |      100% |      100% |       100% |
| `SkipLink.tsx`         |       100% |      100% |      100% |       100% |
| `AppRouter.tsx`        |       100% |      100% |      100% |       100% |
| **Overall**            | **95.45%** | **87.5%** |  **100%** | **95.45%** |

Coverage by source area:

| Source Area       | Statements | Branches | Functions | Lines |
| ----------------- | ---------: | -------: | --------: | ----: |
| `src`             |        0/1 |      0/0 |       0/0 |   0/1 |
| `src/app`         |        1/1 |      0/0 |       1/1 |   1/1 |
| `src/app/layouts` |        7/7 |      3/4 |       5/5 |   7/7 |
| `src/app/router`  |      13/13 |      4/4 |       7/7 | 13/13 |
| **Total**         |      21/22 |      7/8 |     13/13 | 21/22 |

The terminal and HTML coverage reports establish the recorded aggregate results.

The directory rows describe the files directly attributed to each displayed source area.

They must not be interpreted as overlapping recursive totals.

### 27.8. Uncovered Application Entry Point

The remaining uncovered statement and line belong to:

`src/main.tsx`

The reported uncovered line is line 6.

The current component and routing integration tests render application components directly rather than executing the browser application's React initialization entry point.

The file remains included in coverage reporting.

No artificial entry point test or coverage exclusion is currently required.

Future real browser E2E execution will exercise the application startup process.

That execution will not automatically contribute to the existing Vitest coverage report unless corresponding coverage instrumentation is deliberately introduced.

### 27.9. Uncovered Management Layout Branch

The coverage report identifies one uncovered conditional branch in:

`src/app/layouts/ManagementLayout.tsx`

The terminal report identifies line 29.

Based on the current implementation, the likely uncovered alternative is associated with:

```tsx
className={studioMatch ? styles.sectionActive : undefined}
```

The current application route configuration uses the Studio management context for matching Studio routes.

Consequently, the alternative without the Studio section class may not be exercised within the current valid application composition.

The aggregate HTML report confirms that one layout branch remains uncovered.

The precise conditional path should only be described as definitively identified after reviewing the corresponding source-level coverage detail.

A synthetic route configuration should not be introduced solely to exercise a conditional path that does not represent a meaningful supported application scenario.

The current coverage result is accepted.

The responsibility may be reconsidered if management navigation evolves.

### 27.10. Coverage Evolution

| Metric     | Technical Foundation | Initial Routes | Application Shell |
| ---------- | -------------------: | -------------: | ----------------: |
| Statements |                  50% |         88.88% |            95.45% |
| Branches   |                 100% |           100% |            87.50% |
| Functions  |                 100% |           100% |              100% |
| Lines      |                  50% |         88.88% |            95.45% |

The Application Shell adds new executable statements and conditional paths.

The increase in statement and line coverage reflects additional tested application responsibilities.

The decrease in aggregate branch coverage does not independently establish a regression.

Coverage percentages must be interpreted together with:

- Implemented behavior.
- Test assertions.
- Uncovered code.
- Relevant functional scenarios.
- Application architecture.
- Actual user interactions.

The current baseline is retained without modifying coverage configuration or introducing artificial coverage-driven tests.

## 28. Local Validation Workflow

### 28.1. Available Commands

| Command                 | Responsibility                                    |
| ----------------------- | ------------------------------------------------- |
| `npm run lint`          | Static code analysis.                             |
| `npm run format`        | Format supported files.                           |
| `npm run format:check`  | Validate formatting.                              |
| `npm run typecheck`     | Validate TypeScript types.                        |
| `npm test`              | Execute tests in local watch mode.                |
| `npm run test:run`      | Execute the configured test suite once.           |
| `npm run test:coverage` | Execute tests and generate coverage reports.      |
| `npm run build`         | Validate types and generate the production build. |
| `npm run check`         | Execute the integrated local validation workflow. |

### 28.2. Integrated Validation

The established integrated validation command is:

```bash
npm run check
```

The current script executes:

```text
npm run format:check &&
npm run lint &&
npm run typecheck &&
npm run test:run &&
npm run build
```

Validation stops when an operation fails.

```mermaid
flowchart TD
    Format["Formatting Validation"]
    Lint["ESLint"]
    Types["TypeScript Validation"]
    Tests["Automated Tests"]
    Build["Production Build"]

    Format --> Lint
    Lint --> Types
    Types --> Tests
    Tests --> Build
```

The production build independently validates TypeScript even when it follows a dedicated type-checking step.

This preserves validation when the build command is executed independently.

### 28.3. Coverage Execution

Coverage generation remains a separate command:

```bash
npm run test:coverage
```

This avoids requiring an additional coverage execution during every ordinary integrated check.

Coverage should be reviewed at appropriate feature and pull request boundaries.

The CI workflow runs the coverage-enabled test command instead of executing the ordinary test suite separately.

Local validation remains complementary to remote CI validation.

### 28.4. Focused Development Validation

During active implementation, focused tests may be executed when appropriate.

Example:

```bash
npm run test:run -- src/app/router/AppRouter.test.tsx
```

Focused validation can provide faster feedback while developing a specific component or responsibility.

The complete integrated validation should still be executed before finalizing the corresponding development changes.

A successful focused test execution does not establish that the entire test suite passes.

### 28.5. Local and Remote Validation Boundaries

Local validation provides early feedback before changes are integrated into the remote repository.

Remote validation provides independent execution in the configured GitHub-hosted Linux environment.

| Validation Context      | Responsibility                                          |
| ----------------------- | ------------------------------------------------------- |
| Focused local tests     | Provide feedback during implementation.                 |
| Integrated local checks | Validate the local development revision.                |
| Pull request CI         | Validate the applicable pull request revision.          |
| Required status check   | Enforce remote validation before integration.           |
| Main branch CI          | Validate the resulting integrated main branch revision. |

A successful `npm run check` execution does not independently satisfy the required `Frontend Validation` status check.

Local validation does not override repository protection.

Documentation-only changes may use proportionate local validation, but they remain subject to the configured remote integration requirements.

### 28.6. Documentation Validation

Documentation-only branches and documentation update phases may consolidate validation after the affected documents have been updated.

Typical commands:

```bash
npm run format
npm run check

git --no-pager diff --check
git --no-pager diff --stat
```

The complete validation workflow does not need to execute after every individual documentation edit.

Final documentation review should verify:

- Formatting.
- Internal documentation consistency.
- Relevant documentation links.
- Accurate implementation status.
- Accurate validation claims.
- Preservation of architectural and functional scope.
- Absence of unintended source or dependency changes.

Prettier and application validation do not independently verify every documentation claim or external link.

Documentation review remains a separate responsibility.

### 28.7. Dependency Review

Dependency-related validation may include:

```bash
npm ls --depth=0
npm audit
```

Dependency auditing should be performed when relevant dependencies change and during release preparation.

Repeated audits are not required after every source or documentation edit when no dependency change has occurred.

However, advisory information may change independently of the project's dependency tree.

An earlier zero-vulnerability result must remain associated with the actual recorded audit rather than be represented as a permanent guarantee.

## 29. Planned End-to-End Commands

The following commands are planned for the Playwright implementation:

| Command                   | Responsibility                      |
| ------------------------- | ----------------------------------- |
| `npm run test:e2e`        | Execute browser-based E2E tests.    |
| `npm run test:e2e:report` | Open the generated E2E test report. |

These commands are not currently available.

They will be introduced when the E2E infrastructure is implemented.

Additional commands may be introduced when they represent meaningful execution or diagnostic responsibilities.

The current Application Shell does not introduce new npm scripts.

## 30. Continuous Integration Strategy

GitHub Actions provides the frontend continuous integration infrastructure.

The frontend and backend maintain independent validation workflows.

The initial frontend workflow was implemented through `ci/frontend-validation` and successfully validated through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

The pull request has been merged into `main`.

The workflow subsequently completed successfully on the repository's default branch.

The `Frontend Validation` job is configured as a required status check through the active `Protect main` ruleset.

Continuous integration execution and repository-level enforcement are complementary responsibilities.

The first protected pull request integration was successfully completed through the final Technical Foundation documentation branch.

### 30.1. Workflow Configuration

The workflow is maintained in:

[`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml)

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

### 30.2. Workflow Triggers

The workflow is configured to execute on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Pushes to development branches without an associated pull request do not independently trigger the workflow.

Draft pull requests may be used when early continuous integration feedback is useful.

The workflow is present on the default branch, allowing authorized repository users to initiate manual workflow dispatch.

The pull request trigger and execution following integration into `main` have both been successfully validated.

Manual workflow dispatch is configured but has not been individually verified in the recorded execution evidence.

New commits pushed to an open pull request trigger additional validation under the configured workflow events.

Required validation must apply to the latest applicable pull request revision.

### 30.3. Initial CI Environment

The workflow uses a GitHub-hosted Ubuntu 24.04 runner.

The explicit runner label avoids relying on the moving `ubuntu-latest` alias, although runner images may still receive updates.

The Node.js runtime is configured through `.nvmrc`.

Node.js and npm versions are displayed in workflow logs.

Dependency installation uses:

```bash
npm ci
```

The committed lockfile remains the authoritative resolved dependency tree.

Clean dependency installation in the Linux environment was successful in the first recorded workflow execution.

Subsequent successful pull request and main branch executions establish additional validation of the configured CI environment.

The actual remote runtime version output has not been separately recorded in the current documentation.

### 30.4. Initial CI Validation Steps

The implemented workflow executes:

1. Repository checkout.
2. Node.js environment configuration.
3. Node.js and npm version reporting.
4. Reproducible dependency installation.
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

The individual workflow steps provide clear failure visibility.

The workflow does not execute `npm run test:run` separately because the coverage-enabled command already executes the configured test suite.

### 30.5. Local and CI Validation Relationship

The local integrated workflow executes formatting, linting, type validation, ordinary automated tests, and the production build.

The CI workflow executes corresponding validation responsibilities but replaces ordinary test execution with the coverage-enabled command.

This preserves meaningful validation without unnecessarily running the test suite twice in CI.

The current workflow does not require the backend application, PostgreSQL, backend file storage, or Playwright.

The Application Shell tests can be executed through the existing CI workflow without introducing additional steps.

### 30.6. Coverage Artifacts and Test Reports

The current workflow provides:

- Individual validation step results.
- Automated test execution logs.
- Text-based V8 coverage results.
- A Vitest test report in the GitHub Actions job summary.
- Production build output.
- Dependency installation diagnostics.

The Vitest test summary was observed in the initial successful CI execution without an additional reporting action.

HTML and LCOV coverage reports are generated on the runner but are not uploaded as persistent workflow artifacts.

CI may retain generated coverage reports as workflow artifacts in the future when useful.

Coverage artifacts must not be committed to the source repository.

The initial configuration does not require an external coverage reporting service.

### 30.7. Dependency Caching

The workflow uses npm caching through `actions/setup-node@v7`.

The cache strategy uses the committed dependency lockfile and caches package-manager data rather than `node_modules`.

Cached package data does not replace reproducible installation through `npm ci`.

### 30.8. CI Failure Handling

A failed validation step must produce an unsuccessful workflow result.

Subsequent ordinary validation steps are skipped when an earlier step fails under the current configuration.

Required checks must not be silently ignored to allow a pull request merge.

Failures should be diagnosed and corrected before integration into `main`.

Local validation does not replace remote checks.

The active repository ruleset requires the configured `Frontend Validation` status check to be satisfied before pull request integration.

When validation fails:

1. Identify the unsuccessful workflow step.
2. Review the corresponding execution logs.
3. Reproduce the failure locally when practical.
4. Determine whether the failure is related to application behavior, dependencies, configuration, or infrastructure.
5. Implement the appropriate correction.
6. Execute relevant local validation.
7. Push the corrected revision.
8. Review the resulting remote validation.

Repeated workflow execution should not be used to conceal deterministic application or configuration failures.

A retry may be appropriate when evidence indicates a transient infrastructure failure.

An earlier successful execution must not be treated as validation of a subsequently modified revision.

Repository protection must not be temporarily disabled solely to bypass failed validation.

### 30.9. Workflow Security and Concurrency

The workflow follows the principle of least privilege.

Repository contents permission is read-only, and checkout credential persistence is disabled.

The initial workflow does not require application-specific secrets, deployment permissions, or production infrastructure.

Actions are referenced by their major version tags.

Pinning actions to immutable commit SHAs may be evaluated as an additional supply chain security improvement.

The concurrency group is based on the workflow name and Git reference.

Earlier executions within the same group can be cancelled when a newer execution is triggered.

This reduces redundant validation of superseded revisions.

Cancelled executions do not establish successful validation of the current revision.

The applicable required status check must be satisfied before integration.

### 30.10. Current CI Status

The initial workflow has been implemented, merged, and successfully validated through pull requests and execution on `main`.

Historical results are recorded in Section 41.

The established integration stages are:

| Integration Stage                          | Result     |
| ------------------------------------------ | ---------- |
| Initial local CI validation                | Passed     |
| Initial pull request CI execution          | Passed     |
| Local validation after documentation edits | Passed     |
| Final Pull Request #4 CI execution         | Passed     |
| Pull Request #4 integration                | Merged     |
| Main branch CI execution                   | Passed     |
| Main branch protection                     | Active     |
| Required frontend validation check         | Configured |
| First protected pull request integration   | Validated  |
| Technical Foundation completion            | Completed  |

M01 — Technical Foundation was formally completed on December 3, 2026.

The current Application Shell implementation has been locally validated.

Remote validation of `feature/application-shell` remains pending.

The recorded local Application Shell results must not be represented as already verified GitHub Actions results.

### 30.11. Required Pull Request Validation

The `Frontend Validation` job is configured as a required repository status check.

Pull requests must satisfy the applicable status check before integration.

The required validation must correspond to the latest applicable revision.

If additional commits are introduced or the development branch is updated against `main`, the resulting validation requirements must be satisfied before merging.

### 30.12. Main Branch Validation

The workflow also executes following pushes to `main`, including the integration of approved pull requests.

This execution validates the resulting main branch revision.

Pre-merge validation and post-merge validation serve different purposes:

- Pre-merge validation checks the applicable pull request revision.
- Post-merge validation checks the resulting integrated revision.

A successful pre-merge execution does not eliminate the value of validating the resulting main branch revision.

Post-merge failures must be investigated promptly.

Corrections should follow the established development branch and protected pull request workflow.

Direct corrective pushes to `main` are not part of the established integration strategy.

### 30.13. Application Shell CI Readiness

The current Application Shell implementation introduces no new continuous integration requirements.

Its automated tests use the existing Vitest and jsdom infrastructure.

The current branch does not require:

- Backend startup.
- PostgreSQL.
- Backend file storage.
- Browser binaries.
- Playwright.
- Additional GitHub Actions permissions.
- External testing services.

The existing `Frontend Validation` job is expected to execute all currently configured automated tests and coverage reporting.

Actual remote execution must be confirmed before this expectation is recorded as a successful CI result.

## 31. End-to-End Continuous Integration

E2E validation will be introduced after the corresponding infrastructure is implemented.

The planned E2E workflow requires:

- A reproducible frontend environment.
- A pinned backend reference.
- A compatible Java runtime.
- An isolated PostgreSQL service.
- Backend schema initialization.
- Isolated file storage.
- Controlled test data.
- Compatible Playwright browser binaries.
- Reliable application readiness checks.

The general integration environment is:

```mermaid
flowchart TD
    Playwright["Playwright Browser Tests"]
    Frontend["Metopa Frontend"]
    Backend["Pinned Metopa Backend"]
    Database[("Isolated PostgreSQL")]
    Storage["Isolated Test Storage"]

    Playwright --> Frontend
    Frontend --> Backend
    Backend --> Database
    Backend --> Storage
```

The E2E environment must not connect to production resources.

Application readiness should be established through appropriate health checks or verified endpoint availability.

### 31.1. E2E Workflow Introduction

The initial E2E infrastructure should remain focused on foundational integration responsibilities.

It must not unnecessarily duplicate the current component validation workflow.

The exact workflow or job organization will be determined when Playwright is introduced.

### 31.2. E2E Execution Reliability

The E2E environment should support deterministic test setup and independent scenarios.

Backend startup, database initialization, browser installation, and application readiness must be handled explicitly.

Unreliable tests should be investigated before they become mandatory repository checks.

### 31.3. E2E Reporting

Useful failure diagnostics may include:

- Test execution summaries.
- Browser traces.
- Screenshots.
- Application logs.
- Backend logs.
- Relevant environment initialization diagnostics.

Artifacts must not expose sensitive information unnecessarily.

### 31.4. E2E Quality Gate Adoption

Browser-based E2E validation may become an additional required repository status check after:

- The execution environment is operational.
- The initial scenarios are sufficiently stable.
- Failures produce useful diagnostics.
- The execution cost remains appropriate.
- The applicable quality gate has been deliberately configured.

The current repository protection configuration does not require browser-based E2E validation.

## 32. Repository Protection and Integration Requirements

The frontend repository uses an active GitHub repository branch ruleset.

This infrastructure complements the automated validation provided by GitHub Actions.

### 32.1. Ruleset Configuration

| Configuration       | Value          |
| ------------------- | -------------- |
| Ruleset name        | `Protect main` |
| Ruleset type        | Branch ruleset |
| Enforcement status  | Active         |
| Target branches     | Default branch |
| Protected branch    | `main`         |
| Bypass list         | None           |
| Active branch rules | 4              |

The ruleset targets the repository's default branch rather than all development branches.

The configuration is maintained through GitHub repository settings.

### 32.2. Active Branch Rules

| Rule                                  | Responsibility                                |
| ------------------------------------- | --------------------------------------------- |
| Restrict deletions                    | Prevent deletion of the protected branch.     |
| Require a pull request before merging | Require integration through pull requests.    |
| Require status checks to pass         | Enforce the required frontend validation job. |
| Block force pushes                    | Protect the established branch history.       |

The ruleset does not unnecessarily restrict ordinary development activities on non-targeted branches.

### 32.3. Pull Request Requirements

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

The project is initially maintained by a single developer.

Mandatory approval from an additional reviewer is not required by the initial solo-development workflow.

The absence of mandatory reviewer approval does not eliminate the responsibility to review changes.

Pull request review conversations must be resolved before integration.

The selected integration method uses merge commits to preserve individual development commits and the relationship between development branches and pull requests.

Linear history is not required because the selected integration strategy permits merge commits.

This configuration may evolve if the project gains additional maintainers.

### 32.4. Required Status Check Configuration

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Require status checks to pass                    | Enabled               |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The required status check corresponds to the job defined in the frontend continuous integration workflow.

The status check must be satisfied before the corresponding pull request is integrated.

### 32.5. Branch Synchronization

Development branches must be up to date with `main` before integration.

If the target branch changes during development, the development branch must be updated appropriately.

The resulting required validation must complete successfully.

The synchronization requirement reduces the risk of integrating changes validated against an outdated target branch.

### 32.6. Integration Boundaries

The active ruleset is intended to prevent:

- Direct updates to `main` outside the required pull request workflow.
- Integration without the required frontend validation.
- Integration from an outdated development branch.
- Integration with unresolved pull request review conversations.
- Force pushes to `main`.
- Deletion of `main`.

Development branches remain available for ordinary implementation, validation, documentation, commits, and pushes.

### 32.7. Validation Responsibility

The repository ruleset does not execute tests.

It enforces the configured integration requirements.

The `Frontend CI` workflow executes the actual automated validation.

The corresponding `Frontend Validation` status check communicates its result to the repository protection infrastructure.

Successful local validation does not independently satisfy this remote integration requirement.

### 32.8. Initial Protection Validation

The `Protect main` ruleset has been created and its active status confirmed.

The configured required status check is `Frontend Validation`, with GitHub Actions as its source.

The first practical validation of the protected integration workflow was completed through:

`docs/technical-foundation-completion`

The completed ordinary integration workflow established:

- Development branch creation.
- Commits and pushes to the development branch.
- Pull request creation targeting protected `main`.
- Execution of the required frontend validation.
- Satisfaction of applicable pull request requirements.
- Successful protected integration.
- Local main branch synchronization.
- Successful continuous integration execution following integration.

This validation provided the remaining integration evidence required for M01 completion.

M01 was formally completed on December 3, 2026.

The active configuration and successful use of the protected integration workflow are distinct validation responsibilities.

Destructive operations are not required to validate the ordinary protected development workflow.

A successful protected pull request integration demonstrates the normal permitted integration path.

It does not independently demonstrate that every possible prohibited operation has been attempted and rejected.

Subsequent development branches must satisfy the established integration requirements.

### 32.9. Protection Evolution

Repository protection may evolve as the application and its development infrastructure mature.

Potential future requirements include:

- Browser-based E2E status checks.
- Additional security-related checks.
- Mandatory coverage thresholds.
- Additional reviewer approvals.
- Code ownership conventions.

Additional required checks must correspond to operational and reliable validation infrastructure.

Protection requirements must remain proportionate to project needs.

The current configuration intentionally avoids requiring infrastructure that has not yet been introduced.

## 33. Quality Gates

The initial mandatory quality gates are:

| Quality Gate           | Requirement                                      |
| ---------------------- | ------------------------------------------------ |
| Formatting             | No unresolved formatting violations.             |
| Static analysis        | ESLint passes.                                   |
| Type safety            | TypeScript validation passes.                    |
| Automated tests        | All configured automated tests pass.             |
| Coverage generation    | The coverage-enabled test command succeeds.      |
| Production build       | Build completes successfully.                    |
| Pull request           | Changes follow the protected PR workflow.        |
| Continuous integration | The required `Frontend Validation` check passes. |

Coverage generation is required by the implemented CI workflow.

A minimum coverage percentage is not currently required.

E2E validation becomes an additional required gate after its infrastructure is established, stabilized, and deliberately incorporated into the required repository checks.

A successful build or test suite does not independently establish production readiness.

### 33.1. Automated Validation Gates

The required `Frontend Validation` job currently executes the following commands:

| Validation Step    | Command                 |
| ------------------ | ----------------------- |
| Installation       | `npm ci`                |
| Formatting         | `npm run format:check`  |
| Static analysis    | `npm run lint`          |
| Type safety        | `npm run typecheck`     |
| Tests and coverage | `npm run test:coverage` |
| Production build   | `npm run build`         |

The workflow executes these responsibilities as individual validation steps.

An unsuccessful required validation step prevents the job from establishing successful validation.

The repository ruleset requires the corresponding status check before pull request integration.

The current status check does not enforce individual coverage percentage targets.

### 33.2. Repository Integration Gates

| Integration Gate        | Requirement                                     |
| ----------------------- | ----------------------------------------------- |
| Pull request            | Integration through a pull request is required. |
| Remote validation       | Required frontend validation must be satisfied. |
| Branch synchronization  | The branch must be up to date with `main`.      |
| Conversation resolution | Outstanding review conversations are resolved.  |
| Merge method            | Integration uses the permitted merge method.    |

Mandatory approval from an additional reviewer is not required by the initial solo-development configuration.

Meaningful review remains an expected development responsibility.

### 33.3. Functional Acceptance Gates

Automated validation and repository integration requirements do not replace functional acceptance.

Feature implementation must satisfy the applicable:

- Functional requirements.
- User journey expectations.
- Verified backend contracts.
- Error handling responsibilities.
- Accessibility considerations.
- Responsive behavior expectations.
- Architectural boundaries.
- Documentation requirements.

The Application Shell introduces infrastructure rather than completed functional feature pages.

Functional acceptance requirements must be applied according to the actual change scope.

### 33.4. Documentation Quality Gates

Documentation changes must:

- Accurately describe implemented behavior.
- Preserve the distinction between planned and completed capabilities.
- Record only confirmed validation outcomes.
- Preserve relevant architectural and functional decisions.
- Avoid introducing unrelated implementation requirements.
- Maintain appropriate formatting and internal consistency.

Documentation-only changes remain subject to the required remote validation.

## 34. Regression Testing Strategy

Regression tests should be introduced when defects reveal missing behavioral coverage.

A regression fix should generally:

1. Identify the observed incorrect behavior.
2. Determine the affected responsibility.
3. Introduce a test reproducing the defect where practical.
4. Implement the correction.
5. Verify the corrected behavior.
6. Execute relevant existing tests.
7. Document the change through the pull request workflow.

Regression tests should remain in the test suite unless their underlying functionality is intentionally removed.

The complete regression suite should evolve alongside the MVP.

### 34.1. Application Shell Regression Responsibilities

Subsequent visual foundation and functional implementation branches should preserve:

- Application composition.
- All supported route patterns.
- Correct shared layout selection.
- Unknown route recovery.
- Navigation between layouts.
- Current-page semantics.
- Active management section identification.
- Document title behavior.
- Keyboard-accessible skip links.
- Navigation focus transfer.
- Focus preservation during search parameter changes.

The corresponding tests should evolve when intended application behavior changes.

For example, temporary page headings and descriptions will change when real feature implementations replace placeholders.

Such changes should be reflected in meaningful updated assertions rather than preserving obsolete placeholder content indefinitely.

### 34.2. Intentional Behavior Changes

An existing test expectation may be updated when the underlying intended behavior changes.

The Application Shell management navigation tests were updated to distinguish active section highlighting from current-page semantics.

The previous expectation marked the Studio landing link as the current page on descendant routes.

The revised expectation verifies that the section remains highlighted without assigning inappropriate current-page semantics.

Changing an assertion is acceptable when it reflects a deliberate and reviewed behavior change.

Assertions must not be weakened solely to make an incorrect implementation pass.

## 35. Test-Driven Development

Test-Driven Development may be applied when it improves implementation clarity.

It is particularly appropriate for:

- Reader navigation logic.
- Page ordering transformations.
- Request construction.
- Error normalization.
- Session state transitions.
- Progress update coordination.
- Form validation logic.
- Theme preference resolution.
- URL state transformations.

The project does not require strict test-first development for every individual interface change.

The selected development sequence must still produce meaningful tests for implemented behavior.

Tests should not be postponed until the entire frontend MVP is complete.

The Application Shell implementation follows an incremental approach in which layout, routing, and navigation tests are introduced alongside the corresponding responsibilities.

## 36. Manual Testing Strategy

Automated tests should be complemented by focused manual validation.

Relevant manual responsibilities include:

- Visual interface consistency.
- Responsive behavior.
- Keyboard navigation.
- Focus management.
- Theme switching.
- Reading comfort.
- Artwork proportions.
- Scrolling behavior.
- Image loading experience.
- Browser-specific behavior.
- Complex creator interactions.

Manual testing should focus on behavior that automated tests cannot adequately evaluate or that benefits from direct human review.

Manual validation findings should be documented when they affect acceptance criteria or introduce known limitations.

### 36.1. Application Shell Manual Validation

The current Application Shell requires focused browser review of:

- Initial navigation.
- Navigation between layouts.
- Unknown route recovery.
- Browser history behavior.
- Document title changes.
- Keyboard focus.
- Skip link visibility.
- Active section presentation.
- Mobile navigation.
- Desktop management layout.
- Browser zoom.

The applicable responsive and accessibility checklist is maintained in Section 24.2.

A successful automated test execution does not independently establish that these manual checks have been completed.

### 36.2. Recording Manual Validation

A manual validation record should identify, when relevant:

- Application revision.
- Browser.
- Viewport or device context.
- Tested interaction.
- Observed result.
- Known limitations.
- Required corrections.

The current Application Shell automated validation is confirmed.

A complete manual browser validation record has not yet been explicitly established in the recorded evidence.

Manual validation must not be reported as completed solely because a checklist has been proposed or automated tests have passed.

### 36.3. Future Manual Validation

Manual validation should continue during:

- Design tokens implementation.
- Theme management.
- Shared component development.
- Reader implementation.
- Creator workflows.
- Administrative moderation.
- Final MVP stabilization.

The scope of manual review should remain proportionate to the corresponding implementation responsibilities.

## 37. Security Validation

Frontend testing must verify relevant security-related integration behavior.

Key scenarios include:

- Unauthenticated access to public content.
- Authentication requirements for protected operations.
- Administrative access restrictions.
- Resource ownership restrictions.
- CSRF integration.
- Session expiration.
- Logout behavior.
- Unsafe return destination rejection.
- Safe rendering of user-generated text.
- Removal of private state after session changes.

Tests must not introduce production authentication bypasses.

Frontend security tests complement rather than replace backend security testing.

Backend authorization remains the authoritative security boundary.

Dependency audit results should be reviewed as part of relevant dependency changes and release preparation.

A successful npm audit does not establish the absence of all security vulnerabilities.

Repository branch protection and CI execution permissions provide development infrastructure safeguards.

They do not independently establish application security.

### 37.1. Application Shell Security Boundary

The current Application Shell defines route representations for future protected capabilities.

The current implementation does not provide:

- Authentication guards.
- Administrative authorization checks.
- Creator ownership verification.
- Backend resource retrieval.
- Protected mutation operations.

The corresponding routes render temporary placeholders.

Routing tests verify presentation behavior rather than authorized resource access.

The Management Layout section property does not represent authentication or authorization information.

Actual security integration tests must be introduced alongside M03 and subsequent functional milestones.

### 37.2. Dependency Audit Baseline

The latest dependency audit performed during Application Shell development reported zero known vulnerabilities.

React Router was the only additional direct production dependency introduced by the branch.

No subsequent dependencies were added or updated during the accessibility implementation.

This audit result represents the recorded dependency advisory information available at the time of execution.

It is not a comprehensive application security assessment.

## 38. Performance Validation

Performance validation should evolve with actual application functionality.

Initial considerations include:

- Production bundle size.
- Unnecessary API requests.
- Discovery response coordination.
- Image loading behavior.
- Reader responsiveness.
- Sequential upload behavior.
- Unnecessary component rendering.
- Memory usage during continuous reading.

The initial MVP does not establish mandatory performance budgets before representative functionality exists.

Performance findings should guide targeted improvements.

Build duration and bundle size should not be treated as complete measures of end-user application performance.

### 38.1. Application Shell Build Baseline

The current locally validated Application Shell production build reported:

| Metric                          |    Result |
| ------------------------------- | --------: |
| Transformed modules             |       102 |
| HTML                            |   0.39 kB |
| HTML (gzip)                     |   0.26 kB |
| CSS                             |   2.10 kB |
| CSS (gzip)                      |   0.79 kB |
| JavaScript                      | 262.12 kB |
| JavaScript (gzip)               |  82.97 kB |
| Local production build duration |    399 ms |

These measurements establish a historical implementation reference.

They do not establish mandatory future bundle size limits.

### 38.2. Test Execution Performance

The current Application Shell test suite contains 33 tests across five files.

The latest ordinary automated test execution completed in 6.99 seconds.

The latest coverage-enabled execution completed in 6.92 seconds.

Vitest reported significant jsdom environment initialization costs.

These results do not establish a demonstrated need for changing the existing test execution configuration.

The recorded durations are individual observations rather than controlled benchmarks.

Comparisons must consider:

- Operating system.
- Available processor resources.
- Memory availability.
- Worker configuration.
- System load.
- Test suite complexity.
- Coverage instrumentation.

### 38.3. Performance Optimization Boundaries

Performance optimizations should not introduce unnecessary architectural complexity.

The project does not currently require:

- Reduced test isolation.
- Additional test execution frameworks.
- Mandatory bundle size limits.
- Dedicated performance monitoring infrastructure.
- Artificially optimized test assertions.

Future optimization should address reproducible limitations while preserving meaningful validation.

## 39. Pull Request Validation

Each functional pull request should include validation information.

The established pull request structure uses English Markdown and includes:

- Summary.
- Changes.
- Validation.
- Architecture Notes when applicable.

Validation information should identify:

- Relevant automated tests.
- Test execution results.
- Formatting validation.
- Static analysis.
- TypeScript validation.
- Production build results.
- Coverage changes when relevant.
- Manual validation when applicable.
- Known limitations.
- Backend integration implications.

Do not claim that a validation operation was executed when it was not performed.

Planned tests must remain distinguishable from implemented and passing tests.

Documentation-only changes may use proportionate local validation while still satisfying applicable CI checks.

Pull requests targeting `main`, including documentation-only changes, trigger the current CI workflow under the configured workflow events.

Validation results should refer to the latest applicable revision being reviewed.

### 39.1. Local Pull Request Preparation

Before finalizing a functional pull request:

1. Complete the intended implementation scope.
2. Add or update relevant tests.
3. Update affected documentation.
4. Execute appropriate local validation.
5. Review relevant coverage findings.
6. Review the Git diff.
7. Confirm known limitations.
8. Commit and push the intended changes.

The project encourages daily commits and pushes whenever meaningful and coherent progress exists.

A development branch may contain multiple implementation commits before its final pull request preparation.

### 39.2. Remote Validation

The pull request must satisfy the required `Frontend Validation` status check.

The remote validation result must correspond to the latest applicable revision.

Additional commits may invalidate earlier validation results.

The pull request must remain under review until its applicable integration requirements have been satisfied.

### 39.3. Pull Request Review

Review should verify:

- Intended implementation responsibilities.
- Meaningful automated tests.
- Actual validation results.
- Architectural consistency.
- Appropriate documentation changes.
- Dependency changes where applicable.
- Known limitations.
- Absence of unintended changes.

The initial solo-development workflow does not require an additional reviewer approval.

Meaningful review remains necessary.

### 39.4. Branch Synchronization

Before integration, the development branch must satisfy the configured synchronization requirement.

If `main` has changed, the development branch must be updated appropriately.

The resulting required validation must complete successfully.

### 39.5. Merge Readiness

A pull request is ready for integration when:

- The intended scope is complete.
- Applicable local validation is complete.
- The required frontend validation passes.
- The development branch is up to date.
- Outstanding review conversations are resolved.
- The changes have been reviewed.
- Applicable repository protection requirements are satisfied.
- The selected merge method is permitted.

### 39.6. Post-Merge Validation

After integrating a pull request:

1. Synchronize the local `main` branch.
2. Confirm that the expected changes are integrated.
3. Review the CI execution triggered on `main`.
4. Investigate any unexpected validation failure.
5. Record significant findings when relevant.

The resulting main branch revision should remain usable and validated.

Post-merge validation complements the required pre-merge quality gate.

### 39.7. Application Shell Pull Request Status

The current development branch is:

`feature/application-shell`

The latest validated code reference is:

`343c68e`

The Application Shell implementation has completed local code validation.

The current validation preparation status is:

| Responsibility                   | Status        |
| -------------------------------- | ------------- |
| Code implementation              | Completed     |
| Automated tests                  | Passed        |
| Formatting validation            | Passed        |
| ESLint validation                | Passed        |
| TypeScript validation            | Passed        |
| Production build                 | Passed        |
| Code coverage generation         | Completed     |
| Coverage review                  | Completed     |
| Dependency audit                 | Completed     |
| Code commits and remote push     | Completed     |
| Complete manual browser review   | Not confirmed |
| Documentation updates            | In progress   |
| Final integrated validation      | Pending       |
| Final documentation diff review  | Pending       |
| Pull request creation and review | Pending       |
| Required remote validation       | Pending       |
| Protected integration            | Pending       |
| Post-merge CI validation         | Pending       |

The Application Shell local validation results must not be interpreted as an already completed protected pull request integration.

## 40. Definition of Done

A frontend functionality is considered complete when applicable requirements have been satisfied.

### 40.1. Functional Completion

- [ ] The corresponding functional requirements are implemented.
- [ ] The intended user journey is supported.
- [ ] Backend business rules are respected.
- [ ] Relevant resource states are handled correctly.
- [ ] The implementation remains within the approved MVP scope.

### 40.2. Interface Completion

- [ ] Loading states are handled.
- [ ] Success feedback is appropriate.
- [ ] Error states are handled.
- [ ] Empty states are handled.
- [ ] Relevant form validation is implemented.
- [ ] Consequential actions require confirmation.
- [ ] Responsive behavior is validated.
- [ ] Applicable accessibility requirements are considered.

### 40.3. Integration Completion

- [ ] HTTP operations follow verified backend contracts.
- [ ] Authentication and authorization constraints are respected.
- [ ] CSRF behavior is handled where required.
- [ ] Successful mutations reconcile relevant resource state.
- [ ] Duplicate or ambiguous mutations are handled appropriately.

### 40.4. Testing Completion

- [ ] Relevant automated tests are implemented.
- [ ] Successful and unsuccessful scenarios are covered.
- [ ] Regression scenarios are covered where applicable.
- [ ] All executed automated tests pass.
- [ ] Coverage changes are reviewed when relevant.
- [ ] Relevant manual validation is completed.
- [ ] Applicable E2E tests pass once configured.

### 40.5. Technical Completion

- [ ] Formatting validation passes.
- [ ] ESLint validation passes.
- [ ] TypeScript validation passes.
- [ ] Production build succeeds.
- [ ] Architectural boundaries are respected.
- [ ] No unnecessary dependencies are introduced.
- [ ] Relevant documentation is updated.

### 40.6. Integration Workflow Completion

- [ ] Changes are committed to an appropriate development branch.
- [ ] The branch is pushed to the remote repository.
- [ ] A pull request is created.
- [ ] The pull request contains accurate validation information.
- [ ] The applicable development branch is up to date with `main`.
- [ ] The required `Frontend Validation` status check is satisfied.
- [ ] Required validation applies to the latest applicable revision.
- [ ] Outstanding pull request review conversations are resolved.
- [ ] The pull request changes are reviewed.
- [ ] Applicable repository protection requirements are satisfied.
- [ ] The pull request is merged using the configured merge method.
- [ ] The resulting CI execution on `main` is reviewed.

Checklist items apply according to the nature and scope of the change.

Infrastructure that has not yet been introduced must not be represented as an existing validation requirement.

The Definition of Done describes applicable completion responsibilities rather than a claim that all future functionality has already satisfied these criteria.

Successful automated validation does not replace applicable functional, integration, interface, or documentation responsibilities.

### 40.7. Documentation and Infrastructure Completion

Documentation-only and technical infrastructure changes do not necessarily implement user-facing functionality.

Their completion should be evaluated against their actual responsibilities.

Applicable criteria include:

- [ ] The intended technical or documentation responsibility is complete.
- [ ] Relevant configuration is accurate and consistent.
- [ ] Documentation reflects implemented and verified behavior.
- [ ] Planned capabilities remain distinguishable from implemented capabilities.
- [ ] Appropriate local validation is completed.
- [ ] No unrelated changes are introduced.
- [ ] The required remote validation is satisfied.
- [ ] The protected pull request workflow is completed.
- [ ] Known limitations and remaining responsibilities are documented.

Functional acceptance criteria should not be artificially applied to changes that do not implement the corresponding functionality.

Repository-level integration requirements remain applicable to documentation and infrastructure changes.

### 40.8. Application Shell Completion Checklist

The current Application Shell validation preparation includes:

- [x] React Router dependency installed and locally validated.
- [x] Application composition tests established.
- [x] Main Layout tests established.
- [x] Reader Layout tests established.
- [x] Management Layout tests established.
- [x] All thirteen planned MVP route patterns covered.
- [x] Unknown route scenarios covered.
- [x] Navigation between layouts covered.
- [x] Current-page semantics covered.
- [x] Active Studio section behavior covered.
- [x] Document title behavior covered.
- [x] Keyboard-accessible skip link behavior covered.
- [x] Navigation focus transfer covered.
- [x] Search parameter focus preservation covered.
- [x] Keyboard recovery from unknown routes covered.
- [x] All 33 automated tests passing locally.
- [x] Formatting validation passing.
- [x] ESLint validation passing.
- [x] TypeScript validation passing.
- [x] Production build passing.
- [x] Coverage reports generated.
- [x] Coverage limitations reviewed.
- [x] Dependency audit reviewed.
- [x] Seven code commits created and pushed.
- [ ] Applicable manual browser validation confirmed.
- [ ] Affected documentation updates completed.
- [ ] Final integrated local validation completed.
- [ ] Final Git diff reviewed.
- [ ] Documentation changes committed and pushed.
- [ ] Pull request created and reviewed.
- [ ] Required `Frontend Validation` status check satisfied.
- [ ] Applicable repository integration requirements satisfied.
- [ ] Development branch merged into `main`.
- [ ] Continuous integration following integration reviewed successfully.

The Application Shell branch remains in progress until its applicable completion criteria have been satisfied.

## 41. Initial Testing Baseline

This section preserves the historical Technical Foundation validation results and the subsequent Application Shell validation baseline.

The two baselines must remain distinguishable.

### 41.1. Existing Technical Foundation Tests

After the `chore/frontend-tooling` branch, the frontend testing foundation contained two automated component tests.

| Test File          | Responsibility                               |
| ------------------ | -------------------------------------------- |
| `src/App.test.tsx` | Validate initial Metopa application content. |

Implemented scenarios:

- Render the Metopa heading.
- Render the platform description.

This test file was subsequently relocated to `src/app/App.test.tsx` during Application Shell development.

### 41.2. Recorded Technical Foundation Test Results

| Metric          | Result |
| --------------- | -----: |
| Test files      |      1 |
| Automated tests |      2 |
| Passed tests    |      2 |
| Failed tests    |      0 |
| Pass rate       |   100% |

### 41.3. Recorded Technical Foundation Quality Validation

The initial local foundation successfully completed:

- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated component tests.
- V8 coverage generation.
- Production build.
- Integrated local validation.
- npm security audit.

The recorded npm audit reported zero known vulnerabilities at the time of execution.

### 41.4. Recorded Technical Foundation Coverage

| Metric     | Result |
| ---------- | -----: |
| Statements |    50% |
| Branches   |   100% |
| Functions  |   100% |
| Lines      |    50% |

### 41.5. Recorded Technical Foundation Production Build

| Artifact          |      Size |
| ----------------- | --------: |
| HTML              |   0.39 kB |
| HTML (gzip)       |   0.26 kB |
| CSS               |   0.31 kB |
| CSS (gzip)        |   0.20 kB |
| JavaScript        | 219.15 kB |
| JavaScript (gzip) |  68.55 kB |

The initial testing and formatting infrastructure preserved the reported production JavaScript and CSS artifact filenames.

These results establish a historical technical baseline.

### 41.6. First Remote CI Execution

The first successful frontend continuous integration execution was recorded on December 2, 2026.

| Reference                           | Value                    |
| ----------------------------------- | ------------------------ |
| Pull request                        | #4                       |
| Branch                              | `ci/frontend-validation` |
| Workflow                            | `Frontend CI`            |
| Job                                 | `Frontend Validation`    |
| Runner                              | `ubuntu-24.04`           |
| Workflow result                     | Success                  |
| Workflow duration                   | 21 seconds               |
| Job duration                        | 17 seconds               |
| Dependency installation             | Successful               |
| Reported dependency vulnerabilities | 0                        |

The execution validated clean dependency installation, formatting, linting, TypeScript validation, automated tests, coverage generation, and the production build.

### 41.7. First Remote CI Test Results

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      1 |
| Tests passed       |      2 |
| Tests failed       |      0 |
| Statement coverage |    50% |
| Branch coverage    |   100% |
| Function coverage  |   100% |
| Line coverage      |    50% |

The remote execution reproduced the recorded local test results and coverage percentages.

### 41.8. Local and Remote Technical Foundation Comparison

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

Recorded production asset filenames:

- `index-CvAa_uh8.css`
- `index-ZZHtJv34.js`

Matching reported filenames and sizes do not independently establish byte-for-byte equality of every production asset.

The recorded local and remote build durations must not be interpreted as a controlled performance benchmark.

### 41.9. Subsequent Local CI Branch Validation

After the CI-related documentation update, the integrated local validation workflow completed successfully.

| Metric                    | Result |
| ------------------------- | -----: |
| Test files passed         |      1 |
| Automated tests passed    |      2 |
| Automated tests failed    |      0 |
| Test execution duration   | 3.78 s |
| Transformed modules       |     16 |
| Production build duration | 262 ms |

The generated production asset filenames and reported sizes remained unchanged.

The documentation changes did not modify application source code or dependency configuration.

### 41.10. CI Integration History

| Validation Stage                           | Result |
| ------------------------------------------ | ------ |
| Initial local validation                   | Passed |
| Initial pull request CI execution          | Passed |
| Local validation after documentation edits | Passed |
| Final pull request CI execution            | Passed |
| Pull Request #4 integration                | Merged |
| Main branch CI execution                   | Passed |

The exact timing, dependency audit output, and individual coverage measurements from the post-merge execution have not been separately recorded in this document.

The first successful remote execution remains the detailed historical CI baseline.

### 41.11. Repository Protection Baseline

Following successful continuous integration execution on `main`, the initial repository protection configuration was established.

| Capability                         | Status     |
| ---------------------------------- | ---------- |
| Repository ruleset                 | Active     |
| Required pull request integration  | Configured |
| Required frontend validation check | Configured |
| Required branch synchronization    | Configured |
| Required conversation resolution   | Configured |
| Force push protection              | Configured |
| Branch deletion protection         | Configured |
| Merge commit integration           | Configured |
| First protected PR integration     | Validated  |

The final Technical Foundation documentation branch established practical validation of the protected integration workflow.

The corresponding configuration is documented in Section 32.

### 41.12. Technical Foundation Completion

The initial continuous integration infrastructure has been implemented, merged, and successfully validated through pull requests and execution on `main`.

Main branch protection and the required status check have been configured.

The remaining Technical Foundation validation responsibilities were completed through:

`docs/technical-foundation-completion`

The completed milestone closure includes:

- [x] Final documentation update.
- [x] Applicable final local validation.
- [x] Final documentation review.
- [x] Pull request creation targeting protected `main`.
- [x] Required `Frontend Validation` status check.
- [x] Applicable integration requirements.
- [x] Final documentation integration.
- [x] Post-merge continuous integration validation.
- [x] Formal completion of M01.

Completion date:

December 3, 2026.

No E2E tests were required to complete M01 because that responsibility is assigned to M03.

### 41.13. Application Shell Implementation Reference

Current development branch:

`feature/application-shell`

Latest validated code reference:

`343c68e`

The Application Shell was developed through seven focused implementation commits.

| Commit    | Responsibility                    |
| --------- | --------------------------------- |
| `fcf8100` | React Router dependency adoption. |
| `6f054f1` | Application composition.          |
| `a7e2112` | Main Layout.                      |
| `4dc4d15` | Reader Layout.                    |
| `b8ea5c6` | Management Layout.                |
| `bd78876` | Initial routes and navigation.    |
| `343c68e` | Application accessibility.        |

All seven code commits have been pushed to the corresponding remote development branch.

The current documentation updates remain a separate responsibility within the same branch.

### 41.14. Application Shell Test Suite

| Test File                   | Tests |
| --------------------------- | ----: |
| `App.test.tsx`              |     2 |
| `MainLayout.test.tsx`       |     4 |
| `ReaderLayout.test.tsx`     |     2 |
| `ManagementLayout.test.tsx` |     4 |
| `AppRouter.test.tsx`        |    21 |
| **Total**                   |    33 |

The current test suite establishes application composition, layout structure, routing, navigation, and accessibility-related behavior.

#### Application Composition Tests

`src/app/App.test.tsx`

The two tests verify:

- The Metopa heading.
- The platform description.

The tests preserve the original Technical Foundation rendering responsibilities within the new application composition structure.

#### Main Layout Tests

`src/app/layouts/MainLayout.test.tsx`

The four tests verify:

- Shared header and primary navigation.
- Rendering of matched child content.
- Current-page semantics for the home link.
- Navigation to the home route.

#### Reader Layout Tests

`src/app/layouts/ReaderLayout.test.tsx`

The two tests verify:

- Reading content rendering within the primary content region.
- Reuse of the layout for creator preview content.

#### Management Layout Tests

`src/app/layouts/ManagementLayout.test.tsx`

The four tests verify:

- Shared header and contextual management navigation.
- Rendering of matched child content.
- Active Studio section behavior on descendant routes without inappropriate current-page semantics.
- Return navigation to the public application.

#### Routing Integration Tests

`src/app/router/AppRouter.test.tsx`

The 21 tests are distributed as follows:

| Test Group                           | Tests |
| ------------------------------------ | ----: |
| Main Layout routes                   |     5 |
| Reader Layout routes                 |     2 |
| Management Layout routes             |     6 |
| Unknown routes                       |     2 |
| Navigation between layouts           |     1 |
| Keyboard-accessible skip links       |     3 |
| Search parameter focus preservation  |     1 |
| Keyboard recovery from unknown route |     1 |
| **Total**                            |    21 |

The existing route tests also verify document titles and primary content region configuration.

Navigation tests verify relevant focus behavior.

### 41.15. Application Shell Route Test Matrix

The current routing integration suite covers all thirteen planned MVP URL patterns.

| Tested Location                                                       | Expected Heading  | Layout     |
| --------------------------------------------------------------------- | ----------------- | ---------- |
| `/`                                                                   | Metopa            | Main       |
| `/works/example-work`                                                 | Detalhes da obra  | Main       |
| `/login`                                                              | Entrar            | Main       |
| `/register`                                                           | Cadastro          | Main       |
| `/library`                                                            | Minha biblioteca  | Main       |
| `/works/example-work/read/example-installment`                        | Leitor            | Reader     |
| `/studio/works/example-work/installments/example-installment/preview` | Pré-visualização  | Reader     |
| `/studio`                                                             | Creator Studio    | Management |
| `/studio/works/new`                                                   | Criar obra        | Management |
| `/studio/works/example-work`                                          | Gerenciar obra    | Management |
| `/studio/works/example-work/edit`                                     | Editar obra       | Management |
| `/studio/works/example-work/installments/example-installment`         | Editar publicação | Management |
| `/admin/moderation`                                                   | Moderação         | Management |

Representative unknown route scenarios:

| Tested Location   | Expected Heading      | Layout |
| ----------------- | --------------------- | ------ |
| `/unknown`        | Página não encontrada | Main   |
| `/studio/unknown` | Página não encontrada | Main   |

These scenarios verify route resolution and layout responsibilities.

They do not establish actual backend resource availability or completed functional screen behavior.

### 41.16. Application Shell Local Integrated Validation

The final code implementation was validated locally on December 4, 2026.

Executed commands:

```bash
npm run format
npm run check
npm run test:coverage
```

The formatting operation completed without additional changes to the listed project files.

Integrated validation results:

| Validation Responsibility | Result |
| ------------------------- | ------ |
| Prettier formatting check | Passed |
| ESLint                    | Passed |
| TypeScript validation     | Passed |
| Automated tests           | Passed |
| Production build          | Passed |

Automated test execution:

| Metric                  | Result |
| ----------------------- | -----: |
| Test files passed       |      5 |
| Automated tests passed  |     33 |
| Automated tests failed  |      0 |
| Test pass rate          |   100% |
| Test execution duration | 6.99 s |

The integrated local validation completed successfully.

### 41.17. Application Shell Coverage-Enabled Execution

The separate coverage-enabled execution also completed successfully.

| Metric                      | Result |
| --------------------------- | -----: |
| Test files passed           |      5 |
| Automated tests passed      |     33 |
| Automated tests failed      |      0 |
| Coverage execution duration | 6.92 s |
| Statement coverage          | 95.45% |
| Branch coverage             | 87.50% |
| Function coverage           |   100% |
| Line coverage               | 95.45% |

Absolute coverage totals:

| Metric     | Covered | Total |
| ---------- | ------: | ----: |
| Statements |      21 |    22 |
| Branches   |       7 |     8 |
| Functions  |      13 |    13 |
| Lines      |      21 |    22 |

The terminal report and HTML report establish the recorded coverage baseline.

Detailed coverage interpretation is maintained in Section 27.

### 41.18. Application Shell Test Environment Diagnostics

The latest ordinary test execution reported:

| Diagnostic                        |  Result |
| --------------------------------- | ------: |
| Test execution duration           |  6.99 s |
| jsdom environment creations       |       5 |
| Aggregate environment duration    | 10.11 s |
| Environment share of tracked time |     57% |

The coverage-enabled execution reported:

| Diagnostic                        | Result |
| --------------------------------- | -----: |
| Coverage execution duration       | 6.92 s |
| jsdom environment creations       |      5 |
| Aggregate environment duration    | 8.83 s |
| Environment share of tracked time |    55% |

Aggregate environment durations may exceed overall elapsed execution time because work can occur across multiple workers.

These diagnostics do not represent failed tests.

The current test environment and isolation configuration remain unchanged.

The measurements do not establish a need to introduce `vmThreads`, disable isolation, or otherwise modify the current worker configuration.

### 41.19. Application Shell Production Build

The final locally validated production build reported:

| Metric                         |    Result |
| ------------------------------ | --------: |
| Transformed production modules |       102 |
| HTML                           |   0.39 kB |
| HTML (gzip)                    |   0.26 kB |
| CSS                            |   2.10 kB |
| CSS (gzip)                     |   0.79 kB |
| JavaScript                     | 262.12 kB |
| JavaScript (gzip)              |  82.97 kB |
| Production build duration      |    399 ms |

Recorded production asset filenames:

- `index-Db4bebGW.css`
- `index-BlRUO13Q.js`

The production build completed successfully.

These results represent the local application revision associated with commit `343c68e`.

### 41.20. Application Shell Dependency Validation

The latest dependency audit performed during Application Shell development reported zero known vulnerabilities.

The direct dependency inventory was verified using:

```bash
npm ls --depth=0
```

Recorded dependency inventory:

| Dependency Category       | Total |
| ------------------------- | ----: |
| Production dependencies   |     3 |
| Development dependencies  |    19 |
| Total direct dependencies |    22 |

The Application Shell introduced React Router 8.5.3 as its only additional direct production dependency.

No additional testing dependency was required.

The subsequent accessibility implementation did not change dependencies.

The recorded audit result must not be interpreted as a guarantee that all dependencies remain free of vulnerabilities indefinitely.

### 41.21. Automated Test Suite Evolution

The automated test suite evolved incrementally during Application Shell implementation.

| Implementation Stage    | Test Files | Tests Passed |
| ----------------------- | ---------: | -----------: |
| Technical Foundation    |          1 |            2 |
| Application composition |          1 |            2 |
| Main Layout             |          2 |            6 |
| Reader Layout           |          3 |           10 |
| Management Layout       |          5 |           15 |
| Initial routes          |          5 |           28 |
| Accessibility           |          5 |           33 |

The initial routes and navigation implementation established 28 passing automated tests.

The accessibility implementation introduced five additional test scenarios and expanded assertions in existing tests.

The current Application Shell baseline contains 31 more automated tests than the Technical Foundation baseline.

Test quantity remains an implementation observation rather than a mandatory delivery target.

### 41.22. Technical Baseline Comparison

| Metric              | Technical Foundation | Application Shell |
| ------------------- | -------------------: | ----------------: |
| Test files          |                    1 |                 5 |
| Tests passed        |                    2 |                33 |
| Tests failed        |                    0 |                 0 |
| Statement coverage  |                  50% |            95.45% |
| Branch coverage     |                 100% |            87.50% |
| Function coverage   |                 100% |              100% |
| Line coverage       |                  50% |            95.45% |
| Transformed modules |                   16 |               102 |
| HTML                |              0.39 kB |           0.39 kB |
| CSS                 |              0.31 kB |           2.10 kB |
| CSS (gzip)          |              0.20 kB |           0.79 kB |
| JavaScript          |            219.15 kB |         262.12 kB |
| JavaScript (gzip)   |             68.55 kB |          82.97 kB |

The Application Shell introduces additional application behavior, additional executable source code, and more meaningful interaction coverage.

The lower aggregate branch coverage does not independently establish a quality regression.

These measurements provide historical references for future implementation.

### 41.23. Accessibility Implementation Comparison

The accessibility implementation extends the initial route and navigation baseline.

| Metric                    | Initial Routes | Accessibility |
| ------------------------- | -------------: | ------------: |
| Tests passed              |             28 |            33 |
| Tests failed              |              0 |             0 |
| Statement coverage        |         88.88% |        95.45% |
| Branch coverage           |           100% |        87.50% |
| Function coverage         |           100% |          100% |
| Line coverage             |         88.88% |        95.45% |
| Transformed modules       |            100 |           102 |
| CSS                       |        1.68 kB |       2.10 kB |
| CSS (gzip)                |        0.61 kB |       0.79 kB |
| JavaScript                |      261.24 kB |     262.12 kB |
| JavaScript (gzip)         |       82.72 kB |      82.97 kB |
| Production build duration |         368 ms |        399 ms |

The accessibility implementation increased recorded statement and line coverage by 6.57 percentage points.

The branch coverage difference reflects an additional uncovered conditional path.

The combined gzip-compressed CSS and JavaScript size increased by 0.43 kB.

These changes are recorded for implementation history.

They do not establish a need for additional dependencies or immediate performance optimization.

### 41.24. Application Shell Validation Interpretation

The current recorded validation establishes:

- Successful local execution of all configured automated tests.
- Successful component and routing integration testing.
- Successful formatting validation.
- Successful static analysis.
- Successful TypeScript validation.
- Successful V8 coverage generation.
- Successful production build.
- Recorded dependency audit review.
- Preservation of the established test infrastructure.

The current validation does not independently establish:

- Successful remote Application Shell CI execution.
- Completed protected integration of the Application Shell branch.
- Complete responsive browser validation.
- Complete accessibility conformance.
- Functional backend integration.
- Authentication correctness.
- Authorization correctness.
- Complete user journey implementation.
- Production readiness.

These responsibilities must be evaluated through their corresponding implementation and validation activities.

### 41.25. Remaining Application Shell Validation Responsibilities

The current remaining responsibilities include:

- Confirm applicable manual browser validation.
- Complete affected documentation updates.
- Execute consolidated formatting and integrated local validation.
- Review the final Git diff.
- Commit and push documentation changes.
- Create and review the corresponding pull request.
- Confirm successful required remote validation.
- Satisfy applicable repository integration requirements.
- Merge the development branch into `main`.
- Synchronize the local main branch.
- Confirm successful continuous integration following integration.

The Application Shell branch remains in progress until the applicable completion conditions have been satisfied.

No additional HTTP integration, authentication, backend services, or Playwright infrastructure is required to complete the current structural implementation.

## 42. Testing Implementation Roadmap

Testing infrastructure evolves alongside the frontend implementation roadmap.

| Milestone                                   | Testing Responsibility                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| M01 — Technical Foundation                  | Establish unit and component testing, coverage, local validation, CI, and branch protection. |
| M02 — Visual Foundation and Navigation      | Validate layouts, routing, navigation, shared components, and themes.                        |
| M03 — HTTP and Authentication               | Validate HTTP behavior, sessions, authentication, and initial E2E infrastructure.            |
| M04 — Public Discovery                      | Validate search, filtering, pagination, and work details.                                    |
| M05 — Reading Experience                    | Validate navigation, presentation modes, and reader behavior.                                |
| M06 — Personal Library and Reading Progress | Validate membership, progress persistence, and resumption.                                   |
| M07 — Creator Work Management               | Validate work forms, metadata, covers, and deletion.                                         |
| M08 — Creator Publication                   | Validate drafts, uploads, ordering, preview, and publication.                                |
| M09 — Reporting and Moderation              | Validate reporting, moderation decisions, and restoration.                                   |
| M10 — MVP Stabilization                     | Execute complete regression, accessibility, responsive, and integration validation.          |

The detailed implementation sequence is maintained in the [Frontend Roadmap](./ROADMAP.md).

Testing must be performed incrementally rather than concentrated exclusively in the final stabilization milestone.

### 42.1. M01 Testing Status

**Status:** Completed.

The Technical Foundation established:

- Automated component testing.
- Shared test initialization.
- V8 coverage reporting.
- Integrated local validation.
- Operational GitHub Actions.
- Active main branch protection.
- Required frontend validation.
- Validated protected pull request integration.

The milestone was completed on December 3, 2026.

### 42.2. M02 Testing Status

**Status:** In progress.

The Application Shell establishes:

- Application composition tests.
- Layout tests.
- Routing integration tests.
- Navigation tests.
- Unknown route tests.
- Accessibility-related interaction tests.

The remaining M02 testing responsibilities include:

- Application Shell final validation and protected integration.
- Design tokens behavior.
- Theme preference resolution.
- Theme preference persistence.
- Initial shared UI component behavior.
- Applicable manual responsive validation.
- Applicable accessibility review.
- Preservation of existing application regression coverage.

### 42.3. Next Testing Responsibilities

Following successful Application Shell integration, development will proceed with:

`feature/design-tokens`

Relevant testing responsibilities include:

- Theme resolution.
- System preference handling.
- Explicit theme selection.
- Preference persistence.
- Preservation of existing layout and routing behavior.
- Applicable accessibility-related document state.

The subsequent `feature/shared-ui` branch will introduce tests alongside reusable interface components.

M03 will extend the testing infrastructure with HTTP integration, authentication, and browser-based end-to-end validation.

The current required frontend validation job must remain operational as additional testing responsibilities are introduced.

## 43. Current and Planned Quality Infrastructure

| Capability                                 | Status                               |
| ------------------------------------------ | ------------------------------------ |
| Vitest                                     | Operational                          |
| React Testing Library                      | Operational                          |
| jsdom                                      | Operational                          |
| Shared test initialization                 | Operational                          |
| Initial component tests                    | Operational                          |
| Application composition tests              | Locally validated                    |
| Main Layout tests                          | Locally validated                    |
| Reader Layout tests                        | Locally validated                    |
| Management Layout tests                    | Locally validated                    |
| React Router MemoryRouter                  | Established                          |
| Routing integration tests                  | Locally validated                    |
| Unknown route handling tests               | Locally validated                    |
| Document title tests                       | Locally validated                    |
| Navigation focus tests                     | Locally validated                    |
| Keyboard-accessible skip link tests        | Locally validated                    |
| Search parameter focus tests               | Locally validated                    |
| Coverage reporting                         | Operational                          |
| Formatting validation                      | Operational                          |
| ESLint validation                          | Operational                          |
| TypeScript validation                      | Operational                          |
| Production build validation                | Operational                          |
| Integrated local validation                | Operational                          |
| GitHub Actions                             | Operational                          |
| Clean dependency installation in Linux CI  | Validated during M01                 |
| Remote tests and coverage                  | Validated during M01                 |
| Vitest job summary                         | Validated during M01                 |
| Pull request CI execution                  | Validated during M01                 |
| CI execution on `main`                     | Validated during M01                 |
| Main branch protection ruleset             | Active                               |
| Required frontend validation status check  | Configured                           |
| Required branch synchronization            | Configured                           |
| Required conversation resolution           | Configured                           |
| Force push protection                      | Configured                           |
| Branch deletion protection                 | Configured                           |
| Merge commit integration                   | Configured                           |
| First protected pull request integration   | Validated                            |
| Manual workflow dispatch                   | Configured; not separately validated |
| Application Shell remote CI execution      | Pending                              |
| Application Shell manual browser review    | Not confirmed                        |
| Theme management tests                     | Planned                              |
| Shared UI component tests                  | Planned                              |
| HTTP client tests                          | Planned                              |
| Authentication tests                       | Planned                              |
| Feature-specific test suites               | Planned                              |
| Playwright                                 | Planned                              |
| Real backend E2E environment               | Planned                              |
| Mandatory coverage thresholds              | Deferred                             |
| Additional browser projects                | Deferred                             |
| Dedicated visual regression infrastructure | Deferred                             |
| Additional automated accessibility tooling | Optional                             |

The status reflects the completed Technical Foundation and the locally validated Application Shell code implementation.

Operational infrastructure, locally validated behavior, configured repository requirements, and completed protected integration must remain distinguishable.

Planned and deferred capabilities must not be represented as already implemented.

The status register must be reviewed as infrastructure and functional capabilities evolve.

## 44. Testing Boundaries

The initial MVP does not require:

- Multiple competing test runners.
- Multiple competing E2E frameworks.
- A mandatory paid testing platform.
- A mandatory external browser testing service.
- Comprehensive visual snapshot testing.
- Artificial 100% code coverage.
- A dedicated test management platform.
- A complete performance benchmarking platform.
- An automated replacement for manual accessibility review.
- A separate test file for every production source file.
- A fixed testing pyramid ratio.

Additional testing infrastructure may be introduced when justified by application complexity or identified risks.

The current continuous integration and repository protection strategy does not require:

- Mandatory approval from an additional reviewer.
- External code quality reporting services.
- External coverage reporting services.
- Persistent coverage artifacts.
- Mandatory minimum coverage percentages.
- Production deployment validation.
- A separate browser-based E2E status check before its infrastructure is established.

These boundaries preserve the initial lightweight development and quality infrastructure.

Additional validation responsibilities may become mandatory when their implementation and reliability justify repository-level enforcement.

The current Application Shell does not require artificial tests for unsupported route configurations merely to exercise every conditional implementation path.

Coverage limitations should remain visible and be evaluated according to meaningful application behavior.

## 45. Testing Decisions Summary

| Decision                      | Selected Approach                                          |
| ----------------------------- | ---------------------------------------------------------- |
| Automated test runner         | Vitest                                                     |
| Component testing             | React Testing Library                                      |
| User interaction testing      | Testing Library user-event                                 |
| DOM environment               | jsdom                                                      |
| Test organization             | Colocated unit and component tests                         |
| Test imports                  | Explicit                                                   |
| Shared test initialization    | DOM assertions and component cleanup                       |
| Routing integration testing   | React Router MemoryRouter                                  |
| Route scenario distribution   | Parameterized tests where appropriate                      |
| Navigation assertions         | Semantic and observable outcomes                           |
| Focus assertions              | DOM-focused element assertions                             |
| Search parameter observation  | Router location within the test context                    |
| Initial HTTP testing          | Controlled Fetch responses                                 |
| Request interception library  | Optional when justified                                    |
| Coverage provider             | V8                                                         |
| Coverage reporting            | Text, HTML, and LCOV                                       |
| Coverage scope                | Production source files, including untested entry points   |
| Coverage thresholds           | Deferred until justified                                   |
| Coverage interpretation       | Meaningful tested behavior rather than percentages alone   |
| Test environment isolation    | Preserve established Vitest isolation behavior             |
| Browser-based E2E framework   | Playwright, planned                                        |
| Initial E2E browser           | Chromium                                                   |
| Initial E2E environment       | Linux-based continuous integration                         |
| Backend E2E reference         | Explicitly versioned backend                               |
| E2E database                  | Isolated PostgreSQL                                        |
| E2E file storage              | Isolated test storage                                      |
| Test data                     | Controlled and independent                                 |
| Continuous integration        | GitHub Actions                                             |
| CI dependency installation    | `npm ci`                                                   |
| CI test execution             | Coverage-enabled automated tests                           |
| Required status check         | `Frontend Validation`                                      |
| Repository protection         | Active `Protect main` ruleset                              |
| Merge strategy                | Merge commits                                              |
| Required reviewer approval    | Not required by the initial solo-development configuration |
| Coverage artifact persistence | Deferred until justified                                   |
| Accessibility testing         | Automated interaction tests and manual browser evaluation  |
| Responsive behavior           | Browser-based and manual validation                        |
| Development validation        | Incremental and proportionate                              |
| Documentation validation      | Consolidated when appropriate                              |
| Final PR validation           | Integrated local checks and required remote validation     |
| Post-merge validation         | CI execution on the resulting main branch revision         |
| Regression strategy           | Preserve tests for meaningful corrected behavior           |

These decisions establish the initial testing, quality, and protected integration baseline.

Planned testing capabilities remain subject to implementation and appropriate validation.

The initial repository protection configuration must evolve deliberately when additional quality gates become necessary.

## 46. Testing Strategy Evolution

The testing strategy must remain aligned with the frontend requirements, architecture, backend contracts, and implementation roadmap.

Changes to testing infrastructure should document:

- The problem being addressed.
- The limitations of the existing approach.
- The selected testing solution.
- Dependency implications.
- Runtime compatibility.
- CI implications.
- Repository protection implications.
- Maintenance cost.
- Expected quality benefits.

The project should prioritize:

- Meaningful automated validation.
- Deterministic test execution.
- Clear and maintainable tests.
- Reliable backend integration.
- Accessibility-oriented behavior.
- Proportionate development practices.
- Reproducible validation environments.
- Controlled introduction of additional quality gates.

The Technical Foundation established the initial automated testing and protected integration infrastructure.

The Application Shell extends this foundation with layout, routing, navigation, and accessibility-related tests.

The current locally validated Application Shell test suite contains 33 passing automated tests across five files.

The current coverage configuration and test environment remain unchanged.

Subsequent implementation branches must preserve meaningful existing regression coverage while introducing new tests according to actual requirements.

The next testing responsibilities include design tokens, theme management, and initial shared interface components.

HTTP integration, authentication, and browser-based end-to-end testing will follow during M03.

The testing strategy should evolve alongside implemented functionality rather than anticipate unnecessary infrastructure.

Successful validation must remain associated with the actual revision and execution context.

Local validation, remote validation, manual review, functional acceptance, and protected integration are complementary responsibilities.

The objective is not to maximize the number of tests, coverage percentages, or validation tools.

The objective is to provide meaningful confidence that Metopa remains reliable, maintainable, accessible, and functionally correct throughout incremental development.
