# Frontend MVP Roadmap

## 1. Purpose and Project Context

This document defines the incremental implementation roadmap for the Metopa
frontend Minimum Viable Product (MVP).

It establishes implementation milestones, development branches, dependencies,
functional responsibilities, requirement traceability, completion criteria,
and release preparation.

The roadmap prioritizes incremental delivery, maintainability, continuous
validation, and controlled architectural evolution.

Detailed technical specifications remain in their corresponding reference
documents.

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

### 1.3. Backend MVP Baseline

The backend MVP was completed on November 29, 2026.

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

This reference establishes the initial frontend integration baseline.

The original backend MVP tag must remain preserved.

Backend contract extensions may be introduced when verified frontend
integration requirements justify them.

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

The existence of a route, shared layout, design token, or reusable component
does not establish completion of the corresponding functional requirements.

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
- Keep documentation proportional to its purpose.

The roadmap establishes implementation order rather than fixed delivery dates.

Branches may be split, combined, or renamed when justified without silently
changing the approved MVP scope.

## 2. Milestone Plan and Current Progress

### 2.1. Milestone Status Register

Documentation snapshot: December 8, 2026.

| ID  | Milestone                             | Status      | Completion Date  |
| --- | ------------------------------------- | ----------- | ---------------- |
| M01 | Technical Foundation                  | Completed   | December 3, 2026 |
| M02 | Visual Foundation and Navigation      | In progress | Not established  |
| M03 | HTTP and Authentication               | Planned     | Not established  |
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

It does not imply that every milestone is technically dependent on every
immediately preceding milestone.

For example, Creator Work Management primarily depends on the application
foundation and authentication infrastructure rather than personal library
functionality.

### 2.3. Development Branch Inventory

The original M01 through M09 implementation plan contained 35 development
branches.

The additional Technical Foundation documentation closure branch increased
the inventory to 36.

| Milestone | Planned Inventory | Completed | In Progress | Not Started |
| --------- | ----------------: | --------: | ----------: | ----------: |
| M01       |                 5 |         5 |           0 |           0 |
| M02       |                 3 |         1 |           1 |           1 |
| M03       |                 5 |         0 |           0 |           5 |
| M04       |                 3 |         0 |           0 |           3 |
| M05       |                 4 |         0 |           0 |           4 |
| M06       |                 3 |         0 |           0 |           3 |
| M07       |                 5 |         0 |           0 |           5 |
| M08       |                 5 |         0 |           0 |           5 |
| M09       |                 3 |         0 |           0 |           3 |
| **Total** |            **36** |     **6** |       **1** |      **29** |

Candidate M10 stabilization branches remain conditional and are excluded
from this fixed planning reference.

Approximately 16.67% of the current branch inventory has been completed
and integrated.

Branch counts represent organizational progress rather than equivalent units
of development effort or functional completion.

### 2.4. Current Development Reference

| Reference             | Value                   |
| --------------------- | ----------------------- |
| Current milestone     | M02                     |
| Development branch    | `feature/design-tokens` |
| Latest code commit    | `1898b74`               |
| Current phase         | Documentation closure   |
| Code increments       | 6 of 6 completed        |
| Total increments      | 6 of 7 completed        |
| Protected integration | Pending                 |

The Application Shell was previously integrated through pull request #6.

Its merge commit is `3fa7fa5`.

All six design tokens code increments have been committed and pushed.

Consolidated local automated validation was successfully executed on
December 7, 2026, against the code implementation and the documentation
revision available at that time.

Documentation refinement and consolidated automated revalidation were
completed on December 8, 2026.

Local browser inspection has been partially confirmed, with no application
defect requiring a code correction identified.

Final evidence documentation, applicable manual validation confirmation,
and protected integration remain pending.

Detailed validation evidence is maintained in
[Testing Strategy](./TESTING.md).

### 2.5. Automated Quality Baseline

| Metric             | Technical Foundation | Application Shell | Design Tokens |
| ------------------ | -------------------: | ----------------: | ------------: |
| Test files         |                    1 |                 5 |             7 |
| Passing tests      |                    2 |                33 |            55 |
| Statement coverage |                  50% |            95.45% |        98.36% |
| Branch coverage    |                 100% |            87.50% |        95.65% |
| Function coverage  |                 100% |              100% |          100% |
| Line coverage      |                  50% |            95.45% |        98.33% |

These measurements correspond to distinct implementation baselines.

The Design Tokens coverage values were confirmed by the consolidated
December 7 execution.

Detailed test scenarios, historical measurements, and coverage findings
remain in [Testing Strategy](./TESTING.md).

Dependency inventories, runtime versions, and detailed build measurements
remain in [Technology Stack](./TECH_STACK.md).

Automated quality metrics must not be interpreted as a functional completion
percentage.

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

The planning branch established nine detailed technical documents and
updated the README documentation index.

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

The ruleset restricts force pushes and deletion of the protected branch.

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

The initial local and remote automated baseline contained two passing tests
in one test file.

The additional documentation closure branch established practical validation
of the protected pull request workflow.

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

No additional standalone Technical Foundation documentation branch is
required solely to record the completed integration.

Completion of M01 does not establish implementation of the frontend
functional MVP.

## 4. M02 — Visual Foundation and Navigation

**Status:** In progress.

### 4.1. Objective and Dependencies

Establish application composition, shared layouts, client-side routing,
visual identity, theme management, and initial reusable interface components.

Dependency:

- Completed M01 — Technical Foundation.

The required dependency has been satisfied.

### 4.2. Development Branches

| Branch                      | Responsibility                              | Status      |
| --------------------------- | ------------------------------------------- | ----------- |
| `feature/application-shell` | Application composition, routing, layouts.  | Completed   |
| `feature/design-tokens`     | Shared visual values and theme foundations. | In progress |
| `feature/shared-ui`         | Initial reusable interface components.      | Planned     |

The milestone does not require backend-dependent functionality.

### 4.3. Application Shell

**Branch:** `feature/application-shell`.

**Status:** Completed and integrated.

**Pull request:** [Pull Request #6](https://github.com/WardAndre/metopa-frontend/pull/6).

**Merge commit:** `3fa7fa5`.

**Historical validated code reference:** `343c68e`.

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

The Management Layout uses an explicit presentation context to distinguish
Creator Studio from administrative moderation.

This context does not establish authorization.

The Reader Layout remains independent of general application navigation.

The client-side fallback does not independently establish an HTTP 404
response.

All feature-specific routes remain temporary representations until their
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

All seven code increments were committed and pushed.

Documentation was completed as a separate implementation responsibility
within the same branch.

#### Recorded Validation

Local validation date: December 4, 2026.

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      5 |
| Automated tests    |     33 |
| Failed tests       |      0 |
| Statement coverage | 95.45% |
| Branch coverage    | 87.50% |
| Function coverage  |   100% |
| Line coverage      | 95.45% |

Formatting, linting, TypeScript validation, automated tests, coverage,
and the production build completed successfully.

The recorded dependency audit reported zero known vulnerabilities at the
time of execution.

The branch was subsequently integrated through pull request #6.

Detailed remote execution metrics and a complete manual browser validation
record are not reproduced here.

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
- [x] Implementation and documentation changes committed and pushed.
- [x] Pull request integration completed.
- [x] Development branch merged into `main`.

The Application Shell is complete as an integrated development branch.

Its completion does not independently establish complete browser
compatibility, accessibility conformance, functional screen implementation,
or M02 completion.

### 4.4. Design Tokens and Theme Foundation

**Branch:** `feature/design-tokens`.

**Status:** In progress.

**Code implementation:** Completed.

**Latest validated code reference:** `1898b74`.

**Current phase:** Documentation closure.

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

All six code increments have been committed and pushed.

The seventh increment consolidates documentation and prepares the branch
for protected integration.

Planned documentation commit:

```text
docs: document design tokens and theme foundations
```

The documentation commit identifier will be established after the changes
have been committed.

#### Increment Responsibilities

| Increment                        | Implemented Responsibility                                                                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 — Shared design tokens         | Shared stylesheet organization, system font stack, typography, spacing, borders, radii, and global style consumption.                           |
| 2 — Light and dark themes        | Semantic color values, native `color-scheme` behavior, and CSS `light-dark()` resolution.                                                       |
| 3 — Application theme management | ThemeProvider, shared context, system preference subscriptions, effective theme resolution, preference persistence, and lifecycle cleanup.      |
| 4 — Theme preference control     | Native ThemeSelector, integration into Main and Management layouts, context tests, and application integration tests.                           |
| 5 — Layout token migration       | Token-based Main, Management, Reader, and SkipLink styling.                                                                                     |
| 6 — Visual accessibility         | Shared focus indicators, semantic control boundaries, interactive target sizing, responsive refinements, and initial forced-colors adaptations. |
| 7 — Documentation closure        | Cross-document consistency, accurate validation records, final review, and integration preparation.                                             |

The first six increments are complete.

The seventh increment remains in progress.

#### Established Visual and Theme Capabilities

The current implementation establishes:

- Shared structural and semantic design tokens.
- Light and dark color palettes.
- System, light, and dark theme preferences.
- Application-wide ThemeProvider.
- Shared typed ThemeContext and `useTheme()` Hook.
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

Detailed token values, palettes, responsive conventions, and accessibility
considerations remain in [Design System](./DESIGN_SYSTEM.md).

#### Current Application Composition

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

The shared theme infrastructure does not depend on application-level
provider implementation.

Feature directories will be introduced when their corresponding
responsibilities emerge.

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

Validation date: December 7, 2026.

Validated code reference: `1898b74`.

The execution included the documentation revision available at that time.

Executed commands:

```bash
npm run format
npm run check
npm run test:coverage
git --no-pager diff --check
git --no-pager diff --stat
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

Recorded results:

| Metric                         | Result |
| ------------------------------ | -----: |
| Test files passed              |      7 |
| Automated tests passed         |     55 |
| Automated tests failed         |      0 |
| Statement coverage             | 98.36% |
| Branch coverage                | 95.65% |
| Function coverage              |   100% |
| Line coverage                  | 98.33% |
| Ordinary test duration         | 9.46 s |
| Coverage execution duration    | 8.91 s |
| Transformed production modules |    106 |
| Production build duration      | 419 ms |

The implementation adds 22 automated tests relative to the Application Shell
baseline.

The current provider, selector, and shared context achieved complete
coverage across the four reported source coverage metrics.

The uncovered application entry point and Management Layout branch remain
documented in [Testing Strategy](./TESTING.md).

Detailed bundle measurements remain in
[Technology Stack](./TECH_STACK.md).

The consolidated execution confirms a fresh coverage measurement after the
CSS-only implementation increments.

It does not validate documentation modifications introduced afterward.

#### Infrastructure Preservation

The design tokens branch introduces no additional production or development
dependencies.

It preserves the established:

- Runtime and dependency baseline.
- React Router configuration.
- Vite and TypeScript configuration.
- Formatting and linting infrastructure.
- Vitest and Testing Library configuration.
- Coverage configuration.
- npm validation commands.
- GitHub Actions workflow.
- Repository protection requirements.

No backend changes are required.

#### Manual Browser Validation

Applicable manual review includes:

- Light, dark, and system theme behavior.
- Theme preference restoration and navigation continuity.
- Native theme control appearance and keyboard behavior.
- Dedicated public reader and creator preview presentation.
- Focus indicator visibility.
- Skip link presentation and activation.
- Interactive control contrast and target dimensions.
- Responsive navigation and layout behavior.
- Browser zoom and content reflow.
- Forced-colors behavior where supported.
- Modern CSS feature compatibility.
- Initial theme presentation.
- Browser console diagnostics.

Representative viewport widths and detailed browser checklists remain in
[Testing Strategy](./TESTING.md).

A complete manual browser validation record has not been explicitly
confirmed.

Unchecked or unavailable validation scenarios must not be reported as
passed.

The implementation targets applicable WCAG 2.2 Level AA requirements
without claiming complete conformance.

#### Current Limitations

The current branch does not establish:

- A complete general-purpose shared component library.
- A complete final brand identity.
- Complete browser compatibility.
- Complete WCAG conformance.
- Account-synchronized theme preferences.
- Live cross-tab preference synchronization.
- Guaranteed absence of initial theme presentation differences.
- Backend integration.
- Authentication or authorization.
- Functional public reading or creator preview.
- Production deployment readiness.

The selected CSS and browser capabilities must be evaluated in intended
browser environments.

#### Documentation Closure Scope

| Document                | Responsibility                                |
| ----------------------- | --------------------------------------------- |
| `README.md`             | Current project status and development guide. |
| `docs/ARCHITECTURE.md`  | Theme composition and dependency boundaries.  |
| `docs/DESIGN_SYSTEM.md` | Implemented visual foundations.               |
| `docs/TECH_STACK.md`    | Technology and dependency baseline.           |
| `docs/TESTING.md`       | Tests, coverage, and validation requirements. |
| `docs/ROADMAP.md`       | Implementation and integration progress.      |

The documentation increment must preserve consistency with actual
implementation behavior.

It does not introduce additional application functionality.

#### Design Tokens Completion Criteria

Implemented and validated responsibilities:

- [x] Shared stylesheet and design token infrastructure established.
- [x] Typography, spacing, borders, and semantic colors implemented.
- [x] Light and dark themes implemented.
- [x] Application ThemeProvider and shared context implemented.
- [x] System and explicit preference handling implemented.
- [x] Browser-local preference persistence implemented.
- [x] Recoverable storage failure handling implemented.
- [x] System subscription and document lifecycle cleanup implemented.
- [x] Native ThemeSelector implemented.
- [x] ThemeSelector integrated into Main and Management layouts.
- [x] Shared layouts and SkipLink migrated to design tokens.
- [x] Dedicated reader presentation established.
- [x] Shared focus and interactive target conventions implemented.
- [x] Initial forced-colors adaptations implemented.
- [x] Provider, selector, and application integration tests implemented.
- [x] Existing routing and layout regression coverage preserved.
- [x] Six code increments committed and pushed.
- [x] Consolidated local automated validation completed.
- [x] All 55 automated tests passing.
- [x] Fresh consolidated coverage generated and reviewed.
- [x] Production build validated.

Remaining closure responsibilities:

- [ ] Applicable manual browser validation confirmed.
- [ ] Applicable responsive and accessibility findings reviewed.
- [ ] Unavailable or unverified scenarios documented.
- [ ] Documentation refinement completed.
- [ ] Cross-document consistency reviewed.
- [ ] Final documentation revision formatted and validated.
- [ ] Final coverage findings reviewed where applicable.
- [ ] Final Git diff reviewed.
- [ ] Documentation changes committed and pushed.
- [ ] Pull request created and reviewed.
- [ ] Required Frontend Validation satisfied.
- [ ] Applicable repository integration requirements satisfied.
- [ ] Development branch merged into `main`.
- [ ] Local main branch synchronized.
- [ ] Post-merge CI execution reviewed.

The branch remains in progress until its applicable closure criteria have
been satisfied.

### 4.5. Shared UI Components

**Planned branch:** `feature/shared-ui`.

**Status:** Planned.

#### Objective and Dependencies

Introduce the initial reusable interface components required by upcoming
functional features.

Dependencies:

- Completed Application Shell integration.
- Completed Design Tokens integration.
- Established visual conventions.
- Established component testing infrastructure.

The branch should begin after successful protected integration of
`feature/design-tokens`.

#### Candidate Components

| Component          | Intended Responsibility                      |
| ------------------ | -------------------------------------------- |
| Button             | Shared actionable control.                   |
| Input              | Accessible form input.                       |
| Select             | Accessible selection control.                |
| LoadingIndicator   | Pending operation feedback.                  |
| EmptyState         | Contextual empty collection information.     |
| ErrorState         | Contextual operation failure information.    |
| Dialog             | Accessible contextual interaction container. |
| ConfirmationDialog | Confirmation of consequential operations.    |

The final initial component inventory must be reviewed against actual MVP
requirements before implementation.

Not every candidate must be implemented immediately.

The existence of a candidate does not establish a mandatory implementation
requirement.

Existing ThemeSelector and SkipLink components should remain focused unless
a concrete shared abstraction requirement emerges.

#### Implementation Principles

Shared components should:

- Consume established design tokens.
- Respect light and dark themes.
- Prefer native HTML semantics.
- Preserve accessible names and interaction behavior.
- Use established focus conventions.
- Respect interactive target sizing.
- Support flexible and responsive layouts.
- Expose explicit typed component contracts.
- Remain independent of feature-specific business behavior.
- Include appropriate automated tests.

An external UI component framework is not required.

The branch must not introduce a separate visual system.

#### Completion Criteria

- [ ] Initial component inventory reviewed.
- [ ] Required initial shared components implemented.
- [ ] Typed component contracts established.
- [ ] Shared design tokens consumed.
- [ ] Theme behavior preserved.
- [ ] Applicable semantics, keyboard interaction, and focus behavior validated.
- [ ] Relevant loading, disabled, empty, and error states covered.
- [ ] Component tests implemented.
- [ ] Existing regression tests passing.
- [ ] Applicable responsive and accessibility review completed.
- [ ] Relevant documentation updated.
- [ ] Integrated local validation and coverage reviewed.
- [ ] Final Git diff reviewed.
- [ ] Implementation and documentation changes committed and pushed.
- [ ] Required remote validation satisfied.
- [ ] Protected integration completed.
- [ ] Main branch CI execution reviewed.

The exact implementation increments will be established when the branch
begins.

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
- [ ] Design Tokens documentation and closure validation completed.
- [ ] Design Tokens protected integration completed.
- [ ] Required initial shared interface components implemented.
- [ ] Complete milestone automated regression validation passed.
- [ ] Applicable responsive and accessibility review completed.
- [ ] Known browser and accessibility limitations documented.
- [ ] Relevant documentation updated.
- [ ] All required milestone branches integrated into `main`.
- [ ] Resulting continuous integration executions reviewed.
- [ ] Formal milestone closure conditions satisfied.

M02 remains in progress.

M03 should begin after formal completion of M02.

### 4.7. Expected Outcome

The frontend will provide a consistent, accessible-oriented visual and
navigation foundation with reusable interface components, ready for HTTP
integration and functional feature development.

No complete backend-dependent frontend functionality is required to achieve
this milestone.

## 5. M03 — HTTP and Authentication

**Status:** Planned.

### 5.1. Objective and Dependencies

Establish the frontend and backend communication boundary and implement
the authentication lifecycle.

Dependencies:

- M01 — Technical Foundation.
- M02 — Visual Foundation and Navigation.
- Verified backend authentication and security contracts.

### 5.2. Development Branches

| Branch                           | Responsibility                                     |
| -------------------------------- | -------------------------------------------------- |
| `feature/http-client`            | Shared HTTP infrastructure and local connectivity. |
| `feature/session-authentication` | Session initialization, login, logout, and CSRF.   |
| `feature/user-registration`      | Account registration.                              |
| `feature/protected-navigation`   | Session-aware navigation and protected routes.     |
| `ci/e2e-foundation`              | Initial Playwright integration environment.        |

### 5.3. Implementation Responsibilities

#### HTTP Client

Introduce shared Fetch-based infrastructure supporting:

- Relative API paths.
- Vite development proxy.
- HTTP request construction.
- JSON requests and responses.
- Empty response handling.
- Form-encoded requests.
- Multipart requests.
- HTTP status and error normalization.
- Network failure handling.
- Request cancellation.
- CSRF header integration.

The HTTP client must remain independent of feature-specific business
operations.

#### Session Authentication

Implement the existing backend HTTP session model, including CSRF
retrieval, form-encoded login, authenticated identity retrieval, session
initialization, logout, expired session handling, and session-dependent
state invalidation.

Session state must distinguish:

- Checking.
- Authenticated.
- Unauthenticated.
- Error.

Unexpected network failures must not automatically become unauthenticated
states.

Non-sensitive theme preferences remain independent of authenticated state.

#### Registration

Implement required fields, backend-aligned validation, registration
submission, duplicate account feedback, successful registration feedback,
and navigation to authentication.

No separate reader or creator role selection is required.

Successful registration must not independently establish an authenticated
session without backend confirmation.

#### Protected Navigation

Introduce authentication requirements, safe internal return destinations,
session-aware navigation, access-denied feedback, and administrative
access handling where supported by verified identity information.

Frontend route protection does not replace backend authorization.

#### End-to-End Foundation

Introduce Playwright with:

- An initial Chromium browser project.
- An explicit backend revision.
- Isolated PostgreSQL and backend file storage.
- Controlled test accounts.
- Application readiness checks.
- Initial authentication E2E scenarios.
- GitHub Actions integration.

Linux-based CI is the preferred initial execution environment.

Compatibility with the existing local development environment must be
evaluated rather than assumed.

### 5.4. Backend Contract Verification

Before completing authentication, verify:

- Exact CSRF response representation.
- CSRF header and token lifecycle.
- Login success and failure responses.
- Session cookie behavior.
- Current authenticated identity representation.
- Logout behavior.
- Administrative authorization information.

The documented `/api/auth/me` example does not establish the complete
identity response contract.

If necessary, evaluate the smallest appropriate backend contract extension.

Detailed HTTP contracts remain in [API Integration](./API_INTEGRATION.md).

### 5.5. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-001 to RF-006; applicable RF-063 to RF-069 |
| Screens      | T04, T05, shared authenticated navigation     |
| Journeys     | J-02                                          |
| E2E groups   | E2E-03, E2E-04, applicable E2E-15 cases       |

### 5.6. Completion Criteria

- [ ] Shared HTTP client operational.
- [ ] Local frontend and backend communication validated.
- [ ] Authentication contracts verified.
- [ ] CSRF lifecycle validated.
- [ ] Session initialization operational.
- [ ] Login and logout operational.
- [ ] Registration operational.
- [ ] Expired session handling implemented.
- [ ] Protected navigation operational.
- [ ] Public navigation remains accessible.
- [ ] Initial Playwright infrastructure established.
- [ ] Relevant HTTP and authentication tests passing.
- [ ] Initial E2E scenarios passing.
- [ ] Required CI checks passing.
- [ ] Milestone changes integrated into `main`.

### 5.7. Expected Outcome

The frontend can communicate reliably with the backend, register accounts,
authenticate users, and provide session-aware navigation.

Subsequent protected functionality can reuse the established integration
infrastructure.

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

#### Search and Filtering

Support title search, genre filtering, combined criteria, clearing
criteria, pagination reset, URL-based state, request cancellation, and
prevention of stale response replacement.

The frontend must not independently reproduce backend search and filtering
over incomplete local collections.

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

### 6.5. Requirement Traceability

| Category     | References                                    |
| ------------ | --------------------------------------------- |
| Requirements | RF-007 to RF-014; applicable RF-063 to RF-069 |
| Screens      | T01, T02                                      |
| Journeys     | Discovery portion of J-01                     |
| E2E groups   | E2E-01                                        |

### 6.6. Completion Criteria

- [ ] Public work retrieval operational.
- [ ] Backend pagination operational.
- [ ] Title search operational.
- [ ] Genre filtering operational.
- [ ] Combined search and filtering operational.
- [ ] Discovery URL state operational.
- [ ] Public cover presentation operational.
- [ ] Work details operational.
- [ ] Published installment collection displayed.
- [ ] Loading, empty, and error states handled.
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

Implement public reading with the presentation modes and reading directions
defined by the backend.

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
public page content access, shared presentation, Reader Layout integration,
and unavailable-content handling.

Public reading must remain accessible without authentication.

The existing reader placeholders must be replaced with functional behavior.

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
detection, preserved artwork proportions, responsive reading, and contextual
loading and failure handling.

Backend page ordering remains authoritative.

#### Reader Navigation

Support previous and next available installments, appropriate end-of-content
behavior, return navigation to work details, navigation boundaries,
selective adjacent content preloading, and contextual recovery.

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

Visitors and authenticated users can complete the public discovery and
reading journey.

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

Implement meaningful authenticated position persistence, existing progress
updates, duplicate write prevention, pending update coordination, failure
handling, and relevant state invalidation after session changes.

Uncontrolled concurrent mutations must not overwrite newer reading
positions.

Progress persistence must not require library membership.

Progress failures must not unnecessarily interrupt public reading.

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

M06 precedes this milestone in the preferred implementation sequence but
is not a direct technical prerequisite.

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

Establish authenticated Studio navigation, owned work retrieval, work
identification, available publication and visibility information, empty
collections, loading and error feedback, and management navigation.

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

Implement owned work details, reusable metadata editing, resource state
presentation, owned installment information, and contextual management
navigation.

Complete installment creation and editing functionality will be introduced
during M08.

#### Cover Management

Support file selection, preliminary validation, multipart upload,
replacement, removal, protected cover retrieval, local preview where
appropriate, operation feedback, and image refresh after mutations.

Local object URLs should be cleaned up where applicable.

#### Work Deletion

Determine deletion eligibility from authoritative resource information,
request explicit confirmation, submit deletion, handle conflicts, reconcile
resource state, and return to the owned work collection.

Works containing installments cannot be deleted under the approved
backend business rule.

The frontend must not implement cascading installment or page deletion.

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

If visibility information is unavailable through the existing owned work
contract, evaluate an appropriate backend extension.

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

Authenticated creators can create, inspect, edit, and manage their owned
works.

Creator Studio provides the foundation for installment creation and
publication.

## 10. M08 — Creator Publication

**Status:** Planned.

### 10.1. Objective and Dependencies

Implement installment creation, draft management, page uploads, page
organization, protected preview, and publication.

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

Implement owned installment retrieval, creation forms, installment type,
number and title, draft detail retrieval, eligible metadata editing,
eligible draft deletion, and publication status representation.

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

#### Page Management

Implement ordered page presentation, protected page content access,
accessible reordering, complete ordered identifier submission, removal
confirmation, page removal, and authoritative state refresh.

Reordering must not depend exclusively on drag-and-drop.

#### Draft Preview

Implement owner-restricted work and installment retrieval, protected page
access, shared reader presentation, correct reading mode and direction,
clear preview context, and return navigation.

Creator preview must not create or update personal reading progress.

The existing preview placeholder must be replaced with functional protected
content retrieval.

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

Previously implemented work and public reading operations also participate
in this milestone.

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

Implement work-level reporting and the minimum administrative moderation
workflow.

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

#### Moderation Resolution

Support resolution without restriction, resolution with restriction,
confirmation of consequential operations, authoritative report state
refresh, and invalid transition handling.

Supported decisions follow the backend contract.

#### Work Restoration

Identify eligible restricted work contexts, initiate restoration through
the relevant report, request explicit confirmation, submit the restoration,
and refresh relevant report and work information.

Restoration must not overwrite the original resolution decision.

A separate administrative work management dashboard remains outside the
approved MVP scope.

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

Authorized administrators can review reports, apply supported moderation
decisions, restrict works, and restore eligible restricted works.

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
- Verified backend integration baseline.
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

These branches are conditional.

Create them only when corresponding stabilization work is justified.

Additional focused correction branches may be introduced as required.

### 12.3. Functional and Cross-Feature Regression

Review all approved functional requirements, primary screens, auxiliary
interfaces, and user journeys.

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

Incomplete approved requirements must be resolved or explicitly reviewed
before declaring the MVP complete.

### 12.4. End-to-End Regression

Review and execute all fifteen required E2E scenario groups.

The actual number of E2E test cases may exceed fifteen.

Required scenarios must be stable and passing.

The authoritative test scenarios remain in
[Testing Strategy](./TESTING.md).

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

Address unintended horizontal overflow, inaccessible controls, and broken
content layouts.

The application targets WCAG 2.2 Level AA.

Known limitations must be documented accurately.

Generic page identification does not establish a complete accessible
equivalent of visual storytelling artwork.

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

### 12.7. Security and Dependency Review

Verify applicable:

- Authentication and session boundaries.
- Session expiration and logout.
- Private state invalidation.
- CSRF integration.
- Administrative authorization.
- Creator ownership.
- Draft privacy.
- Restricted content visibility.
- Safe rendering of user-generated text.
- Safe authentication return destinations.

Backend authorization remains authoritative.

Review runtime compatibility, dependency inventory, lockfile consistency,
known vulnerability advisories, unnecessary dependencies, and relevant
licensing considerations.

An npm audit result does not independently establish application security.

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

The frontend tag must not replace or alter the original backend MVP tag.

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

MVP completion does not automatically establish public production launch
readiness.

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
10. Execute final integrated local validation.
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

### 13.2. Branch Naming

| Prefix      | Responsibility                                              |
| ----------- | ----------------------------------------------------------- |
| `feature/`  | New functional capabilities.                                |
| `fix/`      | Functional or technical corrections.                        |
| `refactor/` | Internal restructuring without intended behavioral changes. |
| `test/`     | Testing and regression improvements.                        |
| `docs/`     | Documentation changes.                                      |
| `chore/`    | Maintenance and development tooling.                        |
| `ci/`       | Continuous integration infrastructure.                      |
| `perf/`     | Justified performance improvements.                         |

Branch names should describe focused implementation responsibilities.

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

Implementation, testing, and documentation may be separated into focused
commits within the same branch.

A milestone may contain multiple independently reviewed pull requests.

### 13.4. Pull Request Conventions

Pull requests should remain focused and reviewable.

Descriptions use English Markdown.

Recommended structure:

```markdown
## Summary

## Changes

## Validation

## Architecture Notes
```

Additional sections may include known limitations, backend integration
implications, screenshots, out-of-scope responsibilities, and next steps.

Validation claims must reflect checks actually performed.

Draft pull requests may be used when early CI feedback is useful.

A successful CI execution does not independently establish readiness
for integration.

### 13.5. Local Validation

Focused validation should be used during active implementation.

Before finalizing a functional development branch, execute applicable
integrated validation:

```bash
npm run format
npm run check
npm run test:coverage

git --no-pager diff --check
git --no-pager diff --stat
```

Run applicable browser-based E2E scenarios after the corresponding
infrastructure becomes available.

Documentation-only work may consolidate validation after affected
documents have been updated.

The complete validation workflow does not need to execute after every
individual documentation edit.

Documentation review must also verify internal consistency, links, scope,
implementation status, and accuracy of validation claims.

Formatting and application tests do not independently verify all
documentation statements.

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

Browser-based E2E validation may become an additional required status
check after the infrastructure is operational, reliable, and deliberately
configured.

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

Earlier successful CI executions must not be treated as validation of
subsequently modified revisions.

Repository protection must not be disabled solely to bypass failed
validation.

### 13.8. Post-Merge Validation

After integration:

1. Synchronize the local `main` branch.
2. Confirm intended changes are integrated.
3. Review the CI execution triggered on `main`.
4. Investigate unexpected failures.
5. Record relevant completion evidence.

Corrective changes must follow the established development branch and
protected pull request workflow.

Direct corrective pushes to `main` are not part of the established
integration strategy.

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

Requirements apply according to the nature and scope of each milestone.

Documentation and infrastructure changes must not be evaluated against
unrelated functional acceptance criteria.

A milestone must not be marked complete solely because its planned
branches have been merged.

Detailed acceptance checklists remain in [Testing Strategy](./TESTING.md).

### 13.10. Completion Evidence

Milestone completion should be supported by integrated changes, actual
validation results, applicable manual observations, verified
implementation outcomes, and Git or pull request history.

Completion dates must reflect actual satisfaction of applicable criteria.

A documentation revision prepared before final integration may record
the outstanding integration responsibilities.

The confirmed status and completion date may be recorded during the
next relevant documentation update.

A separate documentation-only branch is not required solely to update
the status of its own previously completed integration.

This convention was applied to M01 and remains applicable to subsequent
milestones.

## 14. Backend Integration Workflow

### 14.1. Integration Principles

The frontend must preserve the established backend reference and avoid
speculative backend changes.

Potential integration limitations include:

- Incomplete authenticated identity information.
- Missing creator-facing visibility information.
- Insufficient moderation response details.
- Missing restoration eligibility information.
- Limited personal library presentation data.

These are verification responsibilities rather than confirmed backend
defects.

Frontend implementations must not invent unsupported request fields,
response fields, endpoint paths, or business capabilities.

### 14.2. Contract Verification

Before implementing a backend-dependent responsibility:

1. Identify the affected frontend requirement.
2. Review the documented API contract.
3. Inspect relevant backend DTOs, controllers, and tests.
4. Verify actual endpoint behavior.
5. Determine whether the existing contract is sufficient.
6. Document relevant integration decisions.

Detailed endpoint contracts remain in
[API Integration](./API_INTEGRATION.md).

### 14.3. Backend Contract Extensions

When a verified limitation requires a backend change:

1. Evaluate the smallest appropriate contract extension.
2. Implement the change in the backend repository.
3. Add or update corresponding backend tests.
4. Update backend API documentation.
5. Review and merge the backend pull request.
6. Establish the updated integration reference.
7. Continue the affected frontend implementation.

Frontend features must not depend on unimplemented backend changes.

The original backend MVP tag remains preserved.

The Application Shell and Design Tokens implementations require no
modification of the established backend reference.

### 14.4. Backend Validation Boundary

Mocked HTTP tests verify request construction and response interpretation.

They do not independently establish compatibility with the actual backend.

Real backend integration and applicable browser-based workflows must be
validated during their corresponding functional milestones.

Backend authentication, authorization, resource ownership, publication
state, and moderation state remain authoritative.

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

M02 establishes shared structural, visual, navigation, and accessibility
foundations.

Cross-cutting requirements must be implemented incrementally rather than
postponed until M10.

The Application Shell and Design Tokens implementations do not independently
establish complete satisfaction of RF-063 to RF-069.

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

Shared layouts and all thirteen route patterns were established during
M02.

Route representations and visual foundations do not establish completed
functional screens.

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

Shared infrastructure is introduced when corresponding responsibilities
emerge.

Planned feature directories do not need to exist before implementation.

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

All fifteen browser-based E2E scenario groups remain planned.

Access boundary scenarios should be introduced alongside the protected
capabilities they validate.

M10 reviews the complete required regression coverage.

The existing application, routing, provider, layout, and selector tests
do not replace browser-based E2E tests.

Detailed E2E acceptance scenarios remain in
[Testing Strategy](./TESTING.md).

## 16. Risks and Constraints

### 16.1. Local Development Compatibility

The current local development environment uses macOS Monterey on Intel
architecture.

Potential constraints include future runtime support, native dependency
compatibility, browser binaries, available memory, storage, and support
for modern CSS capabilities.

Mitigation:

- Preserve the documented runtime baseline.
- Validate dependencies before adoption.
- Prefer reproducible installations.
- Use Linux CI for initial browser-based testing.
- Verify actual browser capability support.
- Evaluate environment migration when justified.

Successful application builds do not establish compatibility with every
browser.

### 16.2. Backend Contract Gaps

Backend documentation examples may not describe complete response schemas.

Mitigation:

- Inspect actual DTOs and controllers.
- Review backend integration tests.
- Verify controlled HTTP requests.
- Avoid unsupported fields and operations.
- Introduce backend extensions only when justified.

Potential limitations must not be represented as confirmed defects before
verification.

### 16.3. Reader Complexity

Multiple presentation modes and reading directions introduce interaction
and testing complexity.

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

Artwork reading and uploads may introduce memory, storage, and network
constraints.

Mitigation:

- Use direct content URLs.
- Avoid unnecessary Base64 transformations.
- Coordinate sequential uploads initially.
- Preserve successful uploads after partial failures.
- Introduce progressive loading.
- Evaluate actual application performance.

### 16.5. Session and Authorization

Frontend navigation must remain consistent with backend authentication,
authorization, and ownership state.

Mitigation:

- Centralize shared session responsibilities.
- Verify CSRF lifecycle.
- Distinguish authentication and authorization failures.
- Invalidate private state following session changes.
- Preserve public content access.
- Keep presentation preferences independent of identity.

Protected and administrative route placeholders must not expose backend
resources before corresponding security integration is implemented.

### 16.6. Scope Expansion

Unapproved functionality may increase implementation and maintenance cost.

Mitigation:

- Use approved requirements as the scope reference.
- Review proposed additions explicitly.
- Avoid speculative infrastructure.
- Introduce shared components when concrete requirements justify them.
- Defer capabilities unnecessary for the MVP.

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

The repository protection configuration supports solo development while
preserving mandatory validation and pull request integration.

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

Existing visual and navigation accessibility foundations do not establish
complete WCAG conformance.

### 16.9. Continuous Integration Reliability

Potential constraints include dependency registry availability,
GitHub-hosted runner availability, runtime compatibility, external action
changes, and workflow configuration failures.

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

### 16.10. Theme and Browser Compatibility

The current implementation relies on modern native CSS and browser APIs.

Potential limitations include:

- CSS `light-dark()` support.
- Native control appearance differences.
- Browser storage restrictions.
- System preference detection availability.
- Initial theme presentation differences.
- Forced-colors environment availability.

Mitigation:

- Validate behavior in intended browsers.
- Preserve fallback behavior.
- Handle recoverable browser capability failures.
- Keep theme state independent of business state.
- Document unavailable or unverified environments.
- Introduce additional compatibility infrastructure only when justified.

The application does not currently maintain a comprehensive legacy
browser styling implementation.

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

Password recovery must be reconsidered before a public production launch.

The absence of a capability from the current roadmap does not establish
a permanent product exclusion.

The completed infrastructure and visual foundations do not modify these
scope boundaries.

### 17.2. Production Deployment Boundary

The frontend MVP roadmap focuses on functional implementation and
technical validation.

Public production deployment is not included in the initial implementation
milestones.

Before public launch, evaluate:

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
- Supported browser compatibility.
- Production performance.

The selected SPA hosting environment must support direct navigation to
valid client-side routes.

These responsibilities require separate launch-readiness review.

The established continuous integration workflow validates the frontend
but does not deploy it.

Repository protection does not establish production operational readiness.

### 17.3. Independent Versioning

Frontend and backend releases maintain independent version references.

Their version numbers do not need to match.

Compatibility must be documented through explicit integration references.

Existing backend release:

```text
backend-mvp-v0.1.0
```

Backend reference commit:

```text
4bfc47e
```

Planned frontend release:

```text
frontend-mvp-v0.1.0
```

The Application Shell and Design Tokens code references do not constitute
frontend releases.

The exact frontend release commit and date will be established after M10.

### 17.4. Release Documentation

The frontend MVP release documentation should identify:

- Frontend release reference.
- Compatible backend reference.
- Implemented capabilities.
- Automated validation results.
- Relevant coverage information.
- Known limitations.
- Required development environment.
- Deployment status.
- Future evolution considerations.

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

The target commit, clean working tree, compatible backend revision, and
required validation must be verified before creating the tag.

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
- Automated testing and continuous integration.
- Protected development integration.
- Versioned technical documentation.

The frontend must remain aligned with the verified compatible backend API.

Known limitations must be documented.

Infrastructure completion alone does not establish functional MVP
completion.

### 17.7. Current Next Steps

Complete `feature/design-tokens` by:

1. Finishing the affected documentation refinement.
2. Reviewing cross-document consistency.
3. Confirming applicable manual browser validation findings.
4. Documenting unavailable or unverified scenarios.
5. Validating the final documentation revision.
6. Reviewing consolidated coverage and the final Git diff.
7. Committing and pushing the documentation changes.
8. Creating and reviewing the pull request.
9. Confirming required Frontend Validation.
10. Satisfying protected integration requirements.
11. Merging the development branch into `main`.
12. Synchronizing local main and reviewing post-merge CI.

The next planned development branch is:

```text
feature/shared-ui
```

It belongs to M02 — Visual Foundation and Navigation.

Before implementation, review the initial shared component inventory
against actual upcoming functional requirements.

After completing and integrating Shared UI, review the applicable M02
closure criteria.

M03 should begin after formal completion of M02.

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

Detailed day-to-day implementation history remains available through Git
and pull requests.

Significant roadmap changes should document their rationale and impact.

Detailed architecture, technology, visual specifications, and testing
information should remain in their corresponding reference documents.

Status tracking should support implementation rather than create
repetitive administrative work.

No fixed delivery dates are established by this roadmap.

The project prioritizes reliable incremental implementation over
arbitrary deadlines.

The roadmap exists to maintain focused development, architectural
consistency, and delivery of the complete approved Metopa frontend MVP.
