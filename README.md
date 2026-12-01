# Metopa — Frontend

Metopa is a platform for publishing, discovering, and reading comics, manga, webtoons, graphic novels, and other forms of visual storytelling.

This repository contains the web frontend of Metopa, developed as an independent single-page application that communicates with the backend through a REST API.

## Project Status

The frontend MVP is currently under development.

The backend MVP has been completed and is available in a separate repository.

- [Metopa Backend](https://github.com/WardAndre/metopa)
- Backend MVP reference: `backend-mvp-v0.1.0`

## Technology Stack

| Technology | Version |
|---|---|
| Node.js | 22.23.5 LTS |
| npm | 10.9.9 |
| React | 19.3.1 |
| TypeScript | 6.0.3 |
| Vite | 8.4.0 |
| ESLint | 10.16.0 |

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

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run lint` | Runs ESLint. |
| `npm run build` | Validates TypeScript and generates the production build. |
| `npm run preview` | Serves the production build locally. |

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
