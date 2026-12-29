# Frontend MVP Roadmap

## 1. Purpose and Project Context

This document defines the incremental implementation roadmap for the Metopa
frontend Minimum Viable Product (MVP).

It establishes implementation milestones, development branches, dependencies,
functional responsibilities, requirement traceability, completion criteria,
and release preparation.

The roadmap prioritizes incremental delivery, maintainability, continuous
validation, and controlled architectural evolution.

Detailed architecture, technology decisions, HTTP contracts, visual
specifications, and testing evidence remain in their corresponding
reference documents.

### 1.1. Related Documentation

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).

### 1.2. Repository Organization

Metopa maintains independently versioned frontend and backend repositories.

| Repository                  | Responsibility                                 |
| --------------------------- | ---------------------------------------------- |
| `WardAndre/metopa`          | Backend application and business capabilities. |
| `WardAndre/metopa-frontend` | Web frontend and user interaction.             |

Each repository maintains its own development branches, pull requests,
automated validation, version references, and release history.

The HTTP API establishes the integration boundary between the applications.

The development API proxy does not modify this repository organization
or introduce an additional application runtime.

Backend corrections and contract extensions must remain within their
owning repository.

Cross-repository implementation dependencies must be documented without
combining independent release histories.

### 1.3. Backend MVP Baseline

The backend MVP was completed on November 29, 2026.

| Reference               | Original MVP         | Security Correction  | Password Encoding    | SameSite Policy      | Current Integration Reference |
| ----------------------- | -------------------- | -------------------- | -------------------- | -------------------- | ----------------------------- |
| Backend reference tag   | `backend-mvp-v0.1.0` | `backend-mvp-v0.1.1` | `backend-mvp-v0.1.2` | `backend-mvp-v0.1.3` | `backend-mvp-v0.1.4`          |
| Reference commit        | `4bfc47e`            | `2c9134e`            | `61c312a`            | `0f14fdf`            | `fd21ac0`                     |
| Reference date          | November 29, 2026    | December 15, 2026    | December 22, 2026    | December 26, 2026    | December 27, 2026             |
| Java                    | 25 LTS               | 25 LTS               | 25 LTS               | 25 LTS               | 25 LTS                        |
| Spring Boot             | 4.1.1                | 4.1.1                | 4.1.1                | 4.1.1                | 4.1.1                         |
| Spring Modulith         | 2.1.1                | 2.1.1                | 2.1.1                | 2.1.1                | 2.1.1                         |
| PostgreSQL              | 18.6                 | 18.6                 | 18.6                 | 18.6                 | 18.6                          |
| Backend modules         | 8                    | 8                    | 8                    | 8                    | 8                             |
| Flyway migrations       | 18                   | 18                   | 18                   | 18                   | 18                            |
| Passing automated tests | 495                  | 504                  | 522                  | 524                  | 530                           |

The original tag established the initial frontend integration baseline.
Initial real frontend and backend integration was successfully performed
against this reference on December 10–11, 2026.

That integration identified a backend security response inconsistency
involving HTTP 403 and HTTP 401.

The independent `fix/security-error-responses` branch was subsequently
implemented and integrated through backend PR #41 on December 15, 2026,
at merge commit `2c9134eda8ed9c37f007ae32a0af984dcb7648db`.

The correction was validated with 504 passing backend automated tests,
zero failures, errors, or skipped tests, successful pre-merge and
post-merge CI, and actual HTTP requests to the executable JAR.
The intended distinction between HTTP 401 and HTTP 403 was verified
while preserving existing session authentication, CSRF protection,
and authorization.

The corrected tag `backend-mvp-v0.1.1` was published and established
the Session Authentication integration reference.

Registration contract verification subsequently identified an incompatibility
between the backend password policy of 12–128 UTF-16 code units and the
72-byte BCrypt encoder limit. The independent `fix/password-encoding`
branch was integrated through backend PR #42 on December 22, 2026,
at merge commit `61c312a15fb705f4f146350e146e3a85676cfe9b`.

The backend now uses Argon2id for new passwords while retaining verification
of existing BCrypt credentials. The public registration contract is
unchanged. Backend validation passed 522 tests with zero failures,
errors, or skipped tests; pre-merge and post-merge CI and actual JAR
validation were successful.

The published tag `backend-mvp-v0.1.2` established the historical
integration reference for User Registration. After its integration,
the backend independently configured explicit SameSite=Lax for the
session cookie through PR #43, merge
`0f14fdfb5982feb7699fe1228b4c701c9e34163a`, on December 26,
publishing `backend-mvp-v0.1.3` with 524 passing tests.

Protected Navigation contract verification identified the absence of
effective roles in the current identity response. The independent
`feature/current-user-roles` branch was integrated through backend PR #44
on December 27, 2026, at
`fd21ac09269271a8c7d859e2c9ba340e94405d3f`, publishing
`backend-mvp-v0.1.4` with 530 passing tests. Both backend changes
passed pre-merge and post-merge CI and operational JAR validation,
without new dependencies or migrations. The existing session and CSRF
model is preserved.

The current frontend integration reference is `backend-mvp-v0.1.4`.
All previous tags remain preserved. Sections 14.5–14.8 record
the independent corrections and contract extension.

The original backend MVP completion date, tag, commit, and historical
automated validation results remain unchanged.

Backend contract extensions may be introduced when verified frontend
integration requirements justify them. Any subsequent compatible
integration reference must be explicit.

### 1.4. Approved Frontend Scope

| Scope Indicator                    | Count |
| ---------------------------------- | ----: |
| Functional requirements            |    70 |
| User profiles                      |     4 |
| Primary user journeys              |    11 |
| Primary screens                    |    11 |
| Planned MVP URL patterns           |    13 |
| Proposed auxiliary interfaces      |     9 |
| Shared application layouts         |     3 |
| Primary frontend features          |     6 |
| Documented backend HTTP operations |    38 |
| Primary E2E scenario groups        |    15 |
| Implementation milestones          |    10 |

Infrastructure implementation does not independently expand the approved
functional scope.

The existence of a route, shared layout, design token, reusable component,
or HTTP client does not establish completion of the corresponding
functional requirements.

The completed backend security correction did not introduce an additional
frontend functional requirement, screen, user journey, or milestone.

### 1.5. Roadmap Principles

Frontend development follows these principles:

- Deliver functionality incrementally.
- Keep development branches focused and reviewable.
- Maintain a validated main branch.
- Introduce tests alongside implementation.
- Preserve established architectural boundaries.
- Avoid unnecessary dependencies and premature abstractions.
- Prefer verified backend contracts.
- Introduce infrastructure when actual requirements emerge.
- Document meaningful technical decisions.
- Commit and push coherent implementation increments regularly.
- Preserve independent frontend and backend evolution.
- Address defects within their owning architectural boundaries.
- Keep documentation proportional to its purpose.

The roadmap establishes implementation order rather than fixed delivery
dates.

Branches may be split, combined, or renamed when justified without
silently changing the approved MVP scope.

Verified integration findings may introduce independent backend
correction responsibilities.

Such responsibilities must remain distinguishable from the planned
frontend branch inventory.

## 2. Milestone Plan and Current Progress

### 2.1. Milestone Status Register

Documentation snapshot: December 29, 2026.

| ID  | Milestone                             | Status      | Completion Date  |
| --- | ------------------------------------- | ----------- | ---------------- |
| M01 | Technical Foundation                  | Completed   | December 3, 2026 |
| M02 | Visual Foundation and Navigation      | Completed   | December 9, 2026 |
| M03 | HTTP and Authentication               | In progress | Not established  |
| M04 | Public Discovery                      | Planned     | Not established  |
| M05 | Reading Experience                    | Planned     | Not established  |
| M06 | Personal Library and Reading Progress | Planned     | Not established  |
| M07 | Creator Work Management               | Planned     | Not established  |
| M08 | Creator Publication                   | Planned     | Not established  |
| M09 | Reporting and Moderation              | Planned     | Not established  |
| M10 | MVP Stabilization                     | Planned     | Not established  |

Status definitions:

| Status      | Meaning                                             |
| ----------- | --------------------------------------------------- |
| Planned     | Implementation has not started.                     |
| In progress | Applicable implementation or closure work remains.  |
| Blocked     | A dependency or unresolved issue prevents progress. |
| Completed   | Applicable completion criteria have been satisfied. |

Code implementation, local validation, manual validation, remote validation,
protected integration, and milestone completion remain distinct
responsibilities.

M01 and M02 have been formally completed.

All three planned M02 branches are integrated into `main`.

M03 is currently progressing through its fourth frontend development
branch, `feature/protected-navigation`.

HTTP Client was integrated through frontend PR #9 at `28a8fba` on
December 12, 2026. The independent backend security correction
(PR #41, `backend-mvp-v0.1.1`) followed on December 15.

Session Authentication was subsequently integrated through frontend
PR #10 at `492103f`, with required checks, local main synchronization,
and post-merge CI confirmed.

Registration contract verification identified the independent backend
password encoding correction (PR #42), published as
`backend-mvp-v0.1.2` on December 22. Registration completed
implementation, local validation (381 tests), documentation, and
protected integration through frontend PR #11 at `04a9398`.
Required checks and post-merge CI passed.

The separate backend session cookie hardening was completed through
PR #43 and tagged `backend-mvp-v0.1.3` on December 26. The
Protected Navigation branch paused for the effective current-user role
contract extension, completed through backend PR #44 and published as
`backend-mvp-v0.1.4` on December 27.

Protected Navigation has four committed and pushed code increments.
Its real backend integration and consolidated frontend validation
(546 tests in 31 files) are complete. Documentation closure,
protected integration, and post-merge validation remain pending.
The final planned M03 frontend branch is `ci/e2e-foundation`,
which has not started. M03 remains in progress.

Milestone progress:

| Indicator                        | Count |
| -------------------------------- | ----: |
| Total milestones                 |    10 |
| Completed milestones             |     2 |
| Milestones in progress           |     1 |
| Milestones not started           |     7 |
| Milestones classified as blocked |     0 |

Twenty percent of the planned milestones have been formally completed.

Milestones do not represent equivalent units of development effort.

This percentage must not be interpreted as a functional MVP completion
percentage or delivery time estimate.

### 2.2. Preferred Implementation Sequence

```mermaid
flowchart TD
    M01["M01 - Technical Foundation"]
    M02["M02 - Visual Foundation and Navigation"]
    M03["M03 - HTTP and Authentication"]
    M04["M04 - Public Discovery"]
    M05["M05 - Reading Experience"]
    M06["M06 - Personal Library and Reading Progress"]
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

This sequence supports focused solo development.

It does not imply that every milestone is technically dependent on
every immediately preceding milestone.

For example, Creator Work Management primarily depends on the
application foundation and authentication infrastructure rather
than personal library functionality.

The approved milestone sequence remains unchanged.

The independent backend security response and password encoding
corrections, explicit session cookie hardening, and the effective
current-user roles extension are independent backend integration
responsibilities within M03 rather than additional frontend milestones.

The cross-repository sequence is recorded in Sections 5 and 14.

### 2.3. Development Branch Inventory

The original M01 through M09 implementation plan contained 35 development
branches.

The additional Technical Foundation documentation closure branch increased
the inventory to 36.

| Milestone | Planned Inventory | Completed | In Progress | Not Started |
| --------- | ----------------: | --------: | ----------: | ----------: |
| M01       |                 5 |         5 |           0 |           0 |
| M02       |                 3 |         3 |           0 |           0 |
| M03       |                 5 |         3 |           1 |           1 |
| M04       |                 3 |         0 |           0 |           3 |
| M05       |                 4 |         0 |           0 |           4 |
| M06       |                 3 |         0 |           0 |           3 |
| M07       |                 5 |         0 |           0 |           5 |
| M08       |                 5 |         0 |           0 |           5 |
| M09       |                 3 |         0 |           0 |           3 |
| **Total** |            **36** |    **11** |       **1** |      **24** |

Candidate M10 stabilization branches remain conditional and are excluded
from this fixed planning reference.

The independent backend branches `fix/security-error-responses`,
`fix/password-encoding`, `fix/session-cookie-samesite`, and
`feature/current-user-roles` are excluded because they belong to
the independently versioned backend repository.

Eleven of the 36 fixed frontend branches have been completed and
integrated (approximately 30.6%).

Protected Navigation remains classified as in progress until its
applicable documentation, protected integration, and post-merge
responsibilities have been satisfied.

Branch counts represent organizational progress rather than equivalent
units of development effort or functional completion.

The branch inventory may evolve through explicit planning decisions.

### 2.4. Current Development Reference

| Reference                            | Value                          |
| ------------------------------------ | ------------------------------ |
| Current milestone                    | M03                            |
| Development branch                   | `feature/protected-navigation` |
| Latest validated code commit         | `4bf1b2a`                      |
| Integrated main reference            | `04a9398`                      |
| Current phase                        | Documentation closure          |
| Versioned implementation increments  | 4 completed and pushed         |
| Local automated validation           | Passed — 546 tests in 31 files |
| Real backend integration             | Confirmed                      |
| Backend reference                    | `backend-mvp-v0.1.4`           |
| Backend security response correction | Integrated — backend PR #41    |
| Backend password encoding correction | Integrated — backend PR #42    |
| Backend session cookie hardening     | Integrated — backend PR #43    |
| Backend current-user roles extension | Integrated — backend PR #44    |
| Protected frontend integration       | Pending                        |
| Next planned frontend branch         | `ci/e2e-foundation`            |

Completed integration references:

| Branch                           | Pull Request | Merge Commit |
| -------------------------------- | ------------ | ------------ |
| `feature/application-shell`      | #6           | `3fa7fa5`    |
| `feature/design-tokens`          | #7           | `f8ee835`    |
| `feature/shared-ui`              | #8           | `a76394f`    |
| `feature/http-client`            | #9           | `28a8fba`    |
| `feature/session-authentication` | #10          | `492103f`    |
| `feature/user-registration`      | #11          | `04a9398`    |

The Shared UI documentation was committed as `94b9657`.
The branch was integrated on December 9, 2026, with required validation,
local main synchronization, and post-merge CI confirmed. M02 was
formally completed on the same date.

HTTP Client documentation was committed as `d7c4cac`, and PR #9 was
integrated on December 12, 2026, with required checks, local main
synchronization, and post-merge validation confirmed.

HTTP Client introduced shared Fetch-based request and response handling,
error normalization, native request formats, cancellation, and the
development API proxy. Its validated baseline contained 146 passing
tests across 16 files.

The independent backend security correction was integrated on December 15
through PR #41 at `2c9134e`. Session Authentication used that corrected
reference. The nine implementation increments established fresh CSRF
retrieval, feature-owned authentication operations, shared authentication
state, login, logout, explicit recovery, and visibility-based session
revalidation. Consolidated validation on December 20 passed 267 tests
across 24 files. Documentation commit `c9dd16c` and PR #10 were
integrated at `492103f`; the required checks and post-merge CI passed.

The User Registration branch was created from `492103f`. Following
contract verification and the independent backend password correction,
it establishes:

- Feature-owned registration API with fresh CSRF and runtime UUID validation.
- Pure backend-aligned input validation, including exact password preservation.
- Functional registration form with contextual failure and pending states.
- Registration routing, login navigation, and confirmed registration feedback
  without automatic authentication.

All four code increments were pushed. Real browser and backend integration
was completed against the corrected `backend-mvp-v0.1.2` JAR.
Consolidated local validation on December 24, 2026, passed 381 tests
across 27 files in both ordinary and coverage executions, an increase
of 114 tests and three test files over Session Authentication.

The validated branch was synchronized and clean before documentation
changes at `f9941f8`. No additional versioned implementation change was
required by the recorded manual scenarios. No frontend dependency,
runtime migration, or tooling configuration change was required.

Registration documentation commit `c52790f` and frontend PR #11
were subsequently integrated at `04a9398`. Required checks, local
main synchronization, and post-merge CI were confirmed.

The Protected Navigation branch was created from `04a9398`.
Contract verification first evaluated backend v0.1.3 and established
the need for an explicit effective-role contract. Development resumed
against v0.1.4 after independent backend PR #44.

The four frontend implementation commits are:

| Code reference | Responsibility                                          |
| -------------- | ------------------------------------------------------- |
| `98f1a4c`      | Runtime-validated effective current-user roles          |
| `3c67856`      | Authentication-required application routes              |
| `b007ba0`      | Safe internal return destinations across authentication |
| `4bf1b2a`      | Role-based administrative protection and navigation     |

Actual browser validation on December 28–29 exercised protected and
public routes, session revalidation, safe return behavior, and separate
regular and administrative sessions. The selected protected
administrative HTTP endpoint returned 401, 403 and 200 in the
respective anonymous, USER and ADMIN scenarios. The regular user's
authenticated identity remained valid after denial.

Consolidated local validation on December 29 passed 546 tests across
31 files in both ordinary and coverage-enabled executions, and
the production build passed. The branch was clean and synchronized
with its remote at `4bf1b2a` before documentation work. No frontend
dependency, runtime migration, or tooling configuration change was
required.

The Protected Navigation documentation increment, pull request, merge
commit, and resulting remote validation remain pending. Detailed
implementation and closure responsibilities remain in Section 5.

### 2.5. Automated Quality Baseline

| Metric             | Technical Foundation | Application Shell | Design Tokens | Shared UI | HTTP Client | Session Authentication | User Registration | Protected Navigation |
| ------------------ | -------------------: | ----------------: | ------------: | --------: | ----------: | ---------------------: | ----------------: | -------------------: |
| Test files         |                    1 |                 5 |             7 |        13 |          16 |                     24 |                27 |                   31 |
| Passing tests      |                    2 |                33 |            55 |        94 |         146 |                    267 |               381 |                  546 |
| Statement coverage |                  50% |            95.45% |        98.36% |    98.75% |      99.37% |                 98.20% |            98.47% |               98.67% |
| Branch coverage    |                 100% |            87.50% |        95.65% |    98.66% |      99.25% |                 97.15% |            97.39% |               97.94% |
| Function coverage  |                 100% |              100% |          100% |      100% |        100% |                   100% |              100% |                 100% |
| Line coverage      |                  50% |            95.45% |        98.33% |    98.73% |      99.37% |                 98.19% |            98.44% |               98.65% |

These measurements correspond to distinct implementation baselines.

The Design Tokens baseline was confirmed through the consolidated
December 7 and December 8 executions.

The Shared UI baseline was confirmed on December 8 against code
reference `8095882`.

The HTTP Client baseline was confirmed on December 11 against code
reference `dd04184`.

The Session Authentication baseline was confirmed on December 20
against code reference `078cd5e`.

The User Registration baseline was confirmed on December 24
against code reference `f9941f8`.

The Protected Navigation baseline was confirmed on December 29
against code reference `4bf1b2a`. It adds 165 passing tests and
four test files to the registration baseline.

All six initial shared UI components, both shared HTTP implementation
files, the shared CSRF helper, authentication API and context, and
the registration API and validation module achieved 100% coverage
across the four reported V8 metrics in the latest consolidated execution.
Both route guards, the return destination validation module, AppRouter,
MainLayout, and AccessDeniedPage also achieved complete reported coverage.

The application entry point, Management Layout, and uncovered defensive
paths in authentication and registration presentation remain documented.
Aggregate statement, branch, and line coverage increased relative to
User Registration; no mandatory coverage threshold was introduced.
Coverage does not establish exhaustive security or browser behavior.

Detailed test scenarios, historical measurements, manual integration
evidence, and coverage findings remain in
[Testing Strategy](./TESTING.md).

Dependency inventories, runtime versions, and detailed build
measurements remain in [Technology Stack](./TECH_STACK.md).

Automated quality metrics must not be interpreted as functional
completion percentages.

## 3. M01 — Technical Foundation

**Status:** Completed.

**Completion date:** December 3, 2026.

### 3.1. Objective and Dependencies

Establish the frontend application, reproducible development environment,
code quality infrastructure, automated testing, planning documentation,
continuous integration, and repository protection.

Initial prerequisites:

- Completed backend MVP reference.
- Approved frontend planning.
- Independent frontend repository.
- Compatible local development environment.

All prerequisites have been satisfied.

### 3.2. Completed Development Branches

| Branch                                 | Responsibility                               |
| -------------------------------------- | -------------------------------------------- |
| `chore/frontend-bootstrap`             | Initialize React, TypeScript, and Vite.      |
| `chore/frontend-tooling`               | Establish development and testing tools.     |
| `docs/frontend-planning`               | Consolidate approved frontend planning.      |
| `ci/frontend-validation`               | Establish automated continuous integration.  |
| `docs/technical-foundation-completion` | Document and validate protected integration. |

All five branches have been completed and merged into `main`.

The fifth branch was introduced as an additional milestone closure
responsibility.

It did not expand the functional MVP scope.

### 3.3. Established Capabilities

#### Application and Runtime

- React and React DOM.
- TypeScript.
- Vite.
- Minimal application entry point and initial content.
- Initial global styling.
- Node.js version configuration.
- npm dependency management and committed lockfile.

The original Vite demonstration content was removed.

#### Development Tooling

- ESLint.
- Prettier.
- EditorConfig.
- Shared VS Code settings and recommended extensions.
- Vitest.
- React Testing Library and supporting testing libraries.
- jsdom.
- Shared test initialization.
- Initial automated component tests.
- V8 coverage generation.
- Integrated local validation scripts.

#### Planning Documentation

The planning branch established nine detailed technical documents
and updated the README documentation index.

The initial planning integration was synchronized locally at commit
`54065e6`.

#### Continuous Integration

The workflow was introduced through
[Pull Request #4](https://github.com/WardAndre/metopa-frontend/pull/4).

Established infrastructure:

- Workflow: `Frontend CI`.
- Job: `Frontend Validation`.
- Linux-based clean dependency installation.
- Formatting, linting, and TypeScript validation.
- Automated tests and V8 coverage.
- Production build validation.
- Pull request and main branch execution.

The workflow is maintained in
[`.github/workflows/frontend-ci.yml`](../.github/workflows/frontend-ci.yml).

#### Repository Protection

The active `Protect main` ruleset requires:

- Pull request integration.
- Successful required frontend validation.
- Branch synchronization with `main`.
- Resolution of outstanding review conversations.
- The configured merge commit strategy.

The ruleset restricts force pushes and deletion of the protected
branch.

Detailed workflow and ruleset settings remain in
[Technology Stack](./TECH_STACK.md).

### 3.4. Validation and Integration History

| Event                               | Result     |
| ----------------------------------- | ---------- |
| Initial local technical validation  | Passed     |
| First remote CI execution           | Passed     |
| Final Pull Request #4 validation    | Passed     |
| Pull Request #4 integration         | Completed  |
| Main branch CI execution            | Passed     |
| Repository protection               | Active     |
| Required Frontend Validation        | Configured |
| Protected documentation integration | Completed  |
| Post-merge validation               | Passed     |
| Formal milestone closure            | Completed  |

The first successful remote execution was recorded on December 2, 2026.

The initial local and remote automated baseline contained two passing
tests in one test file.

The additional documentation closure branch established practical
validation of the protected pull request workflow.

Its documentation changes did not introduce application functionality,
new dependencies, workflow changes, or additional mandatory quality gates.

Detailed historical execution results remain in
[Testing Strategy](./TESTING.md).

### 3.5. Completion Criteria

- [x] Independent frontend application established.
- [x] Reproducible runtime and dependency management established.
- [x] Application rendering and production build validated.
- [x] Formatting, linting, and TypeScript validation operational.
- [x] Automated tests and coverage generation operational.
- [x] Integrated local validation established.
- [x] Planning documentation completed and reviewed.
- [x] GitHub Actions workflow implemented.
- [x] Clean dependency installation validated in Linux CI.
- [x] Pull request and main branch CI execution validated.
- [x] Main branch protection configured.
- [x] Required Frontend Validation configured.
- [x] Protected pull request integration successfully exercised.
- [x] Final documentation changes integrated.
- [x] Post-merge CI execution validated.
- [x] All applicable milestone closure responsibilities satisfied.

### 3.6. Outcome

M01 provides a reproducible, documented, and validated development
foundation.

The milestone was formally completed on December 3, 2026.

No additional standalone Technical Foundation documentation branch
is required solely to record the completed integration.

Completion of M01 does not establish implementation of the frontend
functional MVP.

## 4. M02 — Visual Foundation and Navigation

**Status:** Completed.

**Completion date:** December 9, 2026.

### 4.1. Objective and Dependencies

Establish application composition, shared layouts, client-side routing,
visual identity, theme management, and initial reusable interface
components.

Dependency:

- Completed M01 — Technical Foundation.

The required dependency has been satisfied.

### 4.2. Development Branches

| Branch                      | Responsibility                              | Status    |
| --------------------------- | ------------------------------------------- | --------- |
| `feature/application-shell` | Application composition, routing, layouts.  | Completed |
| `feature/design-tokens`     | Shared visual values and theme foundations. | Completed |
| `feature/shared-ui`         | Initial reusable interface components.      | Completed |

All three planned branches have been successfully integrated into `main`.

The milestone does not require backend-dependent functional interfaces.

### 4.3. Application Shell

**Branch:** `feature/application-shell`.

**Status:** Completed and integrated.

| Reference                           | Value     |
| ----------------------------------- | --------- |
| Pull request                        | #6        |
| Historical validated code reference | `343c68e` |
| Final branch commit                 | `d5b3923` |
| Merge commit                        | `3fa7fa5` |

[Pull Request #6](https://github.com/WardAndre/metopa-frontend/pull/6).

#### Implemented Responsibilities

- React Router 8.5.3 as an exact production dependency.
- Declarative client-side routing.
- Application composition root.
- Main, Reader, and Management layouts.
- All thirteen planned MVP URL patterns.
- General and contextual navigation.
- Unknown route recovery.
- Component-scoped CSS Modules.
- Initial responsive layout structure.
- Route-specific document titles.
- Programmatically focusable main content.
- Keyboard-accessible skip links.
- Navigation focus transfer.
- Focus preservation during search parameter changes.
- Current-page and active-section semantics.
- Automated layout, routing, and accessibility-oriented tests.

The Management Layout uses an explicit presentation context to
distinguish Creator Studio from administrative moderation.

This context does not establish authorization.

The Reader Layout remains independent of general application navigation.

The client-side fallback does not independently establish an HTTP 404
response.

Feature-specific routes remain temporary representations until their
corresponding functionality is implemented.

Detailed route and layout responsibilities remain in
[Frontend Architecture](./ARCHITECTURE.md) and
[Screen Mapping](./SCREEN_MAPPING.md).

#### Implementation History

| Commit    | Description                                                       |
| --------- | ----------------------------------------------------------------- |
| `fcf8100` | `chore: add React Router dependency`                              |
| `6f054f1` | `feat: establish application composition and declarative routing` |
| `a7e2112` | `feat: introduce main layout and shared navigation`               |
| `4dc4d15` | `feat: introduce reader layout and route integration`             |
| `b8ea5c6` | `feat: introduce management layout and studio route`              |
| `bd78876` | `feat: establish initial application routes and navigation`       |
| `343c68e` | `feat: improve application shell accessibility`                   |
| `d5b3923` | `docs: document application shell implementation`                 |

All seven code increments and the final documentation increment were
committed, pushed, and integrated.

#### Recorded Validation

Local validation date: December 4, 2026.

| Metric                 | Result |
| ---------------------- | -----: |
| Test files passed      |      5 |
| Automated tests passed |     33 |
| Failed tests           |      0 |
| Statement coverage     | 95.45% |
| Branch coverage        | 87.50% |
| Function coverage      |   100% |
| Line coverage          | 95.45% |

Formatting, linting, TypeScript validation, automated tests, coverage,
and the production build completed successfully.

The recorded dependency audit reported zero known vulnerabilities at
the time of execution.

Detailed remote execution metrics and a complete manual browser
validation record are not reproduced here.

#### Completion Criteria

- [x] Application composition and routing established.
- [x] Required shared layouts implemented.
- [x] All thirteen planned route patterns represented.
- [x] Navigation and unknown route recovery established.
- [x] Initial responsive layout foundations implemented.
- [x] Document title and navigation focus behavior implemented.
- [x] Keyboard-accessible skip links implemented.
- [x] Current-page and active-section semantics distinguished.
- [x] Relevant automated tests implemented and passing.
- [x] Local integrated validation and coverage completed.
- [x] Dependency audit reviewed.
- [x] Implementation and documentation committed and pushed.
- [x] Pull request integration completed.
- [x] Development branch merged into `main`.

The Application Shell is complete as an integrated development branch.

Its completion does not independently establish complete browser
compatibility, accessibility conformance, or functional screen
implementation.

### 4.4. Design Tokens and Theme Foundation

**Branch:** `feature/design-tokens`.

**Status:** Completed and integrated.

**Integration date:** December 8, 2026.

| Reference                           | Value     |
| ----------------------------------- | --------- |
| Historical validated code reference | `1898b74` |
| Final branch commit                 | `e07d273` |
| Pull request                        | #7        |
| Merge commit                        | `f8ee835` |

[Pull Request #7](https://github.com/WardAndre/metopa-frontend/pull/7).

#### Objective

Establish shared styling infrastructure, semantic visual values, theme
management, and initial visual accessibility conventions.

The implementation follows the approved editorial minimalism direction
without introducing unnecessary architectural complexity or dependencies.

#### Implementation History

| Increment | Commit    | Description                                              |
| --------: | --------- | -------------------------------------------------------- |
|         1 | `997b8e6` | `feat: establish shared design tokens`                   |
|         2 | `8eb64bc` | `feat: establish light and dark themes`                  |
|         3 | `7e74b9c` | `feat: implement application theme management`           |
|         4 | `f4a27aa` | `feat: introduce theme preference control`               |
|         5 | `d19e808` | `refactor: migrate application layouts to design tokens` |
|         6 | `1898b74` | `feat: refine visual accessibility foundations`          |
|         7 | `e07d273` | `docs: document design tokens and theme foundations`     |

All seven increments were completed, committed, pushed, and integrated
into `main`.

#### Increment Responsibilities

| Increment                        | Implemented Responsibility                                                                                      |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 1 — Shared design tokens         | Shared stylesheets, typography, spacing, borders, radii, and global style consumption.                          |
| 2 — Light and dark themes        | Semantic colors, native color-scheme behavior, and CSS `light-dark()` resolution.                               |
| 3 — Application theme management | ThemeProvider, shared context, system preference subscriptions, persistence, and cleanup.                       |
| 4 — Theme preference control     | Native ThemeSelector, layout integration, and automated tests.                                                  |
| 5 — Layout token migration       | Token-based Main, Management, Reader, and SkipLink styling.                                                     |
| 6 — Visual accessibility         | Shared focus, control boundaries, target sizing, responsive refinements, and initial forced-colors adaptations. |
| 7 — Documentation closure        | Technical references, validation evidence, final review, and integration preparation.                           |

#### Established Visual and Theme Capabilities

- Thirty-three shared design tokens.
- Shared structural and semantic CSS custom properties.
- Light and dark color palettes.
- System, light, and dark theme preferences.
- Application-wide ThemeProvider.
- Shared typed ThemeContext and `useTheme()` hook.
- Native ThemeSelector.
- Browser-local preference persistence.
- Root document theme synchronization.
- Recoverable browser storage failure handling.
- System preference subscription cleanup.
- Token-based shared layout styling.
- Dedicated dark reader presentation.
- Shared focus conventions.
- Interactive target sizing.
- Initial forced-colors adaptations.

The selected preference is stored under `metopa.theme`.

Selected preference and resolved effective theme remain distinct.

The theme system is independent of authentication and backend state.

The Shared UI and HTTP Client implementations preserve the established
theme infrastructure and token inventory.

Detailed visual specifications remain in
[Design System](./DESIGN_SYSTEM.md).

#### Application Composition

```text
main.tsx
    └── StrictMode
        └── App
            └── ThemeProvider
                └── BrowserRouter
                    └── AppRouter
                        ├── MainLayout
                        │   └── ThemeSelector
                        ├── ReaderLayout
                        └── ManagementLayout
                            └── ThemeSelector
```

Application-level composition and providers remain within `src/app`.

Shared theme contracts, controls, and styles remain within `src/shared`.

Shared theme infrastructure does not depend on application-level
provider implementation.

Feature directories will be introduced when their corresponding
responsibilities emerge.

The initial Shared UI and HTTP Client implementations preserve this
application composition.

Detailed architecture remains in
[Frontend Architecture](./ARCHITECTURE.md).

#### Reader Presentation

Public reading and creator preview reuse the dedicated Reader Layout.

The layout establishes a local dark color-scheme context independently
of the selected application preference.

Neither reader context exposes ThemeSelector.

Entering a reader route must not replace the persisted application
preference.

Both routes still render placeholder content.

Future reader implementation must preserve artwork colors, proportions,
and backend-defined page ordering.

The theme system must not globally recolor or invert artwork.

#### Consolidated Automated Validation

Validated code reference: `1898b74`.

| Metric                         | December 7, 2026 | December 8, 2026 |
| ------------------------------ | ---------------: | ---------------: |
| Test files passed              |                7 |                7 |
| Automated tests passed         |               55 |               55 |
| Failed tests                   |                0 |                0 |
| Statement coverage             |           98.36% |           98.36% |
| Branch coverage                |           95.65% |           95.65% |
| Function coverage              |             100% |             100% |
| Line coverage                  |           98.33% |           98.33% |
| Ordinary test duration         |           9.46 s |          10.24 s |
| Coverage duration              |           8.91 s |           8.73 s |
| Transformed production modules |              106 |              106 |
| Production build duration      |           419 ms |           410 ms |

Formatting, linting, TypeScript validation, automated tests, coverage,
production builds, and Git whitespace verification passed.

The implementation adds 22 automated tests relative to the Application
Shell baseline.

The provider, selector, and shared context achieved complete reported
coverage.

The application entry point and Management Layout coverage findings
remain documented in [Testing Strategy](./TESTING.md).

Detailed production build measurements remain in
[Technology Stack](./TECH_STACK.md).

#### Infrastructure Preservation

The Design Tokens branch introduced no additional production or
development dependencies.

It preserved the established runtime, routing, Vite and TypeScript
configuration, formatting and linting infrastructure, testing
configuration, coverage configuration, npm scripts, CI workflow,
and repository protection requirements.

No backend changes were required.

#### Manual Browser Validation

Applicable manual review responsibilities included theme behavior,
preference restoration, native control interaction, dedicated reader
presentation, focus visibility, skip links, contrast, target dimensions,
responsive behavior, browser zoom, reflow, forced-colors behavior,
modern CSS compatibility, initial theme presentation, and browser
diagnostics.

Local browser inspection was partially confirmed.

The recorded observations did not identify an application defect
requiring additional code changes.

A complete individual manual browser validation record was not
established.

Subsequent Shared UI browser review does not retroactively establish
successful execution of every Design Tokens scenario.

The implementation targets applicable WCAG 2.2 Level AA requirements
without claiming complete conformance.

Detailed validation responsibilities and limitations remain in
[Testing Strategy](./TESTING.md).

#### Implementation Limitations

The Design Tokens implementation does not independently establish:

- A complete general-purpose component library.
- A complete final brand identity.
- Complete browser compatibility.
- Complete accessibility conformance.
- Account-synchronized preferences.
- Live cross-tab preference synchronization.
- Guaranteed absence of initial theme presentation differences.
- Backend integration.
- Authentication or authorization.
- Functional public reading or creator preview.
- Production deployment readiness.

The subsequent Shared UI branch establishes the initial reusable
component inventory rather than a complete component library.

#### Documentation Closure Scope

| Document                | Responsibility                                |
| ----------------------- | --------------------------------------------- |
| `README.md`             | Current project status and development guide. |
| `docs/ARCHITECTURE.md`  | Theme composition and dependency boundaries.  |
| `docs/DESIGN_SYSTEM.md` | Implemented visual foundations.               |
| `docs/TECH_STACK.md`    | Technology and dependency baseline.           |
| `docs/TESTING.md`       | Tests, coverage, and validation requirements. |
| `docs/ROADMAP.md`       | Implementation and integration progress.      |

The documentation changes were committed as `e07d273`.

#### Protected Integration

| Integration Responsibility                 | Result    |
| ------------------------------------------ | --------- |
| Documentation changes committed and pushed | Confirmed |
| Required Frontend Validation               | Passed    |
| Protected merge                            | Completed |
| Local main synchronization                 | Confirmed |
| Post-merge continuous integration          | Passed    |

The successful protected integration establishes completion of the
development branch.

#### Completion Criteria

- [x] Shared stylesheet and design token infrastructure established.
- [x] Structural and semantic visual values implemented.
- [x] Light and dark themes implemented.
- [x] Application ThemeProvider and shared context implemented.
- [x] System and explicit preference handling implemented.
- [x] Browser-local preference persistence implemented.
- [x] Recoverable storage failure handling implemented.
- [x] System subscription and document lifecycle cleanup implemented.
- [x] Native ThemeSelector implemented and integrated.
- [x] Shared layouts and SkipLink migrated to design tokens.
- [x] Dedicated reader presentation established.
- [x] Shared focus and target conventions implemented.
- [x] Initial forced-colors adaptations implemented.
- [x] Relevant automated tests implemented.
- [x] Existing regression coverage preserved.
- [x] All 55 automated tests passing.
- [x] Consolidated local validation and coverage completed.
- [x] Production build validated.
- [x] Documentation refinement and review completed.
- [x] Known validation limitations documented.
- [x] All seven increments committed and pushed.
- [x] Required remote validation satisfied.
- [x] Protected integration completed.
- [x] Local main synchronized.
- [x] Post-merge CI passed.

Complete browser and assistive technology validation remains subject to
the recorded limitations.

#### Outcome

The Design Tokens branch establishes the shared visual and theme
foundation required by reusable components and subsequent functional
interfaces.

### 4.5. Shared UI Components

**Branch:** `feature/shared-ui`.

**Status:** Completed and integrated.

**Integration date:** December 9, 2026.

| Reference                           | Value     |
| ----------------------------------- | --------- |
| Historical validated code reference | `8095882` |
| Final branch commit                 | `94b9657` |
| Pull request                        | #8        |
| Merge commit                        | `a76394f` |

[Pull Request #8](https://github.com/WardAndre/metopa-frontend/pull/8).

#### Objective and Dependencies

Establish the initial reusable interface components required by upcoming
functional features.

Dependencies:

- Completed Application Shell integration.
- Completed Design Tokens integration.
- Established visual conventions.
- Established component testing infrastructure.

All required implementation dependencies have been satisfied.

The implementation uses the established design tokens, native HTML
controls, React, TypeScript, and CSS Modules.

No additional dependency or competing visual system was required.

#### Implemented Component Inventory

| Component        | Responsibility                                          |
| ---------------- | ------------------------------------------------------- |
| Button           | Native actions and interaction states.                  |
| Input            | Native input controls and accessible field feedback.    |
| Select           | Native selection controls and accessible feedback.      |
| LoadingIndicator | Accessible loading feedback.                            |
| ErrorState       | Operational failure feedback and optional recovery.     |
| EmptyState       | Empty content feedback and optional contextual actions. |

These six components constitute the initial Shared UI implementation
scope of M02.

Dialog and ConfirmationDialog remain deferred until functional
requirements justify their implementation.

Additional components such as Textarea, Checkbox, Pagination, and Badge
will be introduced incrementally when corresponding interfaces require
them.

Existing ThemeSelector and SkipLink components retain their established
responsibilities and source locations.

Detailed component contracts remain in
[Design System](./DESIGN_SYSTEM.md).

#### Implementation History

| Increment | Commit    | Description                                |
| --------: | --------- | ------------------------------------------ |
|         1 | `6dbbc8c` | `feat: introduce shared button component`  |
|         2 | `e6f86b5` | `feat: introduce shared form controls`     |
|         3 | `658d573` | `feat: introduce shared loading indicator` |
|         4 | `8095882` | `feat: introduce shared interface states`  |
|         5 | `94b9657` | `docs: document shared UI foundations`     |

All five increments were completed, committed, pushed, and integrated
into `main`.

#### Increment Responsibilities

| Increment                    | Implemented Responsibility                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1 — Shared Button            | Native actions, visual variants, disabled and loading states, explicit submission, and tests.           |
| 2 — Shared Form Controls     | Native Input and Select, labels, descriptions, validation feedback, control states, and shared styling. |
| 3 — Shared Loading Indicator | Accessible loading messages, decorative spinner, reduced-motion behavior, and tests.                    |
| 4 — Shared Interface States  | ErrorState and EmptyState, contextual messages, optional actions, shared styling, and tests.            |
| 5 — Documentation Closure    | Technical references, validation evidence, completion criteria, and protected integration.              |

#### Established Component Responsibilities

Button preserves native semantics, primary and secondary variants,
disabled behavior, loading feedback, explicit form submission,
and keyboard interaction.

Input and Select preserve native controls, associated labels,
identifiers, contextual descriptions, error feedback, required and
disabled states, controlled and uncontrolled values, and applicable
native properties and references.

LoadingIndicator provides textual feedback, status semantics,
a decorative CSS spinner, and reduced-motion support.

ErrorState and EmptyState distinguish operational failure from
legitimate absence of content and support optional contextual actions
through Button composition.

These components do not implement feature-specific business rules,
HTTP communication, authentication, form validation, or asynchronous
operation orchestration.

Consumers remain responsible for contextual state and actions.

#### Source Organization

The implementation is maintained in:

```text
src/shared/ui/
├── Button/
├── Input/
├── Select/
├── LoadingIndicator/
├── ErrorState/
├── EmptyState/
├── FormControl.module.css
└── InterfaceState.module.css
```

| File Category                  | Count |
| ------------------------------ | ----: |
| Component implementation files |     6 |
| Component test files           |     6 |
| CSS Modules                    |     4 |
| Total                          |    16 |

Input and Select share their form control presentation.

ErrorState and EmptyState share their interface state presentation
and compose Button.

The implementation does not require a generic FormField or
InterfaceState React abstraction, a universal shared UI entry point,
a component registry, an additional provider, or a separate runtime.

Detailed source organization remains in
[Frontend Architecture](./ARCHITECTURE.md).

#### Implementation Principles

The initial shared components:

- Consume established design tokens.
- Respect applicable light and dark color schemes.
- Prefer native HTML semantics.
- Preserve accessible names and interaction behavior.
- Use established focus and target sizing conventions.
- Support flexible and responsive layouts.
- Expose explicit typed component contracts.
- Remain independent of feature-specific business behavior.
- Include appropriate automated tests.

Shared UI components do not import application-level providers,
feature modules, or backend-specific implementations.

Visual theme resolution remains a CSS responsibility.

#### Consolidated Automated Validation

Validation date: December 8, 2026.

Validated code reference: `8095882`.

The final consolidated execution followed removal of the temporary
Shared UI development preview.

| Metric                         |  Result |
| ------------------------------ | ------: |
| Test files passed              |      13 |
| Automated tests passed         |      94 |
| Failed tests                   |       0 |
| New Shared UI tests            |      39 |
| Statement coverage             |  98.75% |
| Branch coverage                |  98.66% |
| Function coverage              |    100% |
| Line coverage                  |  98.73% |
| Ordinary test duration         | 24.82 s |
| Coverage execution duration    | 23.71 s |
| Transformed production modules |     106 |
| Production build duration      |  626 ms |

Formatting, linting, TypeScript validation, automated tests, coverage,
production builds, and Git whitespace verification passed.

All six shared UI component implementations achieved complete
reported coverage.

| Component        | Automated Tests |
| ---------------- | --------------: |
| Button           |               9 |
| Input            |               8 |
| Select           |               8 |
| LoadingIndicator |               4 |
| ErrorState       |               5 |
| EmptyState       |               5 |
| Total            |              39 |

All 55 previously established tests remained passing.

#### Automated Validation Evolution

| Increment                  | Test Files | Passing Tests | Statements | Branches | Functions |  Lines |
| -------------------------- | ---------: | ------------: | ---------: | -------: | --------: | -----: |
| Design Tokens baseline     |          7 |            55 |     98.36% |   95.65% |      100% | 98.33% |
| Shared Button              |          8 |            64 |     98.41% |   96.96% |      100% | 98.38% |
| Shared Form Controls       |         10 |            80 |     98.70% |   98.52% |      100% | 98.68% |
| Shared LoadingIndicator    |         11 |            84 |     98.71% |   98.55% |      100% | 98.70% |
| Shared Interface States    |         13 |            94 |     98.75% |   98.66% |      100% | 98.73% |
| Final Shared UI validation |         13 |            94 |     98.75% |   98.66% |      100% | 98.73% |

Detailed test scenarios, correction history, and execution
measurements remain in [Testing Strategy](./TESTING.md).

#### Manual Browser Validation

The six components were inspected using a temporary independent
Vite development preview that rendered their actual implementations.

Successful component presentation in Light, Dark, and System modes
was confirmed.

All 21 queried CSS custom properties were available.

The preview directly controlled the root document theme attribute and
did not independently revalidate the complete ThemeProvider lifecycle.

Chrome DevTools reported an autocomplete-related issue associated
with the temporary preview.

The shared Input already supports native `autoComplete` properties.

Appropriate autocomplete configuration remains a responsibility of
consuming forms.

Both temporary preview files were removed without being committed:

- `shared-ui-preview.html`.
- `src/shared-ui-preview.tsx`.

No permanent application route or standalone component documentation
infrastructure was introduced.

The working tree was confirmed clean following preview removal.

Subsequent consolidated validation passed all 94 tests.

Individual manual scenario results were not recorded separately.

Complete responsive, keyboard, forced-colors, reduced-motion,
cross-browser, and assistive technology validation remains unestablished.

Formal WCAG 2.2 Level AA conformance is not claimed.

#### Infrastructure Preservation

The implementation introduces no additional dependencies.

It preserves three production dependencies, twenty-one development
dependencies, thirty-three design tokens, the existing application
composition, routing, layouts, theme system, development tooling,
testing configuration, npm scripts, CI workflow, and repository
protection.

No backend modifications were required.

#### Production Build Boundary

The reported production asset sizes and filenames remained unchanged
relative to the Design Tokens baseline.

At the Shared UI baseline, the initial shared UI components were not
yet consumed by permanent functional application screens.

The unchanged historical bundle did not establish that subsequent
functional integration would have no additional runtime or bundle cost.
Session Authentication now consumes applicable shared UI infrastructure;
its combined build measurements are recorded separately.

Detailed build measurements remain in
[Technology Stack](./TECH_STACK.md).

#### Implementation Limitations

The initial Shared UI implementation does not independently establish:

- A complete general-purpose component library.
- Functional authentication or registration forms.
- Feature-specific validation rules.
- HTTP communication or error interpretation.
- Automatic operation recovery.
- Global asynchronous state management.
- Complete dialog and confirmation infrastructure.
- Specialized file selection controls.
- Complete browser compatibility.
- Complete accessibility conformance.
- Functional backend integration.
- Production deployment readiness.

The subsequent HTTP Client branch establishes shared transport
infrastructure independently of these presentation components.

#### Documentation Closure Scope

| Document                | Responsibility                                             |
| ----------------------- | ---------------------------------------------------------- |
| `README.md`             | Current status, capabilities, and validation overview.     |
| `docs/ARCHITECTURE.md`  | Shared UI organization and architectural boundaries.       |
| `docs/DESIGN_SYSTEM.md` | Component contracts, styling, and interaction conventions. |
| `docs/ROADMAP.md`       | Implementation history and milestone progress.             |
| `docs/TECH_STACK.md`    | Preserved technology and dependency baseline.              |
| `docs/TESTING.md`       | Automated and manual validation evidence.                  |

The approved requirements, journeys, screen mapping, and backend HTTP
contracts remained unchanged.

No updates to Requirements, User Journeys, Screen Mapping, or API
Integration were required solely because of the Shared UI foundation.

The documentation increment was committed as:

```text
94b9657 docs: document shared UI foundations
```

#### Protected Integration

| Integration Responsibility        | Result    |
| --------------------------------- | --------- |
| Documentation closure             | Completed |
| Documentation commit and push     | Confirmed |
| Pull request                      | #8        |
| Required Frontend Validation      | Passed    |
| Protected integration             | Completed |
| Merge commit                      | `a76394f` |
| Local main synchronization        | Confirmed |
| Post-merge continuous integration | Passed    |

Recorded remote workflow executions:

| Execution                      | Result  | Duration |
| ------------------------------ | ------- | -------: |
| Frontend CI — PR #8            | Success |     29 s |
| Frontend CI — Main after merge | Success |     40 s |

These are recorded workflow durations rather than controlled
performance benchmarks.

#### Completion Criteria

- [x] Initial component inventory reviewed.
- [x] Six initial reusable components implemented.
- [x] Typed component contracts established.
- [x] Shared design tokens and themes preserved.
- [x] Native control semantics established.
- [x] Relevant loading, disabled, empty, and error states covered.
- [x] Component tests implemented.
- [x] Existing regression tests preserved.
- [x] All 94 automated tests passing.
- [x] Consolidated automated validation and coverage reviewed.
- [x] Local manual browser review confirmed.
- [x] Light, Dark, and System presentation confirmed.
- [x] Availability of all 21 queried CSS properties confirmed.
- [x] Temporary preview issue identified.
- [x] Temporary preview removed.
- [x] Final automated validation after preview removal passed.
- [x] Four implementation increments committed and pushed.
- [x] Existing dependency and configuration baseline preserved.
- [x] Affected documentation updated and reviewed.
- [x] Known validation limitations documented.
- [x] Final documentation and Git diff review completed.
- [x] Documentation increment committed and pushed.
- [x] Pull request created and reviewed.
- [x] Required Frontend Validation satisfied.
- [x] Protected integration completed.
- [x] Development branch merged into `main`.
- [x] Local main synchronized.
- [x] Post-merge CI reviewed.

#### Outcome

The initial Shared UI foundation establishes reusable native actions,
accessible form controls, loading feedback, operational error
presentation, and legitimate empty content presentation.

The components are available for subsequent authentication, discovery,
reading, personal library, creator, and moderation interfaces.

Their functional integration remains assigned to the corresponding
implementation milestones.

### 4.6. M02 Milestone Completion Criteria

- [x] Application composition and client-side routing established.
- [x] Required shared application layouts implemented.
- [x] Initial navigation and accessibility-oriented behavior established.
- [x] Application Shell integrated into `main`.
- [x] Shared visual tokens and semantic themes implemented.
- [x] Application-wide theme management implemented.
- [x] Theme preference persistence implemented.
- [x] Dedicated reader presentation established.
- [x] Initial visual accessibility foundations implemented.
- [x] Relevant theme and navigation regression tests established.
- [x] Design Tokens documentation and closure validation completed.
- [x] Design Tokens protected integration completed.
- [x] Design Tokens post-merge CI passed.
- [x] Required initial shared interface components implemented.
- [x] Shared component automated tests implemented.
- [x] Consolidated local milestone regression suite passed.
- [x] Shared UI local manual browser review confirmed.
- [x] Shared UI component theme presentation confirmed.
- [x] Temporary development preview removed.
- [x] Local automated validation after preview removal passed.
- [x] Affected Shared UI documentation updated.
- [x] Known browser and accessibility limitations documented.
- [x] Final documentation and Git diff review completed.
- [x] Shared UI documentation increment committed and pushed.
- [x] Shared UI required pull request validation passed.
- [x] All required milestone branches integrated into `main`.
- [x] Local main branch synchronized.
- [x] Resulting continuous integration executions reviewed.
- [x] Formal milestone closure conditions satisfied.

M02 was formally completed on December 9, 2026.

The integrated milestone reference is:

```text
a76394f
```

The final M02 baseline contains 94 passing automated tests across
13 test files.

No additional standalone M02 documentation closure branch was required.

The confirmed completion is recorded during the subsequent HTTP
Client documentation increment, following the convention established
in Section 13.10.

Unverified manual browser and accessibility scenarios remain documented
limitations rather than successful validation results.

### 4.7. Outcome

The frontend provides a consistent, accessibility-oriented visual and
navigation foundation with reusable interface components.

All three planned M02 branches are implemented and integrated.

The milestone establishes the structural and visual foundation required
for HTTP integration and functional feature development.

It does not establish complete backend-dependent functionality,
complete browser compatibility, formal accessibility conformance,
or production deployment readiness.

M03 is now in progress.

## 5. M03 — HTTP and Authentication

**Status:** In progress.

### 5.1. Objective and Dependencies

Establish the frontend and backend communication boundary and implement
the authentication lifecycle.

Dependencies:

- M01 — Technical Foundation.
- M02 — Visual Foundation and Navigation.
- Verified backend authentication and security contracts.

M01 and M02 are complete.

The principal backend HTTP and authentication contracts have been
inspected and manually exercised.

HTTP Client, Session Authentication and User Registration are
integrated. The four independent backend responsibilities are complete.
Protected Navigation is implemented and locally and operationally
validated against `backend-mvp-v0.1.4`.

Remaining responsibilities include Protected Navigation documentation
and protected integration, outstanding applicable CSRF and session
expiry validation boundaries, and initial automated browser E2E
infrastructure. The current frontend role and authentication guards
do not replace backend authorization.

### 5.2. Development Branches

| Branch                           | Responsibility                                                | Status                              |
| -------------------------------- | ------------------------------------------------------------- | ----------------------------------- |
| `feature/http-client`            | Shared HTTP infrastructure and local connectivity.            | Completed and integrated — PR #9    |
| `feature/session-authentication` | Session lifecycle, authentication interfaces, and CSRF.       | Completed and integrated — PR #10   |
| `feature/user-registration`      | Account registration.                                         | Completed and integrated — PR #11   |
| `feature/protected-navigation`   | Session-aware and role-aware navigation and protected routes. | In progress — documentation closure |
| `ci/e2e-foundation`              | Initial Playwright integration environment.                   | Planned                             |

The five planned frontend branches remain unchanged.

Independent backend responsibilities:

| Repository         | Branch                         | Responsibility                                                        | Status                                    |
| ------------------ | ------------------------------ | --------------------------------------------------------------------- | ----------------------------------------- |
| `WardAndre/metopa` | `fix/security-error-responses` | Preserve intended security HTTP statuses and consistent API errors.   | Integrated — PR #41, `backend-mvp-v0.1.1` |
| `WardAndre/metopa` | `fix/password-encoding`        | Preserve the full accepted password contract and legacy verification. | Integrated — PR #42, `backend-mvp-v0.1.2` |
| `WardAndre/metopa` | `fix/session-cookie-samesite`  | Configure and verify explicit session cookie SameSite policy.         | Integrated — PR #43, `backend-mvp-v0.1.3` |
| `WardAndre/metopa` | `feature/current-user-roles`   | Expose verified effective roles for protected navigation.             | Integrated — PR #44, `backend-mvp-v0.1.4` |

These backend responsibilities are not counted in the frontend branch
inventory.

#### Preferred Cross-Repository Implementation Sequence

```mermaid
flowchart TD
    M02["Completed M02"]
    HTTP["Frontend: HTTP Client — integrated"]
    Fix["Backend: security response correction — integrated"]
    Session["Frontend: Session Authentication — integrated"]
    Verify["Frontend: Registration contract verification"]
    Password["Backend: password encoding correction — integrated"]
    Registration["Frontend: User Registration — integrated"]
    Cookie["Backend: session cookie SameSite hardening — integrated"]
    VerifyRoles["Frontend: Route access and authorization contract verification"]
    Roles["Backend: current user roles — integrated"]
    Protected["Frontend: Protected Navigation — documentation closure"]
    E2E["Frontend: E2E foundation — planned"]
    M04["M04 - Public Discovery"]

    M02 --> HTTP
    HTTP --> Fix
    Fix --> Session
    Session --> Verify
    Verify --> Password
    Password --> Registration
    Registration --> Cookie
    Cookie --> VerifyRoles
    VerifyRoles --> Roles
    Roles --> Protected
    Protected --> E2E
    E2E --> M04
```

The diagram represents the preferred implementation sequence rather
than a declaration that every listed responsibility is a strict
technical dependency.

Registration contract verification was paused for the password encoding
correction and resumed against the resulting published reference.
Registration completed its protected integration before the independent
cookie hardening follow-up. Protected Navigation contract verification
subsequently paused for the current-user role extension and resumed
against the verified v0.1.4 reference.

### 5.3. Implementation Responsibilities

#### HTTP Client

**Branch:** `feature/http-client`.

**Status:** Completed and integrated on December 12, 2026.

| Reference                       | Value             |
| ------------------------------- | ----------------- |
| Base merge reference            | `a76394f`         |
| Latest validated code reference | `dd04184`         |
| Consolidated local validation   | December 11, 2026 |
| Backend integration reference   | `4bfc47e`         |
| Final documentation commit      | `d7c4cac`         |
| Pull request                    | #9                |
| Merge commit                    | `28a8fba`         |
| Protected integration           | Completed         |
| Post-merge validation           | Confirmed         |

##### Objective

Establish reusable shared Fetch-based infrastructure for communication
with the backend.

The implementation must remain independent of feature-specific business
operations, React rendering, shared UI components, routing, and
application session state.

##### Implementation History

| Increment | Responsibility                            | Commit            | Status    |
| --------: | ----------------------------------------- | ----------------- | --------- |
|         1 | HTTP Contracts and Development Proxy      | `1c317cf`         | Completed |
|         2 | Shared HTTP Request Infrastructure        | `b7dc226`         | Completed |
|         3 | Response Handling and Error Normalization | `f695011`         | Completed |
|         4 | Request Formats, Cancellation and CSRF    | `dd04184`         | Completed |
|         5 | Real Backend Connectivity                 | No source changes | Completed |
|         6 | Documentation Closure                     | `d7c4cac`         | Completed |

Versioned implementation history:

```text
1c317cf chore: configure development API proxy
b7dc226 feat: introduce shared HTTP request infrastructure
f695011 feat: implement HTTP response handling and error normalization
dd04184 feat: support HTTP request formats and cancellation
```

All four versioned implementation increments have been committed
and pushed.

The fifth increment required no permanent source code, dependency,
or configuration change.

No artificial Git commit was introduced for manual validation.

Its evidence was consolidated through the sixth increment.

##### Increment 1 — HTTP Contracts and Development Proxy

The increment established the Vite development API proxy and inspected
the principal backend HTTP and security contracts.

Implemented development forwarding:

```text
Browser
    -> Frontend development server: localhost:5173
    -> Vite /api proxy
    -> Spring Boot: localhost:8080
```

The `/api` prefix is preserved.

The existing test configuration remains unchanged.

The increment introduced no additional application dependency
or automated test.

All 94 previously established tests passed.

Actual real backend connectivity was subsequently validated during
Increment 5.

##### Increment 2 — Shared HTTP Request Infrastructure

The increment established:

- Native Fetch execution.
- Relative `/api/` path validation.
- Normalized request paths.
- Query parameter preservation.
- Default request options.
- Native header handling.
- Same-origin credentials.
- Explicit redirect rejection.
- Native HTTP response access.
- Transport failure classification.
- Initial cancellation behavior.

The shared infrastructure remained independent of React and feature
modules.

Ten focused automated HTTP tests were introduced.

The consolidated suite increased to 104 passing tests across
14 test files.

##### Increment 3 — Response Handling and Error Normalization

The increment introduced:

- JSON response interpretation.
- Empty response handling.
- Structured HTTP error representations.
- Problem Details normalization.
- Actual HTTP status preservation.
- Response-body reading failure handling.
- Unexpected successful response classification.
- Cancellation reason preservation during response processing.

The shared error representations are:

| Representation               | Responsibility                            |
| ---------------------------- | ----------------------------------------- |
| `HttpError`                  | Interpreted unsuccessful HTTP response.   |
| `HttpTransportError`         | Non-cancellation Fetch execution failure. |
| `HttpResponseError`          | Unexpected successful HTTP response.      |
| Original cancellation reason | Intentional request cancellation.         |

The increment introduced 27 additional tests.

The consolidated suite increased to 131 passing tests across
15 test files.

An asynchronous cancellation assertion and a subsequent test source
editing issue were identified and corrected.

The recorded corrections did not require weakening production HTTP
behavior.

Detailed correction evidence remains in
[Testing Strategy](./TESTING.md).

##### Increment 4 — Request Formats, Cancellation and CSRF

The increment established:

- Explicit JSON request serialization.
- Default JSON content type assignment.
- Preservation of explicit caller-provided content types.
- Native URLSearchParams body support.
- Native FormData body support.
- Request configuration validation.
- Additional request option forwarding.
- Dynamic CSRF header support.
- Additional native cancellation coverage.
- Additional response representation coverage.

Multipart boundaries remain a browser responsibility.

The shared HTTP client supports supplying CSRF headers but does not
independently retrieve, cache, persist, refresh, or invalidate tokens.

The increment introduced 15 additional tests.

The consolidated suite increased to 146 passing tests across
16 test files.

Both shared HTTP implementation files achieved 100% coverage across
all four reported V8 metrics.

##### Established Source Organization

```text
src/shared/api/
├── httpClient.ts
├── httpClient.test.ts
├── httpError.ts
├── httpError.test.ts
└── httpRequestOptions.test.ts
```

| File Category                   | Count |
| ------------------------------- | ----: |
| Production implementation files |     2 |
| Automated test files            |     3 |
| Total new source and test files |     5 |

The existing `vite.config.ts` was modified to establish the development
API proxy.

The shared client exposes:

| Function        | Responsibility                            |
| --------------- | ----------------------------------------- |
| `httpRequest()` | Native HTTP Response access.              |
| `httpJson<T>()` | Successful JSON response interpretation.  |
| `httpVoid()`    | Successful empty response interpretation. |

Feature-specific endpoint operations remain the responsibility of their
corresponding feature modules.

The generic JSON return type does not establish runtime schema validation
for feature-specific responses.

Detailed contracts remain in [API Integration](./API_INTEGRATION.md).

Detailed source and dependency boundaries remain in
[Frontend Architecture](./ARCHITECTURE.md).

##### Increment 5 — Real Backend Connectivity

Validation dates: December 10–11, 2026.

| Reference               | Value                                 |
| ----------------------- | ------------------------------------- |
| Frontend code reference | `dd04184`                             |
| Backend reference tag   | `backend-mvp-v0.1.0`                  |
| Backend code reference  | `4bfc47e`                             |
| Browser                 | Google Chrome                         |
| Integration tools       | curl and Chrome DevTools              |
| HTTP execution          | Actual shared client and native Fetch |

The local integration used:

| Service    | Address                 |
| ---------- | ----------------------- |
| Frontend   | `http://localhost:5173` |
| Backend    | `http://localhost:8080` |
| PostgreSQL | `localhost:5432`        |

The backend used its existing Spring Boot Docker Compose integration.

PostgreSQL startup, Flyway migration validation, HikariCP initialization,
JPA initialization, and application startup completed successfully.

All 18 existing Flyway migrations remained valid.

No new database migration was required.

The actual shared HTTP module was imported through the Vite development
server using Chrome DevTools.

No permanent diagnostic route, component preview, or additional
application entry point was required.

Confirmed integration scenarios:

| Scenario                                           | Recorded Result       |
| -------------------------------------------------- | --------------------- |
| Direct backend connectivity                        | Successful            |
| Vite development proxy connectivity                | Successful            |
| Public work collection retrieval                   | HTTP 200              |
| Public paginated JSON interpretation               | Successful            |
| Unauthenticated identity retrieval                 | HTTP 401              |
| CSRF token retrieval                               | Successful            |
| JSON registration request                          | Successful            |
| Invalid registration                               | HTTP 400              |
| Successful registration                            | HTTP 201              |
| Form-encoded authentication                        | Successful            |
| Invalid credentials with valid CSRF                | HTTP 401              |
| Authenticated identity retrieval                   | Successful            |
| HttpOnly session cookie inspection                 | Confirmed             |
| Reauthentication                                   | Successful            |
| CSRF retrieval after authentication                | Successful            |
| Authenticated logout                               | Successful            |
| Identity retrieval after logout                    | HTTP 401              |
| CSRF retrieval after logout                        | Successful            |
| Unexpected non-empty response through `httpVoid()` | `HttpResponseError`   |
| Cancellation before request execution              | Original `AbortError` |
| Cancellation after request initiation              | Original `AbortError` |
| Browser offline failure                            | `HttpTransportError`  |
| Backend unavailable through Vite                   | `HttpError` — 502     |
| Network recovery                                   | HTTP 200              |
| Backend restart and connectivity recovery          | HTTP 200              |

The public work collection returned the expected default paginated
representation.

The observed collection contained 20 entries on page zero, with
3,146 total elements and 158 total pages.

The total element and page counts reflect accumulated local database
contents rather than deterministic test fixtures or permanent contract
values.

A regular development account was created through the existing
backend registration endpoint.

This represents a local database change rather than a source code
or dependency change.

The validation also identified a backend security response inconsistency,
described below.

No permanent frontend source correction was required.

Both development servers were stopped after the integration.

The final backend Docker Compose status listed no running containers.

Persistent PostgreSQL volumes were not intentionally removed.

Both repositories remained clean and synchronized with their recorded
remote references before documentation changes.

##### Backend Security Response Finding

A login request without valid CSRF information returned HTTP 401
rather than the expected HTTP 403.

The behavior was reproduced both directly against the backend and
through the Vite proxy.

Temporary Spring Security DEBUG logging established the following
sequence:

```text
Securing POST /api/auth/login
Invalid CSRF token found
Responding with 403 status code
Securing GET /error
Set SecurityContextHolder to anonymous SecurityContext
```

The final response received by the anonymous client was HTTP 401.

The diagnostic evidence confirms an initial CSRF rejection followed
by processing of the internal error dispatch.

The behavior is consistent with authentication requirements affecting
that dispatch and replacing the original security response.

The investigated request remained rejected.

No CSRF bypass was identified in the investigated scenario.

The finding concerns preservation of the intended HTTP status and
the final error representation.

The frontend correctly preserved the actual response received.

No frontend status rewriting or workaround was introduced.

Independent backend correction:

```text
fix/security-error-responses
```

The correction was implemented after HTTP Client closure and before
permanent frontend session authentication. It was integrated through
backend PR #41 and published as `backend-mvp-v0.1.1` on December 15, 2026.

Detailed backend correction responsibilities remain in Section 14.5.

##### Consolidated Automated Validation

Validation date: December 11, 2026.

Validated code reference: `dd04184`.

Executed commands:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check
git status --short --branch
git --no-pager log --oneline -6
```

| Validation Responsibility                 | Result    |
| ----------------------------------------- | --------- |
| Formatting                                | Passed    |
| ESLint                                    | Passed    |
| TypeScript                                | Passed    |
| Automated tests                           | Passed    |
| Coverage generation                       | Passed    |
| Production build                          | Passed    |
| Git whitespace verification               | Passed    |
| Working tree before documentation updates | Clean     |
| Remote branch synchronization             | Confirmed |

| Metric                         |  Result |
| ------------------------------ | ------: |
| Test files passed              |      16 |
| Automated tests passed         |     146 |
| Failed tests                   |       0 |
| New shared HTTP tests          |      52 |
| Preserved previous tests       |      94 |
| Ordinary test duration         | 20.74 s |
| Coverage execution duration    | 25.41 s |
| Statement coverage             |  99.37% |
| Branch coverage                |  99.25% |
| Function coverage              |    100% |
| Line coverage                  |  99.37% |
| Transformed production modules |     106 |
| Production build duration      |  523 ms |

Shared HTTP test distribution:

| Test File                    | Tests |
| ---------------------------- | ----: |
| `httpClient.test.ts`         |    29 |
| `httpError.test.ts`          |     8 |
| `httpRequestOptions.test.ts` |    15 |
| Total                        |    52 |

Both shared HTTP implementation files achieved 100% coverage across
all four reported metrics.

All six initial shared UI component implementations retained their
complete reported coverage.

##### Automated Validation Evolution

| Increment                                 | Test Files | Passing Tests |
| ----------------------------------------- | ---------: | ------------: |
| Shared UI baseline                        |         13 |            94 |
| HTTP Contracts and Development Proxy      |         13 |            94 |
| Shared HTTP Request Infrastructure        |         14 |           104 |
| Response Handling and Error Normalization |         15 |           131 |
| Request Formats, Cancellation and CSRF    |         16 |           146 |
| Real Backend Connectivity                 |         16 |           146 |
| Consolidated HTTP Client validation       |         16 |           146 |

The automated suite increased by 52 tests relative to the completed
M02 baseline.

Detailed coverage evolution, correction history, and execution evidence
remain in [Testing Strategy](./TESTING.md).

##### Infrastructure Preservation

The HTTP Client implementation preserves:

- Three direct production dependencies.
- Twenty-one direct development dependencies.
- Existing dependency versions.
- Package manifest and lockfile.
- Existing Node.js and npm baseline.
- Thirty-three shared design tokens.
- Six initial shared UI components.
- Application composition and routing.
- All thirteen planned MVP URL patterns.
- Existing formatting and linting configuration.
- Existing TypeScript configuration.
- Existing Vitest test configuration.
- Shared test initialization.
- Existing coverage configuration.
- Established npm validation commands.
- GitHub Actions workflow.
- Repository protection requirements.

The existing Vite configuration was intentionally modified to establish
the development API proxy.

No additional HTTP library, interceptor framework, global HTTP
provider, or permanent diagnostic infrastructure was introduced.

##### Production Build Boundary

The production build reported:

| Artifact   |      Size |     Gzip |
| ---------- | --------: | -------: |
| HTML       |   0.39 kB |  0.26 kB |
| CSS        |   5.82 kB |  1.48 kB |
| JavaScript | 263.75 kB | 83.47 kB |

Reported asset sizes, filenames, and transformed module counts remain
unchanged relative to the Shared UI baseline.

At the HTTP Client baseline, the shared HTTP client and initial shared
UI components were not yet consumed by permanent functional application
screens.

The later Session Authentication branch introduced functional consumers.
Its combined production bundle measurements are recorded in the
corresponding branch section and [Technology Stack](./TECH_STACK.md).

The unchanged bundle does not establish zero future runtime or bundle
cost.

##### Current Limitations

The initial HTTP Client implementation does not independently
establish:

- Permanent frontend authentication forms.
- Shared authenticated session state.
- Permanent CSRF token lifecycle orchestration.
- Feature-specific API operation modules.
- Protected navigation.
- Administrative authorization representation.
- Complete runtime response schema validation.
- Complete integration of all documented backend operations.
- Duplicate registration conflict handling.
- Explicit obsolete CSRF token rejection.
- Complete logout-without-CSRF validation.
- Immediate cookie removal behavior after logout.
- Exact server-side session timeout.
- Actual multipart upload transmission.
- Complete binary content retrieval.
- Automated browser-based E2E testing.
- Complete cross-browser HTTP behavior.
- Production deployment readiness.

At the historical HTTP Client validation reference, the identified
backend security response inconsistency remained unresolved. It was
subsequently corrected in `backend-mvp-v0.1.1`.

Session Authentication subsequently implemented the session-specific
responsibilities listed above. User Registration implements functional
registration and duplicate-account feedback. These historical HTTP
Client limitations do not establish authorization, E2E, or production
validation responsibilities as completed.

A previously authenticated browser context subsequently returned
HTTP 401 during manual integration.

Reauthentication succeeded.

The exact cause of the lost authenticated access was not independently
established.

The observation does not establish a measured session timeout.

The current local database is not an isolated or deterministic E2E
environment.

Future automated browser integration must establish controlled accounts,
isolated database resources, and isolated backend file storage.

##### Increment 6 — Documentation Closure

The sixth increment updated the following six documents:

| Document                  | Responsibility                                                                           |
| ------------------------- | ---------------------------------------------------------------------------------------- |
| `docs/API_INTEGRATION.md` | Implemented HTTP contracts, verified backend behavior, and integration findings.         |
| `docs/ARCHITECTURE.md`    | Shared HTTP organization, dependency boundaries, and future session integration.         |
| `docs/TESTING.md`         | Automated tests, coverage, real integration evidence, and regression responsibilities.   |
| `docs/TECH_STACK.md`      | Native browser capabilities, development proxy, dependencies, and technical baselines.   |
| `docs/ROADMAP.md`         | M02 closure, M03 progress, HTTP increments, and independent backend correction.          |
| `README.md`               | Current status, implemented capabilities, validation overview, and development guidance. |

The approved functional requirements, user journeys, screen mapping,
and visual design specifications remain unchanged.

No update to the following documents is required solely because
of the HTTP Client implementation:

- `docs/REQUIREMENTS.md`.
- `docs/USER_JOURNEYS.md`.
- `docs/SCREEN_MAPPING.md`.
- `docs/DESIGN_SYSTEM.md`.

The documentation increment must preserve the distinction between
implemented infrastructure and future functional features.

The final documentation commit was:

```text
d7c4cac docs: document HTTP client and backend integration validation
```

The documentation, protected pull request integration, and post-merge
validation were completed on December 12, 2026.

##### HTTP Client Completion Criteria

Completed implementation and local validation responsibilities:

- [x] Relevant backend HTTP and security contracts inspected.
- [x] Vite development API proxy implemented.
- [x] Relative API path handling implemented.
- [x] Shared request infrastructure implemented.
- [x] Native HTTP Response access implemented.
- [x] JSON response interpretation implemented.
- [x] Empty response interpretation implemented.
- [x] HTTP error normalization implemented.
- [x] Problem Details normalization implemented.
- [x] Transport failure classification implemented.
- [x] Unexpected response handling implemented.
- [x] JSON request serialization implemented.
- [x] Native form-encoded body support implemented.
- [x] Native multipart body preservation implemented and tested.
- [x] Dynamic CSRF header support implemented.
- [x] Native request cancellation implemented.
- [x] Original cancellation reason preservation validated.
- [x] Three shared HTTP test files implemented.
- [x] All 52 shared HTTP tests passing.
- [x] All 94 previous tests preserved.
- [x] All 146 consolidated tests passing.
- [x] Complete reported shared HTTP coverage established.
- [x] Consolidated local formatting, linting, and TypeScript checks passed.
- [x] Production build passed.
- [x] Actual backend and proxy connectivity validated.
- [x] Actual public paginated JSON retrieval validated.
- [x] Actual JSON registration request validated.
- [x] Actual form-encoded authentication validated.
- [x] Principal CSRF retrieval and transmission transitions validated.
- [x] Actual authenticated identity retrieval validated.
- [x] Actual logout and loss of authenticated access validated.
- [x] Real browser cancellation validated.
- [x] Browser transport failure and recovery validated.
- [x] Backend unavailability and recovery validated.
- [x] Backend security response inconsistency diagnosed.
- [x] Actual backend HTTP response status preserved.
- [x] Backend MVP reference preserved.
- [x] Temporary security logging ended with process shutdown.
- [x] Development servers stopped.
- [x] Final consolidated code validation passed.
- [x] Four implementation commits pushed.
- [x] Existing dependency and CI baseline preserved.

Completed documentation and integration responsibilities:

- [x] All six affected documentation files updated.
- [x] Cross-document consistency reviewed.
- [x] Known validation limitations consolidated.
- [x] Final documentation formatting passed.
- [x] Applicable consolidated validation completed.
- [x] Final Git whitespace and diff review passed.
- [x] Documentation increment committed and pushed.
- [x] Pull request created and reviewed.
- [x] Required Frontend Validation satisfied.
- [x] Protected integration requirements satisfied.
- [x] Development branch merged into `main`.
- [x] Local main branch synchronized.
- [x] Post-merge CI execution reviewed.

The independent backend security correction is not part of the
frontend HTTP Client implementation scope.

The diagnosed finding does not require introducing a frontend
workaround before branch closure.

##### Expected Branch Outcome (Achieved)

The integrated frontend provides reusable, validated HTTP
infrastructure for permanent authentication and subsequent
backend-dependent features.

The shared client remains independent of presentation, navigation,
feature-specific business rules, and session lifecycle coordination.

#### Session Authentication

**Branch:** `feature/session-authentication`.

**Status:** Completed and integrated — frontend PR #10, merge `492103f`.

| Reference                       | Value                            |
| ------------------------------- | -------------------------------- |
| Base merge reference            | `28a8fba`                        |
| Latest validated code reference | `078cd5e`                        |
| Backend integration reference   | `backend-mvp-v0.1.1` — `2c9134e` |
| Branch creation                 | December 18, 2026                |
| Consolidated local validation   | December 20, 2026                |
| Implementation commits          | 9, committed and pushed          |
| Documentation commit            | `c9dd16c`                        |
| Pull request                    | #10                              |
| Protected integration           | Completed — `492103f`            |
| Required and post-merge CI      | Passed                           |

##### Objective and Dependencies

Implement the existing backend HTTP session model in the permanent
frontend application, reusing the shared HTTP infrastructure and
applicable shared UI components.

The preferred prerequisites were satisfied:

- Completed and integrated HTTP Client branch.
- Reviewed and validated backend security response correction.
- Verified authentication and identity contracts.

The frontend must retain the existing security model and distinguish
a confirmed unauthenticated session from an inability to verify
identity. The transport layer remains independent of React providers,
navigation, and feature-specific session decisions.

##### Implementation History

| Increment | Responsibility                                       | Commit    | Status    |
| --------: | ---------------------------------------------------- | --------- | --------- |
|         1 | Shared CSRF request infrastructure                   | `d1fae85` | Completed |
|         2 | Session authentication API                           | `c6d650a` | Completed |
|         3 | Authentication initialization at application startup | `2d11a84` | Completed |
|         4 | Login and logout provider operations                 | `f22d01f` | Completed |
|         5 | Functional login page                                | `95327df` | Completed |
|         6 | Layout authentication controls                       | `eae508b` | Completed |
|         7 | Explicit session revalidation                        | `93d5584` | Completed |
|         8 | Session recovery in the user interface               | `a400c97` | Completed |
|         9 | Visibility-based session revalidation                | `078cd5e` | Completed |

Versioned implementation history:

```text
d1fae85 feat: introduce shared CSRF request infrastructure
c6d650a feat: implement session authentication API
2d11a84 feat: initialize authentication state at application startup
f22d01f feat: manage login and logout operations in authentication provider
95327df feat: implement session login page
eae508b feat: integrate authentication controls into application layouts
93d5584 feat: support authentication session revalidation
a400c97 feat: integrate authentication session recovery into user interface
078cd5e feat: revalidate authenticated sessions on tab visibility changes
```

The nine implementation commits were pushed incrementally. Real
integration and consolidated code validation followed without requiring
an additional versioned implementation change. Their evidence is
recorded in the documentation increment.

##### Increment 1 — Shared CSRF Request Infrastructure

The shared helper retrieves the backend-provided CSRF token and header
name, validates the response and native header construction, and returns
native Headers to the corresponding consumer.

The implementation retrieves fresh data before each session mutation
and forwards cancellation. It introduces no global token cache,
browser storage persistence, hard-coded CSRF header name, or automatic
retry.

The increment added 17 automated tests. Requests with malformed token
metadata are rejected; HTTP, transport, and cancellation failures remain
distinguishable.

##### Increment 2 — Session Authentication API

The feature-owned API implements the established endpoint contracts:

| Operation                              | Endpoint                |
| -------------------------------------- | ----------------------- |
| Obtain CSRF metadata                   | `GET /api/auth/csrf`    |
| Submit native form-encoded credentials | `POST /api/auth/login`  |
| Retrieve authenticated identity        | `GET /api/auth/me`      |
| Terminate the session                  | `POST /api/auth/logout` |

Identity and token retrieval request fresh responses using
`cache: 'no-store'`. Login uses native URLSearchParams and logout uses
the expected empty-body operation. Each mutation obtains a fresh CSRF
header before execution. A failed or cancelled CSRF request prevents
the corresponding mutation from being sent.

The username in the identity response is validated at runtime. The
feature API propagates actual HTTP errors without independently
interpreting application authentication state.

Twenty automated tests validate the API operation contracts.

##### Increments 3 and 4 — Session State and Authentication Operations

The application-level AuthProvider introduces explicit state and
operation models:

| Session State   | Meaning                                                            |
| --------------- | ------------------------------------------------------------------ |
| Checking        | Initial authenticated identity is being determined.                |
| Authenticated   | The backend returned a valid current identity.                     |
| Unauthenticated | The backend confirmed that no authenticated identity is available. |
| Error           | Identity could not be determined reliably.                         |

| Operation   | Responsibility                                             |
| ----------- | ---------------------------------------------------------- |
| Idle        | No session operation is in progress.                       |
| Logging in  | CSRF-protected login and subsequent identity confirmation. |
| Logging out | CSRF-protected session termination.                        |
| Refreshing  | Explicit or visibility-triggered identity revalidation.    |

The provider initializes identity at application startup. An
authoritative HTTP 401 from identity retrieval establishes an
unauthenticated state; HTTP 403, unexpected server responses, malformed
identity responses, and transport failures preserve an indeterminate
error state rather than being treated as confirmed logout.

Login establishes authenticated state only after successful identity
confirmation. Logout success clears the authenticated identity;
a forbidden logout preserves the previously confirmed session and
unexpected outcomes require reconciliation.

Operations are serialized using an active operation reference.
Native cancellation and obsolete-operation protection prevent stale
initialization or operation outcomes from overwriting current state.
React Strict Mode cleanup is explicitly tested.

The provider is composed inside ThemeProvider and outside BrowserRouter,
preserving shared session state across ordinary route changes. Theme
preferences remain independent of authentication. The browser and backend
manage the session cookie; authentication credentials and CSRF tokens
are not persisted in browser storage.

##### Increments 5 and 6 — Functional Authentication Interfaces

The login placeholder is replaced by a functional LoginPage using
the existing shared Input and Button controls, native form behavior,
appropriate autocomplete values, presence validation, contextual
feedback, and operation-dependent disabling.

The login page transitions to the home page after confirmed identity.
Credential submissions do not establish authentication without the
backend identity response.

AuthControls integrates identity display, login navigation, logout,
and contextual status and error presentation into MainLayout and
ManagementLayout. Main navigation permits registration navigation;
Management navigation does not introduce that additional link.
The Reader layout remains independent.

The application composition and route presentation are intentionally
extended, but the existing thirteen route patterns and three layouts
are preserved. No protected navigation or registration implementation
is introduced by this branch.

##### Increments 7, 8 and 9 — Revalidation and Recovery

AuthProvider exposes explicit session revalidation through
`refreshSession()`, available when the provider is idle and the
session is authenticated, unauthenticated, or indeterminate.

Revalidation preserves the previous state while pending, recognizes
confirmed identity, clears the session on an authoritative identity
HTTP 401, and records uncertain failures as an error state.

LoginPage and AuthControls expose contextual recovery for indeterminate
sessions through revalidation rather than unconditional mutation
retries. Duplicate session recovery presentation on the login page
is avoided.

The Page Visibility API is used to revalidate an idle authenticated
session when its document becomes visible. Automatic revalidation is
not initiated in the checking, unauthenticated, or error state, or
during another active authentication operation.

Visibility-based reconciliation does not require polling, continuous
background requests, cross-tab broadcast messaging, or persistence of
an authentication flag in browser storage. A tab that remains visible
does not independently guarantee immediate detection of a session
change elsewhere.

The corresponding listener lifecycle and cleanup are automated test
responsibilities.

##### Established Source Organization

| Module                                          | Responsibility                                            |
| ----------------------------------------------- | --------------------------------------------------------- |
| `src/shared/api/csrf.ts`                        | Shared CSRF retrieval and header validation.              |
| `src/features/auth/api/authApi.ts`              | Authentication API contracts.                             |
| `src/features/auth/authContext.ts`              | Typed state, operations, context, and consumer hook.      |
| `src/app/providers/AuthProvider.tsx`            | Application-level lifecycle orchestration.                |
| `src/features/auth/pages/LoginPage.tsx`         | Login and contextual recovery.                            |
| `src/features/auth/components/AuthControls.tsx` | Session-aware layout controls.                            |
| `src/test/AuthContextFixture.tsx`               | Controlled authentication context for presentation tests. |

The page and controls have colocated CSS Modules and tests. Provider
tests cover initialization, operations, explicit refresh, and
visibility-triggered revalidation.

The shared HTTP client and its error normalization remain unchanged.
No global interceptor, HTTP provider, additional state library, or
token persistence layer is introduced.

Detailed source boundaries and HTTP behavior remain in
[Frontend Architecture](./ARCHITECTURE.md) and
[API Integration](./API_INTEGRATION.md).

##### Real Backend and Browser Integration

Validation was performed on December 18–20, 2026, using backend commit
`2c9134e`, verified against the published `backend-mvp-v0.1.1` tag.

The backend was packaged using `./mvnw clean package -DskipTests`
and executed through its actual JAR with the existing PostgreSQL
container, the `metopa_test` database, temporary backend storage, and
loopback binding. This packaging execution did not rerun the previously
validated 504-test backend suite.

The frontend used its existing Vite development proxy, with
`http://127.0.0.1:5173` as the consistent browser origin and the backend
listening on `127.0.0.1:8080`.

A dedicated local test account was created through the backend API.
This represents local database data and does not introduce a
frontend registration implementation or deterministic E2E fixture.

| Scenario                                              | Confirmed Result                                                        |
| ----------------------------------------------------- | ----------------------------------------------------------------------- |
| Frontend root and proxied CSRF endpoint               | HTTP 200                                                                |
| Anonymous proxied identity                            | HTTP 401                                                                |
| Login with valid credentials and current CSRF         | HTTP 200, followed by identity HTTP 200                                 |
| Invalid credentials                                   | HTTP 401                                                                |
| Reload of authenticated application                   | Session recognized through identity retrieval                           |
| Confirmed login                                       | Authenticated identity and logout control displayed                     |
| Logout                                                | Authenticated access removed; subsequent identity HTTP 401              |
| Two tabs sharing the same browser session             | Logout in one tab detected when the other became visible                |
| Backend unavailable during authenticated revalidation | Indeterminate session and contextual recovery                           |
| Backend restoration and explicit retry                | Identity reconciled without full page reload; subsequent login possible |
| Dedicated observation for periodic identity requests  | No periodic polling observed                                            |

The initial HTTP Client outage returned an actual HTTP 502 through
the development proxy; the exact intermediary status of the later
Session Authentication recovery exercise was not separately recorded.

The two-tab validation used tabs sharing the same browser session
and origin. It establishes visibility-triggered reconciliation, not
instantaneous cross-tab synchronization or a measured idle timeout.

The actual application interfaces were used rather than temporary
diagnostic components or a separate HTTP implementation. No
additional versioned frontend or backend change was required.

Detailed manual scenarios, limitations, and environment procedures
remain in [Testing Strategy](./TESTING.md) and
[API Integration](./API_INTEGRATION.md).

##### Consolidated Automated Validation

Validation date: December 20, 2026.

Validated code reference: `078cd5e`.

During implementation, focused new and affected tests, TypeScript
validation, targeted ESLint checks, and Git diff review were used
instead of rerunning the complete suite for every increment.

The final consolidated functional validation included:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check main...HEAD
git --no-pager diff --stat main...HEAD
git status --short --branch
```

| Validation Responsibility                 | Result    |
| ----------------------------------------- | --------- |
| Formatting, ESLint, and TypeScript        | Passed    |
| Ordinary automated test execution         | Passed    |
| Coverage-enabled automated test execution | Passed    |
| Production build                          | Passed    |
| Git whitespace verification               | Passed    |
| Working tree before documentation updates | Clean     |
| Remote code branch synchronization        | Confirmed |

| Metric                         | HTTP Client Baseline | Session Authentication |
| ------------------------------ | -------------------: | ---------------------: |
| Test files passed              |                   16 |                     24 |
| Automated tests passed         |                  146 |                    267 |
| Failed tests                   |                    0 |                      0 |
| Statement coverage             |               99.37% |                 98.20% |
| Branch coverage                |               99.25% |                 97.15% |
| Function coverage              |                 100% |                   100% |
| Line coverage                  |               99.37% |                 98.19% |
| Ordinary test duration         |              20.74 s |                28.68 s |
| Coverage execution duration    |              25.41 s |                29.90 s |
| Transformed production modules |                  106 |                    122 |
| Production build duration      |               523 ms |                 813 ms |

New authentication-related test inventory:

| Test File                          | Tests |
| ---------------------------------- | ----: |
| `csrf.test.ts`                     |    17 |
| `authApi.test.ts`                  |    20 |
| `AuthProvider.test.tsx`            |    12 |
| `AuthProvider.operations.test.tsx` |    17 |
| `AuthProvider.refresh.test.tsx`    |    12 |
| `AuthProvider.visibility.test.tsx` |    13 |
| `LoginPage.test.tsx`               |    13 |
| `AuthControls.test.tsx`            |    11 |
| Total                              |   115 |

Six additional tests were introduced in existing App, AppRouter,
MainLayout, and ManagementLayout test files. The total increase over
the integrated HTTP Client baseline is 121 tests and eight files.

Shared API infrastructure, authentication API and context, and the
six existing shared UI components retain 100% reported coverage
across all four V8 metrics.

Remaining uncovered defensive guards in AuthProvider, AuthControls,
and LoginPage, together with established application entry point and
Management Layout findings, were reviewed. No artificial tests were
required solely to increase a percentage.

The reported durations are local observations rather than controlled
performance benchmarks. Test environment, isolation, worker pool, and
coverage configuration remain unchanged.

##### Infrastructure Preservation and Production Build

The branch preserves:

- Three direct production and twenty-one direct development dependencies.
- Existing dependency versions, package manifest, and lockfile.
- Node.js and npm runtime baseline.
- Existing Vite API proxy and shared HTTP transport.
- Thirty-three shared design tokens and six general-purpose shared UI components.
- Existing route pattern inventory and three application layouts.
- Formatting, linting, TypeScript, Vitest, and coverage configuration.
- Established npm scripts, CI workflow, and repository protection.
- Independent frontend and backend repositories and release histories.

Application provider composition, login route presentation, and
authentication controls in existing layouts were intentionally modified.

Production build measurements:

| Artifact   | HTTP Client Size | HTTP Client Gzip | Session Authentication Size | Session Authentication Gzip |
| ---------- | ---------------: | ---------------: | --------------------------: | --------------------------: |
| HTML       |          0.39 kB |          0.26 kB |                     0.39 kB |                     0.26 kB |
| CSS        |          5.82 kB |          1.48 kB |                     9.40 kB |                     1.97 kB |
| JavaScript |        263.75 kB |         83.47 kB |                   275.95 kB |                    87.05 kB |

The branch now consumes previously unconsumed shared HTTP and
applicable shared UI infrastructure in the permanent production
application tree. The increase of 16 transformed modules, 3.58 kB
gzip JavaScript, and 0.49 kB gzip CSS reflects the combined functional
integration, rather than the isolated cost of an individual module.

Before documentation changes, `main...HEAD` contained 25 changed
files, 3,389 insertions, and 44 deletions.

##### Limitations at the Session Authentication Baseline

The implementation does not independently establish:

- Functional account registration.
- Duplicate registration conflict presentation.
- Protected route enforcement or safe return destination handling.
- Administrative role or authority representation.
- Cross-feature private resource cache or state invalidation policies.
- Complete CSRF token invalidation or logout-without-CSRF browser validation.
- Exact server-side session expiration timing.
- Immediate cookie removal or instantaneous synchronization between tabs.
- Continuous background session polling.
- Complete browser and accessibility compatibility.
- Automated browser-based E2E infrastructure.
- Production deployment readiness.

At the Session Authentication baseline, public and placeholder routes
remained accessible according to their existing presentation behavior. Backend authorization remains
authoritative; client-side visibility and authentication controls
do not independently enforce backend permissions.

User Registration subsequently implemented functional registration and
duplicate-account feedback. Protected Navigation then implemented route
access and return behavior. Reproducible browser E2E testing remains
a subsequent development responsibility.

##### Documentation Closure

The documentation increment updates:

| Document                  | Responsibility                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------- |
| `docs/API_INTEGRATION.md` | Corrected backend reference, implemented auth and CSRF contracts, operational evidence and limits. |
| `docs/ARCHITECTURE.md`    | Provider, feature API, context, lifecycle and interface boundaries.                                |
| `docs/TESTING.md`         | Test inventory, coverage, real browser evidence and regression limits.                             |
| `docs/TECH_STACK.md`      | Preserved dependencies, native session capabilities, and build evolution.                          |
| `docs/ROADMAP.md`         | Completed branch increments, backend correction, progress and remaining M03 work.                  |
| `README.md`               | Current capabilities, integration baseline, validation, and development guidance.                  |

The approved requirements, user journeys, screen mapping, and visual
design scope remain unchanged. Documentation commit `c9dd16c` recorded
the implemented behavior and locally validated evidence. Required checks, protected integration,
local main synchronization, and post-merge CI were subsequently confirmed.

##### Session Authentication Completion Criteria

Completed implementation and local validation responsibilities:

- [x] HTTP Client integrated and corrected backend reference verified.
- [x] Shared fresh CSRF retrieval and runtime validation implemented.
- [x] Authentication API operations implemented and tested.
- [x] Session initialization and explicit state model implemented.
- [x] Login confirms backend identity before establishing session state.
- [x] CSRF-protected logout implemented.
- [x] HTTP 401 distinguished from forbidden or indeterminate identity failures.
- [x] Session operations serialized and stale outcomes prevented.
- [x] Native cancellation and Strict Mode cleanup validated.
- [x] Functional LoginPage and layout AuthControls implemented.
- [x] Explicit session revalidation and contextual recovery implemented.
- [x] Visibility-based authenticated-session revalidation and cleanup implemented.
- [x] No periodic session polling introduced.
- [x] Theme preference remains independent of session state.
- [x] Dependency, transport, configuration, and CI baseline preserved.
- [x] Nine implementation commits pushed.
- [x] Actual backend JAR and frontend proxy connectivity confirmed.
- [x] Real login, identity, session persistence, and logout validated.
- [x] Shared-session two-tab logout and visibility revalidation validated.
- [x] Backend unavailability and explicit session recovery validated.
- [x] All 267 automated tests across 24 files passing.
- [x] Consolidated coverage generation and production build passed.
- [x] Validated code branch synchronized and clean before documentation updates.

Completed documentation and integration responsibilities:

- [x] All six affected documentation files updated.
- [x] Cross-document consistency and known limitations reviewed.
- [x] Final formatting and applicable Git diff verification passed.
- [x] Applicable final local validation confirmed.
- [x] Documentation increment committed and pushed.
- [x] Pull request created and reviewed.
- [x] Required Frontend Validation satisfied.
- [x] Protected integration requirements satisfied.
- [x] Development branch merged into `main`.
- [x] Local main branch synchronized.
- [x] Post-merge CI execution reviewed.

##### Expected Branch Outcome (Achieved)

The integrated frontend provides permanent session
authentication and contextual session reconciliation through the
existing backend session model, shared HTTP infrastructure, and
application-level React context.

User Registration reuses this authenticated identity model, and Protected
Navigation can continue to reuse it without replacing the
transport layer, introducing token-based authentication, or weakening
backend authorization.

The branch does not independently complete M03.

#### Registration

**Branch:** `feature/user-registration`.

**Status:** Completed and integrated through frontend PR #11.

| Reference                                    | Value                            |
| -------------------------------------------- | -------------------------------- |
| Base merge reference                         | `492103f`                        |
| Latest validated code reference              | `f9941f8`                        |
| Backend integration reference                | `backend-mvp-v0.1.2` — `61c312a` |
| Consolidated local validation                | December 24, 2026                |
| Implementation commits                       | 4, committed and pushed          |
| Documentation commit                         | `c52790f`                        |
| Pull request and protected integration       | #11 — `04a9398`                  |
| Post-merge CI and local main synchronization | Passed and confirmed             |

##### Objective and Dependencies

Implement functional public registration in the existing authentication
feature, reusing shared HTTP and CSRF infrastructure, accessible form
controls, and the established session state model.

Registration does not require a prior authenticated session, but it
requires valid CSRF information and the associated browser-managed
session cookie. A created account does not establish an authenticated
session. No reader, creator, or administrative role selection is required.

##### Implementation History

| Increment | Responsibility                                                   | Commit                    | Status    |
| --------- | ---------------------------------------------------------------- | ------------------------- | --------- |
| 1         | Registration contract verification and backend correction        | Backend PR #42            | Completed |
| 2         | Registration API                                                 | `cff3bcb`                 | Completed |
| 3         | Pure registration form validation                                | `812667c`                 | Completed |
| 4         | Functional registration page                                     | `5a48398`                 | Completed |
| 5         | Registration routing and login navigation                        | `f9941f8`                 | Completed |
| 6         | Real browser and backend integration and consolidated validation | No additional code commit | Completed |
| 7         | Documentation and protected integration                          | `c52790f`; PR #11         | Completed |

Versioned implementation history:

```text
cff3bcb feat: implement account registration API
812667c feat: implement registration form validation
5a48398 feat: implement user registration page
f9941f8 feat: integrate registration routing and login navigation
```

##### Increment 1 — Registration Contract Verification

Verification against the published backend reference inspected
`CreateUserCommand`, controller and response DTOs, the exception handler,
and existing tests. The password policy permits 12–128 UTF-16 code
units without transformation. The existing BCrypt encoder rejected
passwords exceeding 72 UTF-8 bytes, as reproduced through a controlled
JShell evaluation using the backend dependency classpath.

Rather than narrowing the public frontend contract, implementation was
paused for an independent backend correction. Backend PR #42 was
integrated on December 22, 2026, and the resulting
`backend-mvp-v0.1.2` tag was published.

Argon2id is now the default encoder for new passwords, with verification
of existing BCrypt credentials retained. The public request, response,
and validation contract is unchanged. No password data migration or
frontend hashing requirement was introduced. Section 14.6 records
the correction and validation evidence.

The branch resumed against `backend-mvp-v0.1.2`, with the backend
main reference and tag verified at the same commit.

##### Increment 2 — Registration API

The feature-owned `registrationApi.ts` implements `registerUser` over
the shared HTTP client. It retrieves fresh backend-defined CSRF headers
before POST `/api/users`, sends JSON containing exactly `username`,
`email`, `displayName`, and `password`, and validates the returned
account UUID shape.

The client preserves raw field values for the backend's normalization
rules. The password is not trimmed, lowercased, normalized, truncated,
hashed, or persisted. The endpoint returns HTTP 201 with an `id`;
the shared JSON client validates successful HTTP and JSON responses
and the registration API validates the UUID rather than imposing an
additional strict-201 guard.

HTTP 400, 403, 409, unexpected HTTP failures, transport failures,
invalid response representations, and cancellation remain distinguishable.
No mutation is sent when CSRF retrieval fails. No automatic retry is
introduced.

Thirty focused tests verify the contract, request fields, password
preservation, response validation, failure propagation, fresh CSRF,
and cancellation.

##### Increment 3 — Registration Form Validation

The pure `registrationValidation.ts` module validates required fields
and length after applicable identification normalization:

| Field                 | Frontend responsibility                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------ |
| Username              | Required, 3–50 UTF-16 code units after applicable trim and lowercase.                      |
| Email                 | Required, basic email structure and maximum 254 code units after applicable normalization. |
| Display name          | Required, maximum 100 code units after applicable trim.                                    |
| Password              | Nonblank, 12–128 UTF-16 code units, exact value preserved.                                 |
| Password confirmation | Required, exact equality with password; frontend only.                                     |

The validation follows the inspected backend contract, approximating
Java normalization and blank checks and providing basic email
validation. It does not claim exhaustive parity with Jakarta validation
or every Unicode case mapping. The backend remains authoritative.

No BCrypt byte limit, artificial complexity requirement, or truncating
input restriction is introduced. Supplementary Unicode characters
are counted as UTF-16 code units, not code points, graphemes, or
UTF-8 bytes. Confirmation compares the exact original values and is
never sent to the backend.

Forty-eight focused tests cover required fields, normalization and
length boundaries, multibyte and supplementary Unicode, whitespace,
exact confirmation, and preservation of form data.

##### Increment 4 — Functional Registration Page

`RegistrationPage.tsx` composes the shared Input, Button, and ErrorState
components with a colocated CSS Module. The page respects the existing
authentication state:

- Checking: show session verification feedback.
- Authenticated: redirect to the home page.
- Indeterminate: expose contextual session recovery.
- Unauthenticated: render the registration form.

The page associates field errors with controls, focuses the first invalid
field, and prevents duplicate submission while a request is pending.
A local operation controller coordinates cancellation, pending state,
and obsolete completion; page unmount aborts the pending request.
Registration does not extend the AuthProvider operation model.

Both password fields are cleared on a valid submission. Identification
fields remain available for correction after a failed attempt.
Expected 400, 403, and generic 409 responses receive contextual feedback.
Unexpected or ambiguous failures do not claim that account creation
definitely failed; the user is guided to verify access before making
an explicit subsequent registration attempt. There is no automatic
mutation replay, and abort does not guarantee server-side rollback.

Twenty-six page tests verify session boundaries, form accessibility
and validation, exact password transmission, submission coordination,
success, contextual failure handling, explicit retry, and cancellation.

##### Increment 5 — Registration Routing and Login Navigation

The existing `/register` route now renders the functional page. The
route pattern inventory remains unchanged. Existing authentication
controls and the two account-access pages provide contextual navigation.

Successful registration replaces the current route with `/login`, using
a minimal success flag in navigation state for the confirmation message
"Conta criada com sucesso. Entre para continuar." No password, account
identifier, or credential payload is included in navigation state.
Ordinary navigation does not imply account creation.

The application remains unauthenticated until explicit login and
authoritative identity confirmation. The header avoids duplicating
session recovery already presented by the login or registration page.
Eight router tests and two authentication-controls tests were added;
existing layout and application integration regressions passed.

##### Implementation Boundaries

| Source                                                   | Responsibility                                                 |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| `src/features/auth/api/registrationApi.ts`               | Feature-owned HTTP registration and response validation.       |
| `src/features/auth/validation/registrationValidation.ts` | Pure form validation.                                          |
| `src/features/auth/pages/RegistrationPage.tsx`           | Form, local submission coordination, feedback, and navigation. |
| `src/features/auth/pages/RegistrationPage.module.css`    | Colocated presentation styles.                                 |
| `src/features/auth/pages/LoginPage.tsx`                  | Contextual registration confirmation and navigation.           |
| `src/features/auth/components/AuthControls.tsx`          | Account-access navigation and contextual recovery.             |
| `src/app/router/AppRouter.tsx`                           | Existing registration route connected to the page.             |

The three new implementation modules have colocated tests. The
shared HTTP client, CSRF helper, and AuthProvider remain unchanged.
No new frontend dependency, route pattern, layout, or primary feature
boundary is introduced.

##### Increment 6 — Real Backend and Browser Integration

The actual frontend and executable backend JAR were exercised on
December 23–24, 2026, against `backend-mvp-v0.1.2`. The local
PostgreSQL container, existing `metopa_test` database, temporary file
storage, loopback listeners, and the existing Vite API proxy were used.
The frontend root and CSRF endpoint returned HTTP 200; anonymous
identity returned HTTP 401.

| Scenario                                   | Confirmed result                                                                                                              |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Conventional registration                  | Fresh CSRF HTTP 200, POST HTTP 201, login confirmation; no automatic authentication.                                          |
| Explicit login and logout                  | Correct credentials and identity HTTP 200; logout followed by anonymous identity HTTP 401.                                    |
| Required, invalid, and mismatched fields   | Local validation, first invalid field focus, no invalid submission.                                                           |
| 129 ASCII password characters              | Rejected by validation without truncation or registration transmission.                                                       |
| Duplicate username or email                | HTTP 409, contextual generic conflict feedback, no automatic replay.                                                          |
| Equivalent uppercase username              | HTTP 409 after backend normalization.                                                                                         |
| 128 ASCII password characters              | Account created; exact password authenticates; incorrect variant rejected.                                                    |
| 128 multibyte characters (256 UTF-8 bytes) | Account created; exact password authenticates; incorrect variant rejected.                                                    |
| Leading and trailing password spaces       | Exact value authenticates; stripped variants rejected.                                                                        |
| Backend unavailable before CSRF retrieval  | Failure feedback, form reenabled, identification retained, passwords cleared; no POST.                                        |
| Indeterminate identity during outage       | Contextual recovery; failed retry remains indeterminate; restoration allows retry without reload and subsequent registration. |
| Session cookie and DevTools review         | HttpOnly and session rotation verified; explicit SameSite attribute absent in observed Set-Cookie.                            |

The observed browser request headers, cookie metadata, CSRF value,
and login request payload are developer-tool observations in the
local browser context. They do not establish external interception
or a password transport vulnerability. Credentials are intended to be
protected in transit by HTTPS in a deployed environment; the local
HTTP loopback execution does not establish production transport security.
Sensitive values must not be included in documentation, persistent
frontend storage, logs, or diagnostics shared outside the browser.

The absent explicit SameSite attribute is recorded as a separate backend
configuration hardening responsibility, not evidence of a demonstrated
CSRF bypass. The agreed sequence was followed: frontend registration integration
preceded the completed backend follow-up through PR #43. Production
HTTPS, Secure cookie configuration, and security headers remain launch
readiness responsibilities.

The manual validation did not deliberately reproduce registration-page
live HTTP 400 and 403 rejections or failure after POST transmission.
Those paths are covered by controlled frontend tests; previous direct
API validation established the corresponding backend contract.
An aborted request may already have reached the server. The
temporary manual environment is not an isolated deterministic E2E
fixture.

##### Consolidated Automated Validation

Validation date: December 24, 2026.

Validated code reference: `f9941f8`.

Focused new and affected tests, TypeScript, targeted ESLint, and Git
review were used during implementation. Consolidated validation:

```bash
npm run check
npm run test:coverage

git --no-pager diff --check main...HEAD
git --no-pager diff --stat main...HEAD
git status --short --branch
```

Formatting, ESLint, TypeScript, ordinary test execution, coverage
generation, production build, and Git whitespace verification passed.
The working tree was clean and the remote code branch synchronized
before documentation changes.

| Metric                         | Session Authentication | User Registration |
| ------------------------------ | ---------------------- | ----------------- |
| Test files passed              | 24                     | 27                |
| Tests passed                   | 267                    | 381               |
| Failed tests                   | 0                      | 0                 |
| Statement coverage             | 98.20%                 | 98.47%            |
| Branch coverage                | 97.15%                 | 97.39%            |
| Function coverage              | 100%                   | 100%              |
| Line coverage                  | 98.19%                 | 98.44%            |
| Ordinary test duration         | 28.68 s                | 30.61 s           |
| Coverage execution duration    | 29.90 s                | 33.28 s           |
| Transformed production modules | 122                    | 126               |
| Production build duration      | 813 ms                 | 513 ms            |

New test files:

| Test File                        | Tests |
| -------------------------------- | ----- |
| `registrationApi.test.ts`        | 30    |
| `registrationValidation.test.ts` | 48    |
| `RegistrationPage.test.tsx`      | 26    |
| Total                            | 104   |

The ten additional tests in existing AppRouter and AuthControls
files bring the total increase to 114 tests across three new files.
The registration API and validation module report 100% coverage in
all four metrics. RegistrationPage reports 98.66% statements,
94.87% branches, 100% functions, and 98.59% lines. Its remaining
uncovered line is a defensive disabled recovery guard (line 159).
No artificial test was required solely to reach a coverage percentage.

The timings represent local observations, not controlled performance
benchmarks.

##### Infrastructure Preservation and Production Build

The frontend preserves three direct production and twenty-one direct
development dependencies, existing manifests and lockfile, Node.js
and npm baseline, tooling and CI configuration, shared API infrastructure,
six reusable shared UI components, three layouts, and thirteen route
patterns.

| Artifact   | Session Authentication Size | Session Authentication Gzip | User Registration Size | User Registration Gzip |
| ---------- | --------------------------- | --------------------------- | ---------------------- | ---------------------- |
| HTML       | 0.39 kB                     | 0.26 kB                     | 0.39 kB                | 0.26 kB                |
| CSS        | 9.40 kB                     | 1.97 kB                     | 9.40 kB                | 1.97 kB                |
| JavaScript | 275.95 kB                   | 87.05 kB                    | 281.76 kB              | 88.45 kB               |

The bundle incorporates the registration API, validation, page, and
routing changes. The four additional transformed modules and 1.40 kB
gzip JavaScript increase reflect their combined functional integration,
not isolated module measurements. The pre-documentation
`main...HEAD` comparison contained 12 changed files, 1,814 insertions,
and 21 deletions.

##### Limitations at the User Registration Baseline

- Backend validation remains authoritative; exact Java and Jakarta
  validation parity is not claimed.
- Registration does not establish authentication, roles, permissions,
  or protected route enforcement.
- Controlled HTTP failure tests do not replace all live rejection
  or ambiguous post-transmission mutation scenarios.
- A registration request aborted by the browser cannot guarantee
  the server did not create the account.
- Explicit SameSite configuration, remaining CSRF lifecycle checks,
  exact server-side timeout, administrative identity evaluation,
  and production deployment security remained separate responsibilities
  at this implementation baseline. SameSite and effective identity roles
  were subsequently established by backend PRs #43 and #44.
- Automated browser-based E2E infrastructure and full browser,
  accessibility, and responsive validation remain pending.

##### Increment 7 — Documentation and Integration Closure

Update the same six affected documents: API Integration, Architecture,
Testing, Technology Stack, Roadmap, and README. Preserve historical
integration evidence and the approved requirements, journeys, screen
mapping, and visual scope. Distinguish verified local behavior from
pending remote integration evidence.

Completed implementation and local validation responsibilities:

- [x] Registration contract inspected against the backend.
- [x] Independent password encoding correction integrated and tagged.
- [x] Backend reference `backend-mvp-v0.1.2` verified.
- [x] API request, response, password preservation, and CSRF path implemented and tested.
- [x] Pure field and exact confirmation validation implemented and tested.
- [x] Functional registration form and contextual recovery implemented.
- [x] Duplicate submission and stale completion prevention implemented.
- [x] Registration success feedback and login navigation implemented.
- [x] Automatic authentication and automatic mutation replay avoided.
- [x] Four implementation commits pushed.
- [x] Real registration, explicit login, logout, duplicate conflicts, password boundaries, and recovery validated.
- [x] Browser cookie review completed; explicit SameSite follow-up identified.
- [x] All 381 tests across 27 files passing.
- [x] Consolidated formatting, lint, typecheck, coverage, build, and code diff validation passed.
- [x] Frontend dependency, configuration, layout, and route inventory preserved.

Completed documentation and integration responsibilities:

- [x] All six affected documentation files updated and reviewed for consistency.
- [x] Final formatting and applicable Git diff checks passed.
- [x] Applicable final local validation confirmed.
- [x] Documentation increment committed and pushed.
- [x] Pull request created and reviewed.
- [x] Required Frontend Validation and protected integration satisfied.
- [x] Development branch merged into `main`.
- [x] Local main synchronized and post-merge CI reviewed.

##### Branch Outcome

With protected integration completed through PR #11 and post-merge
CI confirmed, a new user can register through the permanent
frontend, receive confirmed creation feedback, and proceed to explicit
session authentication without introducing unsupported password rules
or assuming identity. Registration does not independently complete M03.

#### Protected Navigation

**Branch:** `feature/protected-navigation`.

**Status:** Implementation, real browser integration, and consolidated
local validation completed; documentation closure in progress.

| Reference                              | Value                            |
| -------------------------------------- | -------------------------------- |
| Base merge reference                   | `04a9398`                        |
| Latest validated code reference        | `4bf1b2a`                        |
| Backend integration reference          | `backend-mvp-v0.1.4` — `fd21ac0` |
| Operational validation                 | December 28–29, 2026             |
| Consolidated local validation          | December 29, 2026                |
| Implementation commits                 | 4, committed and pushed          |
| Documentation commit                   | Pending                          |
| Pull request and protected integration | Pending                          |

##### Objective and Dependencies

Introduce authentication requirements, safe internal return destinations,
session-aware navigation, access-denied feedback, and administrative
access handling. Reuse the integrated HTTP Client, authentication
provider, registration flow, declarative route tree and existing shared
UI. Preserve public discovery and reading without authentication.

The frontend must not infer administrative permissions from a username,
presentation context, hidden controls, or browser-local values.
Frontend route protection does not replace backend authorization.

##### Implementation History

| Increment | Responsibility                                                   | Code reference            | Status      |
| --------- | ---------------------------------------------------------------- | ------------------------- | ----------- |
| 1         | Route access and authorization contract verification             | Backend PR #44            | Completed   |
| 2         | Effective roles in current user identity                         | `98f1a4c`                 | Completed   |
| 3         | Authentication-required application routes                       | `3c67856`                 | Completed   |
| 4         | Safe return destinations across authentication flows             | `b007ba0`                 | Completed   |
| 5         | Role-based administrative protection and navigation              | `4bf1b2a`                 | Completed   |
| 6         | Real browser and backend integration and consolidated validation | No additional code commit | Completed   |
| 7         | Documentation and protected integration                          | Pending                   | In progress |

Versioned implementation history:

```text
98f1a4c feat: integrate effective roles into current user identity
3c67856 feat: protect authenticated application routes
b007ba0 feat: preserve safe return destinations across authentication flows
4bf1b2a feat: implement role-based administrative route protection and navigation
```

##### Increment 1 — Route Access and Authorization Contract Verification

The initial contract verification against backend v0.1.3 inspected
the current route tree, authentication API/context, current-user
controller and response, security configuration, and effective authorities.
The identity endpoint exposed only the username. Spring Security
already applied USER and ADMIN authorities and independently protected
administrative endpoints.

Rather than infer privileges or introduce a frontend-only role flag,
development paused for a minimal compatible backend contract extension.
Backend PR #44 integrated `feature/current-user-roles` and published
`backend-mvp-v0.1.4`. The current-user response includes the effective
public roles derived from the active authentication, with deterministic
ordering, no duplicates or unrecognized authorities, and no inferred
roles. The separate SameSite correction from backend v0.1.3 is preserved.
See Sections 14.7 and 14.8.

##### Increment 2 — Effective Roles in Current User Identity

The existing CurrentUser contract now includes the effective-role array.
The feature API validates username and roles from the unknown JSON
payload at runtime, accepts valid USER and ADMIN values, rejects unknown
or duplicate entries and malformed identity representations, and does not
infer USER from ADMIN. Empty roles are valid structurally but grant no
role-dependent navigation. The existing provider lifecycle is preserved;
roles travel with the confirmed identity through initialization, login
confirmation and revalidation. Invalid identity is not treated as
authenticated, and HTTP 403 is not interpreted as confirmed logout.

The focused authentication API suite now contains 34 tests. Existing
provider, layout and feature test identities were updated for the new
contract; no independent role provider, state store, cache, authorization
library or frontend dependency was introduced.

##### Increment 3 — Authentication-Required Application Routes

The reusable RequireAuthentication route guard consumes the existing
shared authentication state. It permits confirmed authenticated access,
presents loading during checking, redirects confirmed unauthenticated
access to login, and offers explicit recovery for indeterminate identity.
The protected layout and content are not mounted before appropriate
access is established. Existing confirmed authentication can remain
visible while revalidation is pending; loss of identity removes protected
content. Focus is coordinated when protected content becomes available.

| Route pattern                                               | Frontend access                              |
| ----------------------------------------------------------- | -------------------------------------------- |
| `/library`                                                  | Authenticated                                |
| `/studio`                                                   | Authenticated                                |
| `/studio/works/new`                                         | Authenticated                                |
| `/studio/works/:workId`                                     | Authenticated                                |
| `/studio/works/:workId/edit`                                | Authenticated                                |
| `/studio/works/:workId/installments/:installmentId`         | Authenticated                                |
| `/studio/works/:workId/installments/:installmentId/preview` | Authenticated                                |
| `/admin/moderation`                                         | Authenticated with ADMIN (after Increment 5) |

Public home, work details and public reader remain accessible,
independently of initial or indeterminate identity. Login and
registration retain guest-oriented behavior, and the wildcard fallback
remains available. No route pattern or layout is added.

##### Increment 4 — Safe Return Destinations

The pure returnDestination helper validates internal destinations against
the protected route allowlist. It preserves eligible pathname, search and
fragment and rejects external or protocol-relative targets, ambiguous
or encoded traversal and separator paths, malformed values, authentication
forms, API paths, and unknown routes.

Unauthenticated protected-route access preserves a valid return
destination in transient router state. Login restores that destination
only after authoritative identity confirmation; direct login or invalid
return state falls back to home. Login and registration links preserve
valid return state, including the existing registration confirmation flag.
Account creation still requires explicit login and carries no password,
token, account identifier or authorization flag in navigation state.

The pure validation suite contains 77 tests. The return-navigation
integration suite verifies form and shared navigation transitions,
query/fragment preservation, fallback behavior and registration
continuity. Administrative return behavior is expanded in Increment 5.

##### Increment 5 — Role-Based Administrative Protection and Navigation

The RequireRole guard composes with RequireAuthentication and checks
explicit effective roles. Only identities containing ADMIN may enter the
administrative moderation route. Regular or empty-role identities receive
contextual AccessDeniedPage feedback at the requested route without
mounting the administrative layout or terminating the session. Role
changes received through revalidation are reflected in route access and
navigation. The role guard does not independently interpret unauthenticated
or indeterminate identity.

Main and Management layouts expose administrative navigation only when
the confirmed identity includes ADMIN. Hiding links is not backend
security enforcement. The login return flow preserves an eligible
administrative destination and then applies the same role guard; it
does not bypass it. The access-denied interface permits returning to
public content. Regular users retain appropriate authenticated navigation.
Administrative content remains a placeholder pending M09; the branch
does not implement moderation data retrieval or mutation.

| Source                                              | Responsibility                                             |
| --------------------------------------------------- | ---------------------------------------------------------- |
| `src/app/router/RequireAuthentication.tsx`          | Authentication guard, recovery, protected outlet and focus |
| `src/app/router/RequireRole.tsx`                    | Explicit role check and authorization presentation         |
| `src/features/auth/navigation/returnDestination.ts` | Pure validated internal return state                       |
| `src/features/auth/pages/AccessDeniedPage.tsx`      | Contextual denial and return to public navigation          |
| `src/features/auth/api/authApi.ts`                  | Effective identity contract validation                     |
| AppRouter, MainLayout and ManagementLayout          | Guard composition and role-aware navigation                |
| LoginPage, RegistrationPage and AuthControls        | Safe transitions across authentication forms               |

##### Increment 6 — Operational Integration and Consolidated Validation

The verified backend tag and main resolved to
`fd21ac09269271a8c7d859e2c9ba340e94405d3f`. Local JAR packaging
with `./mvnw clean package -DskipTests` succeeded. The previously
validated 530 backend tests were not rerun as part of packaging.
The existing Docker Compose PostgreSQL test database, separate
temporary storage, loopback Vite proxy, and disposable regular and
administrator identities were used. An administrator test identity
was explicitly assigned ADMIN in the local test database; public
registration does not accept a role parameter. The test setup is
manual and not a deterministic E2E fixture.

| Manual validation responsibility        | Confirmed result                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Frontend and proxy readiness            | Root 200, anonymous identity 401, CSRF 200                                                                   |
| Public navigation                       | Public home, work details and reader remained accessible                                                     |
| Anonymous protected access              | All eight protected route families redirect to login                                                         |
| Internal return navigation              | Eligible pathname, query and fragment restored after login                                                   |
| Registration continuity                 | Eligible destination preserved; explicit login still required                                                |
| Regular user administration             | Administrative link hidden; direct/return access denied without logout                                       |
| Administrator navigation                | ADMIN role permits moderation route and links                                                                |
| Reload and visibility reconciliation    | Identity restored; logout in another shared-session tab removes protected content on visibility revalidation |
| Actual administrative API authorization | Anonymous 401, USER 403, ADMIN 200; regular session preserved                                                |

The actual protected collection endpoint checked independently of link
visibility was `GET /api/admin/moderation/reports?page=0&size=10`.
Following the regular user's HTTP 403, identity retrieval still returned
HTTP 200. The frontend access-denied page is separate from an actual
HTTP response; it does not create a synthetic 403 or clear the session.

A brief initial verification transition and duplicate anonymous identity
requests were observed during direct development-page navigation. Their
precise cause was not isolated. Subsequent in-app navigation was smooth,
without new identity requests or repeated redirects; the observation
does not establish polling or a measured production performance defect.
Unsafe return-path rejection is established by controlled automated
tests, not an exhaustive set of manual attempts.

The ordinary and coverage-enabled Vitest runs passed all 546 tests
across 31 files, with formatting, lint, typecheck, and build passing.
The following focused and expanded suites account for the increase:

| Test file                               | Current passing tests | Added tests |
| --------------------------------------- | --------------------: | ----------: |
| authApi.test.ts                         |                    34 |          14 |
| RequireAuthentication.test.tsx          |                    13 |          13 |
| AppRouter.test.tsx                      |                    51 |          21 |
| returnDestination.test.ts               |                    77 |          77 |
| AuthenticationReturnNavigation.test.tsx |                    19 |          19 |
| RequireRole.test.tsx                    |                    13 |          13 |
| MainLayout.test.tsx                     |                     9 |           4 |
| ManagementLayout.test.tsx               |                     9 |           4 |
| Total increase                          |                     — |         165 |

Four new files contain 122 of the added tests; four existing suites
add 43. The passing count increased from 381 to 546 (approximately
43.3%), and the file count increased from 27 to 31. Ordinary Vitest
elapsed time was 38.44 s and coverage elapsed time was 42.00 s.

| Coverage metric | User Registration | Protected Navigation |
| --------------- | ----------------: | -------------------: |
| Statements      |            98.47% |               98.67% |
| Branches        |            97.39% |               97.94% |
| Functions       |              100% |                 100% |
| Lines           |            98.44% |               98.65% |

Vite 8.4.0 transformed 132 modules and built in 473 ms. CSS is
10.04 kB (2.12 kB gzip) and JavaScript is 285.60 kB (89.32 kB gzip);
HTML remains 0.39 kB (0.26 kB gzip). These local recorded measurements
do not establish runtime or production-performance changes.

The branch preserves the existing 24 direct dependencies, npm scripts,
runtime, test environment, coverage configuration, theme, route patterns,
layout inventory, shared HTTP and CSRF infrastructure, and CI workflow.
No new dependency audit, coverage threshold, Playwright infrastructure,
or production readiness conclusion is implied. Detailed scenarios,
test output and uncovered lines remain in [Testing Strategy](./TESTING.md);
build and tooling details remain in [Technology Stack](./TECH_STACK.md).

##### Current Limitations

- Frontend guards and role-aware links are navigation and usability
  controls; backend authorization, resource ownership and business rules
  remain authoritative.
- Functional protected resource interfaces (library, studio, preview
  and moderation operations) remain subsequent milestones.
- The selected real endpoint authorization scenarios do not establish
  all administrative operations or ownership cases.
- No fixed session-expiration timing, immediate role-change propagation,
  exhaustive obsolete-CSRF-token behavior or instantaneous cross-tab
  synchronization is established.
- Manual browser validation and jsdom coverage do not replace automated
  Playwright E2E testing or complete browser/accessibility validation.
- Production HTTPS, Secure cookie and deployment policies remain separate.

##### Increment 7 — Documentation and Integration Closure

Update API Integration, Architecture, Testing, Technology Stack,
Roadmap and README while preserving historical validation evidence,
approved scope and the explicit updated backend reference.

Completed implementation and local validation responsibilities:

- [x] Verified route access and authorization contract.
- [x] Backend effective-role extension independently integrated and tagged.
- [x] Backend `backend-mvp-v0.1.4` reference verified.
- [x] Effective identity API and context integrated.
- [x] Authentication-required route guards implemented and tested.
- [x] Safe return destination validation and transitions implemented and tested.
- [x] Administrative protection, denial feedback and role-aware navigation implemented and tested.
- [x] Four implementation commits pushed.
- [x] Real protected/public navigation, return paths and session loss validated.
- [x] Selected actual 401/403/200 administrative authorization and preserved regular session confirmed.
- [x] All 546 tests across 31 files passed in ordinary and coverage executions.
- [x] Formatting, lint, typecheck and production build passed before documentation changes.
- [x] Existing dependency, configuration, layout and route inventory preserved.

Remaining documentation and integration responsibilities:

- [ ] All six affected documentation files updated and reviewed for consistency.
- [ ] Final formatting and applicable Git diff checks passed.
- [ ] Applicable final local validation confirmed.
- [ ] Documentation increment committed and pushed.
- [ ] Pull request created and reviewed.
- [ ] Required Frontend Validation and protected integration satisfied.
- [ ] Development branch merged into main.
- [ ] Local main synchronized and post-merge CI reviewed.

##### Expected Branch Outcome

After protected integration, the frontend will provide confirmed-session
access to protected routes, safely restore eligible requested
destinations across account-access flows, and provide role-aware
administrative navigation and access-denied feedback without bypassing
backend authorization. The remaining M03 E2E foundation and applicable
final milestone validation must still be completed.

#### End-to-End Foundation

**Branch:** `ci/e2e-foundation`.

**Status:** Planned.

Introduce Playwright with:

- An initial Chromium browser project.
- An explicit compatible backend revision.
- Isolated PostgreSQL resources.
- Isolated backend file storage.
- Controlled test accounts.
- Application readiness checks.
- Initial authentication E2E scenarios.
- GitHub Actions integration.

Linux-based CI is the preferred initial execution environment.

Compatibility with the existing local development environment must
be evaluated rather than assumed.

The development account created during manual integration is not a
deterministic automated E2E fixture.

The existing accumulated local database must not be reused as an
uncontrolled E2E environment.

The current integration reference is `backend-mvp-v0.1.4`.
It includes explicit SameSite=Lax and effective USER/ADMIN roles.
The exact backend revision must be explicitly pinned and validated when
this branch is implemented. Initial automated scenarios should include
account registration followed by explicit login, session lifecycle,
protected return navigation, and regular versus administrative access
boundaries as applicable. Preserve backend-authoritative 401/403 handling.

Playwright is not currently installed.

The existing 546 automated tests and real browser integration
observations do not constitute automated browser-based E2E coverage.

### 5.4. Backend Contract Verification

Initial HTTP Client development inspected the relevant backend
controllers, DTOs, security configuration, tests, and documented
API contracts.

Current verification status (combining the initial HTTP Client evidence,
corrected backend validation, Session Authentication, User Registration,
and Protected Navigation evidence):

| Contract                                            | Status                                           |
| --------------------------------------------------- | ------------------------------------------------ |
| CSRF response representation                        | Verified                                         |
| CSRF header name and token transmission             | Verified                                         |
| Initial CSRF retrieval                              | Verified                                         |
| Login request representation                        | Verified                                         |
| Login success and invalid credential responses      | Verified                                         |
| Authenticated identity representation               | Verified                                         |
| Registration request representation                 | Verified                                         |
| Invalid registration response                       | Verified                                         |
| Successful registration response                    | Verified                                         |
| Session cookie HttpOnly attribute                   | Verified locally                                 |
| Logout with valid CSRF                              | Verified                                         |
| Identity rejection after logout                     | Verified                                         |
| CSRF retrieval following login and logout           | Verified                                         |
| Missing-CSRF security status consistency            | Corrected in backend-mvp-v0.1.1                  |
| Functional login and logout                         | Implemented and validated                        |
| Explicit session recovery                           | Implemented and validated                        |
| Visibility-based authenticated-session revalidation | Implemented and validated                        |
| Complete obsolete-token rejection behavior          | Pending                                          |
| Complete logout-without-CSRF behavior               | Pending                                          |
| Exact server-side session timeout                   | Unconfirmed                                      |
| Administrative identity representation              | Verified — effective roles in backend-mvp-v0.1.4 |
| Role-aware administrative route guard               | Implemented and validated                        |
| Selected actual administrative endpoint access      | Verified — 401 anonymous, 403 USER, 200 ADMIN    |
| Protected route access and safe return destinations | Implemented and validated                        |
| Duplicate account conflict behavior                 | Implemented and validated                        |
| Password encoding and full 12–128 UTF-16 contract   | Corrected in backend-mvp-v0.1.2                  |
| Functional registration and explicit login          | Implemented and validated                        |
| Explicit SameSite session cookie attribute          | Corrected and verified in backend-mvp-v0.1.3     |
| Production session cookie policies                  | Deployment validation pending                    |

The identity contract now exposes username and effective roles from
the active backend authentication. Role validation and navigation use
that verified representation; no additional privileges are inferred.

The diagnosed backend security response inconsistency, password encoding
incompatibility, explicit cookie configuration and identity contract
gap were addressed in the owning backend repository. Protected
Navigation consumes the verified v0.1.4 reference without rewriting
HTTP statuses, weakening password policy, or replacing server-side
authorization. The previous missing explicit SameSite attribute was
not evidence of a demonstrated bypass.

Potential unrelated backend limitations remain verification
responsibilities rather than confirmed defects.

Detailed HTTP contracts remain in
[API Integration](./API_INTEGRATION.md).

### 5.5. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-001 to RF-006; applicable RF-063 to RF-069 |
| Screens      | T04, T05, shared authenticated navigation     |
| Journeys     | J-02                                          |
| E2E groups   | E2E-03, E2E-04, applicable E2E-15 cases       |

The shared HTTP foundation supports the implementation of these
requirements.

Session Authentication implements the permanent T04 login interface
and corresponding shared authentication interactions and is integrated
through PR #10.

User Registration implements the permanent T05 registration interface
and its navigation to explicit authentication, integrated through PR #11.
Protected Navigation implements authentication and role-aware route
access, validated locally and through the backend. Its protected
integration and initial E2E foundation remain pending. These observations
do not independently establish completion of all M03 requirements or
automated E2E scenario groups.

The backend corrections preserve existing operation semantics; the
effective-role response extends current identity without adding a new
endpoint or expanding the approved frontend requirements.

### 5.6. Completion Criteria

Established infrastructure and locally validated functional
responsibilities:

- [x] Shared HTTP client implemented and operational.
- [x] Local frontend and backend communication validated.
- [x] Relevant native request formats supported.
- [x] HTTP and transport errors distinguished.
- [x] Request cancellation supported and validated.
- [x] Dynamic CSRF header support implemented.
- [x] Principal authentication contracts inspected and exercised.
- [x] Relevant shared HTTP automated tests passing.
- [x] Initial real backend integration completed.
- [x] Backend security response inconsistency diagnosed.
- [x] HTTP Client documentation closure completed.
- [x] HTTP Client protected integration completed.
- [x] HTTP Client post-merge CI reviewed.
- [x] Identified backend security response inconsistency corrected.
- [x] Compatible backend integration reference established.
- [x] Shared CSRF retrieval before login and logout implemented.
- [x] Session initialization operational.
- [x] Permanent login and logout interfaces operational.
- [x] Explicit session recovery and visibility-based revalidation implemented.
- [x] Authoritative identity HTTP 401 clears authenticated identity and establishes unauthenticated state.
- [x] Real loss of authenticated access and contextual recovery validated.
- [x] Relevant Session Authentication automated tests passing.
- [x] Consolidated Session Authentication local validation passed.
- [x] Session Authentication documentation closure completed.
- [x] Session Authentication protected integration completed.
- [x] Session Authentication post-merge CI reviewed.
- [x] Registration contract verified against its backend v0.1.2 reference.
- [x] Password encoding incompatibility corrected in the independent backend repository.
- [x] Functional Registration and duplicate-account feedback implemented and locally validated.
- [x] Relevant authentication and registration regressions passed.
- [x] Real registration and explicit session authentication validated.
- [x] Consolidated User Registration local validation passed — 381 tests in 27 files.

Additional completed responsibilities:

- [x] User Registration documentation closure completed.
- [x] User Registration protected integration completed — PR #11.
- [x] User Registration post-merge CI reviewed.
- [x] Explicit session cookie SameSite hardening independently implemented, verified, and integrated — backend PR #43.
- [x] Administrative authorization representation verified and independently extended — backend PR #44.
- [x] Protected navigation operational and safe return destinations validated.
- [x] Public navigation remains accessible after protected navigation implementation.
- [x] Administrative role protection, denial feedback and navigation validated.
- [x] Selected actual backend administrative 401/403/200 authorization verified.
- [x] Relevant authentication and registration regression tests passed after protected navigation.
- [x] Consolidated Protected Navigation local validation passed — 546 tests in 31 files.

Remaining milestone responsibilities:

- [ ] Protected Navigation documentation closure completed.
- [ ] Protected Navigation protected integration completed.
- [ ] Protected Navigation post-merge CI reviewed.
- [ ] Remaining applicable authentication contract verification completed.
- [ ] Complete applicable CSRF lifecycle validated.
- [ ] Remaining session expiry validation boundaries addressed as applicable.
- [ ] Initial Playwright infrastructure established.
- [ ] Relevant authentication, registration and protected-navigation regressions remain passing after E2E integration.
- [ ] Initial E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] All required frontend milestone branches integrated into main.
- [ ] Applicable post-merge validation completed.
- [ ] Formal M03 completion criteria reviewed and satisfied.

M03 remains in progress.

Integrated registration and locally validated protected navigation do
not independently establish milestone completion. Protected Navigation
closure, E2E infrastructure, applicable outstanding verification, and final
integration responsibilities remain part of the preferred M03 sequence.

### 5.7. Expected Outcome

The frontend can communicate reliably with the backend, register
accounts, authenticate users, coordinate CSRF information, and
provide session-aware navigation.

Subsequent protected functionality can reuse the established
integration infrastructure.

The milestone will also establish the initial reproducible browser-based
end-to-end testing environment.

The backend remains authoritative for authentication, authorization,
resource ownership, and business rules.

## 6. M04 — Public Discovery

**Status:** Planned.

### 6.1. Objective and Dependencies

Implement public discovery and work details using the existing backend
publication API.

Dependencies:

- M02 — Visual Foundation and Navigation.
- M03 — HTTP and Authentication foundation.
- Verified public discovery contracts.

Public discovery must not require authentication at runtime.

Initial real HTTP integration confirmed default public work collection
retrieval.

Permanent discovery interface implementation remains planned.

### 6.2. Development Branches

| Branch                          | Responsibility                            |
| ------------------------------- | ----------------------------------------- |
| `feature/public-work-discovery` | Public work collection and pagination.    |
| `feature/public-work-search`    | Title search, genre filtering, URL state. |
| `feature/public-work-details`   | Work details and published installments.  |

### 6.3. Implementation Responsibilities

#### Discovery Collection

Implement paginated work retrieval, responsive work collections, work
summaries, public cover images, missing cover placeholders, pagination,
and loading, empty, and error states.

Backend pagination remains authoritative.

The established HTTP client and shared UI components should be reused
where appropriate.

#### Search and Filtering

Support title search, genre filtering, combined criteria, clearing
criteria, pagination reset, URL-based state, request cancellation,
and prevention of stale response replacement.

The frontend must not independently reproduce backend search and
filtering over incomplete local collections.

Cancellation support alone does not establish prevention of stale
application state updates.

#### Work Details

Present work metadata, description, type, genres, cover, reading
configuration, published installments, and available reader navigation.

Personal library, progress, and reporting actions will be introduced
during their corresponding milestones.

### 6.4. Backend Operations

```http
GET /api/works
GET /api/works/{workId}
GET /api/works/{workId}/cover
```

The default collection operation has been manually exercised through
the shared HTTP client.

Search, filtering, pagination boundaries, work details, and cover
retrieval remain subject to feature-specific integration validation.

### 6.5. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-007 to RF-014; applicable RF-063 to RF-069 |
| Screens      | T01, T02                                      |
| Journeys     | Discovery portion of J-01                     |
| E2E groups   | E2E-01                                        |

### 6.6. Completion Criteria

- [ ] Public work retrieval operational within the discovery interface.
- [ ] Backend pagination operational.
- [ ] Title search operational.
- [ ] Genre filtering operational.
- [ ] Combined search and filtering operational.
- [ ] Discovery URL state operational.
- [ ] Public cover presentation operational.
- [ ] Work details operational.
- [ ] Published installment collection displayed.
- [ ] Loading, empty, and error states handled.
- [ ] Obsolete discovery requests and stale results handled.
- [ ] Public access works without authentication.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 6.7. Expected Outcome

Visitors and authenticated users can discover publicly available works
and inspect their published content.

The complete reading experience will be introduced in M05.

## 7. M05 — Reading Experience

**Status:** Planned.

### 7.1. Objective and Dependencies

Implement public reading with the presentation modes and reading
directions defined by the backend.

Dependencies:

- M02 — Reader layout and visual foundation.
- M03 — Shared HTTP infrastructure.
- M04 — Public work details and installment navigation.
- Verified reading configuration and content contracts.

### 7.2. Development Branches

| Branch                      | Responsibility                               |
| --------------------------- | -------------------------------------------- |
| `feature/reader-foundation` | Reader context and content retrieval.        |
| `feature/paged-reader`      | Paged reading behavior.                      |
| `feature/continuous-reader` | Continuous reading behavior.                 |
| `feature/reader-navigation` | Reading controls and installment navigation. |

### 7.3. Implementation Responsibilities

#### Reader Foundation

Establish published installment retrieval, work and installment
relationship validation, ordered page information, reading configuration,
public page content access, shared presentation, Reader Layout
integration, and unavailable-content handling.

Public reading must remain accessible without authentication.

The existing reader placeholders must be replaced with functional
behavior.

#### Paged Reader

Support:

- Active page presentation.
- Previous and next page navigation.
- Backend-configured reading direction.
- Current reading position.
- First and last page boundaries.
- Image loading and failure states.
- Accessible reading controls.

Reading direction must not be inferred solely from work type.

#### Continuous Reader

Support ordered page presentation, progressive loading, current position
detection, preserved artwork proportions, responsive reading, and
contextual loading and failure handling.

Backend page ordering remains authoritative.

#### Reader Navigation

Support previous and next available installments, appropriate
end-of-content behavior, return navigation to work details, navigation
boundaries, selective adjacent content preloading, and contextual
recovery.

Installment numbers must not be assumed to be consecutive.

#### Reader Reuse

Shared presentation must support future creator preview.

Public and owner-restricted content retrieval remain distinct
responsibilities.

Reading progress persistence will be introduced during M06.

Artwork colors and proportions must remain independent of the selected
application theme.

### 7.4. Backend Operations

```http
GET /api/works/{workId}
GET /api/installments/{installmentId}
GET /api/pages/{pageId}/content
```

### 7.5. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-015 to RF-022; applicable RF-063 to RF-069 |
| Screens      | T03                                           |
| Journeys     | Reading portion of J-01                       |
| E2E groups   | E2E-02                                        |

### 7.6. Completion Criteria

- [ ] Public reader operational.
- [ ] Published installment retrieval operational.
- [ ] Public page content retrieval operational.
- [ ] Backend page ordering preserved.
- [ ] Paged presentation operational.
- [ ] Continuous presentation operational.
- [ ] Reading direction respected.
- [ ] Reading position represented.
- [ ] Adjacent installment navigation operational.
- [ ] Artwork colors and proportions preserved.
- [ ] Relevant reader controls accessible.
- [ ] Unavailable content handled.
- [ ] Reading works without authentication.
- [ ] Applicable real browser behavior validated.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 7.7. Expected Outcome

Visitors and authenticated users can complete the public discovery
and reading journey.

Shared reader presentation becomes available for subsequent personalized
reading and creator preview functionality.

## 8. M06 — Personal Library and Reading Progress

**Status:** Planned.

### 8.1. Objective and Dependencies

Introduce authenticated personalized reading capabilities without
restricting public reading.

Dependencies:

- M03 — HTTP and Authentication.
- M04 — Public Discovery.
- M05 — Reading Experience.

### 8.2. Development Branches

| Branch                     | Responsibility                               |
| -------------------------- | -------------------------------------------- |
| `feature/personal-library` | Library retrieval and membership management. |
| `feature/reading-progress` | Reading position persistence.                |
| `feature/resume-reading`   | Progress retrieval and reading resumption.   |

### 8.3. Implementation Responsibilities

#### Personal Library

Implement authenticated library retrieval, saved work presentation,
membership determination, addition, removal, mutation reconciliation,
and empty or unavailable collection handling.

The initial presentation must respect the available response contract.

Avoid unnecessary per-entry enrichment requests.

#### Reading Progress

Implement meaningful authenticated position persistence, existing
progress updates, duplicate write prevention, pending update
coordination, failure handling, and relevant state invalidation
after session changes.

Uncontrolled concurrent mutations must not overwrite newer reading
positions.

Progress persistence must not require library membership.

Progress failures must not unnecessarily interrupt public reading.

Request cancellation does not independently establish that an earlier
backend mutation has stopped processing.

#### Resume Reading

Retrieve recorded progress, represent missing progress, identify the
recorded installment and page, open the reader at an available stored
position, and handle unavailable recorded content.

Library membership and reading progress remain independent.

Removing a work from the library must not independently remove reading
progress.

### 8.4. Backend Operations

```http
GET /api/library
POST /api/library/works/{workId}
DELETE /api/library/works/{workId}

GET /api/reading/progress/works/{workId}
PUT /api/reading/progress/pages/{pageId}
```

### 8.5. Requirement Traceability

| Category     | References                                                        |
| ------------ | ----------------------------------------------------------------- |
| Requirements | RF-023 to RF-030; applicable RF-005, RF-006, and RF-063 to RF-069 |
| Screens      | T02, T03, T06                                                     |
| Journeys     | J-03, J-04                                                        |
| E2E groups   | E2E-05, E2E-06, E2E-07                                            |

### 8.6. Completion Criteria

- [ ] Personal library retrieval operational.
- [ ] Library addition and removal operational.
- [ ] Library membership represented.
- [ ] Authenticated progress retrieval operational.
- [ ] Authenticated progress persistence operational.
- [ ] Progress update coordination implemented.
- [ ] Duplicate and stale progress mutations handled.
- [ ] Reading resumption operational.
- [ ] Missing and unavailable progress handled.
- [ ] Library and progress remain independent.
- [ ] Public reading remains accessible.
- [ ] Session changes handled appropriately.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 8.7. Expected Outcome

Authenticated readers can maintain a personal library, persist reading
positions, and resume reading.

The primary reader-facing MVP capabilities are established.

## 9. M07 — Creator Work Management

**Status:** Planned.

### 9.1. Objective and Dependencies

Introduce Creator Studio and the initial work management lifecycle.

Dependencies:

- M02 — Visual and management layout foundation.
- M03 — HTTP and Authentication.
- Verified work metadata and ownership contracts.

M06 precedes this milestone in the preferred implementation sequence
but is not a direct technical prerequisite.

### 9.2. Development Branches

| Branch                          | Responsibility                           |
| ------------------------------- | ---------------------------------------- |
| `feature/studio-foundation`     | Studio and owned work collection.        |
| `feature/work-creation`         | Work creation.                           |
| `feature/work-management`       | Owned work details and metadata editing. |
| `feature/work-cover-management` | Cover upload, replacement, and removal.  |
| `feature/work-deletion`         | Eligible work deletion.                  |

### 9.3. Implementation Responsibilities

#### Creator Studio

Establish authenticated Studio navigation, owned work retrieval,
work identification, available publication and visibility information,
empty collections, loading and error feedback, and management
navigation.

Creator Studio must not require a separate creator account type.

#### Work Creation

Implement a backend-aligned metadata form supporting:

- Title.
- Description.
- Work type.
- Reading direction.
- Presentation mode.
- Multiple genres.

Support validation, creation submission, confirmed operation feedback,
and navigation after successful creation.

Work creation must not independently publish content.

#### Work Management

Implement owned work details, reusable metadata editing, resource
state presentation, owned installment information, and contextual
management navigation.

Complete installment creation and editing functionality will be
introduced during M08.

#### Cover Management

Support file selection, preliminary validation, multipart upload,
replacement, removal, protected cover retrieval, local preview
where appropriate, operation feedback, and image refresh after
mutations.

Local object URLs should be cleaned up where applicable.

The shared HTTP client already supports native FormData body
preservation.

Actual multipart transmission and backend image processing must
be validated during this implementation.

#### Work Deletion

Determine deletion eligibility from authoritative resource information,
request explicit confirmation, submit deletion, handle conflicts,
reconcile resource state, and return to the owned work collection.

Works containing installments cannot be deleted under the approved
backend business rule.

The frontend must not implement cascading installment or page
deletion.

### 9.4. Backend Contract Verification

Verify:

- Work creation and update request fields.
- Required and optional metadata.
- Supported work types and genres.
- Reading direction and presentation mode values.
- Cover file constraints.
- Owned work response fields.
- Creator-facing visibility information.
- Work deletion eligibility and error responses.

If visibility information is unavailable through the existing owned
work contract, evaluate an appropriate backend extension.

### 9.5. Backend Operations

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

The owned installment listing operation also participates in M08.

### 9.6. Requirement Traceability

| Category     | References                                                               |
| ------------ | ------------------------------------------------------------------------ |
| Requirements | RF-031 to RF-040; applicable RF-042; RF-070; applicable RF-063 to RF-069 |
| Screens      | T07, T08, T09                                                            |
| Journeys     | J-06; work management portion of J-09                                    |
| E2E groups   | E2E-08, E2E-12, applicable E2E-15 cases                                  |

### 9.7. Completion Criteria

- [ ] Creator Studio operational.
- [ ] Owned work collection operational.
- [ ] Work creation operational.
- [ ] Owned work details operational.
- [ ] Work metadata editing operational.
- [ ] Cover upload, replacement, and removal operational.
- [ ] Actual multipart integration validated.
- [ ] Protected cover presentation operational.
- [ ] Owned installment information available where required.
- [ ] Eligible work deletion operational.
- [ ] Work deletion restrictions respected.
- [ ] Relevant visibility information verified.
- [ ] Ownership boundaries respected.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 9.8. Expected Outcome

Authenticated creators can create, inspect, edit, and manage their
owned works.

Creator Studio provides the foundation for installment creation
and publication.

## 10. M08 — Creator Publication

**Status:** Planned.

### 10.1. Objective and Dependencies

Implement installment creation, draft management, page uploads,
page organization, protected preview, and publication.

Dependencies:

- M03 — HTTP and Authentication.
- M05 — Reading Experience.
- M07 — Creator Work Management.
- Verified installment and image upload contracts.

### 10.2. Development Branches

| Branch                            | Responsibility                              |
| --------------------------------- | ------------------------------------------- |
| `feature/installment-management`  | Creation, metadata editing, draft deletion. |
| `feature/page-upload`             | Page uploads and file-level feedback.       |
| `feature/page-management`         | Page ordering and removal.                  |
| `feature/draft-preview`           | Protected creator preview.                  |
| `feature/installment-publication` | Publication and content restrictions.       |

### 10.3. Implementation Responsibilities

#### Installment Management

Implement owned installment retrieval, creation forms, installment
type, number and title, draft detail retrieval, eligible metadata
editing, eligible draft deletion, and publication status
representation.

The interface must distinguish draft and published installments.

#### Page Upload

Support:

- Page image selection.
- Backend-aligned preliminary validation.
- Page numbering.
- Multipart request construction.
- Sequential upload coordination.
- File-level operation feedback.
- Partial failure handling.
- Appropriate retries.
- Authoritative page state reconciliation.

Successful uploads must be preserved during partial failures.

A backend batch upload endpoint must not be assumed.

Automatic retries must not replay previously successful or ambiguous
mutations without appropriate reconciliation.

Native multipart request body preservation does not independently
establish successful backend file processing.

Actual upload integration must be validated.

#### Page Management

Implement ordered page presentation, protected page content access,
accessible reordering, complete ordered identifier submission,
removal confirmation, page removal, and authoritative state refresh.

Reordering must not depend exclusively on drag-and-drop.

#### Draft Preview

Implement owner-restricted work and installment retrieval, protected
page access, shared reader presentation, correct reading mode and
direction, clear preview context, and return navigation.

Creator preview must not create or update personal reading progress.

The existing preview placeholder must be replaced with functional
protected content retrieval.

#### Publication

Implement eligibility feedback, explicit confirmation, publication
submission, backend validation handling, confirmed publication state
refresh, public availability verification, and published content
modification restrictions.

Public availability remains subject to work visibility and moderation
rules.

The backend remains authoritative.

### 10.4. Backend Operations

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

Previously implemented work and public reading operations also
participate in this milestone.

### 10.5. Requirement Traceability

| Category     | References                                               |
| ------------ | -------------------------------------------------------- |
| Requirements | RF-041 to RF-052; applicable RF-040 and RF-063 to RF-069 |
| Screens      | T09, T10, T03 protected preview                          |
| Journeys     | J-07, J-08; installment portion of J-09                  |
| E2E groups   | E2E-09, E2E-10, E2E-11, applicable E2E-15 cases          |

### 10.6. Completion Criteria

- [ ] Installment creation operational.
- [ ] Owned installment retrieval operational.
- [ ] Draft metadata editing operational.
- [ ] Eligible draft deletion operational.
- [ ] Page uploads operational.
- [ ] Multiple file selection supported where appropriate.
- [ ] Actual multipart integration validated.
- [ ] Partial upload failures handled.
- [ ] Page ordering operational.
- [ ] Accessible reordering controls available.
- [ ] Page removal operational.
- [ ] Protected creator preview operational.
- [ ] Preview does not persist personal reading progress.
- [ ] Publication confirmation operational.
- [ ] Installment publication operational.
- [ ] Published content restrictions respected.
- [ ] Public availability follows backend state.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 10.7. Expected Outcome

Creators can create a work, prepare an installment, upload and organize
pages, preview the content, and publish it.

Eligible published content becomes available through public discovery
and reading.

## 11. M09 — Reporting and Moderation

**Status:** Planned.

### 11.1. Objective and Dependencies

Implement work-level reporting and the minimum administrative
moderation workflow.

Dependencies:

- M03 — HTTP and Authentication.
- M04 — Public Discovery.
- Verified administrative authorization contract.
- Verified report and moderation response contracts.

M08 precedes this milestone in the preferred implementation sequence.

The publication workflow supports realistic cross-feature moderation
validation.

### 11.2. Development Branches

| Branch                          | Responsibility                           |
| ------------------------------- | ---------------------------------------- |
| `feature/work-reporting`        | Authenticated work reporting.            |
| `feature/admin-moderation`      | Report collection and contextual review. |
| `feature/moderation-resolution` | Resolution, restriction, restoration.    |

### 11.3. Implementation Responsibilities

#### Work Reporting

Implement authenticated reporting, a contextual form, supported reasons,
description validation, submission, confirmed feedback, and backend
rejection handling.

Reporting remains restricted to the work level.

Submitting a report does not independently restrict a work.

#### Administrative Moderation

Implement administrative access, report retrieval, pagination, status
filtering, contextual report details, review initiation, report state
presentation, and access or request failure handling.

T12 remains a contextual interface within T11.

A dedicated report details endpoint must not be assumed.

Administrative access must rely on verified backend authorization
rather than frontend presentation state.

M03 has established the effective-role contract, ADMIN route guard and
role-aware navigation. M09 reuses this foundation and independently
verifies all report retrieval and mutation contracts, contextual handling
of access denial, and resource-specific authorization outcomes.

#### Moderation Resolution

Support resolution without restriction, resolution with restriction,
confirmation of consequential operations, authoritative report state
refresh, and invalid transition handling.

Supported decisions follow the backend contract.

#### Work Restoration

Identify eligible restricted work contexts, initiate restoration through
the relevant report, request explicit confirmation, submit restoration,
and refresh relevant report and work information.

Restoration must not overwrite the original resolution decision.

A separate administrative work management dashboard remains outside
the approved MVP scope.

### 11.4. Backend Contract Verification

Verify:

- Supported report reasons.
- Report description constraints.
- Administrative report pagination.
- Complete administrative report representation.
- Review initiation requirements.
- Resolution decisions and constraints.
- Restoration eligibility information.
- Resulting work visibility behavior.

If existing responses cannot represent required report details or
restoration eligibility, evaluate an appropriate backend extension.

### 11.5. Backend Operations

```http
POST /api/works/{workId}/reports

GET /api/admin/moderation/reports
POST /api/admin/moderation/reports/{reportId}/start-review
POST /api/admin/moderation/reports/{reportId}/resolve
POST /api/admin/moderation/reports/{reportId}/restore
```

### 11.6. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-053 to RF-062; applicable RF-063 to RF-069 |
| Screens      | T02, T11, contextual T12                      |
| Journeys     | J-05, J-10, J-11                              |
| E2E groups   | E2E-13, E2E-14, applicable E2E-15 cases       |

### 11.7. Completion Criteria

- [ ] Authenticated work reporting operational.
- [ ] Report input validation implemented.
- [ ] Administrative access correctly represented.
- [ ] Administrative report collection operational.
- [ ] Report pagination operational.
- [ ] Report status filtering operational.
- [ ] Contextual report details operational.
- [ ] Review initiation operational.
- [ ] Resolution without restriction operational.
- [ ] Resolution with restriction operational.
- [ ] Work restoration operational.
- [ ] Consequential operations require confirmation.
- [ ] Backend moderation state respected.
- [ ] Unauthorized administrative access prevented.
- [ ] Relevant automated and E2E tests passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 11.8. Expected Outcome

Authenticated users can report publicly available works.

Authorized administrators can review reports, apply supported
moderation decisions, restrict works, and restore eligible restricted
works.

All primary functional capability groups are implemented by the end
of M09.

Final integration validation and stabilization remain assigned to M10.

## 12. M10 — MVP Stabilization

**Status:** Planned.

### 12.1. Objective and Dependencies

Complete the frontend MVP through functional regression, cross-feature
integration validation, accessibility review, responsive validation,
performance evaluation, documentation review, and release preparation.

Dependencies:

- Completion of M01 through M09.
- Verified compatible backend integration baseline.
- Operational automated validation.
- Operational end-to-end testing.

### 12.2. Candidate Development Branches

| Branch                             | Responsibility                          |
| ---------------------------------- | --------------------------------------- |
| `test/e2e-regression`              | Cross-feature regression coverage.      |
| `fix/frontend-stabilization`       | Functional and integration corrections. |
| `fix/accessibility-and-responsive` | Accessibility and responsive findings.  |
| `perf/frontend-optimization`       | Justified performance improvements.     |
| `docs/frontend-mvp`                | Final implementation documentation.     |
| `chore/frontend-mvp-release`       | Release metadata when required.         |

These branches remain conditional.

Create them only when corresponding stabilization work is justified.

Additional focused correction branches may be introduced as required.

The independent backend security correction was completed within
the earlier M03 integration context. Future verified integration
defects should likewise be addressed in their owning milestone
rather than being deferred solely to M10.

### 12.3. Functional and Cross-Feature Regression

Review all approved functional requirements, primary screens,
auxiliary interfaces, and user journeys.

Representative cross-feature scenarios include:

- Register an account, authenticate, and save a work.
- Discover a work, read it, and resume reading.
- Create a work, upload its cover, and prepare an installment.
- Preview an installment and publish it.
- Access newly published content without authentication.
- Report a work and process the moderation decision.
- Restrict a work and verify public unavailability.
- Restore a work and verify backend-controlled public visibility.

Each automated scenario must establish its own controlled prerequisites.

Tests must not depend on execution order.

Incomplete approved requirements must be resolved or explicitly
reviewed before declaring the MVP complete.

### 12.4. End-to-End Regression

Review and execute all fifteen required E2E scenario groups.

The actual number of E2E test cases may exceed fifteen.

Required scenarios must be stable and passing.

The authoritative test scenarios remain in
[Testing Strategy](./TESTING.md).

Manual browser reviews, real HTTP diagnostics, and mocked HTTP tests
do not independently satisfy browser-based E2E acceptance.

### 12.5. Accessibility and Responsive Review

Evaluate all implemented primary screens and applicable auxiliary
interfaces.

Review:

- Semantic structure and accessible names.
- Keyboard navigation and focus management.
- Dialog interactions.
- Form validation and dynamic feedback.
- Color contrast and interactive target dimensions.
- Light, dark, and system theme behavior.
- Reduced motion and forced-colors behavior where applicable.
- Browser zoom and content reflow.
- Reader controls and accessible page organization.
- Representative mobile, tablet, and desktop layouts.
- Shared component consistency within actual functional screens.

Address unintended horizontal overflow, inaccessible controls, and
broken content layouts.

The application targets WCAG 2.2 Level AA.

Known limitations must be documented accurately.

Generic page identification does not establish a complete accessible
equivalent of visual storytelling artwork.

Existing structural accessibility foundations and isolated component
validation do not replace integrated interface evaluation.

### 12.6. Performance Review

Evaluate actual application behavior, including:

- Production bundle size.
- Unnecessary requests.
- Discovery request coordination.
- Reader image loading and selective preloading.
- Continuous reading memory usage.
- Sequential upload behavior.
- Unnecessary component rendering.
- Route loading behavior.
- Initial theme presentation where relevant.

Performance improvements must address observed findings.

Optimization branches are not mandatory when no meaningful problem is
identified.

The historical Application Shell, Design Tokens, Shared UI, HTTP
Client, Session Authentication, and User Registration build measurements
provide reference points for subsequent evaluation.

Session Authentication and User Registration consume the shared HTTP
infrastructure and applicable shared UI components in functional
application screens. Their combined production integration has been
measured; additional feature consumers and subsequent performance
requirements remain subject to later evaluation.

Individual development-machine execution durations must not be
treated as controlled performance benchmarks.

### 12.7. Security and Dependency Review

Verify applicable:

- Authentication and session boundaries.
- Session expiration and logout.
- Private state invalidation.
- CSRF integration.
- Correct security error response semantics.
- Administrative authorization.
- Creator ownership.
- Draft privacy.
- Restricted content visibility.
- Safe rendering of user-generated text.
- Safe authentication return destinations.
- Appropriate handling of ambiguous mutations.

Backend authorization remains authoritative.

Review runtime compatibility, dependency inventory, lockfile
consistency, known vulnerability advisories, unnecessary dependencies,
and relevant licensing considerations.

An npm audit result does not independently establish application security.

Historical dependency audits must not be represented as current
security guarantees.

### 12.8. Documentation Review

Review all ten frontend documentation files:

- README.
- Requirements.
- User journeys.
- Screen mapping.
- Technology stack.
- Architecture.
- Design system.
- API integration.
- Testing strategy.
- Roadmap.

Documentation must reflect the actual implementation.

Significant scope changes require explicit review rather than silent
documentation changes.

Current implementation status, verified backend compatibility, validation
results, and known limitations must remain distinguishable from
historical or planned responsibilities.

### 12.9. Release Preparation

The planned frontend MVP release reference is:

```text
frontend-mvp-v0.1.0
```

Before establishing the release tag:

- Confirm the final validated frontend commit.
- Confirm the compatible backend revision.
- Confirm required CI checks pass.
- Confirm the working tree is clean.
- Confirm documentation is current.
- Confirm known limitations are recorded.
- Confirm the approved MVP completion criteria are satisfied.

The frontend tag must not replace or alter the original backend
MVP tag.

### 12.10. Completion Criteria

- [ ] All approved functional requirements reviewed.
- [ ] All primary user journeys validated.
- [ ] Required primary screens operational.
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
- [ ] Final implementation changes integrated into `main`.
- [ ] Frontend MVP release reference established.
- [ ] Frontend MVP tag pushed to the remote repository.

### 12.11. Expected Outcome

The frontend MVP is functionally complete, integrated with a verified
backend revision, documented, and validated.

The release establishes a stable reference for subsequent application
evolution.

MVP completion does not automatically establish public production
launch readiness.

## 13. Development, Validation, and Integration Workflow

### 13.1. Development Branch Lifecycle

The project uses focused development branches and incremental commits.

The general workflow is:

1. Synchronize local `main`.
2. Create a focused development branch.
3. Implement the selected responsibility.
4. Add or update corresponding tests.
5. Execute appropriate local validation.
6. Review the Git diff.
7. Commit and push coherent implementation changes.
8. Repeat implementation and validation as required.
9. Update affected documentation.
10. Execute final applicable integrated local validation.
11. Review, commit, and push final changes.
12. Create or finalize the pull request.
13. Review changes and resolve outstanding conversations.
14. Confirm branch synchronization and required remote validation.
15. Merge using the configured merge commit strategy.
16. Synchronize local `main`.
17. Review the resulting main branch CI execution.

```mermaid
flowchart TD
    Main["Updated Main"]
    Branch["Focused Development Branch"]
    Implementation["Implementation and Tests"]
    Validation["Local Validation"]
    Commit["Commit and Push"]
    Complete{"Branch Scope Complete?"}
    Documentation["Documentation and Final Validation"]
    PR["Pull Request"]
    Gate{"Required Integration Checks Satisfied?"}
    Merge["Merge Commit"]
    MainCI["Main Branch CI"]

    Main --> Branch
    Branch --> Implementation
    Implementation --> Validation
    Validation --> Commit
    Commit --> Complete
    Complete -->|No| Implementation
    Complete -->|Yes| Documentation
    Documentation --> PR
    PR --> Gate
    Gate -->|No| Implementation
    Gate -->|Yes| Merge
    Merge --> MainCI
    MainCI --> Main
```

Failed required validation must be corrected before integration.

A manual validation increment without versioned file changes does not
require an artificial commit.

Its evidence should be preserved through the corresponding documentation
or regression implementation responsibility.

### 13.2. Branch Naming

| Prefix      | Responsibility                                              |
| ----------- | ----------------------------------------------------------- |
| `feature/`  | New functional capabilities or supporting infrastructure.   |
| `fix/`      | Functional or technical corrections.                        |
| `refactor/` | Internal restructuring without intended behavioral changes. |
| `test/`     | Testing and regression improvements.                        |
| `docs/`     | Documentation changes.                                      |
| `chore/`    | Maintenance and development tooling.                        |
| `ci/`       | Continuous integration infrastructure.                      |
| `perf/`     | Justified performance improvements.                         |

Branch names should describe focused implementation responsibilities.

Backend and frontend changes must remain within their owning repositories.

### 13.3. Commit Strategy

The project follows Conventional Commits.

Commit messages use English.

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

Daily commits and pushes are encouraged whenever meaningful, coherent
progress exists.

A completed implementation responsibility may be committed and pushed
without waiting for the entire development branch to be complete.

Artificial commits are not required on days without relevant changes.

Implementation, testing, and documentation may be separated into
focused commits within the same branch.

A milestone may contain multiple independently reviewed pull requests.

Recorded increment organization:

| Branch                           | Code Increments | Manual-Only Increments | Documentation Increments |
| -------------------------------- | --------------: | ---------------------: | -----------------------: |
| `feature/application-shell`      |               7 |                      0 |                        1 |
| `feature/design-tokens`          |               6 |                      0 |                        1 |
| `feature/shared-ui`              |               4 |                      0 |                        1 |
| `feature/http-client`            |               4 |                      1 |                        1 |
| `feature/session-authentication` |               9 |                      1 |                        1 |
| `feature/user-registration`      |               4 |                      1 |                        1 |
| `feature/protected-navigation`   |               4 |                      1 |              1 (pending) |

The table represents explicitly organized increments rather than the
total number of validation activities performed.

The HTTP Client real connectivity increment and the consolidated
Session Authentication, User Registration and Protected Navigation real
integration phases did not require additional versioned changes.
Registration and Protected Navigation contract verification led to
independent backend changes, not frontend code increments.
User Registration documentation was committed and integrated.
The Protected Navigation documentation increment is not yet committed.

The number of increments should reflect meaningful implementation
responsibilities rather than a predetermined commit count.

### 13.4. Pull Request Conventions

Pull requests should remain focused and reviewable.

Descriptions use English Markdown.

Recommended structure:

```markdown
## Summary

## Changes

## Validation

## Architecture Notes

## Known Limitations
```

Architecture Notes and Known Limitations should be included when
applicable.

Additional sections may include backend integration implications,
screenshots, out-of-scope responsibilities, and next steps.

Validation claims must reflect checks actually performed.

Draft pull requests may be used when early CI feedback is useful.

A successful CI execution does not independently establish readiness
for integration.

Cross-repository findings should identify the owning repository and
the corresponding corrective responsibility.

Pending corrections must not be represented as completed changes.

### 13.5. Local Validation

Focused validation should be used during active implementation.

The Session Authentication and User Registration development process uses the new or changed
test files and relevant regression tests, TypeScript validation, and
targeted ESLint checks before committing coherent increments. For
example:

```bash
npm run test:run -- src/app/providers/AuthProvider.visibility.test.tsx
npm run typecheck
npx eslint src/app/providers/AuthProvider.tsx src/app/providers/AuthProvider.visibility.test.tsx
```

Editor-assisted formatting is useful during development. The project
formatting check remains authoritative, and externally copied documents
should be explicitly formatted and verified. The complete automated
suite need not execute after each focused increment; it remains part
of functional branch closure and required remote validation.

Before finalizing a functional development branch, execute applicable
integrated validation:

```bash
npm run format
npm run check
npm run test:coverage

git --no-pager diff --check
git --no-pager diff --stat
git status --short --branch
```

Run applicable browser-based E2E scenarios after the corresponding
infrastructure becomes available.

Documentation-only work may consolidate validation after all affected
documents have been updated.

The complete automated validation workflow does not need to execute
after every individual documentation edit.

When complete code validation has already passed and subsequent
changes are exclusively documentation, focused formatting and Git
diff checks may be sufficient for intermediate documentation review.

Required pull request validation must still execute against the
final submitted revision.

Documentation review must also verify internal consistency, links,
scope, implementation status, and accuracy of validation claims.

Formatting and application tests do not independently verify every
documentation statement.

#### Temporary Development Previews

Isolated development previews may be introduced when shared components
require direct browser inspection before functional screen integration.

Such previews should:

- Render actual component implementations.
- Consume established shared styling infrastructure.
- Remain independent of permanent application routes.
- Avoid additional dependencies.
- Support focused manual inspection.
- Be removed when their temporary responsibility is complete.

Temporary preview files should not be committed unless their permanent
maintenance has been explicitly justified.

The Shared UI implementation used a temporary Vite development
preview.

Both preview files were removed before final consolidated validation.

No permanent component preview infrastructure was introduced.

#### Real HTTP Integration

Actual backend integration should complement mocked HTTP tests.

Suitable verification mechanisms include direct HTTP requests,
development proxy requests, native browser execution, and applicable
backend diagnostic logs.

The HTTP Client integration used curl and Chrome DevTools to exercise
the actual backend and shared HTTP module.

Temporary Spring Security DEBUG logging was supplied through runtime
arguments.

No permanent diagnostic frontend route or versioned backend logging
configuration was introduced.

Temporary diagnostic configuration must be removed or discontinued
after its validation responsibility is complete.

Sensitive credentials, session identifiers, CSRF token values, and
private diagnostic information must not be retained in documentation.

Session Authentication used the packaged corrected backend JAR, an
existing local test database, temporary storage, and the permanent
frontend login and layout controls. Real session behavior, shared-session
tabs, backend interruption, and recovery were validated without
introducing additional permanent diagnostic infrastructure.

User Registration used the newer verified backend JAR, an existing
local test database, temporary storage, and the permanent registration
interface. The recorded browser scenarios included account creation,
exact credentials, conflict feedback, explicit authentication, and
backend recovery.

Protected Navigation used the v0.1.4 executable JAR, existing
test database, temporary storage and separate regular and administrative
test identities. Actual public/protected navigation, return destinations,
role-aware administration, visibility-based session loss, and selected
real administrative API status outcomes were confirmed independently
of the controlled Vitest suite.

Manual integration should be followed by appropriate environment
cleanup, repository verification, and applicable consolidated
automated validation.

Detailed procedures and evidence remain in
[Testing Strategy](./TESTING.md).

### 13.6. Continuous Integration

The operational frontend workflow is:

- Workflow: `Frontend CI`.
- Required job: `Frontend Validation`.

After checkout and Node.js environment setup, the workflow executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

Coverage-enabled execution replaces ordinary test execution within CI.

No minimum coverage percentage is currently enforced.

The Application Shell, Design Tokens, Shared UI, HTTP Client, Session
Authentication, and User Registration implementations reuse the
established workflow.

Required pull request validation and resulting main branch CI
executions completed successfully for the integrated M02 branches and
HTTP Client PR #9 and Session Authentication PR #10.

The recorded Shared UI workflow durations were:

| Execution        | Result  | Duration |
| ---------------- | ------- | -------: |
| PR #8            | Success |     29 s |
| Main after PR #8 | Success |     40 s |

Required remote validation for the final User Registration
revision remains pending.

The shared HTTP and CSRF tests use controlled Fetch behavior;
authentication provider and presentation tests use controlled API,
context, and browser event behavior. Registration API, validation, and
presentation tests likewise use controlled inputs and responses.
They do not introduce a backend service requirement into the existing
frontend CI workflow.

Browser-based E2E validation may become an additional required status
check after the infrastructure is operational, reliable, and
deliberately configured.

Detailed CI configuration remains in
[Technology Stack](./TECH_STACK.md).

Detailed validation policy remains in
[Testing Strategy](./TESTING.md).

### 13.7. Protected Integration

The active `Protect main` ruleset requires:

- Pull request integration.
- Successful Frontend Validation.
- A development branch up to date with `main`.
- Resolution of outstanding review conversations.
- Integration using the permitted merge commit strategy.

Required reviewer approvals are currently set to zero for the initial
solo-development workflow.

Meaningful review remains necessary.

The ruleset restricts deletion and force pushes to the protected branch.

Ordinary development branches remain available for incremental commits
and pushes.

The ruleset enforces integration requirements; GitHub Actions executes
automated validation.

Local validation does not replace the required remote status check.

Earlier successful CI executions must not be treated as validation
of subsequently modified revisions.

Repository protection must not be disabled solely to bypass failed
validation.

### 13.8. Post-Merge Validation

After integration:

1. Synchronize the local `main` branch.
2. Confirm intended changes are integrated.
3. Review the CI execution triggered on `main`.
4. Investigate unexpected failures.
5. Record relevant completion evidence.

Corrective changes must follow the established development branch
and protected pull request workflow.

Direct corrective pushes to `main` are not part of the established
integration strategy.

The latest confirmed protected frontend integration is:

| Reference                     | Value                       |
| ----------------------------- | --------------------------- |
| Pull request                  | #11                         |
| Branch                        | `feature/user-registration` |
| Documentation commit          | `c52790f`                   |
| Merge commit                  | `04a9398`                   |
| Required pre-merge validation | Passed                      |
| Local main synchronization    | Confirmed                   |
| Post-merge CI                 | Passed                      |

The next protected frontend integration concerns Protected Navigation.
Its documentation commit, pull request, merge reference, and final
remote validation results remain pending.

### 13.9. Definition of Done

A development branch is complete when its applicable implementation,
testing, documentation, validation, and protected integration
responsibilities have been satisfied.

A milestone is complete when:

- Required functional or infrastructure responsibilities are delivered.
- Applicable backend contracts are verified.
- Relevant user journeys and resource states are supported.
- Required automated tests are implemented and passing.
- Applicable responsive and accessibility behavior is evaluated.
- Known limitations are documented.
- Architectural boundaries are respected.
- Relevant documentation is updated.
- Required local and remote validation passes.
- Corresponding pull requests are integrated into `main`.
- Resulting continuous integration executions are reviewed.

Requirements apply according to the nature and scope of each
milestone.

Documentation and infrastructure changes must not be evaluated against
unrelated functional acceptance criteria.

A milestone must not be marked complete solely because its planned
branches have been merged.

Successful local implementation and validation do not independently
establish protected integration or milestone completion.

Detailed acceptance checklists remain in
[Testing Strategy](./TESTING.md).

### 13.10. Completion Evidence

Milestone completion should be supported by integrated changes,
actual validation results, applicable manual observations, verified
implementation outcomes, and Git or pull request history.

Completion dates must reflect actual satisfaction of applicable
criteria.

A documentation revision prepared before final integration may
record outstanding integration responsibilities.

The confirmed status and completion date may be recorded during the
next relevant documentation update.

A separate documentation-only branch is not required solely to update
the status of its own previously completed integration.

This convention was applied to M01 and M02.

The Shared UI documentation recorded the implementation and local
validation before its final protected integration.

The subsequent HTTP Client documentation now records the confirmed:

- Shared UI documentation commit.
- Pull request reference.
- Merge commit.
- Required remote validation.
- Post-merge CI.
- Formal M02 completion.

The Session Authentication documentation recorded the confirmed
HTTP Client documentation commit `d7c4cac`, PR #9, merge `28a8fba`,
required checks, local main synchronization, and post-merge validation,
alongside the independent backend correction.

The User Registration documentation now records Session Authentication
documentation commit `c9dd16c`, PR #10, merge `492103f`, required
checks, local main synchronization, and post-merge CI. It also records
the independent password encoding correction and the new compatible
backend reference.

The Protected Navigation documentation records the confirmed User
Registration documentation commit `c52790f`, PR #11, merge
`04a9398`, required validation, local main synchronization and
post-merge CI. It records the separate backend SameSite correction
and current-user role extension.

Protected Navigation implementation, local automated validation and
actual application integration are recorded without anticipating its
final documentation commit, pull request, merge commit or post-merge
CI. Following successful integration, corresponding completion evidence
may be recorded in the next relevant documentation update.

M03 must remain in progress until its complete applicable
authentication and E2E responsibilities have been satisfied.

## 14. Backend Integration Workflow

### 14.1. Integration Principles

The frontend must preserve the established backend reference and
avoid speculative backend changes.

Potential integration limitations historically identified include:

- Incomplete authenticated identity information (addressed in backend v0.1.4).
- Missing creator-facing visibility information.
- Insufficient moderation response details.
- Missing restoration eligibility information.
- Limited personal library presentation data.

These limitations require contract-specific verification.

The authenticated identity representation has now been inspected
and manually exercised.

The historical identity response exposed only the username. Backend
PR #44 extends the verified contract in v0.1.4 with the effective
USER and ADMIN roles of the current authenticated principal.
Administrative navigation uses that representation; the server
remains authoritative for access decisions.

The other potential limitations remain verification responsibilities
rather than confirmed backend defects.

The initial HTTP integration identified a separate confirmed security
response inconsistency involving an initial HTTP 403 rejection and
a final HTTP 401 response. The issue was independently corrected
in `backend-mvp-v0.1.1` and that corrected reference was validated
during Session Authentication.

Registration contract verification identified a separate password
encoding incompatibility, corrected in `backend-mvp-v0.1.2`.
The explicit session cookie SameSite attribute was subsequently
observed absent and independently corrected through backend PR #43
in v0.1.3. Protected Navigation identified the effective-role gap and
resumed against v0.1.4 after backend PR #44.

Frontend implementations must not invent unsupported request fields,
response fields, endpoint paths, or business capabilities.

They must not conceal backend-owned contract inconsistencies through
arbitrary response transformations.

### 14.2. Contract Verification

Before implementing a backend-dependent responsibility:

1. Identify the affected frontend requirement.
2. Review the documented API contract.
3. Inspect relevant backend DTOs, controllers, and tests.
4. Verify actual endpoint behavior.
5. Determine whether the existing contract is sufficient.
6. Identify any required backend correction or extension.
7. Document relevant integration decisions.

Mocked HTTP responses must not substitute for verified backend
contracts.

Actual response statuses and representations must remain authoritative.

Detailed endpoint contracts remain in
[API Integration](./API_INTEGRATION.md).

### 14.3. Backend Contract Extensions

When a verified limitation requires a backend change:

1. Evaluate the smallest appropriate contract extension or correction.
2. Implement the change in the backend repository.
3. Add or update corresponding backend tests.
4. Update affected backend API documentation.
5. Review and merge the backend pull request.
6. Review resulting backend CI.
7. Establish the updated integration reference.
8. Continue the affected frontend implementation.

Frontend features must not depend on unimplemented backend changes
as if they were already available.

The original backend MVP tag remains preserved.

The Application Shell, Design Tokens, Shared UI, and initial HTTP
Client implementations required no modification of the established
backend source reference.

The HTTP Client branch validated actual connectivity and identified
the independent correction described in Section 14.5.

The backend correction was integrated through PR #41 and published as
`backend-mvp-v0.1.1`. Session Authentication used that established
reference without requiring further backend source, dependency, or
versioned configuration changes.

Registration contract verification led to backend PR #42, published
as `backend-mvp-v0.1.2`; User Registration used this updated reference
without a frontend password byte limit or encoder-specific logic.

The explicit SameSite policy correction was independently integrated
through backend PR #43 and published as v0.1.3. The verified
effective-role extension was integrated through backend PR #44 and
published as v0.1.4. Neither requires a new frontend dependency.
Future compatible backend revisions must remain explicit.

### 14.4. Backend Validation Boundary

Mocked HTTP tests verify request construction and response
interpretation.

They do not independently establish compatibility with the actual
backend.

Initial real backend integration has now been performed against:

```text
backend-mvp-v0.1.0
4bfc47e
```

The integration confirmed applicable transport, registration,
authentication, session, CSRF, logout, failure classification,
cancellation, and recovery behavior.

It also identified a security response inconsistency that was not
established through controlled frontend tests.

Subsequent Session Authentication implementation and real browser
integration used:

```text
backend-mvp-v0.1.1
2c9134eda8ed9c37f007ae32a0af984dcb7648db
```

The corrected backend JAR was built and executed locally; the
functional frontend verified session initialization, login, logout,
persistence, visibility-triggered revalidation, and recovery after
backend interruption. The packaging run did not rerun the 504-test
backend suite previously validated during the independent correction.

User Registration implementation and real browser integration used:

```text
backend-mvp-v0.1.2
61c312a15fb705f4f146350e146e3a85676cfe9b
```

Actual registration, duplicate conflict feedback, full-length and
multibyte passwords, exact whitespace preservation, explicit login
and logout, and recovery after backend unavailability were verified.
The manual scenarios do not rerun or replace the independent backend
522-test validation.

The explicit cookie policy was validated in backend v0.1.3 and
preserved in the current reference. Protected Navigation used:

```text
backend-mvp-v0.1.4
fd21ac09269271a8c7d859e2c9ba340e94405d3f
```

The packaged JAR, actual frontend and the existing development proxy
verified public and protected navigation, identity roles, safe return
navigation, visibility-based session revalidation and the selected
administrative API 401/403/200 outcomes. The authenticated regular
session was preserved after HTTP 403. The 530 passing backend tests
were established by the independent backend validation and were not
rerun during frontend JAR packaging.

Actual backend integration and browser-based workflows must continue
to be validated during their corresponding functional milestones.

Backend authentication, authorization, resource ownership, publication
state, and moderation state remain authoritative.

Shared UI component tests do not establish backend communication.

Shared HTTP tests do not establish complete integrated security
behavior.

Manual real integration does not establish automated E2E coverage.

### 14.5. Independent Backend Security Response Correction

**Repository:** `WardAndre/metopa`.

**Branch:** `fix/security-error-responses`.

**Status:** Completed and integrated on December 15, 2026.

| Reference                      | Value                                            |
| ------------------------------ | ------------------------------------------------ |
| Backend pull request           | #41                                              |
| Merge commit                   | `2c9134e`                                        |
| Published tag                  | `backend-mvp-v0.1.1`                             |
| Historical tag                 | `backend-mvp-v0.1.0` (unchanged)                 |
| Automated validation           | 504 passed; 0 failures, errors, or skipped tests |
| Pre-merge and post-merge CI    | Successful                                       |
| Actual JAR and HTTP validation | Confirmed                                        |

#### Identified Behavior

A login request without valid CSRF information returned HTTP 401
rather than the expected HTTP 403.

The behavior was reproduced directly against the backend and through
the Vite development proxy.

Temporary Spring Security DEBUG logging confirmed:

- Initial rejection by the CSRF filter.
- Initial HTTP 403 determination by the access-denied handler.
- Subsequent processing of an internal `/error` dispatch.
- Anonymous security context establishment during error processing.

The final response received by the anonymous client was HTTP 401.

The evidence supports the diagnosis of an error response preservation
problem.

The corrective configuration was implemented within the backend
repository after reviewing the relevant security implementation and
Servlet error dispatch behavior. The exact backend implementation
remains documented in the corresponding backend repository.

The investigated request remained rejected.

No CSRF bypass was identified in the investigated scenario.

#### Corrective Objective

Preserve intended security HTTP statuses and consistent API error
representations without weakening authentication, authorization,
or CSRF protection.

The correction must remain independent of the frontend HTTP client.

The frontend must continue to preserve actual HTTP response statuses.

An unconditional frontend translation from HTTP 401 to HTTP 403
must not be introduced.

#### Implemented Correction Scope

- Review the existing Spring Security configuration.
- Review applicable CSRF access-denied handling.
- Review internal Servlet error dispatch behavior.
- Identify the smallest correct backend-owned change.
- Preserve intended unauthenticated HTTP 401 responses.
- Preserve intended invalid-credential HTTP 401 responses.
- Preserve intended access-denied HTTP 403 responses.
- Preserve intended CSRF-related HTTP 403 responses.
- Establish consistent API Problem Details where applicable.
- Preserve the existing security model.
- Add appropriate automated regression coverage.
- Verify the corrected behavior through a real HTTP server.
- Update affected backend API documentation.
- Complete protected backend pull request integration.
- Confirm resulting backend CI.
- Establish an updated compatible integration reference.

These responsibilities were addressed within the backend repository.
The frontend roadmap records the integration outcome rather than
redefining the backend security filter or access-denied handler
implementation.

#### Regression Responsibilities

The correction was evaluated against the following regression responsibilities:

| Scenario                                          | Expected Behavior                                          |
| ------------------------------------------------- | ---------------------------------------------------------- |
| Login without required CSRF information           | Intended HTTP 403 rejection preserved.                     |
| Login with invalid CSRF information               | Intended HTTP 403 rejection preserved.                     |
| Login with valid CSRF and invalid credentials     | Intended HTTP 401 authentication failure preserved.        |
| Unauthenticated protected request                 | Intended HTTP 401 authentication requirement preserved.    |
| Authenticated user without required authorization | Intended access-denied HTTP 403 behavior preserved.        |
| Protected mutation rejected by security           | No unauthorized mutation occurs.                           |
| Valid authenticated operation                     | Existing successful behavior preserved.                    |
| Internal error processing                         | Original intended security response remains accurate.      |
| Structured security error                         | Applicable Problem Details reflect the actual HTTP status. |

Applicable backend tests should include controlled security scenarios
and real server-based regression validation.

MockMvc-only tests may not reproduce every Servlet container error
dispatch behavior.

The original observed response should be reproduced before considering
the defect corrected.

The existing historical backend baseline of 495 passing automated
tests remains a reference. The corrected baseline recorded 504
passing tests with no failures, errors, or skipped tests, successful
pre-merge and post-merge CI, and real HTTP validation of the intended
401/403 distinction while preserving existing security behavior.

The table defines the correction's regression responsibilities;
detailed endpoint-specific execution evidence remains in the backend
API and testing documentation. Frontend operational validation does
not independently repeat every backend regression scenario.

#### Completion Criteria

- [x] Incorrect final security response reproduced.
- [x] Initial CSRF rejection confirmed through backend diagnostics.
- [x] Internal error dispatch observed.
- [x] Owning backend responsibility identified.
- [x] Frontend response preservation confirmed.
- [x] Independent backend correction scope finalized.
- [x] Corrective backend branch created.
- [x] Appropriate backend regression tests implemented.
- [x] Security response behavior corrected.
- [x] Intended HTTP 401 and HTTP 403 responses verified.
- [x] Existing authentication and authorization behavior preserved.
- [x] CSRF protection preserved.
- [x] Real HTTP server regression validation passed.
- [x] Applicable backend automated suite passed.
- [x] Backend documentation updated.
- [x] Backend correction committed and pushed.
- [x] Backend pull request reviewed and integrated.
- [x] Post-merge backend CI reviewed.
- [x] Original backend MVP tag preserved.
- [x] Updated compatible integration reference established.

The corrective integration was completed through PR #41 at
`2c9134e`. Backend documentation was updated, and the corrected tag was
created and published. The original tag remains unchanged.

#### Preferred Scheduling

```text
1. Complete frontend feature/http-client.
2. Implement the independent backend security response correction.
3. Validate and integrate the backend correction.
4. Establish the updated compatible backend reference.
5. Continue frontend feature/session-authentication.
```

The backend correction does not expand the approved frontend scope.

It is not included in the fixed frontend branch inventory.

It does not invalidate the original historical backend MVP release
reference.

This implementation sequence was followed: the HTTP Client was
integrated on December 12; the backend correction was integrated and
tagged on December 15; Session Authentication began on December 18
using the corrected reference.

### 14.6. Independent Backend Password Encoding Correction

**Repository:** `WardAndre/metopa`.

**Branch:** `fix/password-encoding`.

**Status:** Completed and integrated on December 22, 2026.

| Reference                      | Value                                                  |
| ------------------------------ | ------------------------------------------------------ |
| Backend pull request           | #42                                                    |
| Merge commit                   | `61c312a`                                              |
| Published tag                  | `backend-mvp-v0.1.2`                                   |
| Historical tags                | `backend-mvp-v0.1.0`, `backend-mvp-v0.1.1` (unchanged) |
| Automated validation           | 522 passed; 0 failures, errors, or skipped tests       |
| Pre-merge and post-merge CI    | Successful                                             |
| Actual JAR and HTTP validation | Confirmed                                              |

#### Identified Behavior

The registration field contract accepted nonblank passwords of
12–128 UTF-16 code units, but the deployed BCrypt encoder rejected
inputs exceeding 72 UTF-8 bytes. Controlled evaluation reproduced
the rejection for valid 73- and 128-character ASCII inputs and
multibyte inputs exceeding 72 bytes.

The incompatibility was identified during registration contract
verification, before the corresponding permanent frontend validation
was implemented. Applying an artificial 72-byte restriction in the
frontend would narrow the existing backend contract and leave other
API consumers exposed to the same inconsistency.

#### Implemented Correction Scope

The backend uses DelegatingPasswordEncoder with Argon2id as the default
for newly created credentials and retains BCrypt verification for
existing credentials. The new backend-only Bouncy Castle dependency
is `bcprov-jdk18on:1.87`.

Argon2id configuration:

- Salt: 16 bytes.
- Hash: 32 bytes.
- Parallelism: 1.
- Memory: 19 MiB (19,456 KiB).
- Iterations: 2.

Existing BCrypt hashes remain valid and unchanged. No migrations,
forced password resets, destructive hash updates, or automatic
credential upgrades were introduced. The stored Argon2id representation
was confirmed to contain 105 characters and fit the existing
`VARCHAR(255)` column.

The request fields, validation policy, 201 UUID response, error
statuses, CSRF requirements, and authorization rules remain unchanged.
The encoding algorithm and hash format are backend implementation
details, not extensions to the public frontend contract.

#### Validation Evidence

Eighteen new backend tests increased the suite from 504 to 522:

- SecurityConfigurationTests: 10 tests.
- UserRegistrationIntegrationTests: 8 tests.

JAR-based validation confirmed 128-character ASCII and 128-character
multibyte passwords (256 UTF-8 bytes), rejection of incorrect passwords
differing after the 72-byte boundary, correct login and identity,
legacy BCrypt compatibility and unchanged hashes, and HTTP 401 and
403 behavior.

The operational assessment performed 60 measured authentications
and nine warm-up authentications, all successful. These observations
do not establish production capacity or a generalized performance
benchmark.

The four affected backend documents were updated, PR #42 was
integrated, pre-merge and post-merge CI passed, and the compatible
tag was published. The completed correction allowed frontend
registration implementation to resume without narrowing the accepted
password contract.

The correction remains outside the fixed frontend branch inventory.

### 14.7. Independent Backend Session Cookie Hardening

**Repository:** `WardAndre/metopa`.

**Branch:** `fix/session-cookie-samesite`.

**Status:** Completed and integrated independently after User Registration.

| Reference        | Value                                              |
| ---------------- | -------------------------------------------------- |
| Pull request     | #43                                                |
| Merge commit     | `0f14fdfb5982feb7699fe1228b4c701c9e34163a`         |
| Published tag    | `backend-mvp-v0.1.3`                               |
| Integration date | December 26, 2026                                  |
| Backend tests    | 524 passed; zero failures, errors or skipped tests |
| CI               | Pre-merge and post-merge passed                    |

During actual registration and authentication browser validation,
the session cookie was HttpOnly and session rotation was observed;
however, Set-Cookie did not explicitly specify SameSite.

The observation was a configuration hardening finding, not a confirmed
session compromise or demonstrated CSRF bypass. The backend owns the
HttpOnly session cookie and the frontend must not attempt to rewrite it.

The backend established its native property
`server.servlet.session.cookie.same-site=lax`, relocated test
configuration to `src/test/resources/config/application.properties`,
and introduced two integration tests using a real HTTP server.
The executable JAR, real HTTP requests and browser integration confirmed
the explicit attribute, authentication, session rotation, persistence,
CSRF rejection and logout. No HTTP contract, dependency, migration or
frontend source change was required.

Closure responsibilities:

- [x] Independent backend correction branch created after registration integration.
- [x] Explicit SameSite=Lax policy established.
- [x] Relevant backend regression coverage added.
- [x] Actual JAR response header and affected flows verified.
- [x] Authentication, authorization, CSRF and session rotation preserved.
- [x] Backend documentation, local and remote validation and protected integration completed.
- [x] Compatible backend v0.1.3 reference established.

The local HTTP environment does not establish production HTTPS,
Secure cookies or deployment-specific security policy. The v0.1.3
tag remains preserved and the explicit cookie policy is inherited in
the current v0.1.4 reference.

### 14.8. Independent Backend Effective Current User Roles

**Repository:** `WardAndre/metopa`.

**Branch:** `feature/current-user-roles`.

**Status:** Completed and integrated independently during Protected
Navigation contract verification.

| Reference        | Value                                              |
| ---------------- | -------------------------------------------------- |
| Pull request     | #44                                                |
| Merge commit     | `fd21ac09269271a8c7d859e2c9ba340e94405d3f`         |
| Published tag    | `backend-mvp-v0.1.4`                               |
| Integration date | December 27, 2026                                  |
| Backend tests    | 530 passed; zero failures, errors or skipped tests |
| CI               | Pre-merge and post-merge passed                    |

The identity response in backend v0.1.3 exposed only the authenticated
username. Correct administration navigation requires roles sourced from
the actual current authentication rather than inferred from username or
client presentation state.

The existing GET /api/auth/me operation now reports effective public
roles derived from Spring Security authorities. A regular authenticated
identity has roles ["USER"]; an administrator normally has
["USER", "ADMIN"]. The backend returns a non-null array, deterministic
USER then ADMIN order, no duplicates or unknown authorities, and
does not infer absent roles. Unauthenticated identity remains HTTP 401.
Actual backend authorization for /api/admin/** remains independently
enforced.

The backend operational JAR validation confirmed regular-user HTTP 403,
administrator HTTP 200, independent sessions, retention of authentication
after a forbidden request, CSRF and cookie behavior and logout. No new
dependency or migration was required. Existing backend tags remain
preserved. The frontend resumed against the verified v0.1.4 reference.

Closure responsibilities:

- [x] Insufficient current identity contract verified.
- [x] Smallest justified backend effective-role contract extension implemented.
- [x] Backend regression tests, executable JAR validation and documentation completed.
- [x] Session, CSRF, logout and authorization semantics preserved.
- [x] Protected backend integration and required CI completed.
- [x] Compatible backend v0.1.4 tag verified.
- [x] Frontend identity and protected navigation implementation resumed and validated.

These backend branches do not expand the fixed frontend branch or
milestone inventory and do not establish a frontend release.

## 15. Requirement, Screen, Feature, and E2E Traceability

### 15.1. Requirement Coverage by Milestone

| Requirements     | Capability                              | Primary Milestone |
| ---------------- | --------------------------------------- | ----------------- |
| RF-001 to RF-006 | Authentication and account access.      | M03               |
| RF-007 to RF-014 | Public discovery.                       | M04               |
| RF-015 to RF-022 | Reading experience.                     | M05               |
| RF-023 to RF-026 | Personal library.                       | M06               |
| RF-027 to RF-030 | Reading progress.                       | M06               |
| RF-031 to RF-040 | Creator work management.                | M07               |
| RF-041 to RF-052 | Installment and publication management. | M08               |
| RF-053 to RF-062 | Reporting and moderation.               | M09               |
| RF-063 to RF-069 | Cross-cutting interface requirements.   | M02 to M09        |
| RF-070           | Eligible work deletion.                 | M07               |

M01 establishes the technical foundation required by all functional
milestones.

M02 establishes shared structural, visual, navigation, accessibility,
and reusable interface foundations.

The initial HTTP Client implementation establishes reusable transport
infrastructure for subsequent backend-dependent features.

Cross-cutting requirements must be implemented incrementally rather
than postponed until M10.

The completed M02 implementations and initial HTTP Client foundation
do not independently establish complete satisfaction of
RF-063 to RF-069.

Their capabilities support subsequent functional compliance.

Session Authentication implements the login and session lifecycle
responsibilities of M03 and is integrated. User Registration implements
the permanent registration interface and account access interaction;
implementation, validation and protected integration are complete.
Protected Navigation has implemented and locally and operationally
validated access boundaries and contextual navigation, with protected
integration pending. Initial automated E2E validation remains planned.
Completion of the entire RF-001 to RF-006 group must not be inferred
from local observations alone.

M10 validates the complete approved requirement set.

### 15.2. Screen Coverage by Milestone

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
- T03 receives reading progress persistence in M06.
- T03 is reused for protected creator preview in M08.
- T09 receives complete installment management navigation in M08.
- T12 remains a contextual interface within T11.
- T13 remains outside the MVP scope.

Shared layouts and all thirteen route patterns were established
during M02.

The initial shared UI components provide reusable controls and
contextual feedback.

The initial HTTP client provides reusable backend communication
infrastructure.

Route representations, visual foundations, reusable components, and
HTTP infrastructure do not establish completed functional screens.

The temporary Shared UI preview and manual HTTP console diagnostics
do not constitute additional MVP screens or permanent routes.

The permanent T04 Login screen is implemented and integrated through
Session Authentication. T05 Registration is implemented and integrated
through User Registration. Shared authentication controls and contextual
login/registration navigation are functional. Protected Navigation
adds access guards, access-denied feedback, and role-aware navigation
without changing the approved route pattern inventory; functional
protected resource screens remain in their original milestones.

The functional implementation milestones remain unchanged.

### 15.3. Feature Introduction Sequence

| Feature      | Initial Functional Milestone | Subsequent Evolution                      |
| ------------ | ---------------------------- | ----------------------------------------- |
| `auth`       | M03                          | Cross-feature session handling.           |
| `discovery`  | M04                          | Library, progress, and reporting actions. |
| `reader`     | M05                          | Progress persistence and creator preview. |
| `library`    | M06                          | Cross-feature membership composition.     |
| `studio`     | M07                          | Installment and page management.          |
| `moderation` | M09                          | Final cross-feature validation.           |

Shared infrastructure is introduced when corresponding
responsibilities emerge.

Planned feature directories do not need to exist before implementation.

The `auth` feature now consumes the shared HTTP client, shared CSRF
helper, and applicable shared UI components for session authentication
and account registration, with role-aware identity and safe authentication
transitions. Subsequent features
should consume established shared infrastructure when its contracts
satisfy actual requirements.

Additional components and shared abstractions should follow concrete
functional needs.

The shared HTTP client must not become a global collection of
feature-specific backend operations.

### 15.4. E2E Scenario Coverage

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

All fifteen automated browser-based E2E scenario groups remain planned.

Access boundary scenarios should be introduced alongside the protected
capabilities they validate.

M10 reviews the complete required regression coverage.

The existing application, routing, provider, layout, shared UI, and
shared HTTP tests do not replace browser-based E2E tests.

Manual registration, authentication, logout, protected navigation and
security response diagnostics do not establish automated implementation of E2E-03,
E2E-04, or E2E-15.

Detailed E2E acceptance scenarios remain in
[Testing Strategy](./TESTING.md).

## 16. Risks and Constraints

### 16.1. Local Development Compatibility

The current local development environment uses macOS Monterey on Intel
architecture.

Potential constraints include future runtime support, native dependency
compatibility, browser binaries, available memory, storage, and support
for modern browser capabilities.

Mitigation:

- Preserve the documented runtime baseline.
- Validate dependencies before adoption.
- Prefer reproducible installations.
- Use Linux CI for initial browser-based testing.
- Verify actual browser capability support.
- Evaluate environment migration when justified.

Successful application builds do not establish compatibility with
every browser.

The existing environment successfully supported simultaneous local
frontend and backend execution and real HTTP integration.

The consolidated automated suite remains operational with 546 tests
across 31 test files.

Individual timing differences do not independently establish a
performance regression or justify reducing test isolation.

Performance-related configuration changes should address verified
limitations rather than isolated timing observations.

### 16.2. Backend Contract Gaps

Backend documentation examples may not describe complete response
schemas.

The earlier identity response contained a username without role or
authority information. That verified limitation was independently
addressed by backend PR #44 in v0.1.4. Current identity exposes
effective roles and the frontend validates and consumes them.
Resource-specific authorization and contract gaps remain subject to
the corresponding functional milestone verification.

Other potential contract limitations remain subject to corresponding
feature-specific verification.

Mitigation:

- Inspect actual DTOs and controllers.
- Review backend integration tests.
- Verify controlled HTTP requests.
- Avoid unsupported fields and operations.
- Introduce backend extensions only when justified.
- Preserve explicit compatible backend references.

Potential limitations must not be represented as confirmed defects
before verification.

The confirmed security response inconsistency is addressed separately
in Section 16.11. The password encoding incompatibility and explicit
SameSite policy correction are recorded in Sections 16.14 and 16.15.
The effective-role extension is recorded in Section 14.8.

### 16.3. Reader Complexity

Multiple presentation modes and reading directions introduce
interaction and testing complexity.

Mitigation:

- Separate reader presentation responsibilities.
- Keep navigation logic independently testable.
- Introduce paged and continuous modes incrementally.
- Preserve backend page ordering.
- Preserve artwork colors and proportions.
- Validate scrolling and interaction behavior in real browsers.

The current Reader Layout establishes visual and structural foundations
rather than complete reader functionality.

### 16.4. Image Management

Artwork reading and uploads may introduce memory, storage, and
network constraints.

Mitigation:

- Use direct content URLs.
- Avoid unnecessary Base64 transformations.
- Preserve native multipart request behavior.
- Coordinate sequential uploads initially.
- Preserve successful uploads after partial failures.
- Introduce progressive loading.
- Evaluate actual application performance.

Native FormData support has been established in the shared HTTP
client.

Actual multipart upload behavior and backend file processing remain
subject to creator feature integration.

### 16.5. Session and Authorization

Frontend navigation must remain consistent with backend
authentication, authorization, and ownership state.

Mitigation:

- Centralize shared session responsibilities.
- Verify CSRF lifecycle.
- Distinguish authentication and authorization failures.
- Distinguish HTTP and transport failures.
- Preserve the actual HTTP response status.
- Invalidate private state following session changes.
- Preserve public content access.
- Keep presentation preferences independent of identity.

Protected and administrative route placeholders now use the verified
authentication and effective-role guards. Each future resource-specific
interface must continue to respect authoritative backend access and
ownership, and must not expose private resources prematurely.

Shared UI disabled and loading states improve interaction behavior
but do not establish authorization, ownership, or backend mutation
safety.

Unexpected backend or transport failures must not automatically be
interpreted as confirmed logout.

AuthProvider implements centralized identity and operation state,
cancellation, serialized session operations, and revalidation. The
authentication API delegates fresh CSRF retrieval to the shared helper. Functional browser integration confirmed reconciliation
after logout in another tab sharing the session and explicit recovery
after backend interruption.

The exact cause of the previously observed spontaneous loss of
authenticated access during initial HTTP Client integration remains
unconfirmed. Visibility-based revalidation does not establish
instantaneous session synchronization, a timed idle-expiration
measurement, or continuous session monitoring.

Registration uses the session state model without establishing identity
on account creation. The explicit SameSite configuration was independently
corrected at the backend boundary (Section 16.15).

Protected Navigation validates effective roles, protects private route
families, preserves safe return state, and denies administrative access
without interpreting a forbidden response as logout. Real administrative
API requests confirmed the selected 401/403/200 outcomes. Revalidation
reconciles session loss when a shared-session tab becomes visible;
immediate cross-tab role updates are not guaranteed.

Session timeout behavior still requires deliberate verification.
Private feature-resource invalidation and complete resource-specific
authorization remain subsequent responsibilities.

### 16.6. Scope Expansion

Unapproved functionality may increase implementation and maintenance
cost.

Mitigation:

- Use approved requirements as the scope reference.
- Review proposed additions explicitly.
- Avoid speculative infrastructure.
- Introduce shared components when concrete requirements justify them.
- Defer capabilities unnecessary for the MVP.
- Distinguish backend corrections from new functional requirements.

The initial Shared UI implementation establishes six components without
requiring every candidate component to be implemented.

The initial HTTP Client implementation uses native browser capabilities
without additional dependencies.

Additional components, HTTP abstractions, visual variants, external
libraries, and standalone documentation infrastructure remain subject
to actual implementation needs.

### 16.7. Solo Development

The project is initially maintained by one developer.

Mitigation:

- Keep development branches focused.
- Use frequent, reviewable pull requests.
- Commit and push coherent changes regularly.
- Preserve automated validation.
- Avoid unnecessary concurrent implementation.
- Document significant decisions.
- Keep infrastructure manageable.

The repository protection configuration supports solo development
while preserving mandatory validation and pull request integration.

Documentation closure should remain proportional to affected
implementation responsibilities.

Significant historical evidence should be preserved without creating
unnecessary repetitive administrative work.

### 16.8. Accessibility Limitations

Visual storytelling introduces content-level accessibility challenges.

Mitigation:

- Prefer semantic interface elements.
- Evaluate keyboard navigation and focus.
- Provide appropriate accessible names.
- Evaluate contrast and interactive target dimensions.
- Review theme and responsive behavior.
- Evaluate appropriate artwork alternatives.
- Document unresolved content accessibility limitations.

Existing visual, navigation, and Shared UI accessibility foundations
do not establish complete WCAG conformance.

The established component tests verify selected DOM semantics and
interaction behavior.

They do not independently establish actual browser rendering,
assistive technology behavior, or complete component-state contrast.

Confirmed Shared UI manual browser review provides additional
presentation evidence but does not establish every individual
accessibility validation scenario.

Future HTTP-consuming features must provide accessible contextual
loading, error, and recovery feedback.

Functional screen integration and final stabilization require
continued applicable evaluation.

### 16.9. Continuous Integration Reliability

Potential constraints include dependency registry availability,
GitHub-hosted runner availability, runtime compatibility, external
action changes, and workflow configuration failures.

Mitigation:

- Preserve the committed lockfile.
- Use explicit runtime references.
- Review dependency and workflow changes.
- Investigate failures through execution logs.
- Preserve deterministic test behavior.
- Avoid unnecessary infrastructure complexity.
- Introduce additional required checks only when sufficiently reliable.

Transient infrastructure failures must remain distinguishable from
deterministic application failures.

Required validation must not be bypassed solely to permit integration.

The current shared HTTP automated tests preserve the backend-independent
frontend CI workflow.

Future E2E execution introduces additional environment orchestration
responsibilities that require deliberate validation.

### 16.10. Theme and Browser Compatibility

The current implementation relies on modern native CSS and browser APIs.

Potential limitations include:

- CSS `light-dark()` support.
- Native control appearance differences.
- Browser storage restrictions.
- System preference detection availability.
- Initial theme presentation differences.
- Reduced-motion presentation differences.
- Forced-colors environment availability.
- Native HTTP and cancellation behavior across browser environments.

Mitigation:

- Validate behavior in intended browsers.
- Preserve fallback behavior.
- Handle recoverable browser capability failures.
- Keep theme state independent of business state.
- Document unavailable or unverified environments.
- Introduce additional compatibility infrastructure only when justified.

The application does not currently maintain a comprehensive legacy
browser styling implementation.

The initial shared UI components consume the existing native CSS
theme infrastructure.

The initial real HTTP integration was performed through Google Chrome.

Successful local presentation and HTTP execution do not independently
establish compatibility with every browser, operating system, or
assistive technology combination.

### 16.11. Backend Security Response Consistency

**Status:** Historical integration finding corrected; regression
preservation remains an ongoing responsibility.

The initial real HTTP integration against `backend-mvp-v0.1.0`
identified an HTTP 401 response following an initial CSRF-related
HTTP 403 rejection.

The investigated request remained rejected. No CSRF bypass was
identified in that scenario.

The independent `fix/security-error-responses` branch corrected the
security response semantics and was integrated on December 15, 2026,
through backend PR #41 at `2c9134e`.

The corrected backend tag `backend-mvp-v0.1.1` established the
historical Session Authentication integration reference. Backend
automated tests, real HTTP validation, and pre-merge and post-merge CI
passed. The current integration reference `backend-mvp-v0.1.4` retains
the correction.

Continuing mitigation:

- Preserve the actual response status in the frontend.
- Avoid artificial frontend status rewriting or security workarounds.
- Preserve existing authentication, authorization, and CSRF protection.
- Retain targeted backend regression coverage.
- Verify actual HTTP server behavior when relevant.
- Maintain an explicit compatible backend integration reference.
- Interpret identity, authentication, and authorization failures in
  their operation-specific context.

Session Authentication uses the corrected reference and preserves
the distinction between authoritative unauthenticated identity and
indeterminate failures.

The detailed corrective scope remains in Section 14.5. The finding
does not require reopening M01 or M02 or changing the historical
backend MVP release tag.

### 16.12. Integration Environment and Test Data Isolation

**Status:** Future E2E infrastructure responsibility.

The initial real integration used an existing local database containing
accumulated development and test data.

The observed public work collection contained thousands of entries.

Those contents do not establish a deterministic dataset or a verified
production collection.

A regular account created for manual HTTP validation remains local
development data.

Session Authentication subsequently used the existing `metopa_test`
database, temporary backend storage, and a local test account. This
separates the recorded manual validation from ordinary development
storage, but does not establish automated database reset, controlled
fixture creation, scenario isolation, or deterministic E2E behavior.

User Registration likewise exercised the existing local test database
with temporary storage and local test accounts against the newer
backend reference. These manually created accounts must not be
treated as deterministic automated fixtures.

Protected Navigation also used the accumulated local test database and
separate temporary storage, with distinct regular and administrative test
identities. The manual test role assignment does not establish a public
administrator registration path or a deterministic fixture. Future E2E
setup must create controlled accounts and isolate PostgreSQL and storage.

Mitigation:

- Separate automated E2E data from ordinary development data.
- Use isolated PostgreSQL resources.
- Use isolated backend file storage.
- Establish controlled accounts and resource fixtures.
- Pin a compatible backend revision.
- Preserve reproducible migration and initialization behavior.
- Avoid scenario dependencies based on execution order.
- Prevent test uploads from modifying ordinary development files.

Destructive database or volume cleanup must not be performed solely
to simplify manual validation.

The existing local integration environment does not require immediate
replacement.

Isolation must be established when introducing the automated E2E
foundation.

### 16.13. Network Failures and Ambiguous Mutations

The initial integration confirmed distinct browser and intermediary
failure behavior.

Browser offline execution produced a transport failure without an
authoritative HTTP status.

Backend unavailability through the operational Vite proxy produced
an actual HTTP 502 response.

Both scenarios recovered successfully after connectivity restoration.

These initial observations did not establish a complete feature-level
recovery policy.

Session Authentication now implements operation serialization,
stale-result protection, contextual error feedback, and explicit
identity reconciliation after unexpected failure. The corresponding
browser recovery path was validated against the corrected backend.
The exact proxy status during the later recovery exercise was not
separately recorded.

User Registration coordinates its own pending request, validates
the confirmed creation response, clears password fields on submission,
and prevents duplicate submissions and automatic retries. Unexpected
failures communicate an unconfirmed outcome rather than guaranteeing
that the account was not created. The live outage exercise interrupted
CSRF retrieval before POST transmission. Post-transmission failures
were simulated in controlled tests, and cancellation does not imply
server-side rollback.

This does not establish general-purpose recovery or mutation
idempotence for subsequently implemented resource features.

Future feature risks include:

- Stale responses replacing newer state.
- Incorrect session invalidation after transport failures.
- Duplicate mutation submission.
- Automatic replay of ambiguous mutations.
- Incorrect assumptions about server-side cancellation.
- Misleading operation feedback.

Mitigation:

- Preserve cancellation as a distinct outcome.
- Coordinate pending feature requests.
- Prevent stale application state replacement.
- Reconcile authoritative resource state after ambiguous operations.
- Avoid unconditional mutation retries.
- Provide contextual error and recovery feedback.
- Distinguish legitimate empty content from failed retrieval.

The shared HTTP client establishes the reusable technical foundation.

Consuming features remain responsible for their operation-specific
behavior.

### 16.14. Password Encoding Compatibility

**Status:** Confirmed backend incompatibility corrected; regression
preservation remains an ongoing responsibility.

The original BCrypt byte limit conflicted with the accepted password
length policy. Backend PR #42 and `backend-mvp-v0.1.2` correct new
password encoding while preserving verification of existing hashes.

Mitigation:

- Preserve the documented 12–128 UTF-16 code unit policy.
- Transmit password values exactly, without normalization or truncation.
- Avoid a frontend encoder-specific byte limit or additional complexity rules.
- Keep password confirmation local and never persist raw passwords.
- Preserve backend validation authority and generic conflict feedback.
- Retain targeted tests for ASCII, multibyte, supplementary Unicode,
  exact whitespace, and incorrect credentials.
- Preserve backend regression tests for new and legacy credentials.

Client-side validation is an interaction aid, not independent
enforcement of the complete backend policy. Backend capacity,
registration abuse protection, and production transport security
remain separate deployment responsibilities.

### 16.15. Session Cookie SameSite and Credential Transport

**Status:** Explicit SameSite=Lax configured and independently verified
in backend v0.1.3; preserved in v0.1.4. Production validation remains pending.

The browser inspection during registration and authentication verified
HttpOnly and session rotation but did not observe an explicit SameSite
attribute on Set-Cookie. The behavior of a particular browser's
implicit default is not a substitute for an explicit verified policy.

The finding is not evidence of a demonstrated CSRF bypass.
The backend owns cookie issuance, CSRF enforcement, and authorization;
the frontend continues to use same-origin requests and dynamic CSRF
headers. Section 14.7 records the completed independent correction.
The JAR and browser confirmed the explicit policy with CSRF and session
behavior preserved.

The local development browser necessarily has access to its own
request payload, session metadata, and CSRF request information
through developer tools. These observations do not establish that
a third party can read the traffic. A production deployment must
protect login and registration in transit using HTTPS and avoid
credential logging, collection, or persistence by the frontend.

The local HTTP validation does not establish production cookie
security or deployment readiness. Explicit SameSite hardening does
not replace the remaining HTTPS, Secure cookie, CSRF, and
authorization responsibilities.

## 17. MVP Boundaries, Release Strategy, and Roadmap Maintenance

### 17.1. Out-of-Scope Capabilities

The initial MVP roadmap excludes:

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

These capabilities may be evaluated through future planning.

Password recovery must be reconsidered before a public production
launch.

The absence of a capability from the current roadmap does not establish
a permanent product exclusion.

The completed technical and visual foundations, reusable interface
components, and initial HTTP infrastructure do not modify these
scope boundaries.

The completed backend security correction preserves the established
API and security model and corrects response semantics rather than
introducing new product capabilities.

### 17.2. Production Deployment Boundary

The frontend MVP roadmap focuses on functional implementation and
technical validation.

Public production deployment is not included in the initial
implementation milestones.

Before public launch, evaluate:

- Hosting environment.
- HTTPS configuration.
- Production security headers.
- Production API routing.
- Session cookie configuration.
- Public registration protection.
- Operational monitoring.
- Database and file storage backups.
- Recovery procedures.
- Password recovery.
- Moderation operations.
- Privacy and applicable legal requirements.
- Remaining accessibility limitations.
- Supported browser compatibility.
- Production performance.

The selected SPA hosting environment must support direct navigation
to valid client-side routes.

SPA fallback behavior must not intercept backend API requests or
replace backend error responses with frontend HTML.

The Vite development API proxy is not the production integration
mechanism.

The observed local HTTP session cookie configuration does not
establish an approved production cookie policy. The identified
explicit SameSite policy has been configured and validated independently
in the backend;
production HTTPS, Secure cookie policy, and security headers still
require deployment-specific validation.

These responsibilities require separate launch-readiness review.

The established continuous integration workflow validates the
frontend but does not deploy it.

Repository protection does not establish production operational
readiness.

### 17.3. Independent Versioning

Frontend and backend releases maintain independent version references.

Their version numbers do not need to match.

Compatibility must be documented through explicit integration
references.

| Backend Reference    | Commit    | Status                                                          |
| -------------------- | --------- | --------------------------------------------------------------- |
| `backend-mvp-v0.1.0` | `4bfc47e` | Original MVP; preserved historical reference                    |
| `backend-mvp-v0.1.1` | `2c9134e` | Security response correction; historical auth reference         |
| `backend-mvp-v0.1.2` | `61c312a` | Password encoding correction; historical registration reference |
| `backend-mvp-v0.1.3` | `0f14fdf` | Explicit SameSite configuration; preserved reference            |
| `backend-mvp-v0.1.4` | `fd21ac0` | Effective identity roles; current integration reference         |

The security response correction was integrated and tagged on
December 15, 2026, following PR #41. The password encoding
correction was integrated and tagged on December 22, 2026,
following PR #42. The SameSite correction was integrated through
PR #43 on December 26, and the current-user roles extension through
PR #44 on December 27. All earlier tags remain preserved.

Planned frontend release:

```text
frontend-mvp-v0.1.0
```

The Application Shell, Design Tokens, Shared UI, HTTP Client,
Session Authentication, User Registration, and Protected Navigation code references do not
constitute frontend releases.

The original backend MVP tag remains preserved. Future compatible
backend references may be established following independently
reviewed and validated contract extensions.

The exact frontend release commit and date will be established
after M10.

### 17.4. Release Documentation

The frontend MVP release documentation should identify:

- Frontend release reference.
- Compatible backend reference.
- Implemented capabilities.
- Automated validation results.
- Relevant coverage information.
- Browser and integration validation evidence.
- Known limitations.
- Required development environment.
- Deployment status.
- Future evolution considerations.

Historical backend and frontend release references must remain
distinguishable from current development references.

### 17.5. Planned Release Tag Creation

After the final validated implementation has been integrated into
`main`, the frontend release may be identified through an annotated
Git tag.

Illustrative release commands:

```bash
git switch main
git pull --ff-only
git status --short --branch
git tag -a frontend-mvp-v0.1.0 -m "Complete Metopa frontend MVP"
git push origin frontend-mvp-v0.1.0
```

These commands are reserved for the actual frontend MVP release.

The target commit, clean working tree, compatible backend revision,
and required validation must be verified before creating the tag.

An existing release tag must not be silently moved or replaced.

### 17.6. Frontend MVP Completion

The frontend MVP is complete when the approved requirements, user
journeys, implementation responsibilities, integration contracts,
and applicable quality criteria have been satisfied.

The expected release includes:

- Public discovery and work details.
- Public reading.
- Registration and authentication.
- Personal library.
- Reading progress and resumption.
- Creator Studio.
- Work and cover management.
- Installment management.
- Page upload and organization.
- Protected creator preview.
- Publication.
- Eligible work deletion.
- Work reporting.
- Administrative moderation.
- Work restoration.
- Responsive and accessibility-oriented interface behavior.
- Shared visual and theme infrastructure.
- Reusable interface components.
- Shared HTTP integration infrastructure.
- Automated testing and continuous integration.
- Protected development integration.
- Versioned technical documentation.

The frontend must remain aligned with the verified compatible
backend API.

Known limitations must be documented.

Infrastructure completion alone does not establish functional MVP
completion.

### 17.7. Current Next Steps

The current frontend development branch is:

```text
feature/protected-navigation
```

It is the fourth planned frontend implementation branch of M03 —
HTTP and Authentication.

Latest validated code reference:

```text
4bf1b2a
```

Latest integrated frontend main reference:

```text
04a9398
```

Current backend integration reference:

```text
backend-mvp-v0.1.4
fd21ac09269271a8c7d859e2c9ba340e94405d3f
```

Four Protected Navigation implementation increments are complete and
synchronized with the remote branch. Actual application integration
and consolidated local validation are complete, with 546 tests in
31 files in both ordinary and coverage-enabled executions. Statements,
branches, functions and lines coverage are respectively 98.67%,
97.94%, 100% and 98.65%. The existing dependency inventory remains
unchanged. No additional versioned implementation correction was
required by the recorded manual integration scenarios.

The branch remains in documentation closure.

#### Completed Prerequisites

| Responsibility               | Integrated reference                  |
| ---------------------------- | ------------------------------------- |
| HTTP Client                  | Frontend PR #9 — `28a8fba`            |
| Security response correction | Backend PR #41 — `backend-mvp-v0.1.1` |
| Session Authentication       | Frontend PR #10 — `492103f`           |
| Password encoding correction | Backend PR #42 — `backend-mvp-v0.1.2` |
| User Registration            | Frontend PR #11 — `04a9398`           |
| Explicit SameSite policy     | Backend PR #43 — `backend-mvp-v0.1.3` |
| Effective current user roles | Backend PR #44 — `backend-mvp-v0.1.4` |

Required pre-merge and post-merge validation passed for these
integrated references. Backend v0.1.4 passed 530 tests; all historical
backend tags remain unchanged.

#### Protected Navigation Closure

Complete `feature/protected-navigation` by:

1. Finishing the six affected documentation updates.
2. Reviewing cross-document consistency, known limitations, verified
   v0.1.4 backend reference, the role contract and completed cookie hardening.
3. Confirming final documentation formatting and applicable consolidated
   validation. The complete code validation and coverage runs already passed;
   only documentation changes follow.
4. Reviewing Git whitespace checks and final documentation diff.
5. Confirming preservation of frontend dependency and configuration boundaries.
6. Committing and pushing the documentation increment.
7. Creating and reviewing the pull request in English Markdown.
8. Confirming required Frontend Validation on the final submitted revision.
9. Satisfying protected integration requirements.
10. Merging the development branch into main.
11. Synchronizing local main.
12. Reviewing the resulting post-merge CI execution.

A proposed documentation commit message is:

```text
docs: document protected navigation and backend integration validation
```

The final documentation commit identifier, pull request reference,
merge commit, and required remote validation results remain pending.
No frontend release tag should be created for this branch.

#### Next Frontend Development Branch

After Protected Navigation is integrated and post-merge validation is
confirmed, the next planned frontend branch is:

```text
ci/e2e-foundation
```

This is the fifth and final planned frontend branch of M03.
Establish Playwright, a compatible browser/runtime environment,
deterministic test accounts, isolated database and backend storage,
a pinned compatible backend revision, readiness checks, initial
authentication and access-boundary scenarios, and GitHub Actions
execution. Evaluate local macOS compatibility and the preferred
Linux CI environment rather than assuming browser compatibility.
Playwright is not installed and the precise dependency version and
increment plan are not established yet.

Preserve public route access, explicit login after registration,
safe destination restoration, backend-authoritative access outcomes
and session recovery. Existing manual checks and Vitest scenarios
remain regression evidence, not substitutes for automated browser
E2E execution. Review the remaining applicable M03 CSRF and session
expiry verification boundaries, without claiming exhaustive coverage
or a measured timeout that has not been established.

#### Remaining M03 Sequence

| Order | Repository | Branch                           | Status                                                              |
| ----- | ---------- | -------------------------------- | ------------------------------------------------------------------- |
| 1     | Frontend   | `feature/http-client`            | Completed — PR #9                                                   |
| 2     | Backend    | `fix/security-error-responses`   | Completed — PR #41                                                  |
| 3     | Frontend   | `feature/session-authentication` | Completed — PR #10                                                  |
| 4     | Frontend   | `feature/user-registration`      | Contract verification completed; paused for password correction     |
| 5     | Backend    | `fix/password-encoding`          | Completed — PR #42                                                  |
| 6     | Frontend   | `feature/user-registration`      | Completed — PR #11                                                  |
| 7     | Backend    | `fix/session-cookie-samesite`    | Completed — PR #43                                                  |
| 8     | Frontend   | `feature/protected-navigation`   | Contract verification completed; paused for effective roles         |
| 9     | Backend    | `feature/current-user-roles`     | Completed — PR #44                                                  |
| 10    | Frontend   | `feature/protected-navigation`   | Implementation and local validation complete; documentation closure |
| 11    | Frontend   | `ci/e2e-foundation`              | Planned                                                             |

Registration and Protected Navigation appear twice because contract
verification preceded the independent backend correction or extension
and resumed afterward. This does not increase the fixed 36-branch
frontend inventory. Independent backend responsibilities are excluded.

After all applicable M03 frontend implementations, backend integration,
tests, documentation, protected integration and post-merge checks have
been completed, formally review M03 completion criteria. Only after
completion advance to M04 — Public Discovery, maintaining its
existing planned scope.

### 17.8. Roadmap Maintenance

Update the roadmap when:

- A milestone is completed.
- A significant implementation responsibility is delivered.
- An integration finding changes planned implementation.
- A significant dependency or compatibility constraint changes.
- A planned branch requires substantial restructuring.
- An approved requirement changes.
- A release reference is established.

The roadmap does not require an update for every individual commit.

Detailed day-to-day implementation history remains available through
Git and pull requests.

Significant roadmap changes should document their rationale and impact.

Detailed architecture, technology, visual specifications, HTTP
contracts, and testing information should remain in their
corresponding reference documents.

Historical validation measurements must remain associated with their
actual implementation references and execution dates.

Current implementation status must distinguish:

- Planned responsibilities.
- Implemented responsibilities.
- Locally validated responsibilities.
- Manually verified backend contracts.
- Confirmed integration findings.
- Pending corrective implementation.
- Successfully integrated branches.
- Completed milestones.
- Established release references.

Pending integration results must not be anticipated or represented
as confirmed evidence.

Frontend branch counts must remain distinguishable from independently
planned backend corrections.

Branch and milestone completion percentages must not be interpreted
as equivalent units of functional progress or development effort.

Status tracking should support implementation rather than create
repetitive administrative work.

No fixed delivery dates are established by this roadmap.

The project prioritizes reliable incremental implementation over
arbitrary deadlines.

The roadmap exists to maintain focused development, architectural
consistency, and delivery of the complete approved Metopa frontend MVP.
