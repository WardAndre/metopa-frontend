# Frontend Testing Strategy

## 1. Purpose and Testing Principles

This document defines the testing strategy, automated validation, quality
gates, manual review procedures, and acceptance criteria for the Metopa
frontend MVP.

Testing prioritizes observable user behavior, reliable backend integration,
maintainability, accessibility, and regression prevention.

This document is the primary reference for frontend test scenarios,
coverage measurements, validation evidence, and quality requirements.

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
- Support reproducible builds and independent frontend evolution.

### 1.2. Testing Principles

- Test observable behavior rather than unnecessary implementation details.
- Prefer deterministic and independently executable tests.
- Introduce tests alongside corresponding implementation changes.
- Cover successful and unsuccessful scenarios.
- Prefer meaningful assertions and appropriate semantic queries.
- Mock external boundaries rather than unnecessary internal components.
- Isolate tests from production data and infrastructure.
- Preserve meaningful regression coverage.
- Balance testing cost against implementation risk.
- Record only validation outcomes supported by actual evidence.

Test quantity and coverage percentages are quality indicators rather than
isolated implementation objectives.

A passing automated suite does not independently establish complete
functional, visual, accessibility, or security correctness.

### 1.3. Current Implementation Context

M01 — Technical Foundation was completed on December 3, 2026.

Development is progressing through M02 — Visual Foundation and Navigation.

| Branch                      | Status                                        |
| --------------------------- | --------------------------------------------- |
| `feature/application-shell` | Completed and integrated — PR #6              |
| `feature/design-tokens`     | Completed and integrated — PR #7              |
| `feature/shared-ui`         | Implementation validated; integration pending |

The Application Shell was integrated through pull request #6, with merge
commit `3fa7fa5`.

The Design Tokens branch was integrated through pull request #7 on
December 8, 2026.

Its final branch commit is `e07d273`, and its merge commit is `f8ee835`.

Required pull request validation and post-merge continuous integration
completed successfully.

The latest validated Shared UI code reference is `8095882`.

The current automated testing foundation covers:

- Application composition.
- Shared layouts.
- Client-side routing.
- General and contextual navigation.
- Structural accessibility.
- Navigation focus management.
- Theme preference resolution.
- Browser preference persistence.
- Provider lifecycle and cleanup.
- Native theme selection.
- Shared Button interactions.
- Native Input and Select behavior.
- Accessible field descriptions and errors.
- Loading feedback.
- Operational error presentation.
- Empty content presentation.

The initial Shared UI implementation contributes 39 automated tests
across six additional component test files.

Consolidated local automated validation was successfully executed on
December 8, 2026, following manual browser review and removal of the
temporary Shared UI development preview.

All 94 automated tests across 13 test files passed.

All 55 previously established automated tests remain passing.

All six initial shared UI components achieved 100% coverage across
the four reported V8 coverage metrics.

The developer confirmed successful local manual browser review,
including component presentation in Light, Dark, and System theme modes.

All 21 queried CSS custom properties were available.

Documentation closure, final documentation review, protected pull request
integration, and post-merge validation remain pending for Shared UI.

HTTP integration, authentication, functional feature tests, and browser-based
end-to-end testing remain planned.

## 2. Testing Levels and Technology Stack

### 2.1. Testing Levels

The frontend uses four complementary automated testing levels.

| Level            | Responsibility                                    |
| ---------------- | ------------------------------------------------- |
| Unit             | Independently testable logic and transformations. |
| Component        | Observable React interface behavior.              |
| HTTP integration | Request construction and response interpretation. |
| End-to-end       | Complete workflows in a real browser environment. |

Routing, provider, and application composition tests are established
specializations of component testing.

Manual browser validation complements automated testing.

No fixed testing pyramid ratio is required.

The appropriate distribution depends on implementation complexity,
behavior, and risk.

### 2.2. Unit Testing

Unit tests should validate independently testable responsibilities such as:

- Reader navigation and page ordering.
- Reading position transformations.
- Search parameters and pagination.
- Form validation.
- HTTP request construction.
- Error normalization.
- Theme preference resolution.
- Session state transitions.
- Reading progress coordination.

Pure functions should be preferred when they improve implementation clarity
and testability.

Unit tests must not require a running backend.

### 2.3. Component and Integration Testing

Component tests should verify relevant rendering, semantics, user
interactions, application state, loading states, error feedback, navigation,
and confirmation behavior.

Routing integration tests exercise actual route configuration and shared
layouts through React Router.

Provider tests exercise the actual provider through its public consumption
contract.

Application composition tests verify that established providers, routing,
layouts, and shared components work together.

Shared UI component tests verify their observable behavior through
explicit properties, native HTML semantics, accessible queries, and
simulated user interactions.

The shared components do not require application-level providers or
backend services to execute their focused tests.

ErrorState and EmptyState tests exercise their composition with the
actual shared Button rather than substituting an artificial action
component.

These tests remain independent of backend services.

### 2.4. HTTP Integration Testing

HTTP integration tests will verify:

- Request methods, paths, parameters, headers, and bodies.
- Session-compatible credential behavior.
- CSRF information.
- Response parsing and error normalization.
- Request cancellation.
- Mutation safety and state reconciliation.

The initial strategy uses controlled Fetch responses.

Mocked HTTP tests do not independently establish compatibility with the
actual backend.

### 2.5. End-to-End Testing

End-to-end tests will exercise important user journeys using a real browser,
the actual frontend, a pinned backend revision, and isolated test resources.

Playwright is the selected E2E framework.

Its implementation remains planned for M03 — HTTP and Authentication.

E2E tests should complement rather than indiscriminately duplicate unit
and component tests.

Temporary manual development previews do not establish automated
end-to-end testing infrastructure.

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

Vitest provides spies, mocks, browser global stubs, and lifecycle
utilities.

Testing Library user-event supports the existing native control
interaction tests, including button activation, typing, keyboard
interaction, and option selection.

The Design Tokens and Shared UI implementations introduce no additional
testing dependencies.

The authoritative technology baseline is maintained in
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

The initial Shared UI implementation does not require Storybook,
a separate component testing framework, or permanent component preview
infrastructure.

## 3. Test Organization and Configuration

### 3.1. Test Organization

Unit, component, provider, and routing integration tests remain colocated
with their corresponding source files.

Current test locations:

```text
src/
├── app/
│   ├── layouts/
│   │   ├── MainLayout.test.tsx
│   │   ├── ManagementLayout.test.tsx
│   │   └── ReaderLayout.test.tsx
│   ├── providers/
│   │   └── ThemeProvider.test.tsx
│   ├── router/
│   │   └── AppRouter.test.tsx
│   └── App.test.tsx
├── shared/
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
    └── setup.ts
```

The current inventory contains thirteen automated test files.

Each of the six general-purpose shared UI components has a colocated
automated test file.

SkipLink is exercised through routing integration tests.

The shared theme context is exercised through provider and selector tests.

A dedicated test file is not required for every production source file
when its behavior is appropriately covered by a higher-level test.

Future feature tests should remain within their corresponding feature
boundaries.

Illustrative organization:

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

The example represents future feature organization rather than currently
implemented discovery files.

### 3.2. Test Naming

Preferred file naming conventions:

- `*.test.ts`
- `*.test.tsx`

The configured test discovery also supports `*.spec.ts` and `*.spec.tsx`.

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

Future functional examples include:

```text
displays an empty state when no works are available
prevents duplicate publication submissions
```

Test names should remain understandable in terminal and CI reports.

### 3.3. Vitest Configuration

The established configuration is maintained in `vite.config.ts`.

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

Vitest global test functions are disabled.

Tests explicitly import the functions required by their implementation.

The configuration has been preserved throughout Application Shell,
Design Tokens, and Shared UI development.

The shared UI test files are discovered through the existing test
inclusion pattern.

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

The initial Shared UI tests reuse the existing setup without modification.

The availability of jest-dom does not imply that every conceivable
DOM assertion is provided as a registered matcher.

Tests should use supported assertions or relevant native DOM properties.

### 3.5. Test Environment

jsdom provides DOM functionality without launching a real browser.

It supports component rendering, DOM assertions, controlled browser
state, and simulated user interactions.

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

Vitest has reported informational diagnostics regarding jsdom environment
initialization costs.

These diagnostics do not represent test failures.

The established isolation configuration remains unchanged.

Alternative worker pools, including `vmThreads`, or reduced isolation
should only be evaluated when reproducible performance limitations
justify the change.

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
the accessible name computation follows its own rules.

Tests should evaluate the relevant accessible naming contract rather
than assume that whitespace between separate rendered elements is
always preserved identically.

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
- A selected option is represented by native selection state.
- A field description is associated with its control.
- An optional interface action invokes its supplied callback.

Focused component tests may verify delegated callback behavior.

Application integration tests should verify the resulting application
state.

CSS class and document attribute assertions do not independently establish
visual correctness.

Native element state may be verified through supported DOM assertions
or appropriately typed DOM properties.

For example:

```tsx
expect(select).toHaveValue('a')
```

An option's native selection state can also be inspected through its
`selected` property or an appropriate supported assertion.

Illustrative assertion:

```tsx
const option = screen.getByRole<HTMLOptionElement>('option', {
  name: 'Categoria A',
})

expect(option.selected).toBe(true)
```

These examples describe supported assertion approaches rather than
a requirement to use identical syntax in every component test.

Unsupported matchers must not be introduced under the assumption that
they are available through jest-dom.

### 4.3. Routing Test Context

Focused routing tests use MemoryRouter and the actual ThemeProvider.

The current rendering helper follows this approach:

```tsx
function renderRouter(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRouter />
    </MemoryRouter>,
    {
      wrapper: ThemeProvider,
    },
  )
}
```

Tests rendering AppRouter directly must provide the required router and
theme contexts.

Tests rendering App must not introduce another router or ThemeProvider,
because App already establishes both.

ReaderLayout tests may remain focused on the layout itself because its
dedicated color scheme is provided through CSS rather than shared context
consumption.

### 4.4. Provider Test Context

The ThemeProvider tests exercise its public `useTheme()` contract.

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

Tests should distinguish selected preference from effective theme.

Example assertions:

```tsx
expect(result.current.preference).toBe('dark')
expect(result.current.resolvedTheme).toBe('dark')

expect(document.documentElement).toHaveAttribute('data-theme', 'dark')

expect(window.localStorage.getItem('metopa.theme')).toBe('dark')
```

Private provider implementation functions should not be exposed solely
for testing.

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

The suite also establishes clean preference and document state before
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

The initial shared UI component labels, descriptions, error messages,
option values, and callbacks are local test data.

They do not establish actual backend validation responses or supported
domain enumerations.

Future API fixtures must follow verified endpoint and response contracts.

Initial HTTP integration tests may mock Fetch through Vitest.

Avoid mocking the complete feature API when its HTTP behavior is the
responsibility under test.

Request interception libraries may be introduced if actual testing
complexity justifies them.

### 4.12. Shared UI Component Testing

General-purpose shared UI components should be tested independently of
application composition when their contracts do not require application
context.

Button, Input, Select, LoadingIndicator, ErrorState, and EmptyState do
not require ThemeProvider, BrowserRouter, or a running backend for
their focused automated tests.

Shared visual values are resolved through CSS rather than through
direct component consumption of theme context.

The component tests should therefore not introduce an artificial theme
provider solely to simulate ordinary component rendering.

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

Their tests should evaluate contextual presentation and delegated actions
rather than duplicate every assertion already maintained by the Button
suite.

Consumer tests remain responsible for the feature-specific consequences
of these interactions.

For example, a Button test may establish that an action callback is
invoked, while an authentication test must establish that the resulting
login operation follows the verified backend contract.

### 4.13. Native Control and Dynamic Feedback Assertions

Accessible names, descriptions, native properties, and contextual
message roles should remain distinct testing responsibilities.

For form controls, relevant assertions include:

```tsx
expect(input).toBeRequired()
expect(input).toBeDisabled()
expect(input).toHaveAccessibleDescription('Informe um e-mail válido.')
expect(input).toHaveAttribute('aria-invalid', 'true')
```

The exact expected description must reflect the corresponding
component properties and rendered associations.

A field error should not be considered accessible solely because its
text exists somewhere in the document.

The relevant association with the affected control must also be
verified.

LoadingIndicator provides status semantics.

ErrorState provides alert semantics for its message.

EmptyState provides status semantics for its message.

Illustrative queries:

```tsx
screen.getByRole('status')
screen.getByRole('alert')
```

Tests can establish that a message region exists, contains the expected
content, and remains appropriately represented when its properties
change.

They cannot independently establish actual screen reader announcement
timing or compatibility.

Where a decorative element is excluded from the accessibility tree,
tests may verify its explicit accessibility contract.

Decorative CSS animation behavior remains a browser validation
responsibility.

## 5. Established Automated Test Scenarios

### 5.1. Current Test Inventory

| Test File                   | Application Shell | Design Tokens | Shared UI |
| --------------------------- | ----------------: | ------------: | --------: |
| `App.test.tsx`              |                 2 |             3 |         3 |
| `MainLayout.test.tsx`       |                 4 |             4 |         4 |
| `ReaderLayout.test.tsx`     |                 2 |             2 |         2 |
| `ManagementLayout.test.tsx` |                 4 |             4 |         4 |
| `AppRouter.test.tsx`        |                21 |            21 |        21 |
| `ThemeProvider.test.tsx`    |                 0 |            16 |        16 |
| `ThemeSelector.test.tsx`    |                 0 |             5 |         5 |
| `Button.test.tsx`           |                 0 |             0 |         9 |
| `Input.test.tsx`            |                 0 |             0 |         8 |
| `Select.test.tsx`           |                 0 |             0 |         8 |
| `LoadingIndicator.test.tsx` |                 0 |             0 |         4 |
| `ErrorState.test.tsx`       |                 0 |             0 |         5 |
| `EmptyState.test.tsx`       |                 0 |             0 |         5 |
| **Total**                   |            **33** |        **55** |    **94** |

The Design Tokens implementation adds 22 tests and extends relevant
assertions in existing layout and routing tests.

The Shared UI implementation adds 39 tests across six additional
component test files.

| Implementation Baseline | Test Files | Passing Tests | Additional Tests |
| ----------------------- | ---------: | ------------: | ---------------: |
| Technical Foundation    |          1 |             2 |                2 |
| Application Shell       |          5 |            33 |               31 |
| Design Tokens           |          7 |            55 |               22 |
| Shared UI               |         13 |            94 |               39 |

An unchanged test count does not imply that the corresponding test file
remains unchanged.

All thirteen test files passed in the latest consolidated local validation.

All 55 previously established tests remain passing.

### 5.2. Application Composition

The App suite preserves the original scenarios:

- Render the Metopa heading.
- Render the platform description.

The additional integration scenario verifies:

1. Initial system preference.
2. Explicit dark preference selection.
3. Effective document theme synchronization.
4. Preference persistence.
5. Navigation to Creator Studio.
6. Continued dark preference selection.
7. Return navigation to the home route.
8. Continued theme state consistency.

The scenario exercises the actual application composition, including
ThemeProvider and BrowserRouter.

The initial Shared UI implementation does not alter the application
composition or introduce additional production routes.

### 5.3. Shared Layout Tests

The MainLayout suite contains four tests covering its general navigation,
semantic content structure, matched content, and relevant header behavior.

The ManagementLayout suite contains four tests covering contextual
navigation, matched child content, return navigation, and Studio
active-section behavior.

Main and Management header assertions include the accessible theme
preference control.

The ReaderLayout suite contains two tests covering matched reading and
preview content within the primary semantic content region.

Routing integration tests additionally verify the absence of the general
header, application navigation, management navigation, skip link, and
ThemeSelector from reader routes.

Actual dark reader rendering is a browser validation responsibility.

### 5.4. Routing Test Distribution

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

The current suite exercises actual route matching and layout composition
rather than mocked navigation functions.

### 5.5. Route Test Matrix

All thirteen planned MVP URL patterns are represented.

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

Route tests verify structural presentation rather than completed feature
behavior or backend resource availability.

The temporary Shared UI development preview does not constitute an
additional application route or MVP screen.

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

| Context | Expected Title Format  |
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

Fragment-only behavior represents the established policy rather than
a separate dedicated automated test.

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
behavior require manual or browser-based validation.

### 5.8. ThemeProvider Test Scenarios

The ThemeProvider suite contains 16 test cases.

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

The tests exercise the actual provider through its public context
contract.

Recoverable browser capability limitations remain distinct from invalid
application composition.

### 5.9. ThemeSelector Test Scenarios

The ThemeSelector suite contains five test cases.

| Scenario                     | Expected Behavior                                   |
| ---------------------------- | --------------------------------------------------- |
| Available preference options | Expose Sistema, Claro, and Escuro accessibly.       |
| Explicit dark preference     | Display the selected dark preference.               |
| Select light from system     | Invoke the preference change operation with light.  |
| Select dark from system      | Invoke the preference change operation with dark.   |
| Select system from dark      | Invoke the preference change operation with system. |

The native control is identified through its accessible name `Tema`.

Routing and layout tests verify the appropriate placement of the selector.

Both public reading and creator preview omit the selector.

The introduction of the general-purpose Select component does not
replace or modify the established ThemeSelector tests.

### 5.10. Shared UI Component Test Scenarios

The initial Shared UI implementation establishes six focused component
test suites.

| Component        | Tests | Latest Result |
| ---------------- | ----: | ------------- |
| Button           |     9 | Passed        |
| Input            |     8 | Passed        |
| Select           |     8 | Passed        |
| LoadingIndicator |     4 | Passed        |
| ErrorState       |     5 | Passed        |
| EmptyState       |     5 | Passed        |
| **Total**        |    39 | Passed        |

All six suites passed in the consolidated December 8, 2026, validation.

Detailed component property contracts and visual conventions are
maintained in [Design System](./DESIGN_SYSTEM.md).

#### Button Test Scenarios

Test file:

```text
src/shared/ui/Button/Button.test.tsx
```

The Button suite contains nine tests.

The recorded test descriptions are:

1. `renders an accessible button`
2. `uses button as the default type`
3. `handles click interactions`
4. `prevents interactions when disabled`
5. `displays loading feedback and prevents interactions while loading`
6. `does not submit a form by default`
7. `supports explicit form submission`
8. `supports keyboard activation`
9. `supports additional native button properties`

The corresponding responsibilities are:

| Scenario                 | Expected Behavior                                |
| ------------------------ | ------------------------------------------------ |
| Accessible rendering     | Expose a native button with an accessible name.  |
| Default button type      | Use `type="button"` when no type is supplied.    |
| Click interaction        | Invoke the supplied action callback.             |
| Disabled state           | Prevent ordinary activation.                     |
| Loading state            | Display loading feedback and prevent activation. |
| Default form behavior    | Avoid unintended form submission.                |
| Explicit form submission | Submit when configured with `type="submit"`.     |
| Keyboard activation      | Preserve native keyboard interaction.            |
| Additional native props  | Preserve supported native button properties.     |

The loading scenario also concerns the native disabled state and
the `aria-busy` accessibility contract.

The component preserves its action content while appending loading
feedback.

The initial focused execution identified a mismatch between the expected
accessible name and the name computed in the test environment.

The expected name was:

```text
Entrar (Carregando…)
```

The computed accessible name was:

```text
Entrar(Carregando…)
```

The visible DOM contained the action content and a separate loading
message span.

The test expectation was adjusted to account for the observed accessible
name computation while preserving the intended loading feedback and
interaction assertions.

The subsequent focused execution passed all nine tests.

The recorded failure does not establish that visible loading feedback
was absent or that native disabled behavior failed.

The Button suite verifies component-level interaction behavior.

Actual operation lifecycle management, backend mutation safety, and
duplicate submission prevention remain consumer responsibilities.

#### Input Test Scenarios

Test file:

```text
src/shared/ui/Input/Input.test.tsx
```

The Input suite contains eight tests.

The established component testing responsibilities include:

- Accessible text input rendering.
- Associated visible labels.
- Automatically generated and explicit identifiers.
- Relevant native references.
- Description and error associations.
- Native required and disabled behavior.
- Additional native input properties.
- Controlled and uncontrolled input behavior.

The recorded execution explicitly confirms the accessible text input
rendering scenario and the complete eight-test suite.

The responsibilities listed above summarize the component validation
scope rather than reproduce an independently captured list of all eight
exact test descriptions.

Input uses the native HTML `input` element.

Its field descriptions and errors must remain associated with the
corresponding control.

A supplied error establishes the applicable invalid-state representation.

Consumer-provided native field properties remain part of the public
component contract.

The component does not determine feature-specific validation rules.

Tests of authentication, registration, work metadata, and other
functional forms must independently verify their actual validation
and operation behavior.

#### Select Test Scenarios

Test file:

```text
src/shared/ui/Select/Select.test.tsx
```

The Select suite contains eight tests.

The recorded test descriptions are:

1. `renders an accessible selection control with options`
2. `generates unique identifiers for different selects`
3. `supports explicit identifiers and native refs`
4. `associates descriptions and errors with the select`
5. `supports required and disabled states`
6. `supports additional native select properties`
7. `supports uncontrolled selection interactions`
8. `supports controlled selection values`

The corresponding responsibilities are:

| Scenario                | Expected Behavior                                    |
| ----------------------- | ---------------------------------------------------- |
| Accessible rendering    | Expose the native control and available options.     |
| Generated identifiers   | Distinguish separate rendered controls.              |
| Explicit identifiers    | Preserve supplied identifiers and native references. |
| Description and errors  | Associate contextual feedback with the control.      |
| Required and disabled   | Preserve native control state.                       |
| Additional native props | Preserve supported native select properties.         |
| Uncontrolled selection  | Update native selection and invoke change behavior.  |
| Controlled selection    | Reflect the supplied controlled value.               |

The component accepts native option content.

Its focused tests do not establish the correctness of future backend
enumeration values or domain-specific selection requirements.

The initial focused execution of the Input and Select suites identified
one Select assertion failure:

```text
Invalid Chai property: toBeSelected
```

The failure occurred after the uncontrolled selection interaction.

The preceding assertions verified the selected value and invocation
of the change callback.

The unavailable `toBeSelected` matcher was replaced with a supported
selection-state assertion.

No additional assertion library was required.

The subsequent focused execution passed all sixteen tests across
the Input and Select suites.

The recorded failure concerned the assertion mechanism rather than
a demonstrated failure of native selection behavior.

#### LoadingIndicator Test Scenarios

Test file:

```text
src/shared/ui/LoadingIndicator/LoadingIndicator.test.tsx
```

The LoadingIndicator suite contains four tests.

The recorded test descriptions are:

1. `renders an accessible status with the default message`
2. `supports a custom loading message`
3. `updates the message while preserving the status region`
4. `hides the decorative spinner from assistive technologies`

The corresponding responsibilities are:

| Scenario           | Expected Behavior                                  |
| ------------------ | -------------------------------------------------- |
| Default status     | Expose the default loading message through status. |
| Custom message     | Display contextual loading information.            |
| Message updates    | Preserve the status region while updating content. |
| Decorative spinner | Exclude the spinner from the accessibility tree.   |

The default loading message is:

```text
Carregando…
```

The component provides `role="status"` for its message region.

The decorative spinner uses `aria-hidden="true"`.

Preserving the status element during message updates supports
appropriate live-region behavior.

The automated tests do not independently verify actual announcements
in screen reader environments.

The CSS spinner animation and its reduced-motion adaptation are
outside the current DOM-based component testing scope.

#### ErrorState Test Scenarios

Test file:

```text
src/shared/ui/ErrorState/ErrorState.test.tsx
```

The ErrorState suite contains five tests.

The recorded execution explicitly confirms the scenario:

```text
renders the default title and an accessible error message
```

All five tests passed.

The established component testing responsibilities include:

- Default contextual error presentation.
- Consumer-provided error titles and messages.
- Appropriate alert semantics.
- Optional recovery action presentation.
- Delegation of recovery behavior to the supplied callback.
- Relevant message region behavior.

These responsibilities describe the component testing scope rather
than a verbatim inventory of the five individual test descriptions.

The default title is:

```text
Não foi possível concluir a operação
```

ErrorState requires a contextual message.

It may receive an optional action containing a label and callback.

The message uses `role="alert"`.

The optional action composes the shared Button with primary
presentation.

Interactive recovery actions remain outside the alert message region.

The component tests verify presentation and applicable interaction
contracts.

They do not verify HTTP error classification, actual request retry
behavior, mutation safety, or successful operation recovery.

These remain responsibilities of the consuming feature.

#### EmptyState Test Scenarios

Test file:

```text
src/shared/ui/EmptyState/EmptyState.test.tsx
```

The EmptyState suite contains five tests.

The recorded execution explicitly confirms the scenario:

```text
renders the default title and an accessible status message
```

All five tests passed.

The established component testing responsibilities include:

- Default empty content presentation.
- Consumer-provided titles and messages.
- Appropriate status semantics.
- Optional contextual action presentation.
- Delegation of contextual behavior to the supplied callback.
- Relevant message region behavior.

These responsibilities describe the component testing scope rather
than a verbatim inventory of the five individual test descriptions.

The default title is:

```text
Nenhum conteúdo encontrado
```

EmptyState requires a contextual message.

It may receive an optional action containing a label and callback.

The message uses `role="status"`.

The optional action composes the shared Button with secondary
presentation.

Interactive actions remain outside the status message region.

An empty content result must remain distinguishable from an
operational error.

The component tests do not independently establish that a backend
request succeeded or returned an empty collection.

The consuming feature determines the actual resource state.

#### Shared UI Test Boundaries

The six component suites establish focused presentation and interaction
coverage.

They do not require additional application providers, backend services,
database connectivity, or browser binaries.

Component tests should not be expanded to duplicate unrelated
functional feature behavior.

Consumers must verify their actual responsibilities, including:

- Field validation rules.
- Submission orchestration.
- Session and authentication behavior.
- HTTP request lifecycle.
- Error interpretation.
- Recovery action consequences.
- Duplicate operation prevention.
- Resource state reconciliation.
- Feature-level focus management.
- Actual responsive component composition.

### 5.11. Current Automated Validation Boundaries

The current suite establishes confidence in application composition,
routing, shared layouts, navigation, structural accessibility, theme
management, native controls, accessible field feedback, loading
presentation, and contextual interface states.

It does not establish:

- Actual browser light and dark color rendering.
- Responsive layout correctness.
- Native control appearance across browsers.
- Focus indicator geometry or visibility.
- Actual interactive target dimensions.
- Complete component-state contrast.
- Actual CSS animation presentation.
- Reduced-motion behavior in every supported environment.
- Forced-colors rendering.
- Complete screen reader compatibility.
- Actual live-region announcement behavior.
- Authentication or authorization correctness.
- Backend resource retrieval.
- Complete functional user journeys.
- Production deployment readiness.

The current 94 tests are not browser-based E2E tests.

The six initial shared UI components are not yet consumed by functional
production screens.

Their isolated test results do not replace validation of their future
feature-level composition.

## 6. Code Coverage Strategy and Baselines

### 6.1. Coverage Configuration

The project uses the Vitest V8 coverage provider.

Execute coverage through:

```bash
npm run test:coverage
```

The report includes statement, branch, function, and line coverage.

Production TypeScript and React files are included, including production
files that have not yet been exercised.

The established exclusions are:

- Test files.
- Shared test initialization.
- TypeScript declaration files.

CSS files remain outside the current V8 measurement scope.

High TypeScript coverage does not establish visual correctness.

The shared UI component implementation files participate in the
existing coverage configuration.

No additional inclusion or exclusion rule was introduced.

Coverage can therefore include shared component source files even
when those components have not yet been imported into the production
application tree.

### 6.2. Coverage Reports

| Format | Destination           |
| ------ | --------------------- |
| Text   | Terminal output       |
| HTML   | `coverage/index.html` |
| LCOV   | `coverage/lcov.info`  |

Generated coverage reports are excluded from version control.

On macOS, open the generated HTML report using:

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
requirement that every future implementation achieve identical
percentages.

Coverage targets must remain subordinate to meaningful behavioral
validation.

### 6.4. Historical Coverage Evolution

| Implementation Stage       | Statements | Branches | Functions |  Lines |
| -------------------------- | ---------: | -------: | --------: | -----: |
| Technical Foundation       |        50% |     100% |      100% |    50% |
| Initial Routes             |     88.88% |     100% |      100% | 88.88% |
| Application Shell          |     95.45% |   87.50% |      100% | 95.45% |
| Theme Management           |     96.55% |   91.30% |      100% | 96.49% |
| Theme Preference Control   |     98.36% |   95.65% |      100% | 98.33% |
| Consolidated Design Tokens |     98.36% |   95.65% |      100% | 98.33% |
| Shared Button              |     98.41% |   96.96% |      100% | 98.38% |
| Shared Form Controls       |     98.70% |   98.52% |      100% | 98.68% |
| Shared LoadingIndicator    |     98.71% |   98.55% |      100% | 98.70% |
| Shared Interface States    |     98.75% |   98.66% |      100% | 98.73% |
| Consolidated Shared UI     |     98.75% |   98.66% |      100% | 98.73% |

Historical code references:

| Implementation Stage       | Reference |
| -------------------------- | --------- |
| Initial Routes             | `bd78876` |
| Application Shell          | `343c68e` |
| Theme Management           | `7e74b9c` |
| Theme Preference Control   | `f4a27aa` |
| Consolidated Design Tokens | `1898b74` |
| Shared Button              | `6dbbc8c` |
| Shared Form Controls       | `e6f86b5` |
| Shared LoadingIndicator    | `658d573` |
| Shared Interface States    | `8095882` |
| Consolidated Shared UI     | `8095882` |

The Technical Foundation coverage results were reproduced in the first
successful Linux CI execution.

The Application Shell coverage report was recorded locally on
December 4, 2026.

Its absolute totals were:

| Metric     | Covered | Total |
| ---------- | ------: | ----: |
| Statements |      21 |    22 |
| Branches   |       7 |     8 |
| Functions  |      13 |    13 |
| Lines      |      21 |    22 |

The Theme Management increment achieved complete ThemeProvider coverage
while leaving the invalid-context-access path uncovered.

The Theme Preference Control increment introduced a meaningful test for
that context contract.

The consolidated December 7 and December 8 Design Tokens executions
confirmed that the aggregate coverage percentages remained unchanged
after the CSS-only increments.

The Shared UI implementation introduces six fully covered component
implementation files.

Relative to the Design Tokens baseline:

| Metric     | Design Tokens | Shared UI |                  Change |
| ---------- | ------------: | --------: | ----------------------: |
| Statements |        98.36% |    98.75% | +0.39 percentage points |
| Branches   |        95.65% |    98.66% | +3.01 percentage points |
| Functions  |          100% |      100% |               Unchanged |
| Lines      |        98.33% |    98.73% | +0.40 percentage points |

The differences are based on the rounded percentages reported by V8.

The increase in aggregate coverage reflects the addition of covered
component source code.

It does not establish that the previously uncovered entry point or
Management Layout conditional path has been covered.

Coverage percentages must be interpreted together with the executable
source code and tested behavior at each implementation stage.

### 6.5. Latest Consolidated Coverage

Validation date: December 8, 2026.

Code reference: `8095882`.

The execution followed removal of the temporary Shared UI development
preview.

| File                   | Statements |   Branches | Functions |      Lines |
| ---------------------- | ---------: | ---------: | --------: | ---------: |
| `main.tsx`             |         0% |       100% |      100% |         0% |
| `App.tsx`              |       100% |       100% |      100% |       100% |
| `MainLayout.tsx`       |       100% |       100% |      100% |       100% |
| `ManagementLayout.tsx` |       100% |        75% |      100% |       100% |
| `ReaderLayout.tsx`     |       100% |       100% |      100% |       100% |
| `SkipLink.tsx`         |       100% |       100% |      100% |       100% |
| `ThemeProvider.tsx`    |       100% |       100% |      100% |       100% |
| `AppRouter.tsx`        |       100% |       100% |      100% |       100% |
| `ThemeSelector.tsx`    |       100% |       100% |      100% |       100% |
| `themeContext.ts`      |       100% |       100% |      100% |       100% |
| `Button.tsx`           |       100% |       100% |      100% |       100% |
| `Input.tsx`            |       100% |       100% |      100% |       100% |
| `Select.tsx`           |       100% |       100% |      100% |       100% |
| `LoadingIndicator.tsx` |       100% |       100% |      100% |       100% |
| `ErrorState.tsx`       |       100% |       100% |      100% |       100% |
| `EmptyState.tsx`       |       100% |       100% |      100% |       100% |
| **Overall**            | **98.75%** | **98.66%** |  **100%** | **98.73%** |

Files without applicable branches or functions may report complete
coverage for those metrics.

The report includes sixteen implementation files.

The six newly introduced component implementation files achieved
complete coverage across the four reported metrics.

The existing coverage configuration does not include their CSS Modules.

The coverage result therefore does not establish complete component
style or browser behavior validation.

### 6.6. Remaining Coverage Findings

#### Application Entry Point

The uncovered application initialization statement is reported in:

```text
src/main.tsx:6
```

The current component tests render application components directly rather
than execute the browser initialization entry point.

The file remains included in coverage reporting.

No artificial entry point test or coverage exclusion is currently
required.

Future real browser testing will exercise application startup.

That execution will not automatically contribute to Vitest coverage unless
corresponding coverage instrumentation is deliberately introduced.

#### Management Layout Branch

The latest report identifies an uncovered conditional path at:

```text
src/app/layouts/ManagementLayout.tsx:32
```

The historical Application Shell report identified line 29 before the
theme integration changes.

The likely uncovered alternative is associated with the conditional Studio
section class:

```tsx
className={studioMatch ? styles.sectionActive : undefined}
```

The precise conditional path should only be considered definitively
identified after reviewing the corresponding source-level coverage detail.

Unsupported synthetic route configurations should not be introduced solely
to increase coverage.

The remaining branch should be reconsidered when management navigation
evolves.

#### Shared UI Findings

The latest V8 report identifies no uncovered executable statements,
branches, functions, or lines in the six initial shared component
implementation files.

No component coverage exclusion was introduced.

This result does not establish that every possible component property
combination, dynamic state, browser behavior, or consumer interaction
has been evaluated.

Additional tests should follow meaningful implementation requirements
and discovered regressions.

### 6.7. Coverage Interpretation

The current coverage results do not demonstrate a need for artificial
tests, unnecessary refactoring, or additional coverage exclusions.

Actual browser behavior, CSS rendering, functional acceptance, backend
security, and complete accessibility conformance remain separate validation
responsibilities.

The shared UI component coverage does not establish their production
bundle impact.

The components are not yet consumed by the production application tree.

Their component tests execute the source implementations independently
of production bundling.

Coverage and production asset measurements therefore represent
different technical responsibilities.

## 7. Planned Functional Test Strategy

The following scenarios define incremental testing responsibilities for
future frontend milestones.

They are planned scenarios rather than implemented or passing tests,
except where an existing implemented foundation is explicitly identified.

Exact request and response assertions must follow verified backend
contracts.

### 7.1. Shared UI Evolution

The initial M02 Shared UI implementation is complete and locally
validated.

Its established automated component scenarios are maintained in
Section 5.10.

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

The initial component inventory remains proportional to actual
MVP requirements.

Additional components such as Textarea, Checkbox, Dialog,
ConfirmationDialog, Pagination, and Badge should receive appropriate
automated coverage when their implementation becomes necessary.

The complete candidate inventory is not a prerequisite for beginning
M03.

Every shared component does not need exhaustive retesting within every
feature.

Feature-level tests must verify the contextual interactions and
operation consequences that are not established by isolated
component tests.

### 7.2. HTTP Client — M03

| Responsibility       | Required Test Scenarios                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Successful responses | JSON, empty responses, relevant non-JSON responses, and `204 No Content`.                                                                |
| Request construction | Relative paths, methods, encoded parameters, JSON bodies, form-encoded bodies, multipart bodies, credentials, and headers.               |
| HTTP errors          | 400, 401, 403, 404, 409, unexpected server errors, Problem Details, and malformed or empty error bodies.                                 |
| Network errors       | Transport failures and appropriate error normalization.                                                                                  |
| Cancellation         | Forward AbortSignal, distinguish cancellation from ordinary failures, and prevent stale response replacement.                            |
| CSRF                 | Correct header, relevant token refresh, authentication-related lifecycle, and distinction between authorization and known CSRF failures. |
| Mutation safety      | Duplicate submission prevention, ambiguous completion, authoritative state reconciliation, and confirmed success feedback.               |

The browser must generate multipart boundaries.

HTTP 403 responses must not trigger unconditional mutation retries.

Mutations must not be automatically replayed without appropriate
justification.

The shared HTTP client must remain independently testable without
rendering shared UI components.

Transport failures should be represented through appropriate typed
contracts.

LoadingIndicator, ErrorState, and EmptyState belong to the presentation
responsibilities of consuming features rather than the transport layer.

The initial implementation should use the existing Vitest infrastructure
and controlled Fetch responses when sufficient.

Actual local frontend and backend connectivity must be validated
separately from mocked transport tests.

### 7.3. Authentication and Session — M03

#### Registration

Verify required fields, input validation, expected registration
representation, successful registration, duplicate account conflicts,
invalid account information, and backend or network failures.

Successful registration must not establish an authenticated session unless
confirmed by the backend.

The existing Input and Button components provide reusable field
presentation and action behavior.

Registration tests must establish the actual validation rules,
request construction, feedback, and resulting navigation.

#### Login

Verify username and password fields, form-encoded credentials, required
CSRF information, successful authentication, authenticated identity
retrieval, invalid credentials, unexpected failures, and duplicate
submission prevention.

Tests should also evaluate appropriate native field properties,
including field names, input types, autocomplete values, and
required-state behavior.

The shared Button loading state must follow the actual submission
lifecycle.

A disabled loading button does not independently establish complete
duplicate request prevention.

#### Session Initialization

The session representation must distinguish:

- Checking.
- Authenticated.
- Unauthenticated.
- Error.

Unexpected network failures must not automatically become unauthenticated
states.

Protected content must not render prematurely during initialization.

Public discovery and reading should remain accessible where authentication
is unnecessary.

LoadingIndicator and ErrorState may represent applicable session
initialization feedback.

The session implementation remains responsible for the actual state
transitions.

#### Logout and Session Expiration

Verify confirmed logout, authenticated identity removal, invalidation of
session-dependent state, loss of protected access, ambiguous logout
handling, expired sessions, and appropriate renewed authentication.

Previous mutations must not be automatically replayed.

Non-sensitive theme preferences remain independent of authenticated session
state.

#### Protected Navigation

Verify anonymous public navigation, protected-route redirects, appropriate
internal return destinations, rejection of unsafe external destinations,
administrative access restrictions, and understandable access feedback.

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

Work details tests should cover metadata, genres, reading configuration,
published installments, reading actions, unavailable works, and contextual
authenticated actions.

Public discovery and work details must remain accessible without
authentication.

Incomplete local collections must not replace backend search and filtering.

The initial shared Input, Select, Button, LoadingIndicator, ErrorState,
and EmptyState components may support applicable discovery interactions.

A successfully retrieved empty collection must remain distinguishable
from a failed request.

Feature-level tests must establish the correct conditions under which
each presentation state appears.

### 7.5. Reading Experience — M05

| Responsibility    | Required Test Scenarios                                                                                                                 |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Navigation logic  | Valid positions, first and last pages, previous and next calculations, reading direction, unavailable pages, and adjacent installments. |
| Paged reader      | Active page, position indicator, controls, reading direction, unavailable actions, and image loading or failure feedback.               |
| Continuous reader | Ordered pages, position changes, content loading, image failures, scrolling, and navigation.                                            |
| Public reading    | Published installment retrieval, public page access, work and installment consistency, anonymous reading, and unavailable content.      |

Navigation must not assume consecutive installment numbers.

Real browser validation is required for scrolling and intersection
behavior.

Artwork presentation must preserve original proportions, ordering, and
colors.

Shared UI feedback and action components introduced into the reader
must be evaluated within its dedicated local dark color-scheme context.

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

Progress coordination should be tested independently where practical.

Tests must establish that:

- Public reading does not require progress persistence.
- Prior library membership is not required.
- Anonymous reading does not record progress.
- Creator preview does not record progress.
- Uncontrolled older mutations cannot overwrite newer confirmed positions.

Progress persistence failures should not unnecessarily interrupt public
reading.

### 7.8. Creator Work Management — M07

| Responsibility   | Required Test Scenarios                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Owned works      | Authenticated access, retrieval, empty collection, navigation, publication and visibility information, and failures.                              |
| Work creation    | Required metadata, types, genres, reading direction, presentation mode, validation, successful creation, and confirmed navigation.                |
| Work editing     | Existing metadata, eligible updates, backend validation failures, and refreshed state.                                                            |
| Cover management | File selection, validation, multipart requests, upload, replacement, removal, confirmation, failures, and refreshed cover state.                  |
| Work deletion    | Eligible deletion, confirmation, cancellation, existing installment restrictions, backend conflicts, state refresh, and navigation after success. |

Create and edit contexts should be tested independently even when they
reuse form components.

Local object URLs should be cleaned up where applicable.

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

| Responsibility    | Required Test Scenarios                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Work reporting    | Authentication, supported reasons, required information, validation, successful and rejected submission, feedback, and duplicate prevention. |
| Report collection | Administrative authorization, retrieval, pagination, status filters, empty results, contextual details, and failures.                        |
| Review initiation | Eligible action, input validation, successful initiation, state update, and rejected transitions.                                            |
| Report resolution | Resolution with and without restriction, confirmation, cancellation, backend errors, and state reconciliation.                               |
| Work restoration  | Eligible action, confirmation, successful or rejected restoration, and refreshed report and work information.                                |

Submitting a report must not independently restrict a work.

Restoring a work must not overwrite the original report resolution
decision.

Ordinary authenticated users must not gain administrative access through
frontend navigation or direct backend requests.

Hidden controls are not a security boundary.

### 7.11. Cross-Cutting Interface States

| Interface State         | Expected Validation                            |
| ----------------------- | ---------------------------------------------- |
| Loading                 | Appropriate feedback for pending operations.   |
| Success                 | Feedback follows confirmed completion.         |
| Empty                   | Meaningful contextual information.             |
| Validation error        | Accessible identification of invalid input.    |
| Request error           | Appropriate failure and recovery feedback.     |
| Unavailable             | Correct handling of inaccessible resources.    |
| Authentication required | Protected interactions require authentication. |
| Access denied           | Protected data is not exposed.                 |
| Confirmation            | Consequential actions require explicit intent. |
| Cancellation            | Cancelled actions do not execute mutations.    |

The initial shared components provide reusable presentation
foundations for loading, validation error, request error, and
empty content states.

Their availability does not establish the corresponding functional
operation state.

The current client-side unknown route fallback remains distinct from
missing backend resources, unpublished content, restricted content,
HTTP failures, authorization failures, and rendering errors.

Each responsibility requires its own contextual tests when implemented.

## 8. Accessibility, Responsive, and Manual Browser Validation

### 8.1. Accessibility Objectives

The frontend targets WCAG 2.2 Level AA.

Reference: [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).

Accessibility evaluation should combine:

- Semantic markup review.
- Automated interaction tests.
- Keyboard navigation.
- Actual focus presentation.
- Color contrast evaluation.
- Browser zoom and reflow.
- Interactive target dimensions.
- Forced-colors and reduced motion behavior.
- Appropriate image alternatives.
- Screen reader review where practical.

The current test suite does not constitute a complete accessibility audit
or establish WCAG conformance.

The initial shared UI implementation introduces additional accessibility
responsibilities through native form controls, loading messages, error
feedback, and empty content presentation.

Semantic markup and successful DOM assertions support but do not
replace actual browser and assistive technology evaluation.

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

Button, Input, and Select consume the existing interactive sizing
and focus conventions.

Shared form controls use the semantic interactive control border
rather than relying exclusively on decorative separation.

Actual contrast and interactive target evaluation must consider
the rendered component state and surrounding surface.

### 8.3. Browser Validation Environment

Start the development server using:

```bash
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

The actual Vite terminal output remains authoritative for the server
address.

The current placeholder-based application can be evaluated without
starting the backend or PostgreSQL.

Illustrative resource identifiers establish route matching only.

The generated production build may also be inspected locally through:

```bash
npm run build
npm run preview
```

Vite preview is a local validation facility rather than the final
production hosting architecture.

#### Temporary Component Previews

When newly implemented shared components are not yet consumed by
functional application pages, an independent temporary development
preview may support browser inspection.

The preview should:

- Render the actual shared component implementations.
- Consume the existing shared design tokens and global styles.
- Remain independent of permanent application routing.
- Avoid additional dependencies.
- Support relevant interaction and presentation states.
- Be removed when its validation responsibility is complete.

Temporary development previews should not be committed unless their
permanent maintenance has been explicitly justified.

The Shared UI implementation used:

```text
shared-ui-preview.html
src/shared-ui-preview.tsx
```

Both files were removed following manual validation.

The temporary Shared UI development preview is distinct from the
`npm run preview` command used to inspect production build output.

Its use does not establish an additional permanent application route,
production entry point, or automated browser testing framework.

### 8.4. Responsive Validation Matrix

Representative viewport widths:

| Category      | Reference Width |
| ------------- | --------------: |
| Small mobile  |           320px |
| Mobile        |           390px |
| Tablet        |           768px |
| Desktop       |          1280px |
| Large desktop |          1440px |

These widths are validation references rather than mandatory breakpoints.

Evaluate applicable combinations of viewport, theme, and layout.

The shared layout review should include Main Layout, Studio, moderation,
public reader, and creator preview.

Shared component review should additionally consider:

- Native input and select widths.
- Long field labels.
- Long descriptions and error messages.
- Long action labels.
- Loading message wrapping.
- Interface state container width.
- Optional action placement.
- Focus visibility within constrained layouts.

Future functional interfaces must receive corresponding responsive
validation when implemented.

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

Exact layout and visual specifications remain in the Design System.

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
- [ ] System preference changes update system-dependent presentation.
- [ ] Explicit preferences remain independent of system preference changes.
- [ ] Initial theme presentation has been evaluated.
- [ ] No unexpected browser console errors occur.

The current implementation does not include a separate pre-render theme
initialization script.

A brief difference between the initial browser color scheme and persisted
explicit preference remains possible.

Additional initialization infrastructure should only be introduced when
observed behavior justifies it.

A temporary component preview that directly changes the root document
theme attribute does not independently verify the complete ThemeProvider
lifecycle, persistence, or system preference subscription behavior.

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

The initial shared UI components should be evaluated within the
dedicated reader context when their functional integration begins.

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

Browser forced-colors emulation may support initial evaluation but does
not replace validation in actual supported forced-colors environments.

Dialog focus management, asynchronous announcements, image alternatives,
and reduced motion behavior should receive appropriate review when
corresponding functional components are introduced.

### 8.9. Browser Compatibility

The current theme implementation relies on modern CSS capabilities.

Support for `light-dark()` may be inspected through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

The expected result in a compatible browser is `true`.

- [ ] Native color function support has been checked in the evaluated browser.

A complete cross-browser compatibility matrix has not been established.

A successful Vite build does not automatically establish support for
modern CSS capabilities in older browsers.

The shared UI components additionally depend on applicable native
HTML control behavior, logical CSS dimensions, CSS animations,
reduced-motion preferences, and forced-colors adaptations.

Actual browser evaluation remains necessary.

### 8.10. Recording Manual Validation

Manual validation records should identify:

- Application revision and execution date.
- Browser and browser version.
- Operating system.
- Viewport, device, or zoom context.
- Theme preference.
- Tested scenario.
- Observed result.
- Known limitations or required corrections.

Use a compact record when validating individual scenarios.

Illustrative template:

```text
Revision:
Date:
Browser and OS:
Viewport:
Theme:
Scenario:
Result:
Notes:
```

Appropriate results include passed, failed, not executed, and not
applicable.

When a scenario outcome was not recorded individually, its status
should remain unconfirmed rather than be inferred from a broader
validation result.

Unavailable testing environments must be recorded as limitations rather
than successful checks.

The checklists in this section define validation responsibilities.

They are not completed validation records.

Historical Design Tokens observations are maintained in Section 12.8.

The confirmed Shared UI browser review is maintained in Section 8.13
and summarized in the current validation history.

### 8.11. Artwork Accessibility

Generic page identification does not provide a complete textual
equivalent of visual storytelling content.

The backend MVP does not establish a complete artwork transcription
workflow.

This limitation must remain explicit during accessibility evaluation.

Additional automated accessibility tools may be introduced when justified,
but cannot replace applicable human review.

### 8.12. Shared UI Browser Validation Checklist

The following reusable checklist defines appropriate validation
responsibilities for the initial shared UI components and their
subsequent evolution.

The individual items are not an assertion that every scenario was
separately executed and recorded during the initial Shared UI review.

#### Button

- [ ] Primary variant remains readable and identifiable.
- [ ] Secondary variant remains readable and identifiable.
- [ ] Both variants remain usable in the light theme.
- [ ] Both variants remain usable in the dark theme.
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

- [ ] The default message remains readable.
- [ ] Custom messages remain readable.
- [ ] The spinner remains identifiable in both themes.
- [ ] Animation remains proportionate to the loading state.
- [ ] Reduced-motion preferences disable non-essential rotation.
- [ ] The static indicator remains understandable.
- [ ] Long messages wrap without obscuring the spinner.
- [ ] Forced-colors presentation remains identifiable where supported.

#### ErrorState

- [ ] The contextual title and message remain readable.
- [ ] The presentation clearly communicates operational failure.
- [ ] Optional recovery actions remain identifiable.
- [ ] Optional actions preserve visible keyboard focus.
- [ ] Long contextual messages wrap appropriately.
- [ ] The container adapts to available inline space.

#### EmptyState

- [ ] The contextual title and message remain readable.
- [ ] The presentation communicates legitimate absence of content.
- [ ] Optional contextual actions remain identifiable.
- [ ] Optional actions preserve visible keyboard focus.
- [ ] Long contextual messages wrap appropriately.
- [ ] The container adapts to available inline space.

#### Cross-Component Validation

- [ ] All components consume the applicable shared color scheme.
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

These checks should be applied according to actual component changes,
consumer requirements, and available browser environments.

Functional screen integration must repeat the relevant checks in the
actual consuming layout.

### 8.13. Recorded Shared UI Manual Browser Review

The initial Shared UI browser review was performed on December 8, 2026.

Validated code reference:

```text
8095882
```

The review used a temporary independent Vite development preview.

The preview rendered the actual implementations of:

- Button.
- Input.
- Select.
- LoadingIndicator.
- ErrorState.
- EmptyState.

It consumed the existing shared visual foundation and did not require
backend connectivity.

#### Confirmed Presentation Results

The developer confirmed successful manual browser review.

Component presentation was explicitly confirmed in:

| Theme Mode | Recorded Result |
| ---------- | --------------- |
| Light      | Confirmed       |
| Dark       | Confirmed       |
| System     | Confirmed       |

The review provides direct browser presentation evidence for the
initial shared component implementation.

It remains separate from the automated DOM-based test results.

The temporary preview directly controlled the root document theme
attribute.

It therefore evaluated the applicable CSS color-scheme presentation
rather than independently revalidating the complete application
ThemeProvider lifecycle.

#### CSS Custom Property Availability

All 21 queried CSS custom properties were available.

| Measurement        | Result |
| ------------------ | -----: |
| Queried properties |     21 |
| Available values   |     21 |
| Missing values     |      0 |

The check supports the conclusion that the evaluated shared visual
values were available to the temporary component preview.

The result does not represent an exhaustive validation of all
33 declared design tokens.

It also does not independently establish every rendered property
value, component-state contrast ratio, or responsive dimension.

#### Browser Diagnostic

Chrome DevTools reported an autocomplete-related issue associated
with the temporary development preview.

The issue did not establish an unsupported native property in the
shared Input component.

Input already supports the native `autoComplete` property.

Appropriate autocomplete configuration remains a responsibility
of the consuming forms.

Examples of relevant autocomplete values include:

| Field Purpose             | Autocomplete Value |
| ------------------------- | ------------------ |
| Username                  | `username`         |
| Email address             | `email`            |
| Existing account password | `current-password` |
| New account password      | `new-password`     |

These examples establish future consumer conventions rather than
implemented authentication forms.

The developer identified the reported issue as belonging to the
temporary Shared UI preview.

No permanent shared component correction was required as a result
of the recorded browser inspection.

#### Temporary Preview Cleanup

The following temporary files were removed without being committed:

```text
shared-ui-preview.html
src/shared-ui-preview.tsx
```

No permanent application route, component documentation application,
additional dependency, or new build configuration was introduced.

The working tree was confirmed clean after preview removal.

The latest development branch commit remained:

```text
8095882 feat: introduce shared interface states
```

The branch remained synchronized with its remote counterpart.

Subsequent consolidated automated validation completed successfully.

All 94 tests across 13 test files passed.

#### Manual Validation Limitations

Individual manual scenario outcomes were not recorded separately.

Exact browser version and individual viewport or zoom measurements
are not reproduced in this validation record.

The confirmed local manual review must not be interpreted as
independent confirmation of every scenario listed in Sections 8.5
through 8.12.

In particular, this record does not establish complete:

- Cross-browser compatibility.
- Responsive validation across every reference width.
- Screen reader compatibility.
- Actual live-region announcement behavior.
- Forced-colors compatibility.
- Reduced-motion validation across supported environments.
- Complete component-state contrast.
- Formal WCAG 2.2 Level AA conformance.
- ThemeProvider persistence and subscription behavior through
  the temporary preview.
- Functional shared component integration within application pages.

These limitations remain relevant to subsequent functional
development and final MVP stabilization.

## 9. End-to-End Testing Strategy

### 9.1. Planned Infrastructure

Playwright will be introduced through:

```text
ci/e2e-foundation
```

This branch belongs to M03 — HTTP and Authentication.

The initial browser target is Chromium.

Additional Firefox and WebKit projects may be introduced according to
actual compatibility requirements.

Playwright WebKit testing does not replace all validation in actual Safari
environments.

The initial execution environment should prioritize Linux-based CI.

Compatibility with the existing Intel-based macOS Monterey development
environment must be evaluated when the Playwright version and browser
binaries are selected.

Playwright is not currently installed.

The temporary Shared UI development preview does not establish an
automated end-to-end testing environment.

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

Initial backend reference:

| Reference  | Value                |
| ---------- | -------------------- |
| Repository | `WardAndre/metopa`   |
| Tag        | `backend-mvp-v0.1.0` |
| Commit     | `4bfc47e`            |

The exact backend revision must remain explicit and reproducible.

If a validated backend contract extension becomes necessary, the E2E
reference must be updated accordingly.

Tests must not silently follow an unpinned moving backend branch.

The environment requires compatible Java, PostgreSQL, backend migrations,
isolated storage, controlled test data, compatible browser binaries,
and reliable application readiness checks.

### 9.3. Test Data and Accounts

The E2E environment must not depend on production data, personal
development accounts, existing library entries, existing reading progress,
or manually prepared moderation reports.

Controlled test contexts and accounts should represent:

- An anonymous visitor.
- A regular authenticated user.
- A creator with owned resources.
- A second user for ownership validation.
- An authorized administrator.

Reader and creator accounts remain regular user accounts.

Administrative test accounts must be provisioned through an appropriate
backend-supported test setup mechanism.

Production authentication bypasses must not be introduced.

### 9.4. Database and File Isolation

E2E tests must use an isolated PostgreSQL database and isolated backend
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
sensitive information.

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

These represent regression coverage targets rather than a fixed count of
individual test cases.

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

The existing 94 automated tests do not represent implementation
of these browser-based scenario groups.

### 9.8. E2E Acceptance Scenarios

#### E2E-01 — Public Discovery

A visitor can access public discovery, view available works, search by
title, filter by genre, combine criteria, navigate result pages, and open
work details.

#### E2E-02 — Public Reading

A visitor can open a publicly available work, select a published
installment, view pages, navigate reading content, and access adjacent
published installments when available.

Cover both paged and continuous presentation with suitable test works.

Authentication must not be required.

#### E2E-03 — Account Registration

A visitor can access registration, provide valid information, submit the
registration, receive confirmed success feedback, and continue to
authentication.

#### E2E-04 — Authentication Lifecycle

A registered user can authenticate, access protected functionality,
retain the session across an appropriate refresh, reach the intended
protected destination, log out, and lose protected access.

Invalid credentials and session expiration require additional coverage.

#### E2E-05 — Personal Library

An authenticated reader can add a public work to the library, retrieve
the saved work, remove it, and confirm the updated membership state.

#### E2E-06 — Reading Progress Persistence

An authenticated reader can open published reading content, advance
through pages, persist a meaningful reading position, and retrieve that
position.

Prior library membership must not be required.

#### E2E-07 — Reading Resumption

A reader with controlled existing progress can access a work, identify
the resumption action, and resume at the recorded installment and page.

The scenario must establish its own progress data rather than depend on
E2E-06.

#### E2E-08 — Creator Work Management

A creator can access Studio, create a work, open its management interface,
update metadata, manage a cover, and retrieve updated information.

Creating a work must not automatically publish its content.

#### E2E-09 — Draft and Page Management

A creator can create a draft installment, upload pages, edit eligible
metadata, reorder pages, remove an eligible page, leave the editor, and
reopen the persisted draft.

Eligible draft deletion requires additional independent coverage.

#### E2E-10 — Creator Preview

A creator can open an owned draft, access protected preview, view uploaded
pages, and return to the installment editor.

Preview must not create or update personal reading progress.

#### E2E-11 — Publication

A creator can access an eligible draft, request publication, confirm the
operation, retrieve the resulting state, and verify public availability
through a separate unauthenticated context.

Published content modification restrictions require appropriate coverage.

#### E2E-12 — Work Deletion

A creator can access an eligible owned work without installments, request
deletion, confirm the action, and verify removal from the owned collection.

Additional independent cases must verify cancellation and rejection when
the work contains installments.

The test must not depend on cascading installment deletion.

#### E2E-13 — Work Reporting

An authenticated reader can open an eligible public work, access the
reporting interface, provide valid information, submit the report, and
receive confirmed feedback.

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
- Loading state presentation during actual asynchronous operations.
- Contextual error and empty content presentation.
- Applicable native form behavior.

These responsibilities complement the existing automated suite.

They do not introduce an additional primary E2E journey group.

Browser-based tests should not duplicate every isolated component
assertion without a concrete regression or integration benefit.

### 9.10. E2E Continuous Integration

The exact E2E workflow or job organization will be established when
Playwright is introduced.

Browser-based validation may become an additional required status check
after:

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

No additional npm scripts were introduced during Design Tokens or
Shared UI development.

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

Coverage generation remains available through a separate command.

```bash
npm run test:coverage
```

Coverage should be reviewed at appropriate development and pull request
boundaries rather than repeated unnecessarily after every individual
change.

Each of the four Shared UI code increments was validated before its
corresponding commit and push.

Final consolidated code validation was repeated after removal of
the temporary development preview.

### 10.3. Focused Validation

Focused test execution provides faster feedback during development.

Existing application and theme examples:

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

A successful focused execution does not establish that the entire suite
passes.

Complete integrated validation should be executed before finalizing
corresponding functional changes.

When a focused test fails, identify whether the failure concerns:

- An actual component behavior.
- An incorrect test expectation.
- An unsupported assertion.
- An invalid test fixture.
- An environmental limitation.
- An actual configuration problem.

Corrections must preserve meaningful behavioral assertions.

Do not weaken a test solely to conceal incorrect application behavior.

### 10.4. Documentation Validation

Documentation-only work may consolidate validation after affected files
have been updated.

The typical branch-closing workflow is:

```bash
npm run format
npm run check
npm run test:coverage

git --no-pager diff --check
git --no-pager diff --stat
```

Individual documentation revisions may use focused Prettier and Git diff
checks.

For example:

```bash
npx prettier --write docs/TESTING.md

git --no-pager diff --check
git --no-pager diff --stat -- docs/TESTING.md
```

When consolidated code validation has already passed and subsequent
changes are exclusively documentation, final local verification may
focus on documentation formatting, internal consistency, and Git
diff review.

The complete automated validation workflow must still execute
against the final submitted pull request revision.

Final documentation review must consider formatting, internal
consistency, relevant links, actual implementation status, validation
claims, approved scope, and unintended changes.

Prettier and automated application tests do not independently verify
every documentation statement or external link.

Documentation work must not introduce unintended source, dependency,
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

Detailed workflow configuration, action versions, permissions, dependency
caching, concurrency, and repository ruleset settings are maintained in
[Technology Stack](./TECH_STACK.md).

The workflow executes on pull requests targeting `main`, pushes to `main`,
and manual workflow dispatch.

Manual dispatch is configured but has not been separately validated in
the recorded evidence.

After checkout and Node.js environment initialization, CI executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The coverage-enabled command replaces ordinary test execution to avoid
running the same test suite twice.

The current workflow does not require backend services, PostgreSQL,
backend storage, Playwright, browser binaries, or external testing
services.

The Shared UI component tests follow the established test discovery
and coverage conventions.

No additional CI job, test reporting action, browser binary,
or workflow configuration was required.

Design Tokens pull request validation and post-merge continuous
integration completed successfully.

Shared UI required remote validation remains pending.

### 10.6. CI Failure Handling

When validation fails:

1. Identify the unsuccessful workflow step.
2. Review its execution logs.
3. Reproduce the failure locally when practical.
4. Identify the affected application, dependency, configuration, or
   infrastructure responsibility.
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

| Validation Context      | Responsibility                          |
| ----------------------- | --------------------------------------- |
| Focused local tests     | Implementation feedback.                |
| Integrated local checks | Local revision validation.              |
| Coverage execution      | Executable source code measurement.     |
| Manual browser checks   | Applicable browser and visual behavior. |
| Pull request CI         | Applicable pull request validation.     |
| Required status check   | Enforcement before integration.         |
| Main branch CI          | Validation of the integrated revision.  |

Successful local validation does not independently satisfy the required
remote status check.

Pre-merge and post-merge validation remain distinct responsibilities.

A temporary browser preview is a manual validation facility.

It does not establish production deployment, automated E2E execution,
or complete visual regression coverage.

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

The established requirements include:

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

Future functional tests must verify applicable:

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

The current route placeholders do not implement authentication guards,
administrative authorization, creator ownership verification, protected
backend retrieval, or protected mutations.

The Management Layout section property establishes presentation context
rather than authorization.

The shared UI components establish presentation and interaction contracts.

Their disabled states, loading states, hidden actions, and contextual
messages do not establish backend authorization, ownership, concurrency
protection, or mutation safety.

Sensitive backend diagnostic information must not be exposed through
component error message properties.

Future consumers must translate failures into appropriate user-facing
feedback.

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

The Design Tokens and Shared UI implementations introduce no additional
production or development dependencies.

The established direct dependency inventory contains:

- Three production dependencies.
- Twenty-one development dependencies.
- Twenty-four total direct dependencies.

No new audit result is established by the latest consolidated validation.

The current browser storage entry is:

```text
metopa.theme
```

Accepted values are `system`, `light`, and `dark`.

The theme infrastructure must not persist credentials, session identifiers,
user identity, access permissions, CSRF information, or private backend
resources.

Browser storage and document attributes remain client-controlled.

Theme state is not trusted authentication or authorization information.

The initial shared UI components introduce no additional persistence
mechanism.

### 11.5. Definition of Done

The following checklist applies according to the actual nature and
scope of the change.

#### Functional and Interface Completion

- [ ] Approved requirements and corresponding user journeys are supported.
- [ ] Backend business rules and resource states are respected.
- [ ] Loading, success, error, and empty states are handled where applicable.
- [ ] Relevant form validation is implemented.
- [ ] Consequential actions require confirmation.
- [ ] Applicable responsive and accessibility behavior has been evaluated.
- [ ] The implementation remains within the approved MVP scope.

#### Integration Completion

- [ ] HTTP operations follow verified backend contracts.
- [ ] Authentication, authorization, and ownership constraints are respected.
- [ ] CSRF behavior is handled where required.
- [ ] Successful mutations reconcile authoritative state.
- [ ] Duplicate and ambiguous mutations are handled appropriately.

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
- [ ] Temporary validation files are removed where applicable.

#### Protected Integration

- [ ] Changes are committed and pushed to an appropriate development branch.
- [ ] A pull request is created with accurate validation information.
- [ ] Pull request changes and known limitations are reviewed.
- [ ] Required validation applies to the latest applicable revision.
- [ ] The development branch is up to date with `main`.
- [ ] Outstanding review conversations are resolved.
- [ ] Applicable repository protection requirements are satisfied.
- [ ] The permitted merge method is used.
- [ ] Local main is synchronized following integration.
- [ ] Post-merge CI execution is reviewed.

Documentation and infrastructure changes should satisfy applicable
technical, validation, documentation, and integration criteria.

Functional criteria must not be artificially applied to changes that do
not implement corresponding functionality.

Infrastructure that has not been introduced must not be represented as
an existing mandatory gate.

### 11.6. Pull Request Validation

Pull request descriptions use English Markdown.

The established structure includes:

- Summary.
- Changes.
- Validation.
- Architecture Notes when applicable.

Validation information should identify executed tests, results, coverage
changes, applicable manual checks, build results, backend implications,
and known limitations.

Planned validation must remain distinguishable from performed validation.

Meaningful, coherent progress should be committed and pushed regularly,
including intermediate development commits.

Before integration, review the complete intended scope and satisfy the
required remote validation.

After integration, review the resulting CI execution on `main`.

Unexpected post-merge failures should be corrected through the established
development branch and protected pull request workflow.

## 12. Recorded Testing and Validation History

Historical measurements remain associated with their actual implementation
stage and execution context.

Detailed production bundle measurements and artifact filenames are
maintained in [Technology Stack](./TECH_STACK.md).

Detailed implementation commit history is maintained in
[Frontend Roadmap](./ROADMAP.md).

### 12.1. Technical Foundation

The Technical Foundation established automated component testing,
coverage reporting, local validation, CI, and protected integration.

The original application tests verified the Metopa heading and platform
description.

They were subsequently relocated from `src/App.test.tsx` to
`src/app/App.test.tsx`.

The initial suite contained one file and two passing tests.

Coverage results:

| Metric     | Result |
| ---------- | -----: |
| Statements |    50% |
| Branches   |   100% |
| Functions  |   100% |
| Lines      |    50% |

The original local validation also passed formatting, linting, type
validation, production build generation, and dependency audit review.

The recorded audit reported zero known vulnerabilities at the time of
execution.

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

The first remote execution reproduced the recorded local test and coverage
results.

| Metric             | Local macOS | CI Linux |
| ------------------ | ----------: | -------: |
| Test files passed  |           1 |        1 |
| Tests passed       |           2 |        2 |
| Tests failed       |           0 |        0 |
| Statement coverage |         50% |      50% |
| Branch coverage    |        100% |     100% |
| Function coverage  |        100% |     100% |
| Line coverage      |         50% |      50% |

Clean installation, formatting, linting, TypeScript validation, coverage,
and production build generation completed successfully.

The recorded installation reported zero known vulnerabilities.

A Vitest test summary was observed in GitHub Actions without an additional
reporting action.

Subsequent local validation after the CI documentation update also passed,
with two tests completing in 3.78 seconds.

The final pull request #4 CI execution and the first resulting main branch
execution completed successfully.

### 12.3. Technical Foundation Protected Integration

The `Protect main` ruleset was established after successful initial
continuous integration.

The first practical protected integration was completed through:

```text
docs/technical-foundation-completion
```

The workflow established successful local validation, required remote
validation, protected pull request integration, main branch
synchronization, and post-merge CI.

M01 was formally completed on December 3, 2026.

Successful ordinary protected integration does not independently
demonstrate that every prohibited operation has been attempted and
rejected.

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

Recorded local execution:

| Metric                      | Result |
| --------------------------- | -----: |
| Test files passed           |      5 |
| Automated tests passed      |     33 |
| Automated tests failed      |      0 |
| Ordinary test duration      | 6.99 s |
| Coverage execution duration | 6.92 s |

All formatting, static analysis, TypeScript, test, coverage, and
production build responsibilities passed.

Historical coverage measurements are maintained in Section 6.

Detailed remote PR #6 execution metrics and a complete manual browser
validation record are not reproduced here.

The recorded merge establishes integration rather than undocumented
manual validation observations.

### 12.5. Test Suite Evolution

| Implementation Stage         | Test Files | Tests Passed |
| ---------------------------- | ---------: | -----------: |
| Technical Foundation         |          1 |            2 |
| Application composition      |          1 |            2 |
| Main Layout                  |          2 |            6 |
| Reader Layout                |          3 |           10 |
| Management Layout            |          5 |           15 |
| Initial routes               |          5 |           28 |
| Application accessibility    |          5 |           33 |
| Shared design tokens         |          5 |           33 |
| Light and dark themes        |          5 |           33 |
| Application theme management |          6 |           48 |
| Theme preference control     |          7 |           55 |
| Layout token migration       |          7 |           55 |
| Visual accessibility         |          7 |           55 |
| Consolidated Design Tokens   |          7 |           55 |
| Shared Button                |          8 |           64 |
| Shared Form Controls         |         10 |           80 |
| Shared LoadingIndicator      |         11 |           84 |
| Shared Interface States      |         13 |           94 |
| Consolidated Shared UI       |         13 |           94 |

The Design Tokens implementation introduces:

- Fifteen initial ThemeProvider tests.
- One additional invalid-context-access test.
- Five ThemeSelector tests.
- One additional application integration test.

Existing routing and layout assertions have also been extended.

The Shared UI implementation introduces:

| Component        | New Test Files | New Tests |
| ---------------- | -------------: | --------: |
| Button           |              1 |         9 |
| Input            |              1 |         8 |
| Select           |              1 |         8 |
| LoadingIndicator |              1 |         4 |
| ErrorState       |              1 |         5 |
| EmptyState       |              1 |         5 |
| **Total**        |          **6** |    **39** |

The Shared UI implementation preserves all 55 previously established
automated tests.

Neither implementation introduces an additional testing framework,
execution configuration, or coverage exclusion.

### 12.6. Recorded Test Execution Durations

#### Application Shell and Design Tokens

| Implementation Stage                    | Ordinary Tests | Coverage |
| --------------------------------------- | -------------: | -------: |
| Application Shell                       |         6.99 s |   6.92 s |
| Theme preference control                |         9.32 s |        — |
| Layout token migration                  |        10.31 s |        — |
| Consolidated Design Tokens — December 7 |         9.46 s |   8.91 s |
| Consolidated Design Tokens — December 8 |        10.24 s |   8.73 s |

A dash indicates that an execution duration is not reproduced in this
table.

#### Shared UI Focused Executions

| Component Scope           | Test Files | Passing Tests | Duration |
| ------------------------- | ---------: | ------------: | -------: |
| Button                    |          1 |             9 |   4.39 s |
| Input and Select          |          2 |            16 |   2.20 s |
| LoadingIndicator          |          1 |             4 |   1.45 s |
| ErrorState and EmptyState |          2 |            10 |   4.31 s |

The Button and Input/Select measurements correspond to their successful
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

The number of tests and coverage percentages remained unchanged
relative to the Shared Interface States increment.

These measurements are individual execution observations rather than
controlled performance benchmarks.

Execution duration can vary according to local environment conditions,
worker scheduling, resource availability, and test initialization cost.

The recorded results do not independently establish a reproducible
performance regression.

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

| Implementation Stage       | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| -------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Shared Button              |  9.85 s |            8 |                        15.02 s |           59% |
| Shared Form Controls       | 10.85 s |           10 |                        16.13 s |           59% |
| Shared LoadingIndicator    | 11.22 s |           11 |                        17.20 s |           60% |
| Shared Interface States    | 13.80 s |           13 |                        20.88 s |           60% |
| Final Shared UI validation | 24.82 s |           13 |                        39.10 s |           61% |

#### Shared UI Coverage Diagnostics

| Implementation Stage       | Elapsed | Environments | Aggregate Environment Duration | Tracked Share |
| -------------------------- | ------: | -----------: | -----------------------------: | ------------: |
| Shared Button              |  9.58 s |            8 |                        12.54 s |           54% |
| Shared Form Controls       | 12.01 s |           10 |                        16.07 s |           56% |
| Shared LoadingIndicator    | 12.55 s |           11 |                        17.37 s |           56% |
| Shared Interface States    | 17.04 s |           13 |                        24.12 s |           57% |
| Final Shared UI validation | 23.71 s |           13 |                        33.32 s |           58% |

Aggregate environment durations may exceed elapsed execution duration
because work can occur across multiple workers.

The tracked environment share is a diagnostic measurement rather
than a direct percentage of the total wall-clock duration.

The increase in test file inventory also increases the number of
recorded jsdom environment initializations.

These diagnostics did not represent failed tests.

All test files passed during the corresponding successful consolidated
executions.

Vitest suggests alternative worker pools or shared environments
when environment initialization becomes a significant execution cost.

No test isolation or worker configuration change is currently required
by the recorded results.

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

All six code increments and the documentation increment have been
completed, pushed, and integrated.

#### December 7, 2026 — Consolidated Validation

The consolidated validation included the code implementation and the
documentation revision available at the time of execution.

Executed commands:

```bash
npm run format
npm run check
npm run test:coverage

git status --short --branch
git --no-pager diff --check
git --no-pager diff --stat
```

Recorded results:

| Validation Responsibility | Result |
| ------------------------- | ------ |
| Prettier                  | Passed |
| ESLint                    | Passed |
| TypeScript                | Passed |
| Automated tests           | Passed |
| V8 coverage generation    | Passed |
| Production build          | Passed |
| Git diff whitespace check | Passed |

Automated execution:

| Metric                      | Result |
| --------------------------- | -----: |
| Test files passed           |      7 |
| Automated tests passed      |     55 |
| Automated tests failed      |      0 |
| Pass rate                   |   100% |
| Ordinary test duration      | 9.46 s |
| Coverage execution duration | 8.91 s |
| Statement coverage          | 98.36% |
| Branch coverage             | 95.65% |
| Function coverage           |   100% |
| Line coverage               | 98.33% |

The production build successfully transformed 106 modules and completed
in 419 ms.

The output remained consistent with the previously recorded sixth code
increment.

Detailed asset sizes and historical bundle evolution are maintained in
[Technology Stack](./TECH_STACK.md).

This execution confirms a fresh consolidated coverage measurement.

It does not establish successful validation of documentation changes
introduced afterward.

#### December 8, 2026 — Final Documentation and Browser Validation

A subsequent consolidated local validation was successfully executed on
December 8, 2026, following the simplification of the six affected
documentation files and the reconciliation of the direct dependency
inventory.

The validated code reference remained `1898b74`.

Executed commands:

```bash
npm run format
npm run check
npm run test:coverage

git --no-pager diff --check
git --no-pager diff --stat
git status --short --branch
```

| Validation Responsibility | Result |
| ------------------------- | ------ |
| Formatting                | Passed |
| ESLint                    | Passed |
| TypeScript                | Passed |
| Automated tests           | Passed |
| Coverage generation       | Passed |
| Production build          | Passed |
| Git diff whitespace check | Passed |

| Metric                      |  Result |
| --------------------------- | ------: |
| Test files passed           |       7 |
| Automated tests passed      |      55 |
| Automated tests failed      |       0 |
| Statement coverage          |  98.36% |
| Branch coverage             |  95.65% |
| Function coverage           |    100% |
| Line coverage               |  98.33% |
| Ordinary test duration      | 10.24 s |
| Coverage execution duration |  8.73 s |
| Transformed modules         |     106 |
| Production build duration   |  410 ms |

The coverage percentages, reported production asset sizes, and artifact
filenames remained unchanged relative to the previous validation.

The recorded dependency inventory was confirmed against `package.json`:

- Three direct production dependencies.
- Twenty-one direct development dependencies.
- Twenty-four total direct dependencies.

The direct dependency verification was recorded on December 7, 2026.

No dependency changes were introduced.

##### Browser Validation Observations

The local browser review included Chrome DevTools inspection in the
development environment and the production build preview.

The following observations were recorded:

| Observation                                 | Result                                                                   |
| ------------------------------------------- | ------------------------------------------------------------------------ |
| Development server connection               | Vite connection established.                                             |
| Development WebSocket diagnostic            | Disconnection associated with entry into the browser Back-Forward Cache. |
| Production preview console                  | No visible errors or warnings in the provided inspection.                |
| Development WebSocket diagnostic in preview | Not observed.                                                            |
| Chrome DevTools Issues                      | Only third-party cookie issues detected.                                 |

The specific origin of the third-party cookie issues was not established.

No application defect requiring a code correction was identified through
these observations.

The production preview does not constitute a deployed production environment.

Complete manual responsive, keyboard, theme, forced-colors, and
accessibility validation was not independently confirmed.

Unverified scenarios remain distinct from successfully executed checks.

These observations do not establish complete browser compatibility or
WCAG 2.2 Level AA conformance.

The later Shared UI manual review does not retroactively establish
successful execution of every individual Design Tokens browser scenario.

##### Documentation Closure and Integration

The final documentation revision preserved the existing application
implementation, dependency declarations, testing configuration, and
continuous integration workflow.

Final documentation formatting and Git diff verification completed.

The documentation changes were committed as:

```text
e07d273 docs: document design tokens and theme foundations
```

The branch was integrated through:

[Pull Request #7](https://github.com/WardAndre/metopa-frontend/pull/7).

Required remote validation and protected integration completed successfully.

The resulting merge commit is:

```text
f8ee835
```

Local main synchronization and post-merge continuous integration were
confirmed.

Detailed remote execution durations and individual remote coverage
measurements are not reproduced in this document.

### 12.9. Design Tokens Completion Status

| Responsibility                         | Status                   |
| -------------------------------------- | ------------------------ |
| Six code increments                    | Completed and integrated |
| Shared visual foundation               | Implemented              |
| Theme provider and selector tests      | Implemented              |
| Existing layout and routing regression | Preserved                |
| Consolidated automated validation      | Passed locally           |
| Consolidated coverage measurement      | Confirmed                |
| Dependency additions                   | None                     |
| Testing configuration changes          | None                     |
| CI workflow changes                    | None                     |
| Complete manual browser review         | Partially confirmed      |
| Documentation refinement               | Completed                |
| Final documentation validation         | Completed                |
| Documentation commit and push          | Completed                |
| Required remote validation             | Passed                   |
| Protected integration                  | Completed — PR #7        |
| Local main synchronization             | Confirmed                |
| Post-merge CI review                   | Passed                   |

The successful protected integration establishes completion of the
Design Tokens development branch.

Complete individual manual browser scenario evidence and formal
accessibility conformance remain unestablished.

No additional HTTP integration, authentication implementation, backend
services, or Playwright infrastructure was required to complete this
branch.

### 12.10. Shared UI Implementation Validation

| Reference       | Value                 |
| --------------- | --------------------- |
| Branch          | `feature/shared-ui`   |
| Code reference  | `8095882`             |
| Validation date | December 8, 2026      |
| Current phase   | Documentation closure |
| Status          | Locally validated     |

The Shared UI implementation contains four completed code increments.

| Increment | Commit    | Description                                |
| --------: | --------- | ------------------------------------------ |
|         1 | `6dbbc8c` | `feat: introduce shared button component`  |
|         2 | `e6f86b5` | `feat: introduce shared form controls`     |
|         3 | `658d573` | `feat: introduce shared loading indicator` |
|         4 | `8095882` | `feat: introduce shared interface states`  |

All four code increments have been committed and pushed.

The implementation introduces six reusable components, six test files,
and four CSS Modules.

It preserves the established application composition, shared layouts,
routing configuration, design tokens, technology baseline, testing
infrastructure, and continuous integration workflow.

#### Increment 1 — Shared Button

Code reference:

```text
6dbbc8c
```

Initial focused validation identified one failing assertion in the
loading feedback test.

Initial focused result:

| Metric             | Result |
| ------------------ | -----: |
| Test files         |      1 |
| Passing tests      |      8 |
| Failed tests       |      1 |
| Execution duration | 4.91 s |

The failure concerned the accessible name query.

The test expected a space between the ordinary action content and
the loading feedback.

The test environment computed the accessible name without that
intermediate space.

The test expectation was corrected while preserving the relevant
loading and interaction requirements.

Successful focused validation:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      1 |
| Tests passed       |      9 |
| Tests failed       |      0 |
| Execution duration | 4.39 s |

Consolidated validation:

| Metric                         | Result |
| ------------------------------ | -----: |
| Test files passed              |      8 |
| Automated tests passed         |     64 |
| Automated tests failed         |      0 |
| Ordinary test duration         | 9.85 s |
| Coverage execution duration    | 9.58 s |
| Statement coverage             | 98.41% |
| Branch coverage                | 96.96% |
| Function coverage              |   100% |
| Line coverage                  | 98.38% |
| Transformed production modules |    106 |
| Production build duration      | 421 ms |

Button achieved 100% coverage across all four reported V8 metrics.

Formatting, linting, TypeScript validation, automated tests,
coverage generation, and production build generation passed.

#### Increment 2 — Shared Form Controls

Code reference:

```text
e6f86b5
```

The increment introduced Input, Select, and their shared form control
stylesheet.

Initial focused validation identified one unsupported matcher in
the Select suite.

Initial focused result:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      1 |
| Test files failed  |      1 |
| Tests passed       |     15 |
| Tests failed       |      1 |
| Execution duration | 2.25 s |

The failure was:

```text
Invalid Chai property: toBeSelected
```

The matcher was unavailable in the established assertion environment.

The test was corrected to use a supported selection-state assertion.

No additional testing dependency or configuration change was required.

Successful focused validation:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      2 |
| Tests passed       |     16 |
| Tests failed       |      0 |
| Execution duration | 2.20 s |

Consolidated validation:

| Metric                         |  Result |
| ------------------------------ | ------: |
| Test files passed              |      10 |
| Automated tests passed         |      80 |
| Automated tests failed         |       0 |
| Ordinary test duration         | 10.85 s |
| Coverage execution duration    | 12.01 s |
| Statement coverage             |  98.70% |
| Branch coverage                |  98.52% |
| Function coverage              |    100% |
| Line coverage                  |  98.68% |
| Transformed production modules |     106 |
| Production build duration      |  383 ms |

Input and Select achieved 100% coverage across all four reported
V8 metrics.

The previously established Button and application tests remained
passing.

Formatting, linting, TypeScript validation, automated tests,
coverage generation, and production build generation passed.

#### Increment 3 — Shared LoadingIndicator

Code reference:

```text
658d573
```

The increment introduced the shared loading message component,
decorative CSS spinner, reduced-motion adaptation, and four tests.

Focused validation:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      1 |
| Tests passed       |      4 |
| Tests failed       |      0 |
| Execution duration | 1.45 s |

Consolidated validation:

| Metric                         |  Result |
| ------------------------------ | ------: |
| Test files passed              |      11 |
| Automated tests passed         |      84 |
| Automated tests failed         |       0 |
| Ordinary test duration         | 11.22 s |
| Coverage execution duration    | 12.55 s |
| Statement coverage             |  98.71% |
| Branch coverage                |  98.55% |
| Function coverage              |    100% |
| Line coverage                  |  98.70% |
| Transformed production modules |     106 |
| Production build duration      |  429 ms |

LoadingIndicator achieved 100% coverage across all four reported
V8 metrics.

Formatting, linting, TypeScript validation, automated tests,
coverage generation, and production build generation passed.

Actual CSS spinner animation remains distinct from the automated
DOM-based testing responsibilities.

#### Increment 4 — Shared Interface States

Code reference:

```text
8095882
```

The increment introduced ErrorState, EmptyState, their shared
presentation stylesheet, and ten additional tests.

Focused validation:

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      2 |
| Tests passed       |     10 |
| Tests failed       |      0 |
| Execution duration | 4.31 s |

Consolidated validation:

| Metric                         |  Result |
| ------------------------------ | ------: |
| Test files passed              |      13 |
| Automated tests passed         |      94 |
| Automated tests failed         |       0 |
| Ordinary test duration         | 13.80 s |
| Coverage execution duration    | 17.04 s |
| Statement coverage             |  98.75% |
| Branch coverage                |  98.66% |
| Function coverage              |    100% |
| Line coverage                  |  98.73% |
| Transformed production modules |     106 |
| Production build duration      |  494 ms |

ErrorState and EmptyState achieved 100% coverage across all four
reported V8 metrics.

All previously established tests remained passing.

Formatting, linting, TypeScript validation, automated tests,
coverage generation, and production build generation passed.

#### Shared UI Implementation Summary

| Increment               | New Tests | Total Tests | Test Files |
| ----------------------- | --------: | ----------: | ---------: |
| Design Tokens baseline  |         — |          55 |          7 |
| Shared Button           |         9 |          64 |          8 |
| Shared Form Controls    |        16 |          80 |         10 |
| Shared LoadingIndicator |         4 |          84 |         11 |
| Shared Interface States |        10 |          94 |         13 |

The Shared UI implementation contributes 39 additional tests.

All four code increments passed their applicable consolidated
automated validation before commit and push.

The initial focused assertion failures were resolved.

No unresolved automated test failure remains in the recorded
Shared UI code baseline.

### 12.11. Final Consolidated Shared UI Validation

Validation date: December 8, 2026.

Validated code reference:

```text
8095882
```

The final consolidated execution was performed following the
confirmed manual browser review and removal of the temporary
Shared UI development preview.

The clean development branch state was:

```text
## feature/shared-ui...origin/feature/shared-ui
```

The recorded commit history was:

```text
8095882 feat: introduce shared interface states
658d573 feat: introduce shared loading indicator
e6f86b5 feat: introduce shared form controls
6dbbc8c feat: introduce shared button component
f8ee835 Merge pull request #7 from WardAndre/feature/design-tokens
```

Executed commands:

```bash
git status --short --branch
git --no-pager diff --check
git --no-pager log --oneline -5

npm run check
npm run test:coverage
```

#### Validation Results

| Validation Responsibility     | Result    |
| ----------------------------- | --------- |
| Formatting                    | Passed    |
| ESLint                        | Passed    |
| TypeScript                    | Passed    |
| Automated tests               | Passed    |
| Coverage generation           | Passed    |
| Production build              | Passed    |
| Git diff whitespace check     | Passed    |
| Working tree                  | Clean     |
| Remote branch synchronization | Confirmed |

The clean working tree result applies to the validated code reference
before the subsequent documentation updates.

#### Automated Test Results

| Metric                      |  Result |
| --------------------------- | ------: |
| Test files passed           |      13 |
| Test files failed           |       0 |
| Automated tests passed      |      94 |
| Automated tests failed      |       0 |
| Pass rate                   |    100% |
| New Shared UI tests         |      39 |
| Preserved previous tests    |      55 |
| Ordinary test duration      | 24.82 s |
| Coverage execution duration | 23.71 s |

All thirteen test files passed during both ordinary and
coverage-enabled execution.

#### Consolidated Coverage

| Metric     | Result |
| ---------- | -----: |
| Statements | 98.75% |
| Branches   | 98.66% |
| Functions  |   100% |
| Lines      | 98.73% |

All six initial shared UI components achieved complete coverage
across the four reported V8 metrics.

The remaining application entry point and Management Layout coverage
findings remained unchanged.

Detailed source-level coverage is maintained in Section 6.5.

#### Production Build

The production build completed successfully using Vite 8.4.0.

| Metric              |    Result |
| ------------------- | --------: |
| Transformed modules |       106 |
| HTML                |   0.39 kB |
| HTML (gzip)         |   0.26 kB |
| CSS                 |   5.82 kB |
| CSS (gzip)          |   1.48 kB |
| JavaScript          | 263.75 kB |
| JavaScript (gzip)   |  83.47 kB |
| Build duration      |    626 ms |

Recorded artifacts:

```text
dist/index.html
dist/assets/index-C8SN_HGi.css
dist/assets/index-DSUWApYd.js
```

The reported production asset sizes and filenames remain unchanged
relative to the Design Tokens baseline.

The six initial shared UI components are not yet consumed by the
production application tree.

Their source implementations and tests are covered by the existing
TypeScript and automated testing infrastructure.

The unchanged production bundle does not establish that their
future functional integration will have no runtime or bundle cost.

The corresponding production impact should be evaluated when the
components are imported into functional application screens.

Detailed build evolution remains in
[Technology Stack](./TECH_STACK.md).

#### Manual Browser Review

The developer confirmed successful local manual browser review.

Component presentation was explicitly confirmed in Light, Dark,
and System theme modes.

All 21 queried CSS custom properties were available.

The temporary preview produced an autocomplete-related browser
issue associated with the preview itself.

The shared Input component supports the relevant native
`autoComplete` property.

The temporary preview files were removed without being committed.

The final consolidated automated execution passed after their removal.

Detailed manual observations, validation scope, and limitations are
maintained in Section 8.13.

#### Infrastructure Preservation

The Shared UI implementation introduces:

- No additional production dependencies.
- No additional development dependencies.
- No dependency version updates.
- No dependency removals.
- No runtime migration.
- No package manifest changes.
- No lockfile changes.
- No additional npm scripts.
- No Vite configuration changes.
- No Vitest configuration changes.
- No coverage configuration changes.
- No coverage exclusions.
- No test isolation changes.
- No ESLint configuration changes.
- No CI workflow changes.
- No repository protection changes.

The established direct dependency inventory remains at 24 packages.

The established design token inventory remains at 33 tokens.

No new dependency audit result was recorded.

#### Validation Limitations

The final consolidated execution establishes successful local
automated validation of code reference `8095882`.

It does not independently establish successful validation of
documentation changes introduced afterward.

The recorded local manual review does not establish every
individual accessibility, responsive, reduced-motion, forced-colors,
or cross-browser validation scenario.

The current implementation does not establish functional shared
component integration with backend-dependent application screens.

Required remote validation, protected integration, and post-merge
continuous integration remain pending.

### 12.12. Shared UI Completion Status

| Responsibility                           | Status                   |
| ---------------------------------------- | ------------------------ |
| Four code increments                     | Completed and pushed     |
| Shared Button                            | Implemented              |
| Shared Input and Select                  | Implemented              |
| Shared LoadingIndicator                  | Implemented              |
| Shared ErrorState and EmptyState         | Implemented              |
| Six component test files                 | Implemented              |
| Thirty-nine new component tests          | Passed                   |
| Existing fifty-five tests                | Preserved and passing    |
| Consolidated automated validation        | Passed locally           |
| Consolidated coverage measurement        | Confirmed                |
| Six component coverage results           | 100% in all four metrics |
| Local manual browser review              | Confirmed                |
| Light, Dark, and System presentation     | Confirmed                |
| Queried CSS custom property availability | Confirmed — 21 of 21     |
| Temporary preview issue                  | Identified               |
| Temporary preview removal                | Completed                |
| Validation after preview removal         | Passed                   |
| Dependency additions                     | None                     |
| Testing configuration changes            | None                     |
| CI workflow changes                      | None                     |
| Documentation closure                    | In progress              |
| Final documentation validation           | Pending                  |
| Final Git diff review                    | Pending                  |
| Documentation commit and push            | Pending                  |
| Pull request creation and review         | Pending                  |
| Required remote validation               | Pending                  |
| Protected integration                    | Pending                  |
| Post-merge CI review                     | Pending                  |

The planned final documentation increment is:

```text
docs: document shared UI foundations
```

The remaining branch closure responsibilities are:

1. Complete the six affected documentation updates.
2. Review cross-document consistency.
3. Preserve confirmed validation evidence and known limitations.
4. Validate the final documentation formatting.
5. Review the final Git diff.
6. Confirm preservation of source, dependency, and configuration
   boundaries during the documentation increment.
7. Commit and push the documentation changes.
8. Create and review the pull request.
9. Confirm required remote validation.
10. Satisfy protected integration requirements.
11. Merge into `main`.
12. Synchronize local main and review post-merge CI.

No additional HTTP integration, authentication implementation, backend
services, browser automation infrastructure, or shared component
implementation is required solely to complete the current branch.

The confirmed Shared UI integration references may be recorded during
the next relevant documentation update.

### 12.13. M02 Validation Closure

M02 — Visual Foundation and Navigation contains three planned
implementation branches.

| Branch                      | Validation and Integration Status      |
| --------------------------- | -------------------------------------- |
| `feature/application-shell` | Completed and integrated               |
| `feature/design-tokens`     | Completed and integrated               |
| `feature/shared-ui`         | Locally validated; integration pending |

All planned M02 code implementation responsibilities have been delivered.

The existing automated baseline contains:

- Thirteen test files.
- Ninety-four passing tests.
- Zero recorded failing tests in the latest consolidated execution.
- Thirty-nine shared UI component tests.
- Complete V8 coverage of the six initial shared UI components.

The established visual, navigation, theme, and component testing
foundations are operational.

Local Shared UI manual browser review has been confirmed.

The temporary component preview has been removed.

Known browser and accessibility validation limitations remain
documented.

M02 remains in progress until the applicable Shared UI documentation,
protected integration, and post-merge validation responsibilities
have been satisfied.

The milestone does not establish complete functional application
behavior, backend integration, or formal accessibility conformance.

No additional standalone M02 documentation closure branch is
currently planned.

Following successful protected integration and review of the resulting
main branch CI execution, the applicable milestone completion criteria
should be reviewed.

Formal M02 completion may then be recorded during the next relevant
documentation update.

## 13. Regression Strategy and Testing Evolution

### 13.1. Regression Testing

When a defect reveals missing behavioral coverage:

1. Identify the observed incorrect behavior.
2. Determine the affected responsibility.
3. Introduce a reproducing test where practical.
4. Implement the correction.
5. Verify corrected behavior.
6. Execute relevant existing tests.
7. Document the change through the pull request workflow.

Regression tests should remain unless their underlying functionality is
intentionally removed.

Existing expectations may evolve when intended behavior changes.

Assertions must not be weakened solely to make incorrect implementations
pass.

Temporary placeholder content should not be preserved solely to avoid
updating tests.

The initial Shared UI assertion corrections demonstrate the importance
of distinguishing an actual component defect from an incorrect
expectation or unsupported assertion mechanism.

A test failure should be investigated according to the observed
behavior and relevant public contract.

### 13.2. Existing Regression Responsibilities

Subsequent development should preserve:

- Application composition and supported routes.
- Correct layout selection and unknown route recovery.
- General and contextual navigation.
- Document titles.
- Current-page and active-section semantics.
- Keyboard-accessible skip links.
- Navigation focus transfer.
- Search parameter focus preservation.
- System, light, and dark theme preferences.
- Explicit preference priority.
- System theme subscription behavior.
- Preference persistence and storage failure handling.
- Provider cleanup and context contracts.
- Accessible native theme selection.
- Theme continuity between layouts.
- Dedicated reader presentation.
- Native Button semantics and default non-submit behavior.
- Explicit Button form submission.
- Disabled and loading interaction prevention.
- Native Input and Select behavior.
- Accessible label and identifier associations.
- Relevant native control properties and references.
- Accessible field descriptions and invalid-state representation.
- Controlled and uncontrolled control behavior.
- LoadingIndicator message semantics.
- Decorative spinner accessibility behavior.
- ErrorState alert presentation.
- EmptyState status presentation.
- Optional contextual component actions.

Shared token and CSS changes require relevant automated regression checks
and applicable browser validation.

A CSS-only change can introduce a visual regression while preserving all
existing TypeScript and React test results.

The shared component tests should remain focused on their established
public contracts.

Functional feature tests should verify the additional behavior
introduced by their consumers.

### 13.3. Test-Driven Development

Test-Driven Development may be applied when it improves implementation
clarity.

It is particularly appropriate for independently testable logic, request
construction, error normalization, session state transitions, reading
navigation, page ordering, progress coordination, form validation, and
URL state transformations.

Strict test-first development is not mandatory for every interface
change.

Meaningful tests should still be introduced alongside implementation
rather than postponed until the entire MVP is complete.

The existing incremental development workflow permits focused
implementation and test commits whenever a coherent responsibility
has been completed and validated.

### 13.4. Performance Validation

Performance evaluation should evolve with actual functionality.

Relevant responsibilities include:

- Production bundle size.
- Unnecessary API requests.
- Discovery response coordination.
- Image loading and selective preloading.
- Reader responsiveness.
- Sequential upload behavior.
- Unnecessary component rendering.
- Continuous reader memory usage.
- Initial theme presentation.
- Automated test execution cost.

Build duration and bundle size are not complete measures of end-user
performance.

The historical Shared UI build measurements remain unchanged in
reported asset sizes because the new components are not yet consumed
by the production application tree.

Future functional integration must evaluate their actual production
impact.

The consolidated local test execution durations varied across
Shared UI increments and subsequent validation.

The reported jsdom initialization diagnostics remain informational.

An isolated slower execution does not establish a reproducible
performance regression.

The project does not currently define mandatory performance budgets,
require reduced test isolation, or introduce dedicated performance
monitoring infrastructure.

Optimization should address reproducible limitations while preserving
meaningful validation.

### 13.5. Testing Roadmap

| Milestone                                   | Testing Responsibility                                       |
| ------------------------------------------- | ------------------------------------------------------------ |
| M01 — Technical Foundation                  | Component tests, coverage, local validation, CI, protection. |
| M02 — Visual Foundation and Navigation      | Layouts, routing, navigation, themes, and shared components. |
| M03 — HTTP and Authentication               | HTTP, sessions, authentication, and initial E2E.             |
| M04 — Public Discovery                      | Search, filtering, pagination, and work details.             |
| M05 — Reading Experience                    | Navigation, presentation modes, and reader behavior.         |
| M06 — Personal Library and Reading Progress | Membership, progress persistence, and resumption.            |
| M07 — Creator Work Management               | Work forms, metadata, covers, and deletion.                  |
| M08 — Creator Publication                   | Drafts, uploads, ordering, preview, and publication.         |
| M09 — Reporting and Moderation              | Reporting, moderation decisions, and restoration.            |
| M10 — MVP Stabilization                     | Complete applicable regression and integration review.       |

M01 is complete.

M02 implementation and local validation are complete.

Shared UI documentation closure, protected integration, and post-merge
validation remain pending.

Following successful integration of `feature/shared-ui` and formal
completion of M02, development will proceed with:

```text
feature/http-client
```

The next branch belongs to M03 — HTTP and Authentication.

Its initial testing responsibilities include:

- Shared HTTP request construction.
- Relative API path handling.
- JSON request and response behavior.
- Empty response handling.
- Form-encoded request handling.
- Multipart request handling.
- HTTP error normalization.
- Network failure handling.
- Request cancellation.
- Applicable CSRF-related request configuration.
- Preservation of transport and presentation boundaries.
- Actual local frontend and backend connectivity.

The existing Vitest infrastructure should be reused whenever sufficient.

Mocked HTTP tests must remain distinguishable from actual backend
integration validation.

The HTTP client should not require rendering shared UI components
or application-level providers.

Subsequent authentication and registration branches will introduce
functional interfaces that consume the established shared UI foundation.

Their tests must verify actual validation rules, session behavior,
submission orchestration, contextual feedback, and backend responses.

The initial Playwright infrastructure remains planned for
`ci/e2e-foundation`.

Detailed M03 implementation responsibilities remain in
[Frontend Roadmap](./ROADMAP.md).

### 13.6. Testing Infrastructure Boundaries

The current MVP does not require:

- Artificial 100% code coverage.
- A separate test file for every production source file.
- A fixed testing pyramid ratio.
- Artificial tests for unsupported application configurations.
- Multiple competing test frameworks.
- Mandatory paid testing services.
- Comprehensive automated visual snapshot coverage.
- A mandatory external coverage platform.
- Persistent coverage artifacts.
- A permanent standalone component documentation application.
- A mandatory E2E status check before the infrastructure is established.
- An automated replacement for manual accessibility evaluation.

The initial Shared UI implementation demonstrates that the established
testing infrastructure supports reusable native controls and contextual
interface states without additional dependencies or configuration changes.

Additional quality gates should only become mandatory when corresponding
infrastructure is operational, reliable, and justified by actual
requirements.

### 13.7. Testing Strategy Maintenance

Changes to testing infrastructure should document the implementation
problem, limitations of the existing approach, selected solution,
dependency and runtime implications, CI impact, repository protection
implications, maintenance cost, and expected quality benefit.

Validation records must distinguish:

- Implemented testing infrastructure.
- Implemented test scenarios.
- Successful focused local execution.
- Successful consolidated local execution.
- Coverage measurements.
- Manual browser observations.
- Successful remote execution.
- Protected integration.
- Post-merge validation.
- Functional acceptance.

Individual execution times must remain associated with their actual
implementation reference and execution context.

Historical coverage measurements must remain distinguishable from
current results.

A new successful local execution must not retroactively establish
unrecorded browser validation or remote execution results.

Manual checklists define validation responsibilities rather than
automatically completed scenarios.

Temporary validation infrastructure must remain distinguishable
from permanent application capabilities.

Documentation should preserve significant implementation evidence
without creating unnecessary repetitive administrative work.

The objective is not to maximize test quantity, coverage percentages,
or validation tools.

The objective is to provide meaningful confidence that Metopa remains
reliable, maintainable, accessible, and functionally correct throughout
incremental development.
