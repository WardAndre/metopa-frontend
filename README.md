# Metopa — Frontend

Metopa is a platform for publishing, discovering, and reading comics, manga, webtoons, graphic novels, and other forms of visual storytelling.

This repository contains the web frontend of Metopa, developed as an independent single-page application that communicates with the backend through a REST API.

## Project Status

The frontend MVP is currently under development.

The backend MVP has been completed and is available in a separate repository.

- [Metopa Backend](https://github.com/WardAndre/metopa)
- Backend MVP reference: `backend-mvp-v0.1.0`

## Technology Stack

| Technology            | Version     |
| --------------------- | ----------- |
| Node.js               | 22.23.5 LTS |
| npm                   | 10.9.9      |
| React                 | 19.3.1      |
| TypeScript            | 6.0.3       |
| Vite                  | 8.4.0       |
| ESLint                | 10.16.0     |
| Prettier              | 3.10.1      |
| Vitest                | 5.1.2       |
| React Testing Library | 16.3.3      |
| jsdom                 | 31.0.1      |

The exact resolved dependency versions are maintained in `package-lock.json`.

## Architecture

The frontend is designed as a client-side rendered single-page application (SPA).

The planned architecture follows a simplified feature-based approach, prioritizing:

- Simplicity and maintainability.
- Separation of responsibilities.
- High cohesion and low coupling.
- Incremental development.
- Responsive and accessible interfaces.
- Independent frontend and backend evolution.

Business rules, authentication, authorization, and persistence remain the responsibility of the backend.

## Prerequisites

- Git
- Node.js, as specified in `.nvmrc`
- npm

A Node.js version manager such as NVM is recommended.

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

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Starts the development server.                           |
| `npm run build`         | Validates TypeScript and generates the production build. |
| `npm run preview`       | Serves the production build locally.                     |
| `npm run lint`          | Runs ESLint.                                             |
| `npm run format`        | Formats supported project files using Prettier.          |
| `npm run format:check`  | Checks formatting without modifying files.               |
| `npm run typecheck`     | Validates TypeScript types.                              |
| `npm test`              | Runs Vitest in interactive watch mode locally.           |
| `npm run test:run`      | Runs all automated tests once.                           |
| `npm run test:coverage` | Runs automated tests and generates coverage reports.     |
| `npm run check`         | Runs the complete local validation workflow.             |

## Code Quality and Testing

The project uses a dedicated development toolchain to maintain code consistency, reliability, and maintainability.

### Code Quality

- ESLint for static code analysis.
- Prettier for consistent code formatting.
- EditorConfig for shared editor conventions.
- TypeScript for static type validation.
- Shared VS Code settings and extension recommendations.

ESLint and Prettier operate independently, with `eslint-config-prettier` preventing conflicting formatting rules.

### Automated Testing

The testing infrastructure consists of:

- Vitest as the test runner.
- React Testing Library for behavior-oriented component testing.
- Testing Library DOM for DOM queries.
- Testing Library jest-dom for DOM-specific assertions.
- Testing Library user-event for user interaction simulation.
- jsdom as the DOM testing environment.
- V8 as the code coverage provider.

Tests are colocated with their corresponding source files using the `.test.ts` or `.test.tsx` naming convention.

Shared test initialization is maintained in `src/test/setup.ts`.

### Local Validation

Before committing changes, run:

```bash
npm run check
```

This command validates formatting, static code analysis, TypeScript types, automated tests, and the production build.

To generate code coverage reports, run:

```bash
npm run test:coverage
```

Coverage reports are generated in the `coverage/` directory in text, HTML, and LCOV formats. The HTML report is available at `coverage/index.html`.

Generated coverage reports are excluded from version control.

Code coverage is used as a quality indicator. No mandatory coverage threshold is currently enforced.

End-to-end testing and continuous integration will be introduced incrementally during frontend MVP development.

## Backend Integration

The frontend and backend are maintained in independent repositories.

The backend provides the REST API, business rules, authentication, authorization, and data persistence.

API documentation is available in the backend repository:

[Metopa API Documentation](https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md)

Backend integration will be introduced incrementally during frontend MVP development.

## Development Workflow

Development follows an incremental approach based on feature branches, meaningful commits, pull requests, and automated validation.

Changes should be validated locally before being integrated into the main branch.

## Design Principles

Metopa aims to provide a minimal, accessible, and content-focused experience.

The interface should support visual storytelling without competing with the artistic content published by creators.
