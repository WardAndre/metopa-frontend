# Frontend MVP Roadmap

## 1. Purpose

This document defines the incremental implementation roadmap for the
Metopa frontend Minimum Viable Product (MVP).

It establishes the implementation milestones, planned development
branches, functional scope, dependencies, expected deliverables,
validation requirements, and release criteria.

The roadmap prioritizes incremental delivery, maintainability,
continuous validation, and controlled architectural evolution.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).

## 2. Project Context

Metopa is a platform for publishing, discovering, and reading
visual storytelling content.

The frontend MVP is designed to integrate with the completed backend MVP.

Backend-dependent frontend functionality remains planned.

### 2.1. Repository Organization

| Repository                  | Responsibility                                 |
| --------------------------- | ---------------------------------------------- |
| `WardAndre/metopa`          | Backend application and business capabilities. |
| `WardAndre/metopa-frontend` | Web frontend and user interaction.             |

The repositories remain independently maintained.

Each repository has its own development branches, pull requests,
automated validation, versioning, and release history.

### 2.2. Backend Baseline

| Reference               | Value                |
| ----------------------- | -------------------- |
| Backend reference tag   | `backend-mvp-v0.1.0` |
| Reference commit        | `4bfc47e`            |
| Java                    | 25 LTS               |
| Spring Boot             | 4.1.1                |
| Spring Modulith         | 2.1.1                |
| PostgreSQL              | 18.6                 |
| Backend modules         | 8                    |
| Flyway migrations       | 18                   |
| Passing automated tests | 495                  |

Backend MVP completion date: November 29, 2026.

The backend reference establishes the initial frontend
integration baseline.

The recorded backend metrics describe the completed MVP
baseline rather than permanent project constraints.

### 2.3. Frontend Scope

The approved frontend MVP defines:

- 70 functional requirements.
- Four user profiles.
- Eleven primary user journeys.
- Eleven primary screens.
- Nine proposed auxiliary interfaces.
- Three shared application layouts.
- Six primary frontend features.
- 38 documented backend HTTP operations.
- Fifteen planned end-to-end scenario groups.
- Ten implementation milestones.

Detailed scope and acceptance requirements are maintained
in the corresponding planning documents.

## 3. Roadmap Principles

Frontend implementation follows these principles:

- Deliver functionality incrementally.
- Keep development branches focused.
- Maintain a usable and validated main branch.
- Introduce tests alongside implemented functionality.
- Preserve approved architectural boundaries.
- Avoid unnecessary production dependencies.
- Avoid premature abstractions.
- Prefer verified backend contracts.
- Introduce infrastructure when corresponding needs emerge.
- Document meaningful technical decisions.
- Review changes through pull requests.
- Maintain independent frontend and backend evolution.

The roadmap establishes implementation order rather than
fixed delivery dates.

Branch names and subdivisions represent an initial
implementation plan.

Branches may be split, combined, or renamed when justified
without changing the approved MVP scope.

## 4. Milestone Overview

| ID  | Milestone                             | Status      |
| --- | ------------------------------------- | ----------- |
| M01 | Technical Foundation                  | In progress |
| M02 | Visual Foundation and Navigation      | Planned     |
| M03 | HTTP and Authentication               | Planned     |
| M04 | Public Discovery                      | Planned     |
| M05 | Reading Experience                    | Planned     |
| M06 | Personal Library and Reading Progress | Planned     |
| M07 | Creator Work Management               | Planned     |
| M08 | Creator Publication                   | Planned     |
| M09 | Reporting and Moderation              | Planned     |
| M10 | MVP Stabilization                     | Planned     |

The current status reflects the initial successful CI execution
in Pull Request #4 (`ci/frontend-validation`).

M01 remains in progress until the final pull request is merged,
CI execution on `main` is validated, and main branch protection
is configured. M02 through M10 remain planned.

Milestone status must be updated as implementation progresses.

## 5. Milestone Dependencies

The planned implementation follows a primarily sequential
development strategy.

```mermaid
flowchart TD
    M01["M01 - Technical Foundation"]
    M02["M02 - Visual Foundation and Navigation"]
    M03["M03 - HTTP and Authentication"]
    M04["M04 - Public Discovery"]
    M05["M05 - Reading Experience"]
    M06["M06 - Library and Reading Progress"]
    M07["M07 - Creator Work Management"]
    M08["M08 - Creator Publication"]
    M09["M09 - Reporting and Moderation"]
    M10["M10 - MVP Stabilization"]
    Release["frontend-mvp-v0.1.0"]

    M01 --> M02
    M02 --> M03
    M03 --> M04
    M04 --> M05
    M05 --> M06
    M06 --> M07
    M07 --> M08
    M08 --> M09
    M09 --> M10
    M10 --> Release
```

This sequence represents the preferred implementation order.

It does not imply that every milestone is technically
dependent on every immediately preceding milestone.

For example, creator work management primarily depends on
application foundations, authentication, and HTTP integration
rather than personal library functionality.

The sequential approach supports focused solo development
and reduces unnecessary concurrent work.

## 6. M01 — Technical Foundation

### 6.1. Objective

Establish the frontend application, development environment,
code quality infrastructure, automated testing foundation,
technical documentation, and continuous integration.

This milestone prepares the repository for subsequent
functional implementation.

### 6.2. Prerequisites

- Completed backend MVP reference.
- Approved frontend planning.
- Independent frontend repository.
- Compatible local development environment.

### 6.3. Development Branches

| Branch                     | Responsibility                                     | Status      |
| -------------------------- | -------------------------------------------------- | ----------- |
| `chore/frontend-bootstrap` | Initialize the React and Vite application.         | Completed   |
| `chore/frontend-tooling`   | Establish code quality and testing infrastructure. | Completed   |
| `docs/frontend-planning`   | Consolidate approved frontend planning.            | Completed   |
| `ci/frontend-validation`   | Establish automated CI validation.                 | In progress |

The first three development branches have been merged into `main`.
The documentation merge was synchronized locally at commit `54065e6`.

The fourth branch has completed its initial local validation and its
first remote CI execution through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).
It remains in progress pending final documentation review, validation,
and integration into `main`.

Branch counts indicate organizational progress rather than equal units
of effort or functional completion.

### 6.4. Application Bootstrap

The `chore/frontend-bootstrap` branch establishes:

- React.
- React DOM.
- TypeScript.
- Vite.
- Initial ESLint configuration.
- Node.js version configuration.
- npm dependency management.
- Committed dependency lockfile.
- Minimal application entry point.
- Initial application content.
- Initial global styles.
- Repository documentation.

The original Vite demonstration content is removed.

The resulting application remains intentionally minimal.

### 6.5. Development Tooling

The `chore/frontend-tooling` branch establishes:

- Prettier configuration.
- ESLint and Prettier compatibility.
- EditorConfig.
- Shared VS Code settings.
- Recommended editor extensions.
- Vitest.
- React Testing Library.
- jsdom.
- Testing Library jest-dom.
- Testing Library user-event.
- Shared test initialization.
- Initial automated component tests.
- V8 coverage reporting.
- Integrated local validation scripts.

### 6.6. Frontend Planning Documentation

The `docs/frontend-planning` branch consolidates:

- Functional and non-functional requirements.
- User profiles and journeys.
- Screen mapping and routes.
- Technology stack.
- Frontend architecture.
- Design system.
- API integration strategy.
- Testing strategy.
- Implementation roadmap.

The README provides navigation to the detailed
technical documentation.

The planning branch has been merged into `main`, adding nine technical
planning documents and updating the README documentation index.

Documentation must distinguish implemented capabilities
from planned behavior.

### 6.7. Continuous Integration

The `ci/frontend-validation` branch establishes the initial GitHub
Actions workflow in [`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

The workflow has been implemented and successfully executed in a pull
request. The final integration and repository protection steps remain
pending.

#### Workflow Configuration

| Configuration             | Value                   |
| ------------------------- | ----------------------- |
| Workflow name             | `Frontend CI`           |
| Job identifier            | `validate`              |
| Job name                  | `Frontend Validation`   |
| Runner                    | `ubuntu-24.04`          |
| Timeout                   | 20 minutes              |
| Repository checkout       | `actions/checkout@v7`   |
| Node.js setup             | `actions/setup-node@v7` |
| Node.js version reference | `.nvmrc`                |
| Dependency cache          | npm                     |
| Dependency installation   | `npm ci`                |
| Repository permissions    | `contents: read`        |

The workflow disables checkout credential persistence and cancels
superseded executions within the same concurrency group.

Implemented workflow responsibilities:

- Repository checkout.
- Node.js environment setup using `.nvmrc`.
- Node.js and npm version reporting.
- Clean dependency installation using `npm ci`.
- Formatting validation.
- ESLint validation.
- TypeScript validation.
- Automated test execution and V8 coverage generation using `npm run test:coverage`.
- Production build validation.

Tests and coverage are executed in a single operation rather than
running the same suite twice.

Configured execution triggers:

- Pull requests targeting `main`.
- Pushes to `main`.
- Manual workflow dispatch (once the workflow is available on the default branch).

The initial workflow does not require backend services or Playwright.
No deployment, external coverage service, persistent coverage artifact
upload, or mandatory coverage threshold is configured.

The GitHub Actions extension (`github.vscode-github-actions`) is also
included in `.vscode/extensions.json` as an optional development tool.
Its installation does not affect workflow execution.

#### Initial Remote Validation

The first successful remote execution was recorded on December 2, 2026,
through [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).
Clean dependency installation, formatting, linting, TypeScript validation,
automated tests, coverage, and the production build completed successfully.

The recorded results are summarized in Section 6.8 and detailed in the
[Testing Strategy](./TESTING.md).

#### Remaining Integration Responsibilities

- Finalize the CI-related documentation and review the changes.
- Validate the latest pull request revision in GitHub Actions.
- Merge Pull Request #4 into `main`.
- Verify successful CI execution on `main`.
- Configure main branch protection and the required validation status check.
- Confirm that all M01 completion criteria are satisfied.

Main branch protection will be configured after successful integration
and validation on `main`. The actual required status check must be
selected from the successfully executed workflow.

M01 is not complete until these remaining responsibilities are satisfied.

### 6.8. Recorded Technical Baseline

The completed bootstrap and tooling branches establish
the following local runtime and dependency baseline:

| Technology | Version |
| ---------- | ------- |
| Node.js    | 22.23.5 |
| npm        | 10.9.9  |
| React      | 19.3.1  |
| TypeScript | 6.0.3   |
| Vite       | 8.4.0   |
| ESLint     | 10.16.0 |
| Prettier   | 3.10.1  |
| Vitest     | 5.1.2   |

Recorded automated validation:

| Metric                   |    Result |
| ------------------------ | --------: |
| Automated tests          |         2 |
| Passed tests             |         2 |
| Failed tests             |         0 |
| Statement coverage       |       50% |
| Branch coverage          |      100% |
| Function coverage        |      100% |
| Line coverage            |       50% |
| JavaScript bundle        | 219.15 kB |
| JavaScript bundle (gzip) |  68.55 kB |
| CSS bundle               |   0.31 kB |
| CSS bundle (gzip)        |   0.20 kB |

The latest recorded local npm audit for this baseline
reported zero known vulnerabilities.

#### Initial Remote CI Baseline

The first CI run in Pull Request #4 reproduced the local test results,
coverage metrics, and reported production asset sizes.

| Metric                                                        | Result |
| ------------------------------------------------------------- | -----: |
| Workflow duration                                             |   21 s |
| Validation job duration                                       |   17 s |
| Test files passed                                             |      1 |
| Tests passed                                                  |      2 |
| Tests failed                                                  |      0 |
| Statement coverage                                            |    50% |
| Branch coverage                                               |   100% |
| Function coverage                                             |   100% |
| Line coverage                                                 |    50% |
| Known dependency vulnerabilities reported during installation |      0 |
| Transformed modules                                           |     16 |
| Production build duration                                     |  74 ms |

The corresponding local build completed in 347 ms. The CSS and JavaScript
artifact filenames remained `index-CvAa_uh8.css` and `index-ZZHtJv34.js`,
respectively, in the recorded local and remote builds.

The Vitest test summary is available in GitHub Actions. Text coverage
results are available in the workflow logs; HTML and LCOV reports are
not uploaded as persistent artifacts by the initial workflow.

The configured Node.js version is read from `.nvmrc`. The exact Node.js
and npm versions reported by the remote runner have not been individually
confirmed from the shared logs.

These measurements provide a historical reference. They do not establish
future performance or coverage targets, and build durations from different
environments are not a controlled performance benchmark. A reported zero
known vulnerabilities does not establish the absence of all security risks.

### 6.9. Completion Criteria

- [x] Independent frontend repository established.
- [x] React, TypeScript, and Vite initialized.
- [x] Node.js development environment established.
- [x] Dependency lockfile committed.
- [x] Minimal application rendering validated.
- [x] Formatting infrastructure established.
- [x] Static analysis established.
- [x] TypeScript validation operational.
- [x] Initial automated tests passing.
- [x] Coverage reporting operational.
- [x] Production build validated.
- [x] Integrated local validation operational.
- [x] Initial planning documentation completed and reviewed.
- [x] README documentation index updated.
- [x] GitHub Actions workflow implemented and validated in an initial pull request run.
- [x] Clean dependency installation validated in Linux CI.
- [x] Initial remote formatting, lint, type, test, coverage, and build checks passing.
- [x] GitHub Actions extension recommendation established.
- [ ] CI-related documentation changes reviewed and validated together.
- [ ] Final CI checks passing for the latest pull request revision.
- [ ] All technical foundation changes merged into `main`.
- [ ] Successful CI execution on `main` verified.
- [ ] Main branch protection configured.
- [ ] Required validation status check configured.

The initial planning review does not establish that every backend contract
or planned feature has been verified. Those responsibilities remain assigned
to their corresponding implementation milestones.

A successful initial pull request check does not establish that the check
is already enforced by branch protection.

### 6.10. Expected Outcome

The frontend repository provides a reproducible,
documented, and validated development foundation.

Subsequent implementation can introduce functional
capabilities without first establishing basic
development infrastructure.

## 7. M02 — Visual Foundation and Navigation

### 7.1. Objective

Establish the application composition, shared layouts,
client-side routing, visual identity, theme management,
and initial reusable interface components.

### 7.2. Dependencies

- M01 — Technical Foundation.

### 7.3. Development Branches

| Branch                      | Responsibility                                           |
| --------------------------- | -------------------------------------------------------- |
| `feature/application-shell` | Establish application composition, routing, and layouts. |
| `feature/design-tokens`     | Establish shared styles, design tokens, and themes.      |
| `feature/shared-ui`         | Introduce initial reusable interface components.         |

### 7.4. Application Shell

Introduce the required application composition
responsibilities within `src/app`.

Expected capabilities:

- React Router configuration.
- Application composition root.
- Main Layout.
- Reader Layout.
- Management Layout.
- Initial route definitions.
- Shared navigation.
- Unknown route handling.
- Responsive layout foundations.

Feature directories and route components should only
be introduced when corresponding responsibilities exist.

Temporary route representations must not be presented
as completed functional screens.

### 7.5. Design Tokens

Introduce shared styling infrastructure.

Expected capabilities:

- Global style foundations.
- System font stack.
- Semantic color tokens.
- Typography tokens.
- Spacing tokens.
- Border radius tokens.
- Light theme.
- Dark theme.
- System theme preference.
- Explicit theme selection.
- Non-sensitive theme preference persistence.

The visual direction follows editorial minimalism.

The final brand treatment and accessibility-validated
color combinations will be established during implementation.

### 7.6. Shared UI Components

Introduce reusable components when required
by the initial application interfaces.

Potential components include:

- Button.
- Input.
- Select.
- LoadingIndicator.
- EmptyState.
- ErrorState.
- Dialog.
- ConfirmationDialog.

Not every candidate component must be implemented
before feature development begins.

### 7.7. Validation

Relevant testing includes:

- Application composition.
- Route rendering.
- Layout navigation.
- Unknown route behavior.
- Theme selection.
- System preference resolution.
- Theme persistence.
- Shared component behavior.
- Accessible interaction semantics.
- Responsive layout review.

### 7.8. Completion Criteria

- [ ] Application composition established.
- [ ] Client-side routing operational.
- [ ] Required shared layouts established.
- [ ] Initial navigation operational.
- [ ] Global styles established.
- [ ] Shared design tokens established.
- [ ] Light and dark themes operational.
- [ ] System theme preference supported.
- [ ] Required initial shared components available.
- [ ] Relevant automated tests passing.
- [ ] Responsive behavior reviewed.
- [ ] Accessibility considerations reviewed.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 7.9. Expected Outcome

The frontend has a consistent visual and navigation
foundation ready for HTTP integration and feature
implementation.

No complete backend-dependent functionality is
required by this milestone.

## 8. M03 — HTTP and Authentication

### 8.1. Objective

Establish the communication boundary between frontend
and backend and implement the authentication lifecycle.

This milestone enables subsequent authenticated
functionalities.

### 8.2. Dependencies

- M01 — Technical Foundation.
- M02 — Visual Foundation and Navigation.
- Verified backend authentication and security contracts.

### 8.3. Development Branches

| Branch                           | Responsibility                                                       |
| -------------------------------- | -------------------------------------------------------------------- |
| `feature/http-client`            | Establish shared HTTP infrastructure and local API connectivity.     |
| `feature/session-authentication` | Implement session initialization, login, logout, and CSRF lifecycle. |
| `feature/user-registration`      | Implement account registration.                                      |
| `feature/protected-navigation`   | Implement authentication-related navigation and protected routes.    |
| `ci/e2e-foundation`              | Establish the initial Playwright integration environment.            |

### 8.4. HTTP Client

Introduce shared Fetch-based communication infrastructure.

Expected capabilities:

- Relative API paths.
- Vite development proxy.
- HTTP request construction.
- JSON request and response handling.
- Empty response handling.
- Form-encoded requests.
- Multipart request support.
- HTTP status normalization.
- Network failure handling.
- Request cancellation.
- CSRF header integration.

The HTTP client must remain independent of
feature-specific business operations.

### 8.5. Authentication Session

Implement the existing backend HTTP session model.

Expected capabilities:

- CSRF retrieval.
- Form-encoded login.
- Authenticated identity retrieval.
- Session initialization.
- Session state representation.
- Logout.
- Expired session handling.
- Session-dependent state invalidation.

The frontend must distinguish checking, authenticated,
unauthenticated, and unexpected error states.

### 8.6. Account Registration

Implement the public registration interface.

Expected capabilities:

- Required registration fields.
- Backend-aligned input validation.
- Registration request submission.
- Duplicate account feedback.
- Successful registration feedback.
- Navigation to authentication.

No separate reader or creator role selection is required.

### 8.7. Protected Navigation

Introduce:

- Authentication-required navigation.
- Safe internal return destinations.
- Session-aware application navigation.
- Access-denied feedback.
- Administrative access handling where supported
  by verified identity information.

Frontend route protection must not replace
backend authorization.

### 8.8. Backend Contract Verification

Before completing authentication, verify:

- Exact CSRF response representation.
- CSRF header and token lifecycle.
- Login success and failure responses.
- Session cookie behavior.
- Current authenticated identity representation.
- Logout behavior.
- Administrative authorization information.

The documented `/api/auth/me` example does not
establish the complete identity response contract.

If additional authorization information is required,
evaluate the smallest appropriate backend contract
extension.

### 8.9. End-to-End Foundation

Introduce the initial Playwright infrastructure.

Expected capabilities:

- Reproducible browser test execution.
- Chromium browser project.
- Explicit backend revision.
- Isolated PostgreSQL database.
- Isolated backend file storage.
- Controlled test accounts.
- Application readiness checks.
- Initial authentication E2E scenarios.
- GitHub Actions integration.

A compatible local browser testing environment
must not be assumed before validation.

Linux-based CI is the preferred initial execution
environment.

### 8.10. Requirement Traceability

Primary requirements:

- RF-001 to RF-006.
- Applicable RF-063 to RF-069.

Primary screens:

- T04 — Login.
- T05 — Registration.
- Shared authenticated navigation.

Primary journey:

- J-02 — Authenticate and return to an intended activity.

Initial E2E scenario groups:

- E2E-03 — Account registration.
- E2E-04 — Authentication lifecycle.
- Applicable authentication cases from E2E-15.

### 8.11. Completion Criteria

- [ ] Shared HTTP client operational.
- [ ] Local frontend and backend communication validated.
- [ ] Authentication contract verified.
- [ ] CSRF lifecycle validated.
- [ ] Session initialization operational.
- [ ] Login operational.
- [ ] Logout operational.
- [ ] Registration operational.
- [ ] Expired session handling implemented.
- [ ] Protected navigation operational.
- [ ] Public navigation remains accessible.
- [ ] Initial Playwright infrastructure established.
- [ ] Relevant HTTP and authentication tests passing.
- [ ] Initial E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 8.12. Expected Outcome

The frontend can communicate reliably with the backend,
authenticate users, register accounts, and provide
session-aware navigation.

Subsequent protected functionalities can reuse
the established integration infrastructure.

## 9. M04 — Public Discovery

### 9.1. Objective

Implement the public discovery experience and work
details using the existing backend publication API.

### 9.2. Dependencies

- M02 — Visual Foundation and Navigation.
- M03 — HTTP and Authentication foundation.
- Verified public discovery contracts.

Public discovery must not require authentication
at runtime.

### 9.3. Development Branches

| Branch                          | Responsibility                                                        |
| ------------------------------- | --------------------------------------------------------------------- |
| `feature/public-work-discovery` | Implement public work collections and pagination.                     |
| `feature/public-work-search`    | Implement title search, genre filtering, and URL state.               |
| `feature/public-work-details`   | Implement public work details and published installment presentation. |

### 9.4. Public Discovery Collection

Expected capabilities:

- Paginated public work retrieval.
- Responsive work collection.
- Work summary presentation.
- Public cover images.
- Missing cover placeholders.
- Pagination controls.
- Loading states.
- Empty states.
- Error states.

Backend pagination remains authoritative.

### 9.5. Search and Filtering

Expected capabilities:

- Search by title.
- Filter by genre.
- Combine title search and genre filtering.
- Clear search criteria.
- Reset pagination after relevant search changes.
- Preserve discovery state through URL parameters.
- Prevent stale request responses from replacing
  newer search results.

The frontend must not independently implement
backend search or filtering over partial collections.

### 9.6. Public Work Details

Expected capabilities:

- Public work metadata.
- Work description.
- Work type.
- Genres.
- Cover presentation.
- Reading direction representation.
- Presentation mode representation.
- Published installment collection.
- Navigation to available reader routes.

Library, reading progress, and reporting actions
will be completed during their corresponding milestones.

### 9.7. Backend Operations

```http
GET /api/works
GET /api/works/{workId}
GET /api/works/{workId}/cover
```

### 9.8. Requirement Traceability

Primary requirements:

- RF-007 to RF-014.
- Applicable RF-063 to RF-069.

Primary screens:

- T01 — Public Discovery.
- T02 — Public Work Details.

Primary journey:

- Discovery portion of J-01.

E2E scenario group:

- E2E-01 — Public discovery.

### 9.9. Completion Criteria

- [ ] Public discovery operational.
- [ ] Backend pagination operational.
- [ ] Title search operational.
- [ ] Genre filtering operational.
- [ ] Combined search and filtering operational.
- [ ] Discovery URL state operational.
- [ ] Public cover presentation operational.
- [ ] Public work details operational.
- [ ] Published installment collection displayed.
- [ ] Loading, error, and empty states handled.
- [ ] Relevant automated tests passing.
- [ ] Public discovery E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 9.10. Expected Outcome

Visitors and authenticated users can discover
publicly available works and inspect their
published content.

The complete reading experience will be
introduced in M05.

## 10. M05 — Reading Experience

### 10.1. Objective

Implement the public reader with support for the
presentation modes and reading directions defined
by the backend.

### 10.2. Dependencies

- M02 — Reader layout foundation.
- M03 — Shared HTTP infrastructure.
- M04 — Public work details and installment navigation.
- Verified reading configuration and content contracts.

### 10.3. Development Branches

| Branch                      | Responsibility                                                            |
| --------------------------- | ------------------------------------------------------------------------- |
| `feature/reader-foundation` | Establish reader context, installment retrieval, and shared presentation. |
| `feature/paged-reader`      | Implement paged reading behavior.                                         |
| `feature/continuous-reader` | Implement continuous reading behavior.                                    |
| `feature/reader-navigation` | Implement reading controls and adjacent installment navigation.           |

### 10.4. Reader Foundation

Introduce the reader feature and establish:

- Published installment retrieval.
- Work and installment relationship validation.
- Ordered page information.
- Reading configuration retrieval.
- Public page content access.
- Shared reader presentation.
- Reader layout integration.
- Unavailable content handling.

Public reading must not require authentication.

### 10.5. Paged Reader

Expected capabilities:

- Active page presentation.
- Previous and next page navigation.
- Backend-configured reading direction.
- Current reading position.
- First and last page boundaries.
- Image loading and failure states.
- Accessible reading controls.

The paged reader must not assume a specific
reading direction based on work type.

### 10.6. Continuous Reader

Expected capabilities:

- Continuous ordered page presentation.
- Progressive content loading.
- Appropriate current reading position detection.
- Preservation of artwork proportions.
- Contextual loading and failure handling.
- Responsive reading behavior.

Continuous reading must preserve the backend
page sequence.

### 10.7. Reader Navigation

Expected capabilities:

- Previous and next installment navigation.
- Appropriate end-of-content behavior.
- Return to public work details.
- Navigation boundaries.
- Selective adjacent content preloading.
- Contextual error recovery.

The reader must not assume that installment
numbers are consecutive.

### 10.8. Reader Reuse

The reader presentation architecture must
support future creator preview reuse.

Public content retrieval and creator-restricted
content retrieval must remain distinct.

Reading progress persistence will be introduced
in M06.

### 10.9. Backend Operations

```http
GET /api/works/{workId}
GET /api/installments/{installmentId}
GET /api/pages/{pageId}/content
```

### 10.10. Requirement Traceability

Primary requirements:

- RF-015 to RF-022.
- Applicable RF-063 to RF-069.

Primary screen:

- T03 — Reader.

Primary journey:

- Reading portion of J-01.

E2E scenario group:

- E2E-02 — Public reading.

### 10.11. Completion Criteria

- [ ] Public reader operational.
- [ ] Published installment retrieval operational.
- [ ] Public page image retrieval operational.
- [ ] Page ordering preserved.
- [ ] Paged presentation operational.
- [ ] Continuous presentation operational.
- [ ] Reading direction respected.
- [ ] Reading position displayed.
- [ ] Adjacent installment navigation operational.
- [ ] Artwork colors and proportions preserved.
- [ ] Relevant reader controls accessible.
- [ ] Unavailable content handled.
- [ ] Public reading works without authentication.
- [ ] Relevant automated tests passing.
- [ ] Public reading E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 10.12. Expected Outcome

Visitors and authenticated users can complete
the public discovery and reading journey.

The frontend provides reusable reader presentation
for later personalized reading and creator preview
functionalities.

## 11. M06 — Personal Library and Reading Progress

### 11.1. Objective

Introduce authenticated personalized reading
capabilities without restricting public reading.

### 11.2. Dependencies

- M03 — HTTP and Authentication.
- M04 — Public Discovery.
- M05 — Reading Experience.

### 11.3. Development Branches

| Branch                     | Responsibility                                                    |
| -------------------------- | ----------------------------------------------------------------- |
| `feature/personal-library` | Implement personal library retrieval and membership management.   |
| `feature/reading-progress` | Implement authenticated reading position persistence.             |
| `feature/resume-reading`   | Implement retrieval and resumption of recorded reading positions. |

### 11.4. Personal Library

Expected capabilities:

- Retrieve the authenticated user's library.
- Display saved works.
- Determine relevant library membership.
- Add publicly available works.
- Remove saved works.
- Reconcile membership after successful mutations.
- Handle empty and unavailable collections.

The initial presentation must respect the
available library response contract.

Avoid unnecessary per-entry enrichment requests.

### 11.5. Reading Progress

Expected capabilities:

- Persist meaningful authenticated reading positions.
- Update an existing reading progress record.
- Avoid duplicate position writes.
- Coordinate pending updates.
- Prevent uncontrolled concurrent mutations.
- Handle unsuccessful progress updates.
- Invalidate relevant state following session changes.

Progress persistence must not require library membership.

Progress failures must not unnecessarily interrupt
public reading.

### 11.6. Resume Reading

Expected capabilities:

- Retrieve recorded progress for a work.
- Represent the absence of a progress record.
- Identify the recorded installment.
- Locate the recorded page.
- Open the reader at the available stored position.
- Handle unavailable recorded content appropriately.

### 11.7. Backend Operations

```http
GET /api/library
POST /api/library/works/{workId}
DELETE /api/library/works/{workId}

GET /api/reading/progress/works/{workId}
PUT /api/reading/progress/pages/{pageId}
```

### 11.8. Requirement Traceability

Primary requirements:

- RF-023 to RF-030.
- Applicable RF-005 and RF-006.
- Applicable RF-063 to RF-069.

Primary screens:

- T02 — Public Work Details.
- T03 — Reader.
- T06 — Personal Library.

Primary journeys:

- J-03 — Manage a work in the personal library.
- J-04 — Read and resume reading.

E2E scenario groups:

- E2E-05 — Personal library.
- E2E-06 — Reading progress persistence.
- E2E-07 — Reading resumption.

### 11.9. Completion Criteria

- [ ] Personal library operational.
- [ ] Library addition operational.
- [ ] Library removal operational.
- [ ] Library membership represented.
- [ ] Authenticated progress retrieval operational.
- [ ] Authenticated progress persistence operational.
- [ ] Progress update coordination implemented.
- [ ] Reading resumption operational.
- [ ] Missing and unavailable progress handled.
- [ ] Library and progress remain independent.
- [ ] Public reading remains accessible.
- [ ] Session changes handled appropriately.
- [ ] Relevant automated tests passing.
- [ ] Library and progress E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 11.10. Expected Outcome

Authenticated readers can maintain a personal
library, persist their reading position, and
resume reading.

The primary reader-facing MVP capabilities
are established.

## 12. M07 — Creator Work Management

### 12.1. Objective

Introduce Creator Studio and the complete
initial work management lifecycle.

### 12.2. Dependencies

- M02 — Visual and management layout foundation.
- M03 — HTTP and Authentication.
- Verified work metadata and ownership contracts.

M06 precedes this milestone in the preferred
implementation sequence but is not a direct
technical prerequisite.

### 12.3. Development Branches

| Branch                          | Responsibility                                     |
| ------------------------------- | -------------------------------------------------- |
| `feature/studio-foundation`     | Establish Creator Studio and owned work retrieval. |
| `feature/work-creation`         | Implement work creation.                           |
| `feature/work-management`       | Implement owned work details and metadata editing. |
| `feature/work-cover-management` | Implement cover upload, replacement, and removal.  |
| `feature/work-deletion`         | Implement eligible work deletion.                  |

### 12.4. Creator Studio Foundation

Expected capabilities:

- Authenticated Studio navigation.
- Owned work collection.
- Owned work identification.
- Available publication and visibility information.
- Empty owned work state.
- Loading and error feedback.
- Navigation to work management.

Creator Studio must not require a separate
creator account type.

### 12.5. Work Creation

Expected capabilities:

- Work metadata form.
- Title and description.
- Supported work type.
- Reading direction.
- Presentation mode.
- Multiple genre selection.
- Backend-aligned validation.
- Work creation request.
- Navigation after confirmed creation.

Work creation must not independently publish
the work.

### 12.6. Work Management

Expected capabilities:

- Owned work details.
- Reusable work editing form.
- Metadata updates.
- Relevant resource state.
- Owned installment collection.
- Contextual management navigation.

Installment creation and editing functionality
will be completed during M08.

### 12.7. Cover Management

Expected capabilities:

- Cover file selection.
- Preliminary file validation.
- Multipart cover upload.
- Cover replacement.
- Cover removal.
- Protected cover retrieval.
- Local preview when appropriate.
- Operation feedback.
- Image refresh after mutations.

### 12.8. Work Deletion

Expected capabilities:

- Determine deletion eligibility from available
  authoritative resource information.
- Present an explicit confirmation.
- Submit the deletion request.
- Handle backend conflict responses.
- Refresh affected resource state.
- Return to the owned work collection.

Works containing installments cannot be deleted
under the approved backend business rule.

The frontend must not implement cascading
installment or page deletion.

### 12.9. Backend Contract Verification

Verify:

- Work creation and update request fields.
- Required and optional metadata.
- Supported work types.
- Supported genres.
- Reading direction values.
- Presentation mode values.
- Cover file constraints.
- Owned work response fields.
- Creator-facing visibility information.
- Work deletion eligibility and error responses.

If visibility information is not available
through the existing owned work contract,
evaluate an appropriate backend extension.

### 12.10. Backend Operations

```http
POST /api/works
GET /api/me/works
GET /api/me/works/{workId}
PUT /api/works/{workId}
DELETE /api/works/{workId}

PUT /api/works/{workId}/cover
DELETE /api/works/{workId}/cover
GET /api/me/works/{workId}/cover

GET /api/me/works/{workId}/installments
```

The owned installment listing operation
also participates in M08.

### 12.11. Requirement Traceability

Primary requirements:

- RF-031 to RF-040.
- RF-042 where needed for work management.
- RF-070.
- Applicable RF-063 to RF-069.

Primary screens:

- T07 — Creator Studio.
- T08 — Work Form.
- T09 — Work Management.

Primary journeys:

- J-06 — Create a work.
- Work management portion of J-09.

E2E scenario groups:

- E2E-08 — Creator work management.
- E2E-12 — Work deletion.
- Relevant ownership scenarios from E2E-15.

### 12.12. Completion Criteria

- [ ] Creator Studio operational.
- [ ] Owned work collection operational.
- [ ] Work creation operational.
- [ ] Owned work details operational.
- [ ] Work metadata editing operational.
- [ ] Cover upload operational.
- [ ] Cover replacement operational.
- [ ] Cover removal operational.
- [ ] Protected cover presentation operational.
- [ ] Owned installment information available where required.
- [ ] Eligible work deletion operational.
- [ ] Work deletion restrictions respected.
- [ ] Relevant visibility information verified.
- [ ] Ownership boundaries respected.
- [ ] Relevant automated tests passing.
- [ ] Work management E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 12.13. Expected Outcome

Authenticated creators can create, inspect,
edit, and manage their owned works.

The Creator Studio provides the foundation
for installment creation and publication.

## 13. M08 — Creator Publication

### 13.1. Objective

Implement installment creation, draft management,
page uploads, page organization, protected preview,
and publication.

### 13.2. Dependencies

- M03 — HTTP and Authentication.
- M05 — Reading Experience.
- M07 — Creator Work Management.
- Verified installment and image upload contracts.

### 13.3. Development Branches

| Branch                            | Responsibility                                                        |
| --------------------------------- | --------------------------------------------------------------------- |
| `feature/installment-management`  | Implement installment creation, metadata editing, and draft deletion. |
| `feature/page-upload`             | Implement page image uploads and file-level feedback.                 |
| `feature/page-management`         | Implement page ordering and removal.                                  |
| `feature/draft-preview`           | Implement protected creator preview.                                  |
| `feature/installment-publication` | Implement publication and published content restrictions.             |

### 13.4. Installment Management

Expected capabilities:

- Owned installment collection.
- Installment creation form.
- Installment type selection.
- Installment number.
- Installment title.
- Draft detail retrieval.
- Draft metadata editing.
- Eligible draft deletion.
- Publication status representation.

The interface must distinguish draft and
published installments.

### 13.5. Page Upload

Expected capabilities:

- Page image selection.
- Backend-aligned preliminary file validation.
- Page numbering.
- Multipart request construction.
- Sequential upload coordination.
- File-level upload feedback.
- Partial failure handling.
- Appropriate upload retries.
- Authoritative page state reconciliation.

The frontend must not assume that a backend
batch upload endpoint exists.

### 13.6. Page Management

Expected capabilities:

- Ordered page collection.
- Protected page content presentation.
- Accessible page reordering.
- Complete ordered page identifier submission.
- Page removal confirmation.
- Page removal.
- State refresh after relevant mutations.

Page reordering must not depend exclusively
on drag-and-drop interactions.

### 13.7. Draft Preview

Expected capabilities:

- Owner-restricted work retrieval.
- Owner-restricted installment retrieval.
- Protected page content access.
- Reuse of reader presentation components.
- Correct reading mode and direction.
- Clear preview context.
- Return to installment editing.

Draft preview must not create or update
personal reading progress.

### 13.8. Installment Publication

Expected capabilities:

- Publication eligibility feedback.
- Explicit publication confirmation.
- Publication request submission.
- Backend validation handling.
- Confirmed publication status refresh.
- Public availability verification.
- Published installment modification restrictions.

Publication must respect work-level moderation
and visibility rules.

### 13.9. Backend Operations

```http
POST /api/works/{workId}/installments
GET /api/me/works/{workId}/installments
GET /api/me/installments/{installmentId}
PUT /api/installments/{installmentId}
DELETE /api/installments/{installmentId}
POST /api/installments/{installmentId}/publish

POST /api/installments/{installmentId}/pages
DELETE /api/installments/{installmentId}/pages/{pageId}
PUT /api/installments/{installmentId}/pages/order
GET /api/me/pages/{pageId}/content
```

Previously implemented work and public reading
operations also participate in this milestone.

### 13.10. Requirement Traceability

Primary requirements:

- RF-041 to RF-052.
- RF-040 where applicable.
- Applicable RF-063 to RF-069.

Primary screens:

- T09 — Work Management.
- T10 — Installment Editor.
- T03 — Protected Reader Preview.

Primary journeys:

- J-07 — Create and publish an installment.
- J-08 — Continue editing a draft installment.
- Installment management portion of J-09.

E2E scenario groups:

- E2E-09 — Draft and page management.
- E2E-10 — Creator preview.
- E2E-11 — Publication.
- Relevant ownership and unpublished content
  scenarios from E2E-15.

### 13.11. Completion Criteria

- [ ] Installment creation operational.
- [ ] Owned installment retrieval operational.
- [ ] Draft metadata editing operational.
- [ ] Eligible draft deletion operational.
- [ ] Page uploads operational.
- [ ] Multiple file selection supported where appropriate.
- [ ] Partial upload failures handled.
- [ ] Page reordering operational.
- [ ] Accessible reordering controls available.
- [ ] Page removal operational.
- [ ] Protected creator preview operational.
- [ ] Preview does not persist personal reading progress.
- [ ] Publication confirmation operational.
- [ ] Installment publication operational.
- [ ] Published content restrictions respected.
- [ ] Public availability follows backend state.
- [ ] Relevant automated tests passing.
- [ ] Creator publication E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 13.12. Expected Outcome

Creators can complete the entire initial
publication lifecycle.

A creator can create a work, prepare an
installment, upload and organize pages,
preview the content, and publish it.

Eligible published content becomes available
through the public discovery and reading
experiences.

## 14. M09 — Reporting and Moderation

### 14.1. Objective

Implement work-level reporting and the minimum
administrative moderation workflow.

### 14.2. Dependencies

- M03 — HTTP and Authentication.
- M04 — Public Discovery.
- Verified administrative authorization contract.
- Verified report and moderation response contracts.

M08 precedes this milestone in the preferred
implementation sequence.

The publication workflow supports realistic
cross-feature moderation validation.

### 14.3. Development Branches

| Branch                          | Responsibility                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------- |
| `feature/work-reporting`        | Implement authenticated work reporting.                                         |
| `feature/admin-moderation`      | Implement the administrative report collection and contextual review interface. |
| `feature/moderation-resolution` | Implement resolution, work restriction, and restoration.                        |

### 14.4. Work Reporting

Expected capabilities:

- Authenticated reporting action.
- Contextual report form.
- Supported report reason selection.
- Description validation.
- Report submission.
- Confirmed submission feedback.
- Backend rejection handling.

Reporting remains restricted to the work level.

Submitting a report does not independently
restrict a work.

### 14.5. Administrative Moderation

Expected capabilities:

- Administrative route access.
- Report collection retrieval.
- Report pagination.
- Report status filtering.
- Contextual report details.
- Review initiation.
- Report state presentation.
- Relevant access and request failure handling.

T12 report details remain a contextual
interface within T11.

A dedicated report details endpoint must
not be assumed.

### 14.6. Moderation Resolution

Expected capabilities:

- Resolve reports without restricting works.
- Resolve reports by restricting works.
- Confirm consequential moderation operations.
- Refresh authoritative report information.
- Handle invalid state transitions.

Supported resolution decisions follow the
backend contract.

### 14.7. Work Restoration

Expected capabilities:

- Identify eligible restricted work contexts.
- Initiate restoration through the relevant report.
- Present explicit confirmation.
- Submit the restoration request.
- Refresh relevant report and work information.

Restoration must not overwrite the original
report resolution decision.

A separate administrative work management
dashboard is outside the approved MVP scope.

### 14.8. Backend Contract Verification

Verify:

- Supported report reasons.
- Report description constraints.
- Administrative report pagination.
- Complete administrative report representation.
- Review initiation requirements.
- Resolution decisions and constraints.
- Restoration eligibility information.
- Resulting work visibility behavior.

If report details or restoration eligibility
cannot be represented using existing responses,
evaluate an appropriate backend contract extension.

### 14.9. Backend Operations

```http
POST /api/works/{workId}/reports

GET /api/admin/moderation/reports
POST /api/admin/moderation/reports/{reportId}/start-review
POST /api/admin/moderation/reports/{reportId}/resolve
POST /api/admin/moderation/reports/{reportId}/restore
```

### 14.10. Requirement Traceability

Primary requirements:

- RF-053 to RF-062.
- Applicable RF-063 to RF-069.

Primary screens:

- T02 — Public Work Details.
- T11 — Administrative Moderation.
- T12 — Contextual Report Details.

Primary journeys:

- J-05 — Report a work.
- J-10 — Review and resolve a report.
- J-11 — Restore a restricted work.

E2E scenario groups:

- E2E-13 — Work reporting.
- E2E-14 — Administrative moderation and restoration.
- Relevant administrative authorization cases from E2E-15.

### 14.11. Completion Criteria

- [ ] Authenticated work reporting operational.
- [ ] Report input validation implemented.
- [ ] Administrative access correctly represented.
- [ ] Administrative report collection operational.
- [ ] Report pagination operational.
- [ ] Report status filtering operational.
- [ ] Contextual report details operational.
- [ ] Report review initiation operational.
- [ ] Resolution without restriction operational.
- [ ] Resolution with restriction operational.
- [ ] Work restoration operational.
- [ ] Consequential operations require confirmation.
- [ ] Backend moderation state respected.
- [ ] Unauthorized administrative access prevented.
- [ ] Relevant automated tests passing.
- [ ] Moderation E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes merged into `main`.

### 14.12. Expected Outcome

Authenticated users can report publicly
available works.

Authorized administrators can review reports,
apply supported moderation decisions, restrict
works, and restore eligible restricted works.

All primary functional capability groups of the
frontend MVP are implemented by the end of M09.

Final cross-feature validation and stabilization
remain the responsibility of M10.

## 15. M10 — MVP Stabilization

### 15.1. Objective

Complete the frontend MVP through cross-feature
integration validation, regression testing,
accessibility review, responsive validation,
performance evaluation, documentation review,
and release preparation.

### 15.2. Dependencies

- Completion of M01 through M09.
- Verified backend integration baseline.
- Operational automated validation.
- Operational end-to-end testing.

### 15.3. Candidate Development Branches

The following branches represent proposed
stabilization responsibilities.

| Branch                             | Responsibility                                 |
| ---------------------------------- | ---------------------------------------------- |
| `test/e2e-regression`              | Complete cross-feature regression coverage.    |
| `fix/frontend-stabilization`       | Correct functional and integration defects.    |
| `fix/accessibility-and-responsive` | Address accessibility and responsive findings. |
| `perf/frontend-optimization`       | Apply justified performance improvements.      |
| `docs/frontend-mvp`                | Update final implementation documentation.     |
| `chore/frontend-mvp-release`       | Prepare release metadata when required.        |

These branches are conditional.

Branches must only be created when actual
stabilization work justifies them.

Additional focused correction branches may
be introduced as required.

### 15.4. Functional Regression

Review all approved functional requirements.

Confirm:

- Public discovery and reading.
- Account registration.
- Authentication and logout.
- Protected navigation.
- Personal library.
- Reading progress.
- Reading resumption.
- Creator work management.
- Cover image management.
- Draft installment management.
- Page upload and organization.
- Protected creator preview.
- Publication.
- Eligible work deletion.
- Work reporting.
- Administrative moderation.
- Work restoration.

Incomplete approved requirements must be
resolved or explicitly reviewed before
declaring the MVP complete.

### 15.5. Cross-Feature Integration

Validate complete workflows across
multiple application features.

Representative scenarios include:

- Register an account, authenticate, and save a work.
- Discover a work, read it, and resume reading.
- Create a work, upload its cover, and prepare an installment.
- Preview an installment and publish it.
- Access newly published content as an unauthenticated visitor.
- Report a work and process the corresponding moderation decision.
- Restrict a work and verify public unavailability.
- Restore a work and verify resulting public visibility.

Each automated regression scenario must establish
its own controlled prerequisites.

Tests must not depend on execution order.

### 15.6. End-to-End Regression

Review all fifteen planned E2E scenario groups:

- E2E-01 — Public discovery.
- E2E-02 — Public reading.
- E2E-03 — Account registration.
- E2E-04 — Authentication lifecycle.
- E2E-05 — Personal library.
- E2E-06 — Reading progress persistence.
- E2E-07 — Reading resumption.
- E2E-08 — Creator work management.
- E2E-09 — Draft and page management.
- E2E-10 — Creator preview.
- E2E-11 — Publication.
- E2E-12 — Work deletion.
- E2E-13 — Work reporting.
- E2E-14 — Moderation and restoration.
- E2E-15 — Access boundaries.

The actual number of E2E test cases may
exceed fifteen.

Required scenarios must be stable and passing.

### 15.7. Accessibility Review

Review:

- Semantic structure.
- Accessible names.
- Keyboard navigation.
- Focus order.
- Focus visibility.
- Dialog behavior.
- Form validation.
- Dynamic operation feedback.
- Color contrast.
- Reduced motion behavior.
- Light and dark themes.
- Browser zoom.
- Reader controls.
- Accessible page reordering.

The application targets WCAG 2.2 Level AA.

Known accessibility limitations must be
documented honestly.

Generic page identification does not establish
a complete accessible equivalent of artwork.

### 15.8. Responsive Review

Validate representative mobile, tablet,
and desktop viewport sizes.

Review:

- Navigation.
- Public discovery.
- Work details.
- Authentication forms.
- Personal library.
- Paged reader.
- Continuous reader.
- Creator Studio.
- Work forms.
- Installment editor.
- Moderation interfaces.

Unintended horizontal overflow, inaccessible
controls, and broken content layouts must
be addressed.

### 15.9. Performance Review

Review actual application behavior.

Relevant responsibilities include:

- Production bundle size.
- Unnecessary network requests.
- Discovery request coordination.
- Reader image loading.
- Continuous reading memory usage.
- Adjacent content preloading.
- Page upload coordination.
- Unnecessary component rendering.
- Route loading behavior.

Performance improvements must be justified
by observed findings.

The milestone does not require optimization
branches when no meaningful issue is identified.

### 15.10. Security Integration Review

Verify:

- Authentication boundaries.
- Session expiration.
- Logout.
- Private state invalidation.
- CSRF integration.
- Administrative authorization.
- Creator ownership.
- Draft privacy.
- Restricted work visibility.
- Safe user-generated text rendering.
- Safe authentication return destinations.

Backend authorization remains authoritative.

A frontend security review does not replace
backend security validation.

### 15.11. Dependency Review

Review:

- Runtime compatibility.
- Installed dependencies.
- Lockfile consistency.
- Known dependency vulnerabilities.
- Unnecessary dependencies.
- Relevant licensing considerations.

Dependency changes must be validated.

An npm audit result does not independently
establish application security.

### 15.12. Documentation Review

Update documentation to reflect the
implemented application.

Review:

- README.
- Functional requirements.
- User journeys.
- Screen mapping.
- Technology stack.
- Architecture.
- Design system.
- API integration.
- Testing strategy.
- Roadmap.

Planned behavior must be updated when
implementation differs from the initial
reference architecture.

Significant scope changes require explicit
review rather than silent documentation changes.

### 15.13. Release Preparation

The planned frontend MVP release reference is:

`frontend-mvp-v0.1.0`

Before creating the tag:

- Confirm the final validated frontend commit.
- Confirm the compatible backend revision.
- Confirm required CI checks pass.
- Confirm the working tree is clean.
- Confirm relevant documentation is current.
- Confirm known limitations are documented.
- Confirm the approved MVP completion criteria
  are satisfied.

The frontend tag must not replace or alter
the existing backend MVP tag.

### 15.14. Completion Criteria

- [ ] All approved functional requirements reviewed.
- [ ] All primary user journeys validated.
- [ ] All required primary screens operational.
- [ ] Required auxiliary interfaces operational.
- [ ] Cross-feature regression scenarios passing.
- [ ] Required E2E scenario groups covered.
- [ ] Known blocking functional defects resolved.
- [ ] Accessibility review completed.
- [ ] Responsive behavior reviewed.
- [ ] Relevant performance findings evaluated.
- [ ] Authentication and authorization integration reviewed.
- [ ] Dependency review completed.
- [ ] Final backend compatibility verified.
- [ ] Documentation updated.
- [ ] Required CI checks passing.
- [ ] Final implementation changes merged into `main`.
- [ ] Frontend MVP release reference established.
- [ ] Frontend MVP tag pushed to the remote repository.

### 15.15. Expected Outcome

The frontend MVP is functionally complete,
integrated with a verified backend revision,
documented, and validated.

The resulting frontend release becomes the
reference for subsequent application evolution.

MVP completion does not automatically establish
public production launch readiness.

## 16. Development Workflow

### 16.1. Branch Lifecycle

The project uses focused development branches.

The general workflow is:

1. Update the local `main` branch.
2. Create a focused development branch.
3. Implement the selected responsibility.
4. Add or update relevant tests.
5. Update affected documentation.
6. Execute appropriate local validation.
7. Review the Git diff.
8. Commit the changes.
9. Push the branch.
10. Create a pull request.
11. Review the pull request.
12. Confirm required CI checks pass.
13. Merge the pull request.
14. Update the local `main` branch.

```mermaid
flowchart TD
    Main["Updated Main"]
    Branch["Development Branch"]
    Implementation["Implementation and Tests"]
    Validation["Local Validation"]
    Commit["Commit and Push"]
    PR["Pull Request"]
    CI["Continuous Integration"]
    Review["Review"]
    Merge["Merge to Main"]

    Main --> Branch
    Branch --> Implementation
    Implementation --> Validation
    Validation --> Commit
    Commit --> PR
    PR --> CI
    CI --> Review
    Review --> Merge
    Merge --> Main
```

Failed validation must be corrected before
integration into the protected branch.

### 16.2. Branch Naming

Use descriptive branch names.

| Prefix      | Responsibility                                              |
| ----------- | ----------------------------------------------------------- |
| `feature/`  | New functional capabilities.                                |
| `fix/`      | Functional or technical corrections.                        |
| `refactor/` | Internal restructuring without intended behavioral changes. |
| `test/`     | Testing improvements and regression coverage.               |
| `docs/`     | Documentation changes.                                      |
| `chore/`    | Maintenance and development tooling.                        |
| `ci/`       | Continuous integration infrastructure.                      |
| `perf/`     | Justified performance improvements.                         |

Branch names should identify a focused
implementation responsibility.

### 16.3. Commit Messages

The project follows Conventional Commits.

Examples:

```text
feat: implement public work discovery
fix: prevent stale discovery responses
test: cover reader navigation boundaries
docs: document frontend architecture
chore: configure frontend development tooling
ci: establish frontend validation workflow
refactor: simplify reading progress coordination
perf: reduce unnecessary reader image requests
```

Commit messages use English.

Commits should describe meaningful,
coherent changes.

Daily commits and pushes are encouraged when
development produces meaningful progress.

The project does not require artificial commits
on days without relevant changes.

### 16.4. Pull Requests

Pull requests should remain focused and
reviewable.

The standard pull request description uses
English Markdown.

Recommended structure:

```text
## Summary

## Changes

## Validation

## Architecture Notes
```

Additional sections may be included
when appropriate.

Examples include:

- Known limitations.
- Backend integration implications.
- Screenshots.
- Out of scope.
- Next steps.

Validation claims must reflect actual
executed checks.

### 16.5. Incremental Development

The project prioritizes frequent,
manageable integration changes.

A development branch may contain
multiple related commits.

A milestone may contain multiple
independently reviewed pull requests.

Branches should not accumulate unrelated
functionalities solely to complete an
entire milestone in one pull request.

### 16.6. Main Branch Protection

The initial CI workflow is operational in Pull Request #4.
After the CI pull request is merged and successful execution on `main`
is verified, configure branch protection. The `main` branch should require:

- Pull request integration.
- Successful required status checks.
- Protection against force pushes.
- Protection against branch deletion.

The initial solo-development workflow
does not require approval from an
additional reviewer.

The ruleset and required status check remain pending. Select the
actual validation check exposed by GitHub Actions rather than assuming
its displayed name.

The configuration may evolve as the
project gains maintainers.

## 17. Validation Workflow

### 17.1. Local Development

Use focused validation during active
implementation.

Examples include:

- Relevant unit tests.
- Relevant component tests.
- Targeted linting.
- Manual interface review.
- Controlled HTTP integration checks.

Validation frequency should remain
proportionate to the change.

### 17.2. Functional Pull Request Validation

Before finalizing a functional
pull request, execute the integrated
validation workflow:

```bash
npm run check
```

Generate coverage reports where
relevant:

```bash
npm run test:coverage
```

Run applicable end-to-end scenarios
after the E2E infrastructure becomes
available.

### 17.3. Documentation-Only Validation

Documentation-only branches may
consolidate validation after the
planned documents have been created
and reviewed.

The expected final validation includes:

- Documentation formatting.
- Cross-document consistency.
- Internal documentation links.
- Git diff review.
- Integrated local validation where appropriate.
- Required CI checks once configured.

The full validation workflow does
not need to execute after each
individual documentation edit.

### 17.4. Continuous Integration

The `Frontend CI` workflow has completed its first successful pull
request execution. Local validation complements but does not replace
remote validation. The latest pull request revision must pass the
configured checks before integration.

Once branch protection is configured, required CI checks must pass
before merging into the protected main branch.

E2E validation becomes mandatory when
the infrastructure and relevant
scenarios are sufficiently stable.

Detailed validation requirements are
defined in the
[Testing Strategy](./TESTING.md).

## 18. Backend Integration Workflow

The frontend must preserve the established
backend reference and avoid speculative
backend changes.

Potential integration limitations include:

- Incomplete authenticated identity information.
- Missing creator-facing work visibility information.
- Insufficient moderation response details.
- Missing restoration eligibility information.
- Limited personal library presentation data.

These are verification requirements,
not confirmed backend defects.

When an integration limitation is identified:

1. Identify the affected frontend requirement.
2. Inspect the existing backend implementation.
3. Verify the actual API behavior.
4. Determine whether the existing contract is sufficient.
5. Evaluate the smallest appropriate backend change.
6. Implement the change in the backend repository.
7. Add or update backend tests.
8. Update backend API documentation.
9. Review and merge the backend pull request.
10. Establish the updated integration reference.
11. Continue frontend implementation.

The original backend MVP tag remains
preserved as a historical reference.

Frontend features must not depend on
unimplemented backend changes.

## 19. Requirement Coverage by Milestone

The following matrix identifies the
primary implementation responsibility
for each requirement group.

| Requirements     | Capability                             | Primary Milestone |
| ---------------- | -------------------------------------- | ----------------- |
| RF-001 to RF-006 | Authentication and account access      | M03               |
| RF-007 to RF-014 | Public discovery                       | M04               |
| RF-015 to RF-022 | Reading experience                     | M05               |
| RF-023 to RF-026 | Personal library                       | M06               |
| RF-027 to RF-030 | Reading progress                       | M06               |
| RF-031 to RF-040 | Creator work management                | M07               |
| RF-041 to RF-052 | Installment and publication management | M08               |
| RF-053 to RF-062 | Reporting and moderation               | M09               |
| RF-063 to RF-069 | Cross-cutting interface requirements   | M02 to M09        |
| RF-070           | Eligible work deletion                 | M07               |

M01 establishes the technical infrastructure
required by all functional milestones.

M10 validates the complete approved
requirement set.

Cross-cutting requirements must be
implemented incrementally rather
than postponed until stabilization.

## 20. Screen Coverage by Milestone

| Screen                          | Primary Implementation Milestone |
| ------------------------------- | -------------------------------- |
| T01 — Public Discovery          | M04                              |
| T02 — Public Work Details       | M04                              |
| T03 — Reader                    | M05                              |
| T04 — Login                     | M03                              |
| T05 — Registration              | M03                              |
| T06 — Personal Library          | M06                              |
| T07 — Creator Studio            | M07                              |
| T08 — Work Form                 | M07                              |
| T09 — Work Management           | M07 and M08                      |
| T10 — Installment Editor        | M08                              |
| T11 — Administrative Moderation | M09                              |

Additional responsibilities:

- T02 receives library and reading resumption actions in M06.
- T02 receives work reporting in M09.
- T03 receives progress persistence in M06.
- T03 is reused for protected creator preview in M08.
- T09 receives complete installment management navigation in M08.
- T12 remains a contextual interface within T11.
- T13 remains outside the MVP scope.

Shared layouts are established in M02.

Final screen integration and validation
are completed in M10.

## 21. Feature Introduction Sequence

The six primary features are introduced
incrementally.

| Feature      | Initial Functional Milestone | Subsequent Evolution                         |
| ------------ | ---------------------------- | -------------------------------------------- |
| `auth`       | M03                          | Cross-feature session handling               |
| `discovery`  | M04                          | Library, progress, and reporting composition |
| `reader`     | M05                          | Reading progress and creator preview         |
| `library`    | M06                          | Cross-feature library membership             |
| `studio`     | M07                          | Installment and page management              |
| `moderation` | M09                          | Final cross-feature validation               |

Shared infrastructure is introduced
when corresponding responsibilities emerge.

The existence of a feature in the
architecture document does not require
its directory to be created before
implementation.

## 22. End-to-End Scenario Coverage

| Scenario Group                        | Planned Implementation |
| ------------------------------------- | ---------------------- |
| E2E-01 — Public discovery             | M04                    |
| E2E-02 — Public reading               | M05                    |
| E2E-03 — Account registration         | M03                    |
| E2E-04 — Authentication lifecycle     | M03                    |
| E2E-05 — Personal library             | M06                    |
| E2E-06 — Reading progress persistence | M06                    |
| E2E-07 — Reading resumption           | M06                    |
| E2E-08 — Creator work management      | M07                    |
| E2E-09 — Draft and page management    | M08                    |
| E2E-10 — Creator preview              | M08                    |
| E2E-11 — Publication                  | M08                    |
| E2E-12 — Work deletion                | M07                    |
| E2E-13 — Work reporting               | M09                    |
| E2E-14 — Moderation and restoration   | M09                    |
| E2E-15 — Access boundaries            | M03 to M09             |

M10 reviews and executes the complete
required regression coverage.

Access boundary scenarios should be
introduced alongside the protected
capabilities they validate.

## 23. Definition of Done

A development branch is considered
complete when its applicable requirements
are implemented and validated.

A milestone is considered complete when:

- Required functional responsibilities are delivered.
- Applicable backend contracts are verified.
- Required tests are implemented and passing.
- Relevant responsive behavior is validated.
- Applicable accessibility requirements are reviewed.
- Loading, success, error, and empty states are handled.
- Architectural boundaries are respected.
- Relevant documentation is updated.
- Required local validation passes.
- Required CI checks pass.
- Corresponding pull requests are merged into `main`.

A milestone must not be marked as
completed solely because its planned
branches have been merged.

Detailed acceptance requirements are
defined in the
[Testing Strategy](./TESTING.md).

## 24. Progress Tracking

### 24.1. Milestone Status

The roadmap uses the following
implementation statuses.

| Status      | Meaning                                             |
| ----------- | --------------------------------------------------- |
| Planned     | Implementation has not started.                     |
| In progress | Relevant implementation work is underway.           |
| Blocked     | A dependency or unresolved issue prevents progress. |
| Completed   | Applicable completion criteria are satisfied.       |

A merged branch does not automatically
establish milestone completion.

### 24.2. Branch Progress

Branch progress may be tracked using:

- Git branches.
- Commits.
- Pull requests.
- Completed validation.
- Documented implementation outcomes.

Planned branch counts provide a
simple organizational reference.

They do not represent equal units
of implementation effort.

### 24.3. Functional Progress

Functional progress should be evaluated
against approved requirements and
completed user journeys.

Infrastructure completion must remain
distinguishable from functional
feature completion.

For example, completing M01 establishes
the development foundation but does
not imply that one tenth of all
functional requirements is implemented.

### 24.4. Quality Progress

Quality progress may be evaluated through:

- Passing automated tests.
- Meaningful regression coverage.
- Code coverage findings.
- Stable continuous integration.
- Verified backend integration.
- Accessibility findings.
- Responsive validation.
- Known defect resolution.

No individual metric establishes
complete application quality.

### 24.5. Roadmap Updates

Update this document when:

- A milestone is completed.
- A significant dependency changes.
- A backend contract change affects implementation.
- A planned branch requires substantial restructuring.
- An approved requirement changes.
- A release reference is established.

The roadmap does not require an update
for every individual commit.

Detailed day-to-day implementation
history remains available through Git
and pull requests.

## 25. Risks and Constraints

### 25.1. Local Development Compatibility

The current development baseline uses
macOS Monterey on Intel architecture.

Potential constraints include:

- Future Node.js runtime support.
- Native dependency compatibility.
- Browser binary compatibility.
- Available memory.
- Available storage.

Mitigation:

- Preserve a documented runtime baseline.
- Validate dependencies before adoption.
- Prefer reproducible installations.
- Use Linux CI for browser-based testing.
- Evaluate environment migration when necessary.

### 25.2. Backend Contract Gaps

Backend documentation examples may not
describe complete response schemas.

Mitigation:

- Inspect relevant DTOs and controllers.
- Review backend integration tests.
- Validate controlled HTTP requests.
- Avoid inventing unsupported fields.
- Introduce backend changes only when justified.

### 25.3. Reader Complexity

Different presentation modes and reading
directions introduce interaction and
testing complexity.

Mitigation:

- Separate reader presentation responsibilities.
- Keep navigation logic independently testable.
- Introduce paged and continuous modes incrementally.
- Preserve backend page ordering.
- Validate behavior in real browsers.

### 25.4. Image Management

Artwork uploads and reading may
introduce memory, storage, and network
constraints.

Mitigation:

- Use direct content URLs.
- Avoid unnecessary Base64 transformations.
- Coordinate sequential uploads initially.
- Preserve successful uploads after partial failures.
- Introduce progressive loading.
- Evaluate actual performance.

### 25.5. Session and Authorization

Frontend navigation must remain consistent
with backend session and authorization state.

Mitigation:

- Centralize shared session behavior.
- Verify CSRF lifecycle.
- Separate authentication and authorization failures.
- Invalidate private state after session changes.
- Preserve public reading access.

### 25.6. Scope Expansion

Introducing unapproved functionality may
increase implementation and maintenance cost.

Mitigation:

- Use the approved requirements as the scope reference.
- Review new requirements explicitly.
- Avoid speculative architectural infrastructure.
- Defer capabilities that are not necessary for the MVP.

### 25.7. Solo Development

The project is initially maintained by
one developer.

Mitigation:

- Use focused branches.
- Maintain frequent pull requests.
- Preserve automated validation.
- Avoid unnecessary concurrent implementation.
- Document significant decisions.
- Keep development tools and infrastructure manageable.

### 25.8. Accessibility Limitations

The frontend must support accessible
interface interaction while recognizing
limitations associated with visual
storytelling content.

Mitigation:

- Use semantic interface elements.
- Evaluate contrast and keyboard navigation.
- Provide appropriate accessible names.
- Review artwork alternatives.
- Document unresolved content-level accessibility gaps.

## 26. MVP Scope Boundaries

The initial roadmap does not include
implementation milestones for:

- Comments and reviews.
- Likes and reactions.
- Social feeds.
- Creator following.
- Personalized recommendations.
- Popularity rankings.
- Notifications.
- Monetization.
- Paid subscriptions.
- Payment processing.
- Social authentication.
- Password recovery.
- User profile editing.
- Advanced creator analytics.
- Advanced moderation dashboards.
- Offline reading.
- Native mobile applications.
- Complete internationalization infrastructure.
- External search infrastructure.
- Frontend storage reconciliation interfaces.

These capabilities may be evaluated
through future planning.

Password recovery must be reconsidered
before a public production launch.

The absence of a functionality from
the roadmap does not establish a
permanent product exclusion.

## 27. Production Deployment Boundary

The frontend MVP roadmap focuses on
functional implementation and
technical validation.

Public production deployment is not
part of the initial implementation
milestones.

Before a public production launch,
evaluate additional requirements,
including:

- Hosting environment.
- HTTPS configuration.
- Production security headers.
- Session cookie configuration.
- Public registration protection.
- Operational monitoring.
- Database and file storage backups.
- Recovery procedures.
- Password recovery.
- Moderation operations.
- Privacy and applicable legal requirements.
- Remaining accessibility limitations.
- Production performance validation.

These considerations require separate
launch-readiness review.

MVP completion must not be represented
as automatic production readiness.

## 28. Versioning and Release Strategy

### 28.1. Independent Versioning

Frontend and backend releases maintain
independent version references.

The frontend version does not need
to match the backend version.

Compatibility must be documented through
explicit backend integration references.

### 28.2. Backend MVP Reference

Existing backend tag:

`backend-mvp-v0.1.0`

Reference commit:

`4bfc47e`

This tag remains preserved.

### 28.3. Frontend MVP Reference

Planned frontend tag:

`frontend-mvp-v0.1.0`

The tag will identify the validated
frontend MVP commit.

It must not be created before the
corresponding release criteria are
satisfied.

The exact release commit and release
date will be established after M10.

### 28.4. Release Documentation

The frontend MVP release documentation
should identify:

- Frontend release reference.
- Compatible backend reference.
- Implemented capabilities.
- Automated validation results.
- Relevant coverage information.
- Known limitations.
- Required development environment.
- Deployment status.
- Future evolution considerations.

### 28.5. Planned Tag Creation

After the final validated implementation
has been merged into `main`, the release
tag may be created using an annotated
Git tag.

Illustrative release commands:

```bash
git switch main
git pull --ff-only
git status --short --branch
git tag -a frontend-mvp-v0.1.0 -m "Complete Metopa frontend MVP"
git push origin frontend-mvp-v0.1.0
```

These commands are reserved for the
actual frontend MVP release.

The target commit must be verified
before creating the tag.

An existing release tag must not be
silently moved or replaced.

## 29. Milestone Status Register

The current roadmap status, following the initial successful CI
execution in Pull Request #4, is:

| Milestone                                   | Status      | Completion Date |
| ------------------------------------------- | ----------- | --------------- |
| M01 — Technical Foundation                  | In progress | Not established |
| M02 — Visual Foundation and Navigation      | Planned     | Not established |
| M03 — HTTP and Authentication               | Planned     | Not established |
| M04 — Public Discovery                      | Planned     | Not established |
| M05 — Reading Experience                    | Planned     | Not established |
| M06 — Personal Library and Reading Progress | Planned     | Not established |
| M07 — Creator Work Management               | Planned     | Not established |
| M08 — Creator Publication                   | Planned     | Not established |
| M09 — Reporting and Moderation              | Planned     | Not established |
| M10 — MVP Stabilization                     | Planned     | Not established |

Completed development branches (merged into `main`):

- `chore/frontend-bootstrap`
- `chore/frontend-tooling`
- `docs/frontend-planning`

Current development branch:

- `ci/frontend-validation` — initial local and remote validation passed;
  [Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4) remains open.

Remaining M01 responsibilities:

- Complete the CI-related documentation review and consolidated local validation.
- Push the documentation update and verify the latest pull request checks.
- Complete review and merge Pull Request #4.
- Validate the workflow on `main`.
- Configure main branch protection and the required status check.
- Record M01 completion after all applicable criteria are satisfied.

Next planned development branch, after M01 completion:

- `feature/application-shell` (M02 — Visual Foundation and Navigation).

The status register will evolve alongside
the project.

## 30. Frontend MVP Completion

The frontend MVP is considered complete
when the approved requirements, user
journeys, implementation responsibilities,
integration contracts, and quality
criteria have been satisfied.

The expected release provides:

- Public content discovery.
- Public work details.
- Public reading.
- Account registration and authentication.
- Personal library.
- Reading progress and resumption.
- Creator Studio.
- Work management.
- Cover management.
- Installment management.
- Page uploads and organization.
- Protected creator preview.
- Publication.
- Eligible work deletion.
- Work reporting.
- Administrative moderation.
- Work restoration.
- Responsive interface foundations.
- Accessibility-oriented interface behavior.
- Automated testing.
- Continuous integration.
- Versioned technical documentation.

The frontend MVP must remain aligned
with the compatible backend API.

Known limitations must be documented.

The frontend release establishes a
stable reference for subsequent
development rather than the end of
product evolution.

## 31. Roadmap Evolution

The roadmap may evolve in response to:

- Verified integration findings.
- Implementation complexity.
- Accessibility requirements.
- Usability findings.
- Technical limitations.
- Dependency compatibility.
- Security considerations.
- Approved requirement changes.

Significant roadmap changes should
document their rationale and impact.

No fixed delivery dates are established
by the initial roadmap.

The project prioritizes reliable,
incremental implementation over
arbitrary deadlines.

The roadmap exists to support focused
development, maintain architectural
consistency, and deliver a complete
Metopa frontend MVP.
