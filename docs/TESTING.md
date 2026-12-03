# Frontend Testing Strategy

## 1. Purpose

This document defines the testing strategy, quality standards,
automated validation workflow, continuous integration requirements,
and acceptance criteria for the Metopa frontend MVP.

The testing strategy prioritizes observable user behavior,
reliable backend integration, maintainability, accessibility,
and regression prevention.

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

Automated tests should provide meaningful confidence
in application behavior.

Test quantity and code coverage must not become
isolated implementation objectives.

## 3. Testing Principles

Frontend testing follows these principles:

- Test observable behavior rather than implementation details.
- Prefer deterministic and independently executable tests.
- Introduce tests alongside functional changes.
- Keep tests understandable and maintainable.
- Cover successful and unsuccessful interaction scenarios.
- Avoid unnecessary mocking.
- Isolate tests from production data and infrastructure.
- Prevent tests from depending on execution order.
- Prefer meaningful assertions over superficial assertions.
- Maintain a practical balance between testing cost and confidence.

Tests should evolve with the application.

Unnecessary test abstractions should not be introduced
before repeated testing responsibilities justify them.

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

These versions represent the established testing baseline.

The authoritative dependency versions are maintained
in `package.json` and `package-lock.json`.

GitHub Actions provides the established continuous integration
infrastructure.

The initial `Frontend CI` workflow was successfully validated
through Pull Request #4 and subsequently integrated into `main`.

Continuous integration execution on `main` has also been
successfully validated.

The active GitHub repository ruleset named `Protect main`
requires the `Frontend Validation` status check before
pull request integration into the protected branch.

The workflow executes automated validation, while the
repository ruleset enforces the configured integration
requirements.

No npm dependencies or test implementations were changed
when introducing the CI workflow.

Repository branch protection does not require additional
testing dependencies.

### 4.2. Planned Tools

| Technology                            | Responsibility                                  | Status   |
| ------------------------------------- | ----------------------------------------------- | -------- |
| Playwright                            | Real browser end-to-end testing.                | Planned  |
| Automated accessibility testing tools | Additional accessibility checks when justified. | Optional |

Additional testing tools must be introduced only
when actual requirements justify their use.

An external paid testing service is not required
for the initial MVP.

## 5. Testing Levels

The frontend uses four complementary testing levels.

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

Unit tests should remain independent of React rendering
when the tested behavior does not require React.

Pure functions should be preferred when they improve
clarity and testability.

Unit tests must not depend on a running backend.

### 5.2. Component Testing

Component tests validate React components through
their observable interface behavior.

React Testing Library provides the initial
component testing infrastructure.

Component tests should verify:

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
- Relevant navigation interactions.

Component tests should not depend on a running backend.

Network interactions should be controlled through
appropriate test doubles.

### 5.3. HTTP Integration Testing

HTTP integration tests validate the interaction
between frontend API operations and shared
HTTP infrastructure.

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

These tests do not establish that the real backend
implements the expected contract.

Real backend compatibility must also be validated
through appropriate integration execution.

### 5.4. End-to-End Testing

End-to-end tests validate important user journeys
through a real browser.

Playwright is the selected E2E testing tool.

The planned E2E environment uses:

- The actual frontend application.
- The actual Metopa backend.
- An isolated PostgreSQL test database.
- Isolated backend file storage.
- Controlled test accounts and resources.
- Reproducible environment configuration.

E2E tests should prioritize critical workflows
rather than duplicate every unit and component test.

## 6. Testing Strategy Distribution

```mermaid
flowchart TD
    Unit["Unit Tests"]
    Component["Component Tests"]
    HTTP["HTTP Integration Tests"]
    E2E["End-to-End Tests"]
    Quality["Frontend Quality Confidence"]

    Unit --> Quality
    Component --> Quality
    HTTP --> Quality
    E2E --> Quality
```

The testing levels address different responsibilities.

Unit tests provide focused validation of individual logic.

Component tests provide confidence in user-facing behavior.

HTTP integration tests provide confidence in request
construction and response interpretation.

End-to-end tests provide confidence in complete workflows
and real application integration.

No fixed testing ratio is required.

The appropriate distribution depends on the complexity,
risk, and behavior of the implemented functionality.

## 7. Test Organization

### 7.1. Colocated Tests

Unit and component tests should remain close to
their corresponding source files.

Example:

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

Colocation helps maintain clear relationships
between implementation and testing responsibilities.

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
displays an empty state when no works are available
prevents duplicate publication submissions
preserves public reading when progress persistence fails
```

### 7.3. Shared Test Infrastructure

Shared test initialization is maintained in:

```text
src/test/setup.ts
```

Its current responsibilities include:

- Registering DOM-specific assertions.
- Cleaning up rendered components after each test.

Additional shared testing utilities may be introduced
when repeated test setup requirements justify them.

Feature-specific test fixtures should remain within
their corresponding feature whenever practical.

### 7.4. Planned E2E Organization

Browser-based tests will remain separate from
colocated unit and component tests.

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

The exact organization will be established when
Playwright is introduced.

Directories must not be created before their
corresponding responsibilities exist.

## 8. Current Vitest Configuration

Vitest shares the existing Vite configuration.

The configuration is maintained in:

```text
vite.config.ts
```

The established configuration is:

```typescript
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

This configuration reflects the established
technical foundation baseline.

It may evolve as testing requirements grow.

### 8.1. Explicit Test Imports

Vitest global test functions are disabled.

Test files explicitly import the functions
required by their implementation.

Example:

```typescript
import { describe, expect, it } from 'vitest'
```

Explicit imports preserve clear dependencies
and avoid relying on implicit global functions.

### 8.2. DOM Environment

The initial test environment uses jsdom.

jsdom provides DOM functionality without
launching a real browser.

It is suitable for many unit and component
testing scenarios.

It does not reproduce every browser behavior,
layout calculation, visual rendering characteristic,
or complete network integration condition.

Real browser behavior requires appropriate
additional validation.

### 8.3. Shared Setup

The established shared test setup is:

```typescript
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
```

The setup provides DOM-specific assertions and
explicit component cleanup.

Additional global setup should remain limited
to genuinely shared testing responsibilities.

## 9. Component Testing Conventions

### 9.1. Semantic Queries

Component tests should prefer queries that
represent how users and assistive technologies
identify interface elements.

Preferred queries include:

- `getByRole`
- `getByLabelText`
- `getByText`
- `findByRole`
- `queryByRole`

The appropriate query depends on the tested
interaction and expected state.

Test-specific identifiers should be used only
when semantic queries are insufficient or
inappropriate.

### 9.2. User Interaction

Testing Library user-event should be preferred
for meaningful user interaction scenarios.

Examples include:

- Typing into form inputs.
- Selecting options.
- Clicking actions.
- Navigating through keyboard interactions.
- Confirming or cancelling operations.

Interactions should be awaited when required
by the testing API.

### 9.3. Asynchronous Behavior

Asynchronous tests should wait for observable
application behavior.

Avoid arbitrary delays that make tests slow
or unreliable.

Tests should verify relevant transitions
between loading, success, error, and empty states.

### 9.4. Implementation Independence

Tests should generally avoid asserting:

- Internal React component state.
- Private implementation functions.
- Unrelated CSS class names.
- Internal component hierarchy.
- Exact hook invocation counts without a behavioral need.

Implementation-specific assertions may be
appropriate when they verify an important
technical responsibility.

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

This example illustrates behavior-oriented
testing through semantic DOM queries.

## 10. Test Isolation

Tests should remain independent.

### 10.1. Component Isolation

Rendered components must be cleaned up
between tests.

Tests must not rely on DOM content created
by a previous test.

### 10.2. Mock Isolation

Mocks and test doubles must be restored or
reset when appropriate.

A mock configured for one scenario must not
unexpectedly affect another scenario.

### 10.3. Browser Storage Isolation

Tests that use local storage or other browser
storage must establish and restore the relevant
test state.

Authentication credentials and session identifiers
must not be stored through test-specific shortcuts
that contradict production behavior.

### 10.4. Time and Randomness

Tests should control time and random behavior
when those values affect expected results.

Uncontrolled time-dependent assertions should
be avoided.

### 10.5. Test Execution Order

Tests must not depend on an implicit execution order.

A test should remain valid when executed individually
or as part of the complete test suite.

## 11. Test Data and Mocking

### 11.1. Test Data

Test data should be:

- Explicit.
- Deterministic where appropriate.
- Representative of valid backend contracts.
- Independent from production data.
- Limited to the information required by the scenario.

Test fixtures must not contain real user credentials
or sensitive personal information.

### 11.2. Backend Response Fixtures

Mocked backend responses should reflect
verified API contracts.

Fixtures must not invent unsupported fields
or hide known backend limitations.

When backend contracts change, relevant fixtures
and tests must be reviewed.

### 11.3. Fetch Mocking

The initial HTTP integration tests may mock
the native Fetch API using Vitest.

Mocked scenarios should verify both request
construction and response interpretation.

The implementation should avoid mocking the
entire API feature when the behavior under
test is its HTTP communication.

### 11.4. Request Interception Libraries

Mock Service Worker or an equivalent request
interception library may be introduced if
testing complexity justifies it.

An additional request interception dependency
is not required by the initial testing foundation.

### 11.5. Mocking Boundaries

Mocks should be introduced at appropriate
external boundaries.

Excessive mocking of internal application
components can reduce confidence in actual
application behavior.

## 12. HTTP Client Test Strategy

The shared HTTP client is a critical
cross-cutting responsibility.

Its implementation should include automated
coverage of the following scenarios.

### 12.1. Successful Responses

- Parse a successful JSON response.
- Handle a successful empty response.
- Preserve the relevant HTTP response information.
- Support appropriate non-JSON responses.

### 12.2. Request Construction

- Use the expected HTTP method.
- Construct the expected relative API path.
- Preserve supported query parameters.
- Serialize JSON request bodies correctly.
- Support form-encoded request bodies.
- Support native FormData.
- Preserve appropriate credential behavior.

Multipart requests must not receive an
incorrect manually constructed content type.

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

- Forward AbortSignal where appropriate.
- Distinguish cancelled requests from ordinary failures.
- Prevent stale responses from overwriting newer state.

### 12.5. CSRF Handling

- Include the backend-provided CSRF header.
- Avoid attaching stale authentication-related information.
- Refresh CSRF information when required.
- Distinguish authorization failures from known CSRF failures.
- Prevent unconditional mutation retries following HTTP 403.

### 12.6. Mutation Safety

- Prevent uncontrolled duplicate submissions.
- Handle ambiguous mutation completion.
- Reconcile authoritative backend state where appropriate.
- Avoid reporting success before confirmation.

The exact assertions must follow the
verified backend contract.

## 13. Authentication and Session Testing

Authentication tests should cover the
complete frontend session lifecycle.

### 13.1. Account Registration

- Render required registration fields.
- Validate required input.
- Submit the expected registration representation.
- Handle successful registration.
- Handle duplicate or invalid account information.
- Handle backend and network failures.

Successful registration must not automatically
establish an authenticated session unless confirmed
by the backend.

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

Tests should verify that an unexpected
network failure does not automatically
become an unauthenticated state.

Protected content must not be prematurely
rendered during session initialization.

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

Frontend route tests do not replace
backend authorization testing.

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

Public discovery and work details must
remain accessible without authentication.

The frontend must not independently replace
backend search, filtering, or pagination behavior.

## 15. Reader Testing

The reader requires dedicated testing because
it represents a central Metopa capability.

### 15.1. Reader Navigation Logic

Unit tests should cover:

- Valid page positions.
- First page behavior.
- Last page behavior.
- Previous and next page calculations.
- Configured reading direction.
- Empty or unavailable page collections.
- Adjacent installment availability.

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

Browser-specific scrolling and intersection
behavior require real browser validation.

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

Reusing reader presentation must not
accidentally reuse public reading persistence
behavior in creator previews.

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

Tests must verify that library membership
remains independent of reading progress.

Removing a work from the personal library
must not independently remove its reading progress.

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

The progress coordination mechanism should be
tested independently where practical.

Tests should verify that:

- Public reading does not require progress persistence.
- Library membership is not a prerequisite.
- Progress is not recorded for unauthenticated users.
- Progress is not recorded during creator preview.

A progress persistence failure should not
unnecessarily interrupt public reading.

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

Create and edit contexts should be tested
independently even when they reuse form components.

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

The frontend must not attempt cascading
installment or page deletion.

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

### 19.5. Page Removal

- Identify the selected page.
- Present confirmation.
- Cancel without mutation.
- Remove an eligible page.
- Handle unsuccessful removal.
- Refresh the page collection.

### 19.6. Publication

- Display the current installment status.
- Present the publication confirmation.
- Cancel publication without mutation.
- Prevent duplicate publication submissions.
- Handle backend publication validation.
- Refresh confirmed publication state.
- Respect published installment restrictions.

Publication tests must not assume that
successful installment publication overrides
work-level moderation restrictions.

## 20. Reporting and Moderation Testing

### 20.1. Work Reporting

Tests should cover:

- Authentication requirements.
- Supported report reason selection.
- Description validation.
- Report submission.
- Successful submission feedback.
- Backend rejection.
- Network failure.

Reporting remains restricted to the work level.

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

Restoration must not overwrite the
original report resolution decision.

### 20.6. Administrative Access Boundaries

Tests should verify that ordinary authenticated
users cannot access administrative functionality
through normal frontend navigation.

Real backend integration tests must independently
verify that unauthorized administrative requests
are rejected.

Hidden controls are not a security boundary.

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

Cross-cutting behavior should be tested in
representative interaction contexts.

Every shared component does not need to be
retested exhaustively within every feature.

## 22. Design System Testing

Shared interface components should include
appropriate automated tests.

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

Shared component tests should verify
meaningful behavior rather than visual
implementation details.

CSS class names alone do not establish
that a component is visually correct.

Visual consistency requires browser-based
or manual validation.

## 23. Accessibility Testing

The frontend targets WCAG 2.2 Level AA.

Accessibility validation should combine
automated and manual evaluation.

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

An accessibility testing library such as
axe-core may be introduced when the
application contains sufficient interface
complexity to justify additional automation.

The specific integration will be evaluated
when required.

Automated accessibility checks do not
establish complete WCAG conformance.

### 23.4. Artwork Accessibility

Generic page identification does not provide
a complete textual equivalent of visual
storytelling content.

The backend MVP does not establish a
complete artwork transcription workflow.

This limitation must remain explicit during
accessibility evaluation.

## 24. Responsive and Visual Validation

The application is intended to support mobile,
tablet, and desktop viewports.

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

These widths represent validation references
rather than mandatory CSS breakpoints.

Responsive evaluation should verify:

- Legible content.
- Accessible interaction targets.
- Appropriate content wrapping.
- No unintended horizontal overflow.
- Available navigation.
- Preserved artwork proportions.
- Appropriate layout adaptation.

Visual regression automation may be
introduced when justified by actual
interface complexity.

A screenshot comparison service is not
required for the initial MVP.

## 25. End-to-End Testing Strategy

### 25.1. Playwright Adoption

Playwright will be introduced after the
initial navigation and authentication
foundations are available.

The initial E2E infrastructure should
remain small and focused.

Additional scenarios will be introduced
alongside the corresponding features.

### 25.2. Browser Coverage

The initial automated browser target
is Chromium.

Additional browser projects may include:

- Firefox.
- WebKit.

Browser coverage should expand according
to compatibility findings, application
requirements, and available infrastructure.

Playwright WebKit testing does not replace
all validation in actual Safari environments.

### 25.3. Execution Environment

The initial E2E infrastructure should
prefer Linux-based continuous integration.

The existing local development environment
uses macOS Monterey on Intel architecture.

Compatibility with future Playwright
versions and browser binaries must be
evaluated when E2E testing is introduced.

A compatible local Playwright environment
must not be assumed before validation.

### 25.4. Backend Integration

E2E tests should use a controlled instance
of the Metopa backend.

Initial backend reference:

- Repository: `WardAndre/metopa`
- Tag: `backend-mvp-v0.1.0`
- Commit: `4bfc47e`

The exact backend revision used by E2E
tests must remain explicit and reproducible.

If the frontend requires a validated backend
contract extension, the E2E backend reference
must be updated accordingly.

The backend revision must not silently
follow an unpinned moving branch.

### 25.5. Test Database

E2E tests must use an isolated PostgreSQL
database.

The test environment must not depend on:

- Production data.
- Personal development accounts.
- Existing personal library entries.
- Existing personal reading progress.
- Manually created moderation reports.

Database state must be established through
controlled test setup.

Backend schema initialization should follow
the established backend migration process.

### 25.6. Test File Storage

E2E tests involving covers and pages
must use isolated file storage.

Test uploads must not modify or delete
ordinary development or production files.

Test image fixtures should be:

- Small.
- Deterministic.
- Suitable for supported backend formats.
- Free of sensitive personal information.
- Original or appropriately licensed.

### 25.7. Test Accounts

The E2E environment should support
controlled accounts representing:

- An unauthenticated visitor.
- A regular authenticated user.
- A creator with owned content.
- A second user for ownership validation.
- An authorized administrator.

Reader and creator accounts remain
regular user accounts.

Administrative test accounts must be
provisioned through an appropriate
backend-supported test setup mechanism.

The public registration flow must not
be modified to grant administrative roles
for testing convenience.

### 25.8. Test Data Lifecycle

Test data should be isolated between
independent scenarios.

The initial implementation may use
sequential execution where shared backend
resources make parallel execution unsafe.

Parallel execution should only be introduced
when database, file storage, and account
isolation are sufficient.

Tests must not require another test to
execute successfully before they can run.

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

Repeated test failures must be investigated
rather than concealed through excessive
automatic retries.

### 25.10. Diagnostic Artifacts

E2E execution may generate:

- HTML reports.
- Screenshots of failed scenarios.
- Browser traces.
- Other relevant diagnostic artifacts.

Artifacts should be retained when useful
for debugging failed executions.

Artifacts must not be committed to
version control.

Sensitive test information should not
be unnecessarily exposed through artifacts.

## 26. Planned End-to-End Scenarios

The frontend MVP defines fifteen primary
E2E scenario groups.

These groups establish initial regression
coverage targets rather than a fixed
number of individual test cases.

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

Paged and continuous presentation should be
covered using appropriate test works.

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

Invalid credentials and session expiration
should receive appropriate additional coverage.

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

The scenario must not require prior
library membership.

### 26.7. E2E-07 — Reading Resumption

Validate that a reader with controlled
existing progress can:

1. Access the corresponding work.
2. View the available resumption action.
3. Resume at the recorded installment and page.

The scenario must establish its own
progress data rather than depend on E2E-06.

### 26.8. E2E-08 — Creator Work Management

Validate that a creator can:

1. Access Creator Studio.
2. Create a work.
3. Access its management interface.
4. Update metadata.
5. Manage a cover image.
6. Retrieve the updated work information.

Creating a work must not automatically
publish its content.

### 26.9. E2E-09 — Draft and Page Management

Validate that a creator can:

1. Create a draft installment.
2. Upload page images.
3. Edit eligible metadata.
4. Reorder pages.
5. Remove an eligible page.
6. Leave the editor.
7. Reopen the persisted draft.

Additional independent coverage should verify
eligible draft deletion.

### 26.10. E2E-10 — Creator Preview

Validate that a creator can:

1. Access an owned draft.
2. Open its protected preview.
3. View the uploaded pages.
4. Return to the installment editor.

The scenario must verify that preview
does not create or update personal
reading progress.

### 26.11. E2E-11 — Publication

Validate that a creator can:

1. Access an eligible draft.
2. Request publication.
3. Confirm publication.
4. Retrieve the updated installment state.
5. Verify public availability through
   a separate unauthenticated context.

Published content modification restrictions
should also receive appropriate coverage.

### 26.12. E2E-12 — Work Deletion

Validate that a creator can:

1. Access an owned work without installments.
2. Request deletion.
3. Confirm deletion.
4. Return to the owned work collection.
5. Confirm the work is no longer available
   in that collection.

Additional coverage must verify that works
containing installments cannot be deleted.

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
5. Resolve a separate eligible report
   by restricting a work.
6. Verify resulting public unavailability.
7. Restore an eligible restricted work.
8. Verify the resulting backend-controlled visibility.

Restriction and restoration scenarios must
use controlled test data.

Independent test cases should establish
their own required moderation state.

### 26.15. E2E-15 — Access Boundaries

Validate that:

- Visitors cannot access protected functionality.
- Regular users cannot perform administrative actions.
- One creator cannot manage another creator's resources.
- Unpublished content cannot be accessed publicly.
- Restricted content follows backend visibility rules.
- Logout prevents continued protected access.

Backend authorization responses must be
validated independently of hidden frontend controls.

## 27. Code Coverage Strategy

### 27.1. Coverage Provider

The frontend uses the Vitest V8
coverage provider.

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

Each metric provides a different indication
of executed source code.

Coverage does not establish that every
assertion or business scenario is meaningful.

### 27.3. Coverage Scope

Production TypeScript and React source
files are included in coverage calculations.

The following are excluded:

- Test files.
- Shared test initialization.
- TypeScript declaration files.

Untested production source files must
remain included.

Production code should not be excluded
solely to improve coverage percentages.

### 27.4. Coverage Reports

The established reporting formats are:

| Format | Destination           |
| ------ | --------------------- |
| Text   | Terminal output       |
| HTML   | `coverage/index.html` |
| LCOV   | `coverage/lcov.info`  |

Generated coverage reports are excluded
from version control.

The `Frontend CI` workflow executes `npm run test:coverage`.

Text coverage results are available in the workflow logs.

HTML and LCOV reports are generated on the runner but are
not uploaded as persistent workflow artifacts.

Coverage generation is part of the required
`Frontend Validation` status check.

The requirement to execute coverage-enabled tests must remain
distinct from enforcement of a minimum coverage percentage.

### 27.5. Initial Coverage Baseline

The established baseline is:

| File        | Statements | Branches | Functions |   Lines |
| ----------- | ---------: | -------: | --------: | ------: |
| `App.tsx`   |       100% |     100% |      100% |    100% |
| `main.tsx`  |         0% |     100% |      100% |      0% |
| **Overall** |    **50%** | **100%** |  **100%** | **50%** |

The same coverage results were recorded locally and in the
first successful Linux CI execution through Pull Request #4.

The application entry point remains
included in coverage calculations.

Its executable statements have not yet
been exercised by the initial component tests.

The reported branch and function percentages
do not imply that every possible application
behavior has been tested.

Files without applicable branches or
functions may report complete coverage
for those metrics.

### 27.6. Coverage Thresholds

No mandatory coverage threshold is
established during the initial foundation.

The initial strategy is to:

1. Generate coverage reports.
2. Review untested production code.
3. Identify meaningful missing scenarios.
4. Improve coverage alongside feature development.
5. Evaluate appropriate thresholds after a
   representative application baseline exists.

Thresholds may be introduced when they
provide a meaningful regression safeguard.

The project does not require artificial
tests solely to reach an arbitrary percentage.

The active repository ruleset requires successful execution
of the coverage-enabled validation job.

It does not impose a separate coverage threshold.

Any future coverage threshold must be intentionally
defined and validated before becoming mandatory.

## 28. Local Validation Workflow

### 28.1. Available Commands

| Command                 | Responsibility                                      |
| ----------------------- | --------------------------------------------------- |
| `npm run lint`          | Static code analysis.                               |
| `npm run format`        | Format supported files.                             |
| `npm run format:check`  | Validate formatting.                                |
| `npm run typecheck`     | Validate TypeScript types.                          |
| `npm test`              | Interactive local test execution.                   |
| `npm run test:run`      | Execute tests once.                                 |
| `npm run test:coverage` | Execute tests and generate coverage.                |
| `npm run build`         | Validate TypeScript and generate production assets. |
| `npm run check`         | Execute integrated local validation.                |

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

The production build independently validates
TypeScript even when it follows a dedicated
type-checking step.

This preserves validation when the build
command is executed independently.

### 28.3. Coverage Execution

Coverage generation remains a separate command:

```bash
npm run test:coverage
```

This avoids requiring an additional coverage
execution during every ordinary integrated check.

Coverage should be reviewed at appropriate
feature and pull request boundaries.

The CI workflow runs the coverage-enabled test command
instead of executing the ordinary test suite separately.

Local validation remains complementary to remote CI validation.

### 28.4. Development Validation Frequency

Validation should remain proportionate
to the implemented change.

During active development:

- Run focused tests while implementing relevant behavior.
- Use targeted validation when diagnosing issues.
- Run the complete validation workflow before
  finalizing a functional pull request.

Documentation-only branches may consolidate
formatting and validation into a single final
review rather than execute the complete workflow
after every individual document change.

This approach reduces unnecessary development
interruptions without removing final quality checks.

### 28.5. Local and Remote Validation Boundaries

Local validation provides early feedback before changes
are integrated into the remote repository.

Remote validation provides independent execution in the
configured GitHub-hosted Linux environment.

The following responsibilities remain distinct:

| Validation Context      | Responsibility                                          |
| ----------------------- | ------------------------------------------------------- |
| Focused local tests     | Provide feedback during implementation.                 |
| Integrated local checks | Validate the local development revision.                |
| Pull request CI         | Validate the applicable pull request revision.          |
| Required status check   | Enforce remote validation before integration.           |
| Main branch CI          | Validate the resulting integrated main branch revision. |

A successful `npm run check` execution does not independently
satisfy the required `Frontend Validation` status check.

Local validation does not override repository protection.

Documentation-only changes may use proportionate local
validation, but they remain subject to the configured
remote integration requirements.

## 29. Planned End-to-End Commands

The following commands are planned
for the Playwright implementation:

| Command                   | Responsibility                      |
| ------------------------- | ----------------------------------- |
| `npm run test:e2e`        | Execute browser-based E2E tests.    |
| `npm run test:e2e:report` | Open the generated E2E test report. |

These commands are not currently available.

They will be introduced when the
E2E infrastructure is implemented.

Additional execution commands may be
introduced when justified by development
and CI requirements.

## 30. Continuous Integration Strategy

GitHub Actions provides the frontend continuous integration
infrastructure.

The frontend and backend maintain independent
validation workflows.

The initial frontend workflow was implemented through
`ci/frontend-validation` and successfully validated through
[Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

The pull request has been merged into `main`.

The workflow subsequently completed successfully on
the repository's default branch.

The `Frontend Validation` job is configured as a required
status check through the active `Protect main` ruleset.

Continuous integration execution and repository-level
enforcement are complementary responsibilities.

### 30.1. Workflow Configuration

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

### 30.2. Workflow Triggers

The workflow is configured to execute on:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch.

Pushes to development branches without an associated pull
request do not independently trigger the workflow.

Draft pull requests may be used when early continuous
integration feedback is useful.

The workflow is present on the default branch, allowing
authorized repository users to initiate manual workflow
dispatch.

The pull request trigger and execution following integration
into `main` have both been successfully validated.

Manual workflow dispatch is configured but has not been
individually verified in the recorded execution evidence.

New commits pushed to an open pull request trigger
additional validation under the configured workflow events.

Required validation must apply to the latest applicable
pull request revision.

### 30.3. Initial CI Environment

The workflow uses a GitHub-hosted Ubuntu 24.04 runner.

The explicit runner label avoids relying on the moving
`ubuntu-latest` alias, although runner images may still
receive updates.

The Node.js runtime is configured through `.nvmrc`.

Node.js and npm versions are displayed in workflow logs.

Dependency installation uses:

```bash
npm ci
```

The committed lockfile remains the authoritative resolved
dependency tree.

Clean dependency installation in the Linux environment
was successful in the first recorded workflow execution.

Subsequent successful pull request and main branch executions
establish additional validation of the configured CI environment.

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

Each validation responsibility is represented by a separate
workflow step to improve failure visibility and diagnostics.

The coverage-enabled test command executes the configured
suite and generates coverage in a single operation.

The workflow does not separately execute `npm run test:run`.

The production build independently validates TypeScript.

The existing `npm run check` script remains the standard
integrated local validation workflow.

### 30.5. Implemented CI Flow

```mermaid
flowchart TD
    Trigger["Pull Request / Main Push / Manual Dispatch"]
    Checkout["Repository Checkout"]
    Node["Node.js Setup"]
    Versions["Environment Versions"]
    Install["npm ci"]
    Format["Formatting Check"]
    Lint["ESLint"]
    Types["TypeScript"]
    Tests["Tests and Coverage"]
    Build["Production Build"]
    Result["CI Result"]

    Trigger --> Checkout
    Checkout --> Node
    Node --> Versions
    Versions --> Install
    Install --> Format
    Format --> Lint
    Lint --> Types
    Types --> Tests
    Tests --> Build
    Build --> Result
```

The initial workflow does not require a running backend,
PostgreSQL, backend file storage, or Playwright because
the established unit and component tests are isolated.

The workflow does not deploy the application.

For pull requests targeting `main`, the validation job
provides the status check required by repository protection.

The result of a successful job does not replace the other
applicable pull request integration requirements.

### 30.6. Coverage Artifacts and Test Reports

The current workflow provides:

- Individual validation step results.
- Automated test execution logs.
- Text-based V8 coverage results.
- A Vitest test report in the GitHub Actions job summary.
- Production build output.
- Dependency installation diagnostics.

The Vitest test summary was observed in the initial
successful CI execution without an additional reporting action.

HTML and LCOV coverage reports are generated on the runner
but are not uploaded as persistent workflow artifacts.

CI may retain generated coverage reports as workflow
artifacts in the future when useful.

Coverage artifacts must not be committed to the
source repository.

The initial configuration does not require an external
coverage reporting service.

### 30.7. Dependency Caching

The workflow uses npm caching through `actions/setup-node@v7`.

The cache strategy uses the committed dependency lockfile
and caches package-manager data rather than `node_modules`.

Cached package data does not replace reproducible
installation through `npm ci`.

### 30.8. CI Failure Handling

A failed validation step must produce an unsuccessful
workflow result.

Subsequent ordinary validation steps are skipped
when an earlier step fails under the current configuration.

Required checks must not be silently ignored to allow a
pull request merge.

Failures should be diagnosed and corrected before integration
into `main`.

Local validation does not replace remote checks.

The active repository ruleset requires the configured
`Frontend Validation` status check to be satisfied
before pull request integration.

When validation fails:

1. Identify the unsuccessful workflow step.
2. Review the corresponding execution logs.
3. Reproduce the failure locally when practical.
4. Determine whether the failure is related to application
   behavior, dependencies, configuration, or infrastructure.
5. Implement the appropriate correction.
6. Execute relevant local validation.
7. Push the corrected revision.
8. Review the resulting remote validation.

Repeated workflow execution should not be used to conceal
deterministic application or configuration failures.

A retry may be appropriate when evidence indicates a
transient infrastructure failure.

An earlier successful execution must not be treated as
validation of a subsequently modified revision.

Repository protection must not be temporarily disabled
solely to bypass failed validation.

### 30.9. Workflow Security and Concurrency

The workflow follows the principle of least privilege.

Repository contents permission is read-only, and checkout
credential persistence is disabled.

The initial workflow does not require application-specific
secrets, deployment permissions, or production infrastructure.

Actions are referenced by their major version tags.

Pinning actions to immutable commit SHAs may be evaluated
as an additional supply chain security improvement.

The concurrency group is based on the workflow name and
Git reference.

Earlier executions within the same group can be cancelled
when a newer execution is triggered.

This reduces redundant validation of superseded revisions.

Cancelled executions do not establish successful
validation of the current revision.

The applicable required status check must be satisfied
before integration.

### 30.10. Current CI Status

The initial workflow has been implemented, merged,
and successfully validated through pull requests
and execution on `main`.

Historical results are recorded in Section 41.

The established integration stages are:

| Stage                                      | Status     |
| ------------------------------------------ | ---------- |
| Initial local validation                   | Passed     |
| Initial pull request CI execution          | Passed     |
| Local validation after documentation edits | Passed     |
| Final pull request CI execution            | Passed     |
| Pull Request #4 integration into `main`    | Merged     |
| CI execution following integration         | Passed     |
| Main branch protection configuration       | Active     |
| Required validation status check           | Configured |

The continuous integration infrastructure is operational
on the repository's default branch.

The `Protect main` ruleset establishes mandatory
repository-level integration requirements.

The remaining Technical Foundation closure responsibilities are:

- Complete the final technical documentation update.
- Validate the first pull request under the active ruleset.
- Integrate the final documentation changes.
- Confirm formal completion of M01.

The final documentation branch is
`docs/technical-foundation-completion`.

Browser-based E2E integration remains planned for
M03 — HTTP and Authentication.

### 30.11. Required Validation Status Check

The frontend repository requires the following
GitHub Actions status check:

| Configuration         | Value                 |
| --------------------- | --------------------- |
| Workflow              | `Frontend CI`         |
| Job identifier        | `validate`            |
| Required status check | `Frontend Validation` |
| Status check source   | GitHub Actions        |
| Target branch         | `main`                |
| Ruleset               | `Protect main`        |
| Enforcement status    | Active                |

The required status check corresponds to the implemented
validation job rather than the workflow display name alone.

The required job includes formatting, static analysis,
TypeScript validation, automated tests, coverage generation,
and production build validation.

The status check is enforced through repository settings.

No additional npm script or application dependency is
required to establish this enforcement.

The complete branch protection configuration is
documented in Section 32.

### 30.12. Main Branch Validation

The workflow also executes following pushes to `main`,
including the integration of approved pull requests.

This execution validates the resulting main branch revision.

Pre-merge validation and post-merge validation serve
different purposes:

- Pre-merge validation checks the applicable pull request revision.
- Post-merge validation checks the resulting integrated revision.

A successful pre-merge execution does not eliminate the
value of validating the resulting main branch revision.

Post-merge failures must be investigated promptly.

Corrections should follow the established development
branch and protected pull request workflow.

Direct corrective pushes to `main` are not part of
the established integration strategy.

## 31. End-to-End Continuous Integration

E2E validation will be introduced
after the corresponding infrastructure
is implemented.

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

The E2E environment must not connect
to production resources.

Application readiness should be established
through appropriate health checks or
verified endpoint availability.

Arbitrary startup delays should not be
the primary readiness mechanism.

The initial browser target is Chromium.

Additional browser projects may be
introduced incrementally.

E2E checks should become mandatory
when the infrastructure and relevant
scenario groups are sufficiently stable.

The current repository ruleset does not require a
separate browser-based E2E status check.

Any future required E2E check must correspond to an
implemented and successfully validated CI responsibility.

The repository ruleset must be updated deliberately
when additional required checks are introduced.

The established frontend validation job must remain
operational while E2E infrastructure is introduced.

## 32. Main Branch Protection

The frontend `main` branch is protected by an active
GitHub repository branch ruleset.

The ruleset was configured after Pull Request #4
was merged and continuous integration execution
on `main` was successfully validated.

Branch protection complements the automated testing
and continuous integration infrastructure.

GitHub Actions executes the validation workflow.

The repository ruleset enforces the configured
integration requirements.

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

The ruleset targets the repository's default branch.

Ordinary development branches are not targeted
by this ruleset.

No actors are configured to bypass its protection rules.

The repository ruleset is managed through GitHub
repository settings rather than through application
source code or npm dependencies.

### 32.2. Active Branch Rules

The following four branch rules are enabled:

| Rule                                  | Responsibility                                |
| ------------------------------------- | --------------------------------------------- |
| Restrict deletions                    | Prevent deletion of the protected branch.     |
| Require a pull request before merging | Require integration through pull requests.    |
| Require status checks to pass         | Enforce the required frontend validation job. |
| Block force pushes                    | Protect the established branch history.       |

The remaining branch rules are not enabled by the
initial protection configuration.

These rules establish the required integration workflow
without unnecessarily restricting ordinary development
activities on non-targeted branches.

### 32.3. Pull Request Requirements

The active ruleset establishes the following
pull request configuration:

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

Mandatory approval from an additional reviewer is not
required by the initial solo-development workflow.

The absence of mandatory reviewer approval does not
eliminate the responsibility to review changes.

Pull request review conversations must be resolved
before integration.

The selected integration method uses merge commits
to preserve individual development commits and
the relationship between development branches
and pull requests.

Linear history is not required because the selected
integration strategy permits merge commits.

This configuration may evolve if the project gains
additional maintainers.

### 32.4. Required Status Check Configuration

| Configuration                                    | Value                 |
| ------------------------------------------------ | --------------------- |
| Require status checks to pass                    | Enabled               |
| Required status check                            | `Frontend Validation` |
| Status check source                              | GitHub Actions        |
| Require branches to be up to date before merging | Enabled               |
| Do not require status checks on creation         | Disabled              |

The implemented validation job is named
`Frontend Validation` within the `Frontend CI` workflow.

The status check was selected from the checks available
in the repository following successful workflow execution.

The workflow display name alone must not be assumed
to be the required status check identifier.

The configured status check must correspond to
the actual validation responsibility.

The current required check covers:

- Clean dependency installation.
- Formatting validation.
- Static analysis.
- TypeScript validation.
- Automated test execution.
- Coverage generation.
- Production build validation.

No separate minimum coverage threshold is currently enforced.

No separate browser-based E2E check is currently required.

### 32.5. Branch Synchronization

Development branches must be up to date with `main`
before pull request integration.

This requirement reduces the risk of integrating changes
validated against an outdated target branch.

When `main` changes during development:

1. Identify whether the development branch requires an update.
2. Integrate the current main branch changes appropriately.
3. Resolve any resulting conflicts.
4. Review the affected implementation.
5. Execute relevant local validation when necessary.
6. Push the updated development revision.
7. Confirm that the required remote validation succeeds.

An outdated successful check must not be treated
as sufficient for a newly updated revision.

The additional validation cost is appropriate for
the project's focused and predominantly sequential
development workflow.

### 32.6. Protection Boundaries

The active ruleset is intended to prevent:

- Direct updates to `main` outside the required pull request workflow.
- Integration without satisfying the required status check.
- Integration from an outdated development branch.
- Integration with unresolved review conversations.
- Force pushes to `main`.
- Deletion of `main`.

Ordinary development branches remain available for:

- Feature implementation.
- Technical improvements.
- Automated test development.
- Documentation changes.
- Frequent commits and pushes.
- Pull request revisions.

No bypass actors are configured for the active ruleset.

Repository administrators retain the ability to manage
repository configuration according to their permissions.

Protection configuration changes must be intentional
and reviewed.

Branch protection must not be disabled solely to
avoid unresolved validation failures.

Branch protection does not replace meaningful
pull request review.

### 32.7. Protected Integration Flow

The established integration workflow is:

```mermaid
flowchart TD
    Branch["Development Branch"]
    Local["Local Validation"]
    PR["Pull Request"]
    CI["Frontend Validation"]
    Gate{"Required Status Check Satisfied?"}
    Requirements{"Other Integration Requirements Satisfied?"}
    Fix["Investigate and Correct"]
    Update["Resolve Outstanding Requirements"]
    Merge["Merge Commit"]
    Main["Protected Main"]
    MainCI["Main Branch CI"]

    Branch --> Local
    Local --> PR
    PR --> CI
    CI --> Gate
    Gate -->|No| Fix
    Fix --> Branch
    Gate -->|Yes| Requirements
    Requirements -->|No| Update
    Update --> PR
    Requirements -->|Yes| Merge
    Merge --> Main
    Main --> MainCI
```

The required status check is necessary for integration,
but it is not the only applicable requirement.

The pull request must also be eligible for merging,
including target branch synchronization and resolution
of outstanding review conversations.

Documentation-only pull requests follow the same
protected integration workflow.

### 32.8. Initial Protection Validation

The `Protect main` ruleset has been created
and its active status confirmed.

The configured required status check is
`Frontend Validation`, with GitHub Actions
as its source.

The first practical validation of the protected
integration workflow will use the
`docs/technical-foundation-completion` branch.

The validation should confirm:

- Normal development branch creation.
- Normal commits and pushes to the development branch.
- Pull request creation targeting protected `main`.
- Visibility of the required `Frontend Validation` check.
- Successful execution of the required validation.
- Satisfaction of branch synchronization requirements.
- Satisfaction of applicable pull request requirements.
- Successful integration using a merge commit.

The first protected pull request integration provides
the remaining practical workflow validation for M01.

The active configuration and successful use of the
protected integration workflow are distinct
validation responsibilities.

Destructive operations are not required to validate
the ordinary protected development workflow.

A successful protected pull request integration
demonstrates the normal permitted integration path.

It does not independently demonstrate that every
possible prohibited operation has been attempted
and rejected.

### 32.9. Protection Evolution

Repository protection may evolve as the
application and its development infrastructure mature.

Potential future requirements include:

- Browser-based E2E status checks.
- Additional security-related checks.
- Mandatory coverage thresholds.
- Additional reviewer approvals.
- Code ownership conventions.

Additional required checks must correspond to
operational and reliable validation infrastructure.

Protection requirements must remain proportionate
to project needs.

The current configuration intentionally avoids
requiring infrastructure that has not yet been introduced.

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

Coverage generation is required by the implemented
CI workflow.

The initial successful pull request execution
validated the quality pipeline in Linux.

The workflow has also been successfully validated
following integration into `main`.

Repository-level enforcement is configured through
the active `Protect main` ruleset.

A minimum coverage percentage is not
currently required.

E2E validation becomes an additional required gate
after its infrastructure is established, stabilized,
and deliberately incorporated into the required
repository checks.

A successful build or test suite does not independently
establish production readiness.

### 33.1. Automated Validation Gates

The required `Frontend Validation` job currently
executes the following commands:

| Validation Step    | Command                 |
| ------------------ | ----------------------- |
| Installation       | `npm ci`                |
| Formatting         | `npm run format:check`  |
| Static analysis    | `npm run lint`          |
| Type safety        | `npm run typecheck`     |
| Tests and coverage | `npm run test:coverage` |
| Production build   | `npm run build`         |

The workflow executes these responsibilities
as individual validation steps.

An unsuccessful required validation step prevents
the job from establishing successful validation.

The repository ruleset requires the corresponding
status check before pull request integration.

The current status check does not enforce
individual coverage percentage targets.

### 33.2. Repository Integration Gates

The active repository ruleset establishes
the following additional integration requirements:

| Integration Gate        | Requirement                                     |
| ----------------------- | ----------------------------------------------- |
| Pull request            | Integration through a pull request is required. |
| Remote validation       | Required frontend validation must be satisfied. |
| Branch synchronization  | The branch must be up to date with `main`.      |
| Conversation resolution | Outstanding review conversations are resolved.  |
| Merge method            | Integration uses the permitted merge method.    |

Mandatory approval from an additional reviewer
is not required by the initial solo-development
configuration.

Meaningful review remains an expected
development responsibility.

### 33.3. Functional Acceptance Gates

Automated validation and repository integration
requirements do not replace functional acceptance.

Feature implementation must satisfy the applicable:

- Functional requirements.
- User journey expectations.
- Verified backend contracts.
- Error handling responsibilities.
- Accessibility considerations.
- Responsive behavior expectations.
- Architectural boundaries.
- Documentation requirements.

A successful required status check establishes
the result of the configured automated validation.

It does not establish that all relevant functional
or non-functional requirements have been satisfied.

### 33.4. Quality Gate Evolution

New mandatory quality gates should be introduced
only when the corresponding infrastructure:

- Has been implemented.
- Has been successfully validated.
- Provides meaningful quality or regression safeguards.
- Is sufficiently reliable for ordinary development.
- Has an acceptable maintenance and execution cost.

Required checks should not reference jobs
that have not yet been implemented.

Future quality gate changes must remain aligned
with the implementation roadmap.

## 34. Regression Testing Strategy

Regression tests should be introduced
when defects reveal missing behavioral
coverage.

A regression fix should generally:

1. Identify the observed incorrect behavior.
2. Determine the affected responsibility.
3. Introduce a test reproducing the defect
   where practical.
4. Implement the correction.
5. Verify the corrected behavior.
6. Execute relevant existing tests.
7. Document the change through the
   pull request workflow.

Regression tests should remain in the
test suite unless their underlying
functionality is intentionally removed.

The complete regression suite should
evolve alongside the MVP.

## 35. Test-Driven Development

Test-Driven Development may be applied
when it improves implementation clarity.

It is particularly appropriate for:

- Reader navigation logic.
- Page ordering transformations.
- Request construction.
- Error normalization.
- Session state transitions.
- Progress update coordination.
- Form validation logic.

The project does not require strict
test-first development for every
individual interface change.

The selected development sequence
must still produce meaningful tests
for implemented behavior.

Tests should not be postponed until
the entire frontend MVP is complete.

## 36. Manual Testing Strategy

Automated tests should be complemented
by focused manual validation.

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

Manual testing should focus on behavior
that automated tests cannot adequately
evaluate or that benefits from direct
human review.

Manual validation findings should be
documented when they affect acceptance
criteria or introduce known limitations.

## 37. Security Validation

Frontend testing must verify relevant
security-related integration behavior.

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

Tests must not introduce production
authentication bypasses.

Frontend security tests complement rather
than replace backend security testing.

Backend authorization remains the
authoritative security boundary.

Dependency audit results should be
reviewed as part of relevant dependency
changes and release preparation.

A successful npm audit does not establish
the absence of all security vulnerabilities.

Repository branch protection and CI execution
permissions provide development infrastructure safeguards.

They do not independently establish
application security.

## 38. Performance Validation

Performance validation should evolve
with actual application functionality.

Initial considerations include:

- Production bundle size.
- Unnecessary API requests.
- Discovery response coordination.
- Image loading behavior.
- Reader responsiveness.
- Sequential upload behavior.
- Unnecessary component rendering.
- Memory usage during continuous reading.

The initial MVP does not establish
mandatory performance budgets before
representative functionality exists.

Performance findings should guide
targeted improvements.

Build duration and bundle size should
not be treated as complete measures
of end-user application performance.

## 39. Pull Request Validation

Each functional pull request should
include validation information.

The established pull request structure
uses English Markdown and includes:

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

Do not claim that a validation operation
was executed when it was not performed.

Planned tests must remain distinguishable
from implemented and passing tests.

Documentation-only changes may use
proportionate local validation while still
satisfying applicable CI checks.

Pull requests targeting `main`, including documentation-only
changes, trigger the current CI workflow under
the configured workflow events.

Validation results should refer to the latest
applicable revision being reviewed.

### 39.1. Local Pull Request Preparation

Before finalizing a pull request:

1. Review the intended implementation scope.
2. Verify relevant functional responsibilities.
3. Add or update appropriate automated tests.
4. Update affected documentation.
5. Execute appropriate local validation.
6. Review the Git diff.
7. Confirm the absence of unintended changes.
8. Record the actual validation results.

The complete local validation workflow should
be executed before finalizing functional changes.

Documentation-only changes may consolidate
validation into a single final review.

### 39.2. Remote Pull Request Validation

Pull requests targeting `main` must satisfy
the required `Frontend Validation` status check.

The check is produced by GitHub Actions
and enforced by the active `Protect main`
repository ruleset.

The pull request review must confirm that:

- The required status check is present.
- The applicable validation execution is successful.
- Validation applies to the latest applicable revision.
- The development branch is up to date with `main`.
- Outstanding review conversations are resolved.
- No blocking integration conflicts remain.
- The pull request satisfies the configured merge requirements.

Local validation alone does not satisfy
the required remote status check.

### 39.3. Pull Request Revisions

A pull request may contain multiple related commits.

New commits pushed during review trigger additional
continuous integration validation under the configured
workflow events.

When implementation or documentation changes after
a successful validation:

- Review the new changes.
- Execute relevant local validation where appropriate.
- Confirm the required remote validation for the
  updated revision.
- Update the pull request description when validation
  results or implementation scope materially change.

A previous successful execution must not be used
to claim that an unvalidated revision has passed.

### 39.4. Draft Pull Requests

Draft pull requests may be used when early validation
or incremental review is useful.

Typical examples include:

- Continuous integration infrastructure changes.
- Multi-commit technical improvements.
- Functional implementation that requires
  early integration feedback.
- Documentation preparation following an
  implemented technical change.

Draft pull requests remain subject to the
configured workflow events.

A successful CI execution does not independently
establish that a draft pull request is ready
for integration.

The pull request should be marked ready for review
after its applicable implementation and validation
responsibilities have been satisfied.

### 39.5. Merge Readiness

A pull request is ready for integration when:

- Its applicable implementation responsibilities are complete.
- Relevant automated tests pass.
- Appropriate local validation has been completed.
- Required remote validation is satisfied.
- The branch is up to date with `main`.
- Outstanding review conversations are resolved.
- The change scope has been reviewed.
- Relevant documentation is current.
- The pull request is eligible for the configured merge method.

The initial solo-development ruleset does not require
approval from an additional reviewer.

Reviewing the actual change remains an expected
development responsibility.

The selected integration method uses merge commits.

### 39.6. Post-Merge Validation

After integrating a pull request:

1. Synchronize the local `main` branch.
2. Confirm that the expected changes are integrated.
3. Review the CI execution triggered on `main`.
4. Investigate any unexpected validation failure.
5. Record significant findings when relevant.

The resulting main branch revision should remain
usable and validated.

Post-merge validation complements the required
pre-merge quality gate.

## 40. Definition of Done

A frontend functionality is considered
complete when applicable requirements
have been satisfied.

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

Checklist items apply according to
the nature and scope of the change.

Infrastructure that has not yet been
introduced must not be represented as
an existing validation requirement.

The Definition of Done describes the applicable
completion responsibilities rather than a claim
that all future functionality has already
satisfied these criteria.

Successful automated validation does not replace
the applicable functional, integration, interface,
or documentation responsibilities.

### 40.7. Documentation and Infrastructure Completion

Documentation-only and technical infrastructure changes
do not necessarily implement user-facing functionality.

Their completion should be evaluated against
their actual responsibilities.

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

Functional acceptance criteria should not be artificially
applied to changes that do not implement the
corresponding functionality.

Repository-level integration requirements remain
applicable to documentation and infrastructure changes.

## 41. Initial Testing Baseline

After the `chore/frontend-tooling`
branch, the frontend testing foundation
contains two automated component tests.

### 41.1. Existing Tests

| Test File          | Responsibility                               |
| ------------------ | -------------------------------------------- |
| `src/App.test.tsx` | Validate initial Metopa application content. |

Implemented scenarios:

- Render the Metopa heading.
- Render the platform description.

### 41.2. Recorded Test Results

| Metric          | Result |
| --------------- | -----: |
| Test files      |      1 |
| Automated tests |      2 |
| Passed tests    |      2 |
| Failed tests    |      0 |
| Pass rate       |   100% |

### 41.3. Recorded Quality Validation

The initial local foundation successfully
completed:

- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated component tests.
- V8 coverage generation.
- Production build.
- Integrated local validation.
- npm security audit.

The recorded npm audit reported zero
known vulnerabilities at the time
of execution.

### 41.4. Recorded Coverage

| Metric     | Result |
| ---------- | -----: |
| Statements |    50% |
| Branches   |   100% |
| Functions  |   100% |
| Lines      |    50% |

### 41.5. Recorded Production Build

| Artifact          |      Size |
| ----------------- | --------: |
| HTML              |   0.39 kB |
| CSS               |   0.31 kB |
| CSS (gzip)        |   0.20 kB |
| JavaScript        | 219.15 kB |
| JavaScript (gzip) |  68.55 kB |

The initial testing and formatting infrastructure
preserved the reported production JavaScript
and CSS artifact filenames.

These results establish a historical
technical baseline.

They do not represent permanent
coverage or performance targets.

### 41.6. Validation Environment

The baseline was validated locally using:

- macOS Monterey 12.7.6.
- Intel x86_64 architecture.
- Node.js 22.23.5.
- npm 10.9.9.

Independent Linux CI execution and clean dependency installation
were subsequently validated in the first successful execution
of `Frontend CI` through Pull Request #4.

The workflow uses `.nvmrc` as its Node.js version reference.

The exact remotely reported Node.js and npm versions
and runner architecture have not been individually
confirmed in the recorded evidence.

### 41.7. Initial Remote CI Baseline

The first successful remote execution was recorded on
December 2, 2026, through
[Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

| Metric                              |     Result |
| ----------------------------------- | ---------: |
| Workflow duration                   | 21 seconds |
| Validation job duration             | 17 seconds |
| Test files passed                   |          1 |
| Automated tests passed              |          2 |
| Automated tests failed              |          0 |
| Statement coverage                  |        50% |
| Branch coverage                     |       100% |
| Function coverage                   |       100% |
| Line coverage                       |        50% |
| Reported dependency vulnerabilities |          0 |
| Transformed modules                 |         16 |
| Production build duration           |      74 ms |

The dependency installation step reported zero known
vulnerabilities at the time of execution.

This does not establish the absence of all
security vulnerabilities.

The workflow logs and Vitest job summary confirmed that
all configured tests passed.

No persistent workflow artifacts were uploaded.

### 41.8. Local and CI Validation Comparison

The local validation in `ci/frontend-validation` and the
first successful Linux CI execution produced matching test
results, coverage metrics, and production asset sizes.

| Metric                    | Local (macOS) | CI (Linux) |
| ------------------------- | ------------: | ---------: |
| Test files passed         |             1 |          1 |
| Automated tests passed    |             2 |          2 |
| Automated tests failed    |             0 |          0 |
| Statements                |           50% |        50% |
| Branches                  |          100% |       100% |
| Functions                 |          100% |       100% |
| Lines                     |           50% |        50% |
| Transformed modules       |            16 |         16 |
| HTML                      |       0.39 kB |    0.39 kB |
| HTML (gzip)               |       0.26 kB |    0.26 kB |
| CSS                       |       0.31 kB |    0.31 kB |
| CSS (gzip)                |       0.20 kB |    0.20 kB |
| JavaScript                |     219.15 kB |  219.15 kB |
| JavaScript (gzip)         |      68.55 kB |   68.55 kB |
| Production build duration |        347 ms |      74 ms |

Generated CSS and JavaScript artifact filenames
remained unchanged:

- `index-CvAa_uh8.css`
- `index-ZZHtJv34.js`

Matching reported artifact filenames and sizes support the
initial cross-environment baseline; they are not a separate
byte-for-byte artifact comparison.

These measurements are historical results, not mandatory
performance or coverage targets.

Build durations measured in different environments
are not controlled benchmarks.

### 41.9. Subsequent Pull Request Validation

Following the initial successful CI execution,
the technical documentation was updated to
reflect the implemented infrastructure.

The documentation update affected:

- `README.md`.
- `docs/TECH_STACK.md`.
- `docs/TESTING.md`.
- `docs/ROADMAP.md`.

The complete local validation workflow was
successfully executed again.

Recorded validation commands included:

```bash
npm run format
npm run check
```

The final local validation completed:

- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated component testing.
- Production build validation.

Recorded results:

| Metric                    | Result |
| ------------------------- | -----: |
| Test files passed         |      1 |
| Automated tests passed    |      2 |
| Automated tests failed    |      0 |
| Test execution duration   |  3.78s |
| Transformed modules       |     16 |
| Production build duration | 262 ms |

The generated production asset filenames
and reported sizes remained unchanged.

No application source code, dependency declarations,
lockfiles, test implementations, or build configurations
were modified by the documentation update.

The subsequent CI execution for Pull Request #4
also completed successfully.

Individual execution times and detailed coverage
metrics for this subsequent remote execution
have not been separately recorded.

### 41.10. Main Branch Validation

Pull Request #4 was successfully integrated
into `main`.

The `Frontend CI` execution triggered by the
resulting main branch update completed successfully.

This confirms successful workflow execution
following integration into the repository's
default branch.

The available validation record is:

| Validation Stage                           | Result |
| ------------------------------------------ | ------ |
| Initial local validation                   | Passed |
| Initial pull request CI execution          | Passed |
| Local validation after documentation edits | Passed |
| Final pull request CI execution            | Passed |
| Pull Request #4 integration                | Merged |
| Main branch CI execution                   | Passed |

The exact timing, dependency audit output,
and individual coverage measurements from
the post-merge execution have not been
separately recorded in this document.

The first successful remote execution remains
the detailed historical CI baseline.

### 41.11. Repository Protection Baseline

Following successful continuous integration
execution on `main`, the initial repository
protection configuration was established.

| Capability                           | Status      |
| ------------------------------------ | ----------- |
| GitHub Actions workflow              | Operational |
| Pull request CI execution            | Validated   |
| Main branch CI execution             | Validated   |
| `Protect main` ruleset               | Active      |
| Required pull request integration    | Configured  |
| Required `Frontend Validation` check | Configured  |
| GitHub Actions status check source   | Configured  |
| Required branch synchronization      | Configured  |
| Required conversation resolution     | Configured  |
| Force push protection                | Configured  |
| Branch deletion protection           | Configured  |
| Merge commit integration             | Configured  |

The repository ruleset establishes the
initial mandatory integration requirements.

These requirements were configured without
introducing additional npm dependencies
or changing the existing automated test suite.

The first successful protected pull request
integration remains a separate practical
validation responsibility.

### 41.12. Remaining Validation Responsibilities

The initial continuous integration infrastructure
has been implemented, merged, and successfully
validated through pull requests and execution on `main`.

Main branch protection and the required status
check have been configured.

The remaining Technical Foundation validation
responsibilities are:

- Complete the final documentation update.
- Execute appropriate final local validation.
- Review the final documentation changes.
- Create a pull request targeting protected `main`.
- Confirm the required `Frontend Validation` status.
- Satisfy the configured integration requirements.
- Integrate the final documentation changes.
- Confirm formal completion of M01.

The documentation branch used for this
responsibility is:

`docs/technical-foundation-completion`

The initial protected pull request provides
practical validation of the ordinary integration
workflow under the active repository ruleset.

No E2E tests have been introduced yet.

The absence of E2E infrastructure does not
prevent completion of M01 because this
responsibility is assigned to M03.

## 42. Testing Implementation Roadmap

Testing infrastructure evolves alongside
the frontend implementation roadmap.

| Milestone                            | Testing Responsibility                                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| 1 — Technical Foundation             | Establish unit and component testing, coverage, local validation, CI, and branch protection. |
| 2 — Visual Foundation and Navigation | Validate layouts, routing, shared components, and themes.                                    |
| 3 — HTTP and Authentication          | Validate HTTP behavior, sessions, authentication, and initial E2E infrastructure.            |
| 4 — Public Discovery                 | Validate search, filtering, pagination, and work details.                                    |
| 5 — Reading Experience               | Validate navigation, presentation modes, and reader behavior.                                |
| 6 — Library and Reading Progress     | Validate membership, progress persistence, and resumption.                                   |
| 7 — Creator Work Management          | Validate work forms, metadata, covers, and deletion.                                         |
| 8 — Creator Publication              | Validate drafts, uploads, ordering, preview, and publication.                                |
| 9 — Reporting and Moderation         | Validate reporting, moderation decisions, and restoration.                                   |
| 10 — MVP Stabilization               | Execute complete regression, accessibility, responsive, and integration validation.          |

The detailed implementation sequence
is maintained in the
[Frontend Roadmap](./ROADMAP.md).

Testing must be performed incrementally
rather than concentrated exclusively
in the final stabilization milestone.

The initial testing and continuous integration
infrastructure established during M01 will
support subsequent functional milestones.

M02 will introduce relevant tests for:

- Application composition.
- Client-side routing.
- Shared layouts.
- Navigation behavior.
- Unknown route handling.
- Theme management.
- Shared interface components.
- Applicable accessibility behavior.

M03 will extend the testing infrastructure
with HTTP integration, authentication, and
browser-based end-to-end validation.

The current required frontend validation job
must remain operational as additional testing
responsibilities are introduced.

## 43. Current and Planned Quality Infrastructure

| Capability                                 | Status                               |
| ------------------------------------------ | ------------------------------------ |
| Vitest                                     | Operational                          |
| React Testing Library                      | Operational                          |
| jsdom                                      | Operational                          |
| Shared test initialization                 | Operational                          |
| Initial component tests                    | Operational                          |
| Coverage reporting                         | Operational                          |
| Formatting validation                      | Operational                          |
| ESLint validation                          | Operational                          |
| TypeScript validation                      | Operational                          |
| Production build validation                | Operational                          |
| Integrated local validation                | Operational                          |
| HTTP client tests                          | Planned                              |
| Authentication tests                       | Planned                              |
| Feature-specific test suites               | Planned                              |
| GitHub Actions                             | Operational                          |
| Clean dependency installation in Linux CI  | Validated                            |
| Remote tests and coverage                  | Validated                            |
| Vitest job summary                         | Validated                            |
| Pull request CI execution                  | Validated                            |
| CI execution on `main`                     | Validated                            |
| Main branch protection ruleset             | Active                               |
| Required frontend validation status check  | Configured                           |
| Required branch synchronization            | Configured                           |
| Required conversation resolution           | Configured                           |
| Force push protection                      | Configured                           |
| Branch deletion protection                 | Configured                           |
| Merge commit integration                   | Configured                           |
| First protected pull request integration   | Pending milestone closure            |
| Manual workflow dispatch                   | Configured; not separately validated |
| Playwright                                 | Planned                              |
| Real backend E2E environment               | Planned                              |
| Mandatory coverage thresholds              | Deferred                             |
| Additional browser projects                | Deferred                             |
| Dedicated visual regression infrastructure | Deferred                             |
| Additional automated accessibility tooling | Optional                             |

The status reflects the established Technical Foundation
infrastructure after Pull Request #4 was merged,
continuous integration execution on `main` succeeded,
and the `Protect main` repository ruleset was activated.

Operational infrastructure and configured repository
requirements must remain distinguishable from
pending practical integration validation.

The first protected pull request integration
is assigned to the final documentation branch
of the Technical Foundation milestone.

Planned and deferred capabilities must not
be represented as already implemented.

The status register must be reviewed as infrastructure
and functional capabilities evolve.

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

Additional testing infrastructure may
be introduced when justified by
application complexity or identified risks.

The current continuous integration and repository
protection strategy does not require:

- Mandatory approval from an additional reviewer.
- External code quality reporting services.
- External coverage reporting services.
- Persistent coverage artifacts.
- Mandatory minimum coverage percentages.
- Production deployment validation.
- A separate browser-based E2E status check before its infrastructure is established.

These boundaries preserve the initial lightweight
development and quality infrastructure.

Additional validation responsibilities may become
mandatory when their implementation and reliability
justify repository-level enforcement.

## 45. Testing Decisions Summary

| Decision                         | Selected Approach                                             |
| -------------------------------- | ------------------------------------------------------------- |
| Automated test runner            | Vitest                                                        |
| Component testing                | React Testing Library                                         |
| User interaction testing         | Testing Library user-event                                    |
| DOM environment                  | jsdom                                                         |
| Test organization                | Colocated unit and component tests                            |
| Test imports                     | Explicit                                                      |
| Initial HTTP testing             | Controlled Fetch responses                                    |
| Coverage provider                | V8                                                            |
| Coverage reports                 | Text, HTML, LCOV                                              |
| Initial coverage thresholds      | None                                                          |
| E2E framework                    | Playwright                                                    |
| Initial E2E browser              | Chromium                                                      |
| E2E backend                      | Explicitly pinned backend revision                            |
| E2E data                         | Isolated database and file storage                            |
| CI platform                      | GitHub Actions                                                |
| CI workflow                      | `Frontend CI`                                                 |
| CI dependency installation       | `npm ci`                                                      |
| Initial CI environment           | GitHub-hosted Ubuntu 24.04                                    |
| CI runtime reference             | `.nvmrc`                                                      |
| CI test execution                | `npm run test:coverage`                                       |
| CI reports                       | Logs and Vitest job summary; no persistent coverage artifacts |
| CI permissions                   | Read-only repository contents                                 |
| Main branch CI                   | Operational and validated                                     |
| Main branch protection           | Active GitHub repository branch ruleset                       |
| Repository ruleset               | `Protect main`                                                |
| Protected branch                 | Default branch (`main`)                                       |
| Bypass actors                    | None                                                          |
| Required pull requests           | Enabled                                                       |
| Required status check            | `Frontend Validation`                                         |
| Status check source              | GitHub Actions                                                |
| Required branch synchronization  | Enabled                                                       |
| Required conversation resolution | Enabled                                                       |
| Required reviewer approvals      | 0                                                             |
| Allowed merge method             | Merge commit                                                  |
| Force push protection            | Enabled                                                       |
| Branch deletion protection       | Enabled                                                       |
| Mandatory coverage generation    | Included in the required validation job                       |
| Accessibility                    | Automated and manual validation                               |
| Responsive behavior              | Browser-based and manual validation                           |
| Development validation           | Incremental and proportionate                                 |
| Final PR validation              | Integrated local checks and required remote validation        |
| Post-merge validation            | CI execution on the resulting main branch revision            |
| Regression strategy              | Preserve tests for meaningful corrected behavior              |

These decisions establish the initial testing,
quality, and protected integration baseline.

Planned testing capabilities remain subject
to implementation and appropriate validation.

The initial repository protection configuration
must evolve deliberately when additional quality
gates become necessary.

## 46. Testing Strategy Evolution

The testing strategy must remain
aligned with the frontend requirements,
architecture, backend contracts, and
implementation roadmap.

Changes to testing infrastructure
should document:

- The problem being addressed.
- The limitations of the existing approach.
- The selected testing solution.
- Dependency implications.
- Runtime compatibility.
- CI implications.
- Repository protection implications.
- Maintenance cost.
- Expected quality benefits.

The established automated validation and
repository protection infrastructure should
remain reliable throughout incremental development.

Additional required checks must be introduced
only after their corresponding validation
infrastructure has been implemented and
successfully evaluated.

Changes to quality gates must preserve
a practical balance between development
efficiency and meaningful quality confidence.

The objective is not to maximize
testing infrastructure or test count.

The objective is to establish reliable,
maintainable, and meaningful confidence
in the Metopa frontend application.
