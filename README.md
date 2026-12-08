# Metopa — Frontend

Metopa is a platform for publishing, discovering, and reading comics, manga,
webtoons, graphic novels, and other forms of visual storytelling.

This repository contains the web frontend of Metopa, developed as an independent
client-side rendered single-page application (SPA) designed to communicate with
the backend through a REST API.

The project prioritizes simplicity, maintainability, accessibility, and a
content-focused reading experience.

## Project Status

The Metopa frontend MVP is currently under development.

The backend MVP was completed on November 29, 2026, and is available in a
[separate repository](https://github.com/WardAndre/metopa).

The current frontend milestone is **M02 — Visual Foundation and Navigation**.

| Development Branch          | Status                           |
| --------------------------- | -------------------------------- |
| `feature/application-shell` | Completed — PR #6                |
| `feature/design-tokens`     | Implemented, integration pending |
| `feature/shared-ui`         | Planned                          |

M01 — Technical Foundation was completed on December 3, 2026.

The six code increments of `feature/design-tokens` have been implemented,
locally validated, committed, and pushed.

The latest validated code commit is `1898b74`.

Consolidated automated validation was successfully repeated on December 8,
2026, following documentation simplification and dependency inventory
reconciliation.

Local browser inspection identified no application defect requiring a code
correction. Complete manual browser validation remains unconfirmed.

Protected pull request integration remains pending.

Detailed validation evidence is maintained in the
[Testing Strategy](docs/TESTING.md).

### Implemented Capabilities

- React, TypeScript, and Vite application foundation.
- Reproducible dependency management.
- Declarative client-side routing through React Router.
- Main, Reader, and Management layouts.
- All thirteen planned MVP URL patterns.
- Shared navigation and unknown route handling.
- Responsive layout foundations.
- Route-specific document titles and navigation focus management.
- Keyboard-accessible skip links.
- Shared design tokens and semantic color values.
- Light, dark, and system theme preferences.
- Browser-local theme preference persistence.
- Dedicated dark reader presentation.
- Shared focus and interactive target sizing conventions.
- Initial forced-colors adaptations.
- Automated testing and coverage reporting.
- GitHub Actions continuous integration.
- Protected pull request integration.

The design tokens and theme management implementation remains on its
development branch until protected integration is completed.

### Current Limitations

Feature-specific routes currently render temporary placeholders.

Backend communication, authentication, public discovery, functional reading,
personal library management, creator publication, and administrative moderation
remain planned.

Routes intended for authenticated users and administrators do not yet retrieve
private resources or execute protected business operations.

The project has not established complete browser compatibility, WCAG
conformance, or production readiness.

## Technology Stack

| Technology            | Version or Reference |
| --------------------- | -------------------- |
| Node.js               | 22.23.5 LTS          |
| npm                   | 10.9.9               |
| React                 | 19.3.1               |
| React DOM             | 19.3.1               |
| React Router          | 8.5.3                |
| TypeScript            | 6.0.3                |
| Vite                  | 8.4.0                |
| CSS Modules           | Vite integration     |
| ESLint                | 10.16.0              |
| Prettier              | 3.10.1               |
| Vitest                | 5.1.2                |
| React Testing Library | 16.3.3               |
| jsdom                 | 31.0.1               |
| GitHub Actions        | GitHub-hosted CI     |

The application uses native CSS Custom Properties, `color-scheme`,
`light-dark()`, React Context, and browser APIs for theme management.

The design tokens implementation introduces no additional npm dependencies.

The project currently maintains three direct production dependencies and
twenty-one direct development dependencies.

Dependency declarations are maintained in `package.json`, exact dependency
resolutions in `package-lock.json`, and the required Node.js version in `.nvmrc`.

The Fetch API, Vite development proxy, session management, and Playwright
end-to-end testing will be introduced during subsequent implementation milestones.

For detailed technology decisions and dependency information, see the
[Technology Stack](docs/TECH_STACK.md).

## Architecture

The frontend follows a simplified feature-based architecture.

Its main responsibilities are separated into application composition,
feature-specific functionality, and reusable shared infrastructure.

The current high-level source organization is:

```text
src/
├── app/
│   ├── layouts/
│   ├── providers/
│   ├── router/
│   ├── App.test.tsx
│   └── App.tsx
├── shared/
│   ├── styles/
│   └── theme/
├── test/
│   └── setup.ts
├── index.css
└── main.tsx
```

- `app/`: application composition, routing, layouts, and providers.
- `shared/`: reusable styles, theme contracts, and interface infrastructure.
- `test/`: shared automated test initialization.

The planned `features/` area will be introduced incrementally as functional
implementation begins.

The six primary planned features are `auth`, `discovery`, `reader`, `library`,
`studio`, and `moderation`.

Directories and abstractions are introduced only when justified by actual
implementation requirements.

The current application composition is:

```text
App
└── ThemeProvider
    └── BrowserRouter
        └── AppRouter
            ├── MainLayout
            ├── ReaderLayout
            └── ManagementLayout
```

The frontend is responsible for presentation, interaction, navigation, and API
communication.

The backend remains authoritative for business rules, authentication,
authorization, resource ownership, and data persistence.

For detailed architectural responsibilities and dependency boundaries, see the
[Frontend Architecture](docs/ARCHITECTURE.md).

## Prerequisites

- Git.
- Node.js, as specified in `.nvmrc`.
- npm.
- A modern browser supporting the implemented native CSS capabilities.

A Node.js version manager such as NVM is recommended.

The established development environments include macOS Monterey on Intel
architecture and Linux-based continuous integration.

The current frontend runs independently of the backend and PostgreSQL.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/WardAndre/metopa-frontend.git
cd metopa-frontend
```

Select the required Node.js version:

```bash
nvm install
nvm use
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

The application is available by default at:

http://localhost:5173

The actual development server address is reported in the Vite terminal output.

### Inspecting the Application

Representative local routes:

| Application Area          | Path                |
| ------------------------- | ------------------- |
| Home                      | `/`                 |
| Login                     | `/login`            |
| Registration              | `/register`         |
| Personal Library          | `/library`          |
| Creator Studio            | `/studio`           |
| Administrative Moderation | `/admin/moderation` |
| Unknown Route             | `/unknown`          |

The public reader and creator preview can be inspected directly through:

```text
http://localhost:5173/works/example-work/read/example-installment
http://localhost:5173/studio/works/example-work/installments/example-installment/preview
```

These illustrative resource identifiers demonstrate frontend route matching
rather than retrieval of existing backend resources.

For the complete route reference, see the [Screen Mapping](docs/SCREEN_MAPPING.md).

### Production Build

Generate the production build:

```bash
npm run build
```

The generated static assets are available in `dist/`.

Preview the production build locally:

```bash
npm run preview
```

The preview server is intended for local validation rather than production
hosting.

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Starts the development server.                           |
| `npm run build`         | Validates TypeScript and generates the production build. |
| `npm run preview`       | Serves the production build locally.                     |
| `npm run lint`          | Runs ESLint.                                             |
| `npm run format`        | Formats supported files using Prettier.                  |
| `npm run format:check`  | Checks formatting without modifying files.               |
| `npm run typecheck`     | Validates TypeScript types.                              |
| `npm test`              | Runs Vitest in interactive watch mode locally.           |
| `npm run test:run`      | Runs all configured automated tests once.                |
| `npm run test:coverage` | Runs tests and generates coverage reports.               |
| `npm run check`         | Runs the complete local validation workflow.             |

## Code Quality and Testing

The project uses ESLint, Prettier, EditorConfig, TypeScript, Vitest, React Testing
Library, jsdom, and V8 coverage reporting.

Tests are colocated with their corresponding source files and prioritize
observable behavior.

Shared test initialization is maintained in `src/test/setup.ts`.

### Local Validation

Before finalizing a functional pull request, run:

```bash
npm run check
npm run test:coverage
```

The integrated validation workflow includes formatting, linting, TypeScript
validation, automated tests, and the production build.

Coverage reports are generated in `coverage/` and excluded from version control.

No mandatory minimum coverage percentage is currently enforced.

### Current Validation Baseline

The following results were recorded on December 7, 2026, for the code
implementation represented by commit `1898b74`, together with the documentation
revision available at the time of validation.

| Metric             | Result |
| ------------------ | -----: |
| Test files passed  |      7 |
| Tests passed       |     55 |
| Tests failed       |      0 |
| Statement coverage | 98.36% |
| Branch coverage    | 95.65% |
| Function coverage  |   100% |
| Line coverage      | 98.33% |

Formatting, linting, TypeScript validation, and the production build also
completed successfully.

The automated test suite covers application composition, layouts, routing,
navigation, theme management, preference persistence, and selected
accessibility-related interactions.

These results do not establish complete browser rendering correctness,
accessibility conformance, or backend integration.

Manual browser validation remains necessary for visual, responsive, and
accessibility-related behavior.

Playwright-based end-to-end testing is planned for M03.

For detailed test coverage, historical validation baselines, and testing
conventions, see the [Testing Strategy](docs/TESTING.md).

### Continuous Integration

The GitHub Actions workflow is maintained in
[`.github/workflows/frontend-ci.yml`](.github/workflows/frontend-ci.yml).

The `Frontend CI` workflow executes on pull requests targeting `main`, pushes
to `main`, and manual workflow dispatch.

The `Frontend Validation` job executes:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
```

The workflow uses an Ubuntu runner and the Node.js version defined in `.nvmrc`.

The current workflow does not require backend services or browser-based
end-to-end testing infrastructure.

### Editor Configuration

Shared VS Code settings and recommended extensions are maintained in `.vscode/`.

The recommended extensions are ESLint, Prettier, and GitHub Actions.

Visual Studio Code is recommended but not mandatory.

## Backend Integration

The frontend and backend are maintained in independent repositories.

| Reference          | Value                                                   |
| ------------------ | ------------------------------------------------------- |
| Backend repository | [WardAndre/metopa](https://github.com/WardAndre/metopa) |
| Backend MVP tag    | `backend-mvp-v0.1.0`                                    |
| Reference commit   | `4bfc47e`                                               |
| API prefix         | `/api`                                                  |
| Authentication     | HTTP session                                            |

The frontend will use the native Fetch API and shared HTTP infrastructure.

The existing backend session-based authentication and CSRF protection
mechanisms will be preserved.

The planned local integration environment is:

| Service                     | Default Address         |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend does not access PostgreSQL or backend file storage directly.

Relevant integration references:

- [Backend MVP Reference](https://github.com/WardAndre/metopa/tree/backend-mvp-v0.1.0).
- [Backend API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md).
- [Frontend API Integration Strategy](docs/API_INTEGRATION.md).

## Documentation

The detailed frontend MVP documentation is maintained in `docs/`.

| Document                                   | Responsibility                               |
| ------------------------------------------ | -------------------------------------------- |
| [Requirements](docs/REQUIREMENTS.md)       | Functional requirements and MVP scope.       |
| [User Journeys](docs/USER_JOURNEYS.md)     | User profiles and interaction flows.         |
| [Screen Mapping](docs/SCREEN_MAPPING.md)   | Screens, routes, and navigation.             |
| [Technology Stack](docs/TECH_STACK.md)     | Technologies and technical decisions.        |
| [Architecture](docs/ARCHITECTURE.md)       | Organization and dependency boundaries.      |
| [Design System](docs/DESIGN_SYSTEM.md)     | Visual foundations, themes, and components.  |
| [API Integration](docs/API_INTEGRATION.md) | HTTP contracts and backend integration.      |
| [Testing Strategy](docs/TESTING.md)        | Testing, coverage, and validation practices. |
| [Roadmap](docs/ROADMAP.md)                 | Milestones and implementation progress.      |

Each document is the primary reference for its corresponding responsibility.

The README provides a project-level overview rather than duplicating detailed
technical specifications, historical measurements, or implementation checklists.

Documentation must distinguish planned capabilities from implemented, validated,
and integrated behavior.

## Frontend MVP Roadmap

| Milestone                                   | Status      |
| ------------------------------------------- | ----------- |
| M01 — Technical Foundation                  | Completed   |
| M02 — Visual Foundation and Navigation      | In progress |
| M03 — HTTP and Authentication               | Planned     |
| M04 — Public Discovery                      | Planned     |
| M05 — Reading Experience                    | Planned     |
| M06 — Personal Library and Reading Progress | Planned     |
| M07 — Creator Work Management               | Planned     |
| M08 — Creator Publication                   | Planned     |
| M09 — Reporting and Moderation              | Planned     |
| M10 — MVP Stabilization                     | Planned     |

The next development branch is `feature/shared-ui`, following successful
integration of `feature/design-tokens`.

The Shared UI branch will introduce reusable interface components according to
actual MVP requirements.

M02 will be completed after all applicable implementation, validation,
documentation, and integration responsibilities have been satisfied.

For detailed branch planning, implementation history, dependencies, and
completion criteria, see the [Frontend MVP Roadmap](docs/ROADMAP.md).

## Development Workflow

Development follows an incremental approach based on focused branches,
meaningful commits, pull requests, and automated validation.

- Create focused development branches from an updated `main`.
- Implement changes alongside relevant automated tests.
- Validate and review each coherent implementation increment.
- Commit and push meaningful progress regularly.
- Update affected documentation.
- Complete local validation before integration.
- Review pull requests and satisfy required remote validation.
- Merge through the protected pull request workflow.
- Synchronize local `main` and review post-merge CI results.

The project follows Conventional Commits using English commit messages.

Examples:

```text
feat: implement public work discovery
fix: prevent stale discovery responses
test: cover reader navigation boundaries
docs: document frontend architecture
refactor: simplify reading progress coordination
```

Daily commits and pushes are encouraged whenever meaningful progress exists,
including when implementation continues within the same development branch.

Pull request descriptions use English Markdown and generally include:

- Summary.
- Changes.
- Validation.
- Architecture Notes, when applicable.

### Main Branch Protection

The `main` branch is protected by an active GitHub repository ruleset named
`Protect main`.

The established integration requirements include:

- Pull request integration.
- Successful `Frontend Validation` status check.
- Development branches up to date with `main`.
- Resolution of outstanding review conversations.
- Merge commit integration.
- Protection against force pushes and branch deletion.

The initial solo-development configuration does not require approval from an
additional reviewer.

Meaningful review remains necessary before integration.

Local validation does not replace the required remote status check.

Detailed repository protection and validation responsibilities are documented
in the [Testing Strategy](docs/TESTING.md) and [Roadmap](docs/ROADMAP.md).

## Design Principles

Metopa follows an editorial minimalist direction, emphasizing visual
storytelling rather than interface decoration.

The design prioritizes:

- Content-first presentation.
- Clear visual hierarchy.
- Neutral colors and restrained accents.
- Consistent typography and spacing.
- Mobile-first responsive behavior.
- Native and accessible interface semantics.
- Light and dark themes.
- Minimal reading distractions.
- Preservation of original artwork colors and proportions.

The application supports system, light, and dark theme preferences through
the native theme selector available in Main and Management layouts.

Theme preferences are stored locally using `metopa.theme`.

The Reader Layout maintains a dedicated dark color-scheme context without
overwriting the selected application preference.

The theme implementation does not require backend communication.

Account-synchronized preferences and live cross-tab synchronization are not
currently implemented.

The frontend targets WCAG 2.2 Level AA. This is an implementation and
validation objective, not a claim of complete accessibility conformance.

The application relies on modern native CSS capabilities. Initial theme
presentation differences may occur before React applies a persisted explicit
preference.

For detailed visual conventions, token values, theme behavior, and accessibility
considerations, see the [Frontend Design System](docs/DESIGN_SYSTEM.md).

## Language Conventions

Brazilian Portuguese (`pt-BR`) is used for user-facing interface content.

English is used for source code identifiers, routes, technical documentation,
automated test descriptions, commit messages, and pull request descriptions.

Complete internationalization infrastructure is outside the initial MVP scope.

## Versioning and Release Strategy

The frontend and backend maintain independent version references.

| Release Reference | Tag                   |
| ----------------- | --------------------- |
| Backend MVP       | `backend-mvp-v0.1.0`  |
| Frontend MVP      | `frontend-mvp-v0.1.0` |

The frontend MVP tag will be created after the approved requirements,
integration responsibilities, and applicable quality criteria have been satisfied.

The compatible backend reference must be documented with the frontend release.

MVP completion does not automatically establish production launch readiness.

Public production deployment remains outside the initial implementation
roadmap.
