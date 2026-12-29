# Frontend API Integration

## 1. Purpose

This document defines how the Metopa frontend integrates with the
existing backend REST API.

It establishes the endpoint inventory, HTTP communication strategy,
authentication lifecycle, resource access boundaries, error handling,
file upload behavior, and integration validation requirements.

The backend API documentation remains the authoritative reference
for implemented HTTP contracts.

This document focuses on frontend integration responsibilities
rather than duplicating the complete backend API documentation.

It distinguishes:

- Implemented shared HTTP infrastructure.
- Implemented session authentication and CSRF orchestration.
- Implemented account registration and registration-to-login navigation.
- Implemented authenticated and role-based route protection, administrative
  navigation, and safe authentication return destinations.
- Verified backend contracts.
- Manually validated integration behavior.
- Planned frontend feature integration.
- Known backend contract limitations.
- Integration requirements that remain subject to verification.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

## 2. Backend Reference

The frontend MVP targets the completed backend MVP and its
independently reviewed integration corrections and identity extension.

| Reference                        | Value                                      |
| -------------------------------- | ------------------------------------------ |
| Repository                       | `WardAndre/metopa`                         |
| Current reference tag            | `backend-mvp-v0.1.4`                       |
| Current reference commit         | `fd21ac0`                                  |
| Full reference commit            | `fd21ac09269271a8c7d859e2c9ba340e94405d3f` |
| Session cookie reference         | `backend-mvp-v0.1.3` (`0f14fdf`)           |
| Registration reference           | `backend-mvp-v0.1.2` (`61c312a`)           |
| Security response reference      | `backend-mvp-v0.1.1` (`2c9134e`)           |
| Historical MVP reference         | `backend-mvp-v0.1.0` (`4bfc47e`)           |
| API prefix                       | `/api`                                     |
| Authentication                   | HTTP session                               |
| Session cookie                   | `JSESSIONID`                               |
| Public effective roles           | `USER`, `ADMIN`                            |
| Administrative backend authority | `ROLE_ADMIN`                               |

Authoritative backend API documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/API.md

Backend architecture documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.4/docs/ARCHITECTURE.md

The original backend MVP tag remains preserved as the historical
integration baseline. The shared HTTP infrastructure and initial
real backend integration were validated against that reference
during `feature/http-client`, integrated by frontend PR #9
(merge commit `28a8fba`).

The independent backend branch `fix/security-error-responses`
was integrated on December 15, 2026, through backend PR #41
(merge commit `2c9134e`). The corrected backend passed 504
automated tests, pre- and post-merge CI, and operational HTTP
validation through its executable JAR.

The published tag `backend-mvp-v0.1.1` identifies that corrected
integration baseline. It preserves session authentication, CSRF
protection, and existing authorization rules while correcting
the distinction between HTTP 401 and HTTP 403.

Permanent frontend session authentication was implemented and
validated against that baseline during
`feature/session-authentication`, integrated through frontend
PR #10 (merge commit `492103f`).

Registration contract verification identified a mismatch between
the declared 12–128 UTF-16-unit password policy and the previous
BCrypt encoder's 72-byte input limit. The backend independently
corrected it in `fix/password-encoding`, integrated on
December 22, 2026, through backend PR #42 (merge commit
`61c312a`). All 522 backend tests passed, with successful
pre- and post-merge CI and executable JAR validation.

The published tag `backend-mvp-v0.1.2` identifies the historical
registration integration reference. New passwords use Argon2id;
existing BCrypt hashes remain verifiable. The public registration
payload, validation limits, session model, CSRF protection, and
security status semantics were preserved. Frontend registration
was integrated through PR #11 (merge commit `04a9398`), with
381 automated tests in 27 files and successful pre- and post-merge CI.

The backend subsequently made the session cookie policy explicit
in `fix/session-cookie-samesite`, integrated on December 26, 2026,
through backend PR #43 (merge commit `0f14fdf`, tag
`backend-mvp-v0.1.3`). All 524 backend tests passed.
The existing HTTP contracts, HttpOnly, CSRF protection,
authorization, and session rotation were preserved.

Protected navigation contract verification found that the
username-only identity representation could not reliably express
administrative authorization in the frontend. The extension
`feature/current-user-roles` was integrated independently on
December 27, 2026, through backend PR #44 (merge commit
`fd21ac0`, tag `backend-mvp-v0.1.4`), with 530 passing tests,
successful pre- and post-merge CI, and executable JAR validation.

The current identity response includes effective public roles,
derived from the authorities of the current authentication.
The frontend branch `feature/protected-navigation` implements
and locally validates the updated identity contract, protected
routes, safe return destinations, and administrative navigation
against this reference. All historical backend tags remain
preserved. See Sections 8, 26, and 27.3.

Endpoint availability, request constraints, response representations,
and security behavior must continue to be validated during feature
implementation.

Examples in the backend documentation must not be assumed to
represent exhaustive response schemas.

When required, the corresponding backend DTOs, controllers,
security configuration, domain validation, and integration tests
must be inspected.

Observed runtime behavior must also be considered when establishing
integration contracts.

## 3. Integration Principles

Frontend integration follows these principles:

- The backend remains authoritative for business rules.
- The REST API is the boundary between the applications.
- The frontend must not access PostgreSQL directly.
- The frontend must not access physical backend storage directly.
- Authentication and authorization remain backend responsibilities.
- Public and protected resource access must remain distinct.
- HTTP communication uses the native Fetch API.
- Common transport behavior is centralized.
- Feature-specific API operations remain within feature boundaries.
- Backend resource state must not be independently redefined.
- Failed or ambiguous mutations require contextual handling.
- HTTP responses must preserve their actual status semantics.
- Cancellation must remain distinct from transport failure.
- API integration must evolve incrementally with frontend features.

The frontend must not introduce undocumented endpoints or
assume response fields that are not available through the
backend contract.

Known backend inconsistencies must not be silently concealed
through frontend-specific status rewriting or unsupported
interpretation rules.

Shared HTTP infrastructure must remain independent of
feature-specific business decisions.

## 4. Integration Environment

### 4.1. Local Development

The validated local development environment consists of:

| Service                     | Address                 |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend and backend run independently. The addresses above
describe the original development arrangement; see the loopback
configuration below for the later session authentication validation.

PostgreSQL remains part of the backend development environment.

The frontend does not require a separate database.

The backend uses its existing Spring Boot Docker Compose integration
to manage PostgreSQL during local development.

Automatic PostgreSQL startup, database connectivity, and validation
of the existing Flyway migrations were confirmed during the initial
real backend integration.

The backend can be started from its repository using:

```bash
./mvnw spring-boot:run
```

The frontend can be started from its repository using:

```bash
nvm use
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

The explicit host restricts the development server to loopback.
The strict port option prevents the frontend development server
from silently selecting a different port.

For session authentication and registration validation, the backend executable JAR
was run at `http://127.0.0.1:8080` against the local
`metopa_test` database using temporary file storage. The browser
used `http://127.0.0.1:5173`, with the existing Vite API proxy
unchanged. This isolated the validation from the normal development
database and storage. See Section 27.3 for the operational setup.

Use a consistent browser origin throughout an authentication
scenario. In particular, do not alternate between `localhost`
and `127.0.0.1` when expecting the same browser session.

Docker must be operational before starting the backend when its
Docker Compose integration is responsible for PostgreSQL startup.

The development database and persistent storage must not be
removed as part of routine frontend integration validation.

Local development, backend integration testing, and future
end-to-end testing should use appropriately isolated data
environments.

### 4.2. Development Proxy

The Vite development server provides an implemented and validated
API proxy.

Browser requests use relative `/api/` paths.

The configuration in `vite.config.ts` is:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    },
  },
},
```

The proxy forwards requests to the backend without rewriting
the `/api` prefix.

Its intended behavior preserves:

- HTTP methods.
- Request bodies.
- Query parameters.
- Relevant HTTP headers.
- Session cookies.
- CSRF information.
- Backend response status codes.
- Binary content responses.

Direct backend requests and requests through the Vite proxy
were compared during manual integration validation.

The following operations were confirmed through both access paths:

| Operation            | Observed Status |
| -------------------- | --------------: |
| `GET /api/works`     |             200 |
| `GET /api/auth/me`   |             401 |
| `GET /api/auth/csrf` |             200 |

The identity request was intentionally performed without
an authenticated session.

JSON requests, form-encoded login requests, session handling,
CSRF headers, and backend error responses were also validated
through the proxy using the browser.

Binary responses and multipart uploads remain subject to
feature-specific real integration validation.

When the backend is unavailable, the proxy may generate
its own HTTP error response.

The observed behavior during initial integration against
`backend-mvp-v0.1.0` was:

```http
502 Bad Gateway
Content-Type: text/plain
```

This response is distinct from a browser-level transport failure.

The proxy resumed normal operation after the backend was restarted,
without requiring a frontend server restart.

The session authentication validation against `backend-mvp-v0.1.1`
also confirmed recovery after backend unavailability without
reloading the frontend. The exact intermediary status during
that later outage was not separately recorded. Registration
validation against `backend-mvp-v0.1.2` confirmed failure before
submission when CSRF retrieval was unavailable, followed by
explicit session recovery and successful registration after
backend restart. The exact intermediary failure status was
not separately recorded for that scenario either.

No additional backend CORS configuration was required for
the validated same-origin local development arrangement.

### 4.3. Local Request Flow

```mermaid
flowchart LR
    Browser["Browser"]
    Client["Shared HTTP Client"]
    Vite["Vite Development Server"]
    Backend["Metopa Backend"]
    Database[("PostgreSQL")]
    Storage["File Storage"]

    Browser --> Client
    Client <-->|Relative API Requests| Vite
    Vite <-->|Development Proxy| Backend
    Backend --> Database
    Backend --> Storage
```

The development proxy is a development convenience.

It is not an authentication or authorization boundary.

The backend remains responsible for enforcing access
restrictions and validating every relevant request.

### 4.4. Production Integration

The preferred initial production arrangement serves static
frontend assets and the backend API through the same public
HTTPS origin where practical.

```mermaid
flowchart TD
    Browser["Browser"]
    Origin["Public HTTPS Origin"]
    Frontend["Static Frontend Assets"]
    Backend["Metopa REST API"]

    Browser <--> Origin
    Origin --> Frontend
    Origin <--> Backend
```

The production environment must preserve correct session
cookie handling, CSRF protection, and API routing.

Client-side routing fallback must not intercept `/api`
requests or replace backend error responses with frontend HTML.

The Vite development proxy is not the production integration
mechanism.

Production hosting, HTTPS termination, reverse proxy configuration,
and production session cookie policies remain outside the
current implementation scope. HTTPS must protect the public
origin and sensitive traffic across deployment boundaries.
HSTS, explicit cookie attributes, and safe logging are
production readiness requirements (see Section 23).

## 5. Endpoint Inventory

The backend MVP documents 38 distinct HTTP method and path
combinations.

Query parameter variations do not represent separate endpoints.

This inventory describes available backend operations.

It does not imply that every operation has already been
integrated into the frontend application.

### 5.1. Identity and Authentication

| Method | Endpoint           | Access        | Responsibility                                 |
| ------ | ------------------ | ------------- | ---------------------------------------------- |
| POST   | `/api/users`       | Public        | Register an account.                           |
| GET    | `/api/auth/csrf`   | Public        | Obtain CSRF information.                       |
| POST   | `/api/auth/login`  | Public        | Authenticate credentials.                      |
| GET    | `/api/auth/me`     | Authenticated | Retrieve current identity and effective roles. |
| POST   | `/api/auth/logout` | Authenticated | End the session.                               |

Total: 5 operations.

All five operations were exercised during the initial
manual backend integration.

The four authentication operations (`csrf`, `login`, `me`,
and `logout`) are now integrated into the frontend through
`feature/session-authentication`.

Account registration was implemented and validated
through `feature/user-registration` against `backend-mvp-v0.1.2`
and integrated through frontend PR #11.
All five identity operations now have permanent frontend
integration. Current identity was subsequently extended with
effective roles in the v0.1.4 integration (Section 8.4). Registration is public but still requires valid
CSRF information and the corresponding browser session context.

### 5.2. Public Discovery

| Method | Endpoint                    | Access | Responsibility                      |
| ------ | --------------------------- | ------ | ----------------------------------- |
| GET    | `/api/works`                | Public | Discover, search, and filter works. |
| GET    | `/api/works/{workId}`       | Public | Retrieve public work details.       |
| GET    | `/api/works/{workId}/cover` | Public | Retrieve public cover content.      |

Total: 3 operations.

The default paginated public work collection was validated
during initial backend integration.

Search, filtering, work details, and binary cover retrieval
remain subject to their corresponding feature validation.

### 5.3. Public Reading

| Method | Endpoint                            | Access | Responsibility                    |
| ------ | ----------------------------------- | ------ | --------------------------------- |
| GET    | `/api/installments/{installmentId}` | Public | Retrieve a published installment. |
| GET    | `/api/pages/{pageId}/content`       | Public | Retrieve published page content.  |

Total: 2 operations.

### 5.4. Personal Library

| Method | Endpoint                      | Access        | Responsibility                 |
| ------ | ----------------------------- | ------------- | ------------------------------ |
| GET    | `/api/library`                | Authenticated | Retrieve the personal library. |
| POST   | `/api/library/works/{workId}` | Authenticated | Add a work.                    |
| DELETE | `/api/library/works/{workId}` | Authenticated | Remove a work.                 |

Total: 3 operations.

### 5.5. Reading Progress

| Method | Endpoint                               | Access        | Responsibility             |
| ------ | -------------------------------------- | ------------- | -------------------------- |
| GET    | `/api/reading/progress/works/{workId}` | Authenticated | Retrieve reading progress. |
| PUT    | `/api/reading/progress/pages/{pageId}` | Authenticated | Save the current position. |

Total: 2 operations.

### 5.6. Creator Studio — Works and Covers

| Method | Endpoint                       | Access        | Responsibility                    |
| ------ | ------------------------------ | ------------- | --------------------------------- |
| POST   | `/api/works`                   | Authenticated | Create a work.                    |
| GET    | `/api/me/works`                | Authenticated | List owned works.                 |
| GET    | `/api/me/works/{workId}`       | Owner         | Retrieve owned work details.      |
| PUT    | `/api/works/{workId}`          | Owner         | Update work metadata.             |
| DELETE | `/api/works/{workId}`          | Owner         | Delete an eligible work.          |
| PUT    | `/api/works/{workId}/cover`    | Owner         | Upload or replace a cover.        |
| DELETE | `/api/works/{workId}/cover`    | Owner         | Remove a cover.                   |
| GET    | `/api/me/works/{workId}/cover` | Owner         | Retrieve protected cover content. |

Total: 8 operations.

### 5.7. Creator Studio — Installments and Pages

| Method | Endpoint                                           | Access | Responsibility                      |
| ------ | -------------------------------------------------- | ------ | ----------------------------------- |
| POST   | `/api/works/{workId}/installments`                 | Owner  | Create an installment.              |
| GET    | `/api/me/works/{workId}/installments`              | Owner  | List owned installments.            |
| GET    | `/api/me/installments/{installmentId}`             | Owner  | Retrieve owned installment details. |
| PUT    | `/api/installments/{installmentId}`                | Owner  | Update draft metadata.              |
| DELETE | `/api/installments/{installmentId}`                | Owner  | Delete a draft installment.         |
| POST   | `/api/installments/{installmentId}/publish`        | Owner  | Publish an eligible draft.          |
| POST   | `/api/installments/{installmentId}/pages`          | Owner  | Upload a draft page.                |
| DELETE | `/api/installments/{installmentId}/pages/{pageId}` | Owner  | Remove a draft page.                |
| PUT    | `/api/installments/{installmentId}/pages/order`    | Owner  | Reorder draft pages.                |
| GET    | `/api/me/pages/{pageId}/content`                   | Owner  | Retrieve protected page content.    |

Total: 10 operations.

### 5.8. Reporting and Moderation

| Method | Endpoint                                                | Access        | Responsibility                       |
| ------ | ------------------------------------------------------- | ------------- | ------------------------------------ |
| POST   | `/api/works/{workId}/reports`                           | Authenticated | Submit a work report.                |
| GET    | `/api/admin/moderation/reports`                         | Administrator | Retrieve administrative reports.     |
| POST   | `/api/admin/moderation/reports/{reportId}/start-review` | Administrator | Initiate review.                     |
| POST   | `/api/admin/moderation/reports/{reportId}/resolve`      | Administrator | Resolve a report.                    |
| POST   | `/api/admin/moderation/reports/{reportId}/restore`      | Administrator | Restore an eligible restricted work. |

Total: 5 operations.

### 5.9. Endpoint Summary

| Capability                              | Operations |
| --------------------------------------- | ---------: |
| Identity and authentication             |          5 |
| Public discovery                        |          3 |
| Public reading                          |          2 |
| Personal library                        |          3 |
| Reading progress                        |          2 |
| Creator Studio — works and covers       |          8 |
| Creator Studio — installments and pages |         10 |
| Reporting and moderation                |          5 |
| **Total**                               |     **38** |

Access classification:

| Access                            | Operations |
| --------------------------------- | ---------: |
| Public                            |          8 |
| Authenticated or owner-restricted |         26 |
| Administrative                    |          4 |
| **Total**                         |     **38** |

Public access does not necessarily imply that an operation
is exempt from CSRF protection.

The access classification describes the intended application
usage and documented backend access requirements.

It does not replace endpoint-specific security verification.

## 6. HTTP Communication Architecture

### 6.1. Shared HTTP Client

**Status:** Implemented and validated.

The shared HTTP client, error models, and CSRF helper reside in
`src/shared/api`.

```text
src/shared/api/
├── csrf.ts
├── csrf.test.ts
├── httpClient.ts
├── httpClient.test.ts
├── httpError.ts
├── httpError.test.ts
└── httpRequestOptions.test.ts
```

The implementation centralizes common Fetch API behavior without
absorbing feature-specific business operations.

Its responsibilities include:

- Relative API path handling.
- Common request configuration.
- Same-origin credential handling.
- Explicit redirect handling.
- JSON request serialization.
- Response interpretation.
- Empty response handling.
- HTTP error normalization.
- Transport error normalization.
- Unexpected response error normalization.
- CSRF header integration.
- Request cancellation support.

The shared infrastructure does not depend on React, React Router,
application providers, visual components, or feature-specific
business models.

It introduces no additional production dependencies.

#### Public Functions

The client exposes three functions.

| Function        | Return Type         | Responsibility                         |
| --------------- | ------------------- | -------------------------------------- |
| `httpRequest()` | `Promise<Response>` | Execute a request and return Response. |
| `httpJson<T>()` | `Promise<T>`        | Interpret a successful JSON response.  |
| `httpVoid()`    | `Promise<void>`     | Require a successful empty response.   |

The functions share the same underlying request infrastructure.

`httpRequest()` is the low-level transport operation.

It returns the native Fetch API `Response`, including unsuccessful
HTTP responses.

Consumers of `httpRequest()` are responsible for inspecting the
response status and consuming the body appropriately.

`httpJson<T>()` and `httpVoid()` provide higher-level response
contracts and normalize unsuccessful HTTP responses into
`HttpError`.

Example:

```typescript
const response = await httpRequest('/api/works')

if (response.ok) {
  const data = await response.json()

  // Consume the response according to the operation contract.
}
```

A successful JSON operation can use:

```typescript
const works = await httpJson<PublishedWorksPageResponse>('/api/works')
```

An operation with a confirmed empty response contract can use:

```typescript
await httpVoid('/api/auth/logout', {
  method: 'POST',
  headers: csrfHeaders,
})
```

Feature-specific response types and CSRF orchestration
are not implemented within the shared HTTP client.

The examples reference feature-level models and variables.
The permanent authentication API uses the shared CSRF helper
described in Section 9; other feature models will be introduced
during their corresponding implementations.

#### Request Path Policy

The client accepts relative paths beginning with `/api/`.

It validates the initial path and the normalized URL pathname
before executing the request.

The normalized pathname must remain within the `/api/` prefix.

Absolute URLs, protocol-relative URLs, and paths that escape
the API prefix are rejected.

Query parameters are preserved.

This policy centralizes the expected application request boundary.

It is not a substitute for backend authorization, input
validation, or production infrastructure security.

#### Request Defaults

The shared client establishes the following defaults:

| Option        | Value                                        |
| ------------- | -------------------------------------------- |
| `method`      | `GET`, unless explicitly supplied            |
| `credentials` | `same-origin`                                |
| `redirect`    | `error`                                      |
| `Accept`      | `application/json, application/problem+json` |

An explicitly provided `Accept` header is preserved.

The client constructs a new native `Headers` instance rather
than modifying the caller's original headers.

Credentials and redirect behavior are controlled by the
shared HTTP infrastructure.

Unexpected redirects are rejected by the Fetch API rather
than automatically followed.

The client does not introduce automatic request retries,
authentication redirects, or global session invalidation.

### 6.2. Feature API Operations

Feature-specific operations remain within their corresponding
feature boundaries.

| Capability                              | Ownership                                            | Status      |
| --------------------------------------- | ---------------------------------------------------- | ----------- |
| Shared CSRF retrieval and header policy | `shared/api/csrf.ts`                                 | Implemented |
| Session authentication API              | `features/auth/api/authApi.ts`                       | Implemented |
| Authentication context and hook         | `features/auth/authContext.ts`                       | Implemented |
| Application-level session lifecycle     | `app/providers/AuthProvider.tsx`                     | Implemented |
| Login and session controls              | `features/auth`                                      | Implemented |
| Registration API                        | `features/auth/api/registrationApi.ts`               | Implemented |
| Registration form validation            | `features/auth/validation/registrationValidation.ts` | Implemented |
| Registration page                       | `features/auth/pages/RegistrationPage.tsx`           | Implemented |
| Authenticated route guard               | `app/router/RequireAuthentication.tsx`               | Implemented |
| Role-based route guard                  | `app/router/RequireRole.tsx`                         | Implemented |
| Safe authentication return destinations | `features/auth/navigation/returnDestination.ts`      | Implemented |
| Access-denied feedback                  | `features/auth/pages/AccessDeniedPage.tsx`           | Implemented |
| Public work discovery                   | `features/discovery`                                 | Planned     |
| Public reading and reading progress     | `features/reader`                                    | Planned     |
| Personal library                        | `features/library`                                   | Planned     |
| Creator work and installment management | `features/studio`                                    | Planned     |
| Reporting and administrative moderation | `features/moderation`                                | Planned     |

The shared HTTP client must not contain all application
endpoint operations.

Feature-specific API operations define:

- Endpoint paths.
- HTTP methods.
- Query parameters.
- Request bodies.
- Expected response types.
- Contextual operation handling.

The implemented authentication API exposes three operations:

| Operation                     | Expected Successful Result |
| ----------------------------- | -------------------------- |
| `getCurrentUser(signal?)`     | `CurrentUser`              |
| `login(credentials, signal?)` | Empty response             |
| `logout(signal?)`             | Empty response             |

`getCurrentUser()` retrieves the current identity with
`cache: 'no-store'` and validates the username and effective roles at runtime.

`login()` and `logout()` retrieve fresh CSRF information before
submitting their respective requests. The optional abort signal
is propagated through the entire operation.

The API operations preserve HTTP, response, transport, validation,
and cancellation failures. They do not establish React session
state, display feedback, navigate between routes, or automatically
retry requests.

The application-level AuthProvider interprets outcomes and
coordinates session state. The shared client remains independent
of React and the authentication feature.

The registration API exposes `registerUser(request, signal?)`,
returning `RegistrationResponse` with a validated UUID string.
It obtains fresh CSRF headers, submits the four documented
fields as JSON to `POST /api/users`, and preserves HTTP,
response, transport, and cancellation failures. The same
optional abort signal is propagated to CSRF retrieval and
registration. Failure of that prerequisite prevents submission.

Registration is coordinated locally by RegistrationPage rather
than by AuthProvider. A successful registration does not
establish an authenticated identity. See Section 8.2.

Other feature-specific API operations will be introduced
incrementally.

### 6.3. Request Flow

```mermaid
flowchart TD
    UI["Feature Interface"]
    Operation["Feature API Operation"]
    Client["Shared HTTP Client"]
    Fetch["Fetch API"]
    Backend["Metopa Backend"]

    UI --> Operation
    Operation --> Client
    Client --> Fetch
    Fetch <--> Backend
```

For authentication, the interface invokes `useAuth()` operations
provided by `AuthProvider`. The provider coordinates the lifecycle
and calls the feature API; mutations retrieve CSRF information
through the shared helper before using the shared client.

For account registration, RegistrationPage validates the form
and invokes the registration API directly. Registration-specific
submission state, cancellation, and feedback remain local to
that page; the AuthProvider continues to manage session state.

Feature-level orchestration may be introduced through
React Hooks when appropriate.

A separate hook is not mandatory for every HTTP request.

The shared client is responsible for transport behavior.

The consuming feature remains responsible for operation
semantics, application state, contextual feedback, and
appropriate recovery.

### 6.4. Supported Request Formats

| Format                              | Usage                                         |
| ----------------------------------- | --------------------------------------------- |
| `application/json`                  | Structured resource creation and updates.     |
| `application/x-www-form-urlencoded` | Login credentials.                            |
| `multipart/form-data`               | Cover and page uploads.                       |
| No request body                     | Applicable retrieval and mutation operations. |

The request options extend native `RequestInit` with
a convenience property for JSON serialization.

The implemented type is:

```typescript
type HttpRequestOptions = Omit<RequestInit, 'credentials' | 'redirect'> & {
  json?: unknown
}
```

The client supports native request configuration, including:

- HTTP method.
- Request headers.
- Request body.
- Abort signal.
- Native cache options.

#### JSON Requests

The `json` option serializes the supplied value using
`JSON.stringify()`.

Example:

```typescript
await httpJson<RegistrationResponse>('/api/users', {
  method: 'POST',
  json: registrationData,
  headers: csrfHeaders,
})
```

When `json` is supplied:

- The value is serialized before invoking Fetch.
- `Content-Type: application/json` is assigned when no
  content type has been explicitly provided.
- An explicitly supplied content type is preserved.
- The custom `json` option is not forwarded to Fetch.
- An additional non-undefined `body` is rejected.
- Valid JSON values such as `null`, `false`, `0`, and an
  empty string remain representable.

Values that cannot produce a serialized JSON representation
are rejected.

Serialization exceptions are propagated without being
misclassified as transport failures.

The client does not independently validate feature-specific
request schemas or business constraints.

JSON serialization was validated through automated tests
and real account registration.

#### Form-Encoded Requests

Login uses native `URLSearchParams`.

Example:

```typescript
await httpVoid('/api/auth/login', {
  method: 'POST',
  body: new URLSearchParams({
    username,
    password,
  }),
  headers: csrfHeaders,
})
```

The browser generates the corresponding form-encoded
content type when it has not been manually overridden.

The shared client preserves the supplied native body.

Form-encoded authentication requests were validated
through automated tests and real backend authentication.

#### Multipart Requests

Uploads use native `FormData`.

Example:

```typescript
const formData = new FormData()

formData.append('file', file)

const response = await httpRequest(uploadPath, {
  method: 'PUT',
  body: formData,
  headers: csrfHeaders,
})
```

The operation must interpret the response according
to the actual upload endpoint contract.

The shared client does not automatically assign a JSON
content type to native request bodies.

The browser must generate the multipart content type
and boundary.

Callers must not manually assign a multipart content type
that omits the required boundary.

Preservation of `FormData` was validated through automated
tests.

Actual multipart transmission and backend file processing
remain subject to creator feature integration validation.

### 6.5. Response Handling

The frontend must distinguish:

- JSON responses.
- Successful responses without a body.
- Binary content responses.
- Structured error responses.
- Unexpected or non-JSON error responses.

Fetch does not reject promises solely because a response
contains an unsuccessful HTTP status.

The consuming operation must therefore use the appropriate
response contract.

#### JSON Response Contract

`httpJson<T>()` requires:

- A successful HTTP response.
- A non-empty response body.
- A recognized JSON media type.
- A body that can be parsed as JSON.

Recognized JSON media types include:

- `application/json`.
- Media types ending in `+json`.

Media type parameters, such as character encoding,
are excluded from the comparison.

Media type matching is case-insensitive.

The following conditions produce `HttpResponseError` for
otherwise successful HTTP responses:

- Empty response body.
- Missing or incompatible JSON content type.
- Invalid JSON body.
- Failure to read the response body, unless cancelled.

The generic type parameter represents the expected
TypeScript response contract.

It does not perform runtime schema validation.

The CSRF helper and current identity operation perform additional
runtime validation of the relevant response fields. Other features
may introduce comparable validation when justified.

#### Empty Response Contract

`httpVoid()` requires a successful HTTP response with
an empty body.

It supports successful status codes such as `200 OK`
and `204 No Content` when no response body is present.

It does not require a JSON content type.

An unexpected non-empty successful response produces
`HttpResponseError`.

Real login and logout operations were validated using
this contract.

#### Native Response Contract

`httpRequest()` returns the native `Response` without
automatically interpreting its body or rejecting
unsuccessful HTTP status codes.

This operation is appropriate when the consumer requires:

- Response headers.
- Native response handling.
- Binary content.
- Operation-specific status handling.
- A response representation not covered by the higher-level
  JSON or empty response contracts.

Binary resource retrieval should generally use direct
resource URLs when appropriate for image rendering.

The shared HTTP client does not introduce a general-purpose
binary download or image storage abstraction.

### 6.6. Request Cancellation

The shared client supports native `AbortSignal`.

Example:

```typescript
const controller = new AbortController()

const request = httpJson<PublishedWorksPageResponse>('/api/works', {
  signal: controller.signal,
})

controller.abort()
```

Cancellation is particularly relevant for:

- Session initialization, revalidation, and authentication operations.
- Discovery search.
- Genre filtering.
- Pagination.
- Route changes.
- Resource selection changes.
- Component unmounting.

The implementation distinguishes cancellation from ordinary
transport and response-body reading failures.

Cancellation reasons are propagated without conversion into
`HttpTransportError` or `HttpResponseError`.

The shared client cancellation behavior was validated through
automated tests and real browser requests, including:

- Cancellation before request execution.
- Cancellation after request initiation.
- Preservation of the original browser cancellation reason.
- Distinction between cancellation and transport failure.

Cancelled requests should not produce misleading
user-facing failure messages.

The consuming feature remains responsible for preventing
stale responses from overwriting newer application state.

Cancellation of a mutation does not guarantee that the
backend operation was cancelled.

Browser cancellation also does not prove that server-side
processing has stopped.

## 7. HTTP Error Handling

### 7.1. Common Status Codes

| Status | Frontend Interpretation                             |
| ------ | --------------------------------------------------- |
| 200    | Successful retrieval or operation.                  |
| 201    | Resource creation confirmed.                        |
| 204    | Successful operation without a response body.       |
| 400    | Invalid request or input.                           |
| 401    | Authentication required or authentication failure.  |
| 403    | Access denied or security validation failure.       |
| 404    | Resource unavailable or context-specific absence.   |
| 409    | Business rule conflict or invalid state transition. |
| 5xx    | Backend or intermediary server failure.             |

Additional HTTP statuses may occur.

The frontend must not assume this table exhaustively
describes every possible backend response.

The meaning of a status must be interpreted within the
operation that produced it.

### 7.2. Contextual Error Interpretation

The shared HTTP infrastructure implements three error classes
in `src/shared/api/httpError.ts`.

| Error                | Responsibility                       |
| -------------------- | ------------------------------------ |
| `HttpError`          | Unsuccessful HTTP response.          |
| `HttpTransportError` | Failure to complete a Fetch request. |
| `HttpResponseError`  | Unexpected successful HTTP response. |

Cancellation is not represented by an additional
application-specific error class.

#### HttpError

`HttpError` represents an unsuccessful HTTP response
interpreted by `httpJson<T>()` or `httpVoid()`.

It exposes:

- `name`.
- `message`.
- `status`.
- Optional normalized `problem` information.
- An underlying `cause` when applicable.

The actual HTTP response status remains authoritative.

The error message follows this representation:

```text
HTTP request failed (401)
```

The shared client does not reinterpret HTTP statuses
according to feature-specific business rules.

#### HttpTransportError

`HttpTransportError` represents a non-cancellation failure
while executing the Fetch request.

Its message is:

```text
HTTP request could not be completed
```

The original exception is preserved through `cause`.

A transport failure does not provide an authoritative
HTTP response status.

The client does not assume that a failed mutation
was never processed by the backend.

#### HttpResponseError

`HttpResponseError` represents an unexpected response
from an otherwise successful HTTP operation.

Examples include:

- Expected JSON but received no content.
- Expected JSON but received a non-JSON content type.
- Invalid JSON response.
- Expected an empty response but received content.
- Failure to read a successful response body.

The HTTP response status is preserved.

An underlying exception is preserved through `cause`
when applicable.

#### Feature-Level Interpretation

HTTP errors must be interpreted within the operation
that produced them.

Examples:

- A missing reading progress record is not necessarily
  an application failure.
- An unavailable published installment requires
  reader-specific feedback.
- A work deletion conflict may indicate existing
  installments.
- A duplicate library addition requires membership
  state reconciliation.
- An invalid moderation transition requires a
  report state refresh.

A universal error message is insufficient for every
feature interaction.

The shared client does not display notifications,
navigate between routes, or modify application state.

### 7.3. Problem Details

The backend may return structured Problem Details responses.

The shared HTTP infrastructure recognizes the following
optional properties:

```typescript
export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
}
```

The normalization mechanism accepts recognized fields
with compatible value types.

Unexpected properties are not included in the normalized
representation.

The `status` property is accepted when represented by
an integer.

The actual HTTP response status remains authoritative
even when the response body contains a different status.

Problem Details fields must not be assumed to exist
in every error response.

The client tolerates:

- Empty error bodies.
- Malformed JSON.
- Non-JSON error bodies.
- Unexpected JSON structures.
- Partially populated Problem Details.
- Missing content type.

An unsuccessful response remains an `HttpError` even
when its body cannot provide normalized problem information.

If reading an unsuccessful response body fails without
cancellation, the HTTP status is preserved together
with the underlying cause.

Example observed during manual integration:

```json
{
  "title": "Authentication required",
  "status": 401,
  "detail": "Authentication is required to access this resource."
}
```

The corresponding content type was:

```text
application/problem+json;charset=UTF-8
```

Backend error information should be translated into
appropriate user-facing feedback.

Internal exception details must not be displayed directly.

### 7.4. Authentication and Authorization Failures

A `401` response from a protected operation may require
session reconciliation or renewed authentication.

A `401` response during login may indicate invalid credentials.
A `401` returned by the current identity endpoint indicates that
the corresponding request is not authenticated.

A `403` response must not automatically be interpreted
as an expired session.

It may indicate:

- Insufficient authorization.
- Resource ownership failure.
- Missing or invalid CSRF information.

The frontend must not implement an unconditional
retry for all `403` responses.

The shared client does not automatically invalidate
application session state when an HTTP error occurs.

Session-specific decisions belong to the implemented
authentication provider and consuming features.

| Operation or Context                | Interpretation                                            |
| ----------------------------------- | --------------------------------------------------------- |
| Current identity returns HTTP 200   | Validate the username and roles, then establish identity. |
| Current identity returns HTTP 401   | Establish the unauthenticated state.                      |
| Current identity returns HTTP 403   | Session could not be determined; allow retry.             |
| Current identity returns HTTP 5xx   | Session could not be determined; allow retry.             |
| Login rejected with HTTP 401 or 403 | Do not establish an authenticated identity.               |
| Logout rejected with HTTP 403       | Do not assume logout succeeded.                           |
| Ambiguous authentication operation  | Reconcile the session rather than assume success.         |

Unexpected identity responses, malformed user data, and
transport failures also establish an indeterminate session
state rather than falsely indicating that the user logged out.

A client-side access-denied route is a presentation decision made
from the confirmed effective roles; it is not an HTTP 403 response
and does not itself issue an administrative API request. A regular
authenticated user who receives HTTP 403 from the actual
administrative endpoint remains authenticated. A subsequent
identity request determines the session independently. See Sections
8.7 and 27.3.

Applications must not expose raw backend or transport exceptions
as authentication feedback.

#### Historical Backend Security Response Inconsistency

Manual integration against backend commit `4bfc47e`
identified an inconsistency in the HTTP response
returned by a login request without CSRF information.

The expected rejection status was `403 Forbidden`.

The actual response was:

```http
401 Unauthorized
Content-Type: application/problem+json;charset=UTF-8
```

```json
{
  "title": "Authentication required",
  "status": 401,
  "detail": "Authentication is required to access this resource."
}
```

The behavior was reproduced through the frontend development
proxy and directly against the backend using curl.

Temporary Spring Security DEBUG logging confirmed:

1. The security filter chain processed `POST /api/auth/login`.
2. `CsrfFilter` rejected the missing or invalid CSRF information.
3. `AccessDeniedHandlerImpl` determined an HTTP 403 response.
4. Internal error processing reached `GET /error`.
5. The security filter chain processed the error dispatch.
6. The final response received by the anonymous client was HTTP 401.

The observed behavior was consistent with the internal
error dispatch being subject to authentication requirements.

The CSRF rejection itself was confirmed. No CSRF bypass
was identified in the investigated scenario.

The defect concerned preservation of the original HTTP
status and accuracy of the final error representation.

The frontend HTTP client correctly preserved the actual
response received from that backend version.

#### Corrected Security Response Baseline

The independent backend correction
`fix/security-error-responses` was completed and merged
on December 15, 2026, through backend PR #41.

The corrected integration reference is:

```text
backend-mvp-v0.1.1
2c9134e
```

Operational HTTP validation of the backend JAR confirmed the
distinction between unauthenticated access (HTTP 401) and
security rejection (HTTP 403), including a login request without
valid CSRF protection. The backend correction retains the
existing session authentication and authorization requirements.

The frontend does not translate an HTTP 401 into an artificial
HTTP 403 or otherwise rewrite security responses.

The original backend tag remains preserved. Section 26.1
records the completed backend correction.

### 7.5. Mutation Retry Strategy

Mutations must not be automatically repeated without
evaluating their semantics.

A network failure may occur after the backend has
already completed the requested operation.

When mutation completion is uncertain:

1. Preserve relevant non-sensitive user input, not passwords.
2. Communicate the uncertainty.
3. Retrieve the current authoritative resource state.
4. Determine whether another operation is necessary.
5. Require renewed user intent when appropriate.

This is particularly important for resource creation,
file uploads, publication, deletion, and moderation.

The shared HTTP client does not implement automatic
mutation retries.

A failed CSRF validation must not trigger an
unconditional retry of the original operation.

Any future recovery mechanism must account for the
actual backend contract, operation semantics, and
risk of duplicate mutations.

## 8. Authentication and Session Integration

The backend authentication contracts described in this section
were initially inspected and exercised during manual integration
against `backend-mvp-v0.1.0`.

Permanent session initialization, login, identity confirmation,
logout, revalidation, recovery controls, and shared authentication
state were implemented and validated against
`backend-mvp-v0.1.1` during `feature/session-authentication`.

Account registration is implemented and validated against
`backend-mvp-v0.1.2` during `feature/user-registration`.
The explicit session cookie policy was subsequently established
by backend v0.1.3. Effective roles, protected routes, administrative
navigation, and safe authentication returns are implemented and
validated in `feature/protected-navigation` against
`backend-mvp-v0.1.4`.

### 8.1. Session Model

Metopa uses the existing backend HTTP session
authentication model.

The browser manages the `JSESSIONID` cookie.

The frontend must not:

- Read or construct session identifiers manually.
- Store session identifiers in local storage.
- Store session identifiers in session storage.
- Persist user passwords.
- Generate trusted authorization claims.
- Introduce JWT authentication independently.

The shared HTTP client uses:

```typescript
credentials: 'same-origin'
```

The local same-origin request arrangement was validated
through successful authentication and subsequent identity
retrieval.

The frontend keeps its representation of the authenticated
identity in React state. It does not persist the username as
evidence of authentication, the password, CSRF tokens, or session
identifiers in browser storage.

The backend remains authoritative for whether the session
is valid. Reloading the application checks the current session
rather than restoring an authenticated state from local storage.

#### Observed Session Cookie Attributes

The authenticated session cookie was inspected through Chrome
DevTools during the initial integration against
`backend-mvp-v0.1.0` using the `localhost` origin.

The following values are historical local observations rather than
production requirements or a new inspection of the corrected
backend's cookie attributes.

| Attribute         | Observed Local Value |
| ----------------- | -------------------- |
| Name              | `JSESSIONID`         |
| Domain            | `localhost`          |
| Path              | `/`                  |
| Expires / Max-Age | Session              |
| HttpOnly          | Enabled              |
| Secure            | Not enabled          |
| SameSite          | Not explicitly shown |

The HttpOnly attribute prevents JavaScript from directly
reading the session cookie through `document.cookie`.

The absence of the Secure attribute was observed in the
local HTTP development environment.

Production integration must evaluate and establish explicit
session cookie policies appropriate to HTTPS deployment.

The later registration integration against `backend-mvp-v0.1.2`
used the `127.0.0.1` origin. The developer confirmed HttpOnly,
rotation of the JSESSIONID value after a successful login,
absence of credentials in the request URL, and that JSESSIONID
was not accessible through `document.cookie` while authenticated.
SameSite was not explicitly present in the observed Set-Cookie
header and its DevTools column was empty.

The absence of an explicit SameSite value was a hardening
opportunity, not by itself evidence of an exploitable flaw.
Backend `fix/session-cookie-samesite` independently established
`SameSite=Lax` in v0.1.3 through the native configuration property
`server.servlet.session.cookie.same-site=lax`. Actual HTTP and
browser integration verified the cookie attributes, session rotation,
authentication, CSRF rejection and logout behavior. The policy
remains part of the v0.1.4 baseline. See Sections 23 and 26.3.

Secure is required for production HTTPS, not presumed from the
local HTTP observations. SameSite does not replace CSRF protection.

A browser session cookie does not imply unlimited
server-side session validity.

During manual integration, a previously authenticated
session subsequently returned HTTP 401.

Reauthentication was successful.

The exact cause of that initial session loss was not confirmed.

The subsequent session authentication validation established
that logging out in one browser tab invalidates the authenticated
session for another tab sharing the same browser origin and
session context. Returning to the other tab triggered identity
revalidation and HTTP 401, without a page reload.

Neither observation constitutes a measured inactivity timeout.

### 8.2. Account Registration

**Status:** Implemented and validated against `backend-mvp-v0.1.2`.

Endpoint:

```http
POST /api/users
```

Registration is public and does not require prior authentication,
but requires valid CSRF information and the corresponding session
cookie. The request content type is `application/json`.

The implemented transport models reside in
`src/features/auth/api/registrationApi.ts`:

```typescript
interface RegistrationRequest {
  username: string
  email: string
  displayName: string
  password: string
}

interface RegistrationResponse {
  id: string
}
```

The registration API obtains fresh headers using
`fetchCsrfHeaders(signal)` before calling
`httpJson<unknown>()` with a POST request. It explicitly builds
the four-field request body, even if the supplied object contains
extra properties. Confirmation and role fields are never sent.
The frontend does not hash or otherwise transform the password.

#### Validation Constraints

The backend `CreateUserCommand` and the authoritative
`backend-mvp-v0.1.2` API documentation establish the following
constraints:

| Field         | Constraint                                              |
| ------------- | ------------------------------------------------------- |
| `username`    | Required; 3–50 UTF-16 code units after normalization.   |
| `email`       | Required; valid email; maximum 254 after normalization. |
| `displayName` | Required; maximum 100 after trimming.                   |
| `password`    | Not blank; 12–128 UTF-16 code units, inclusive.         |

All four fields must be nonblank. The backend applies:

- Username: Java String.trim() and lowercase using Locale.ROOT.
- Email: Java String.trim() and lowercase using Locale.ROOT.
- Display name: Java String.trim().
- Password: no trimming, case conversion, Unicode normalization,
  or truncation.

Username and email must be unique. Public registration creates a
regular USER account; no administrative role may be requested.

The earlier BCrypt limit of 72 UTF-8 bytes was an internal
implementation mismatch, not part of the public password policy.
The backend now uses Argon2id for new hashes and continues to
verify existing BCrypt credentials. See Section 26.2.

Frontend validation is implemented in
`src/features/auth/validation/registrationValidation.ts`.
The pure function `validateRegistrationForm()` accepts
`RegistrationFormValues`, which extends RegistrationRequest
with `confirmPassword`, and returns field-specific
`RegistrationFieldErrors`.

The local checks evaluate identification lengths after
normalization without changing the submitted values. The
implementation uses Java-style trimming for identification
fields and a Java-style whitespace check for blank values.
Email structure validation is deliberately basic: a nonempty
portion before and after the final @ separator. Backend
Jakarta Validation remains authoritative; exact parity with
all valid email or unusual Unicode forms is not asserted.

Password length uses the JavaScript string length in UTF-16
code units, consistent with Java String.length(). It does not
count UTF-8 bytes, code points, or grapheme clusters.

| Illustrative input                                           | UTF-16 code units | UTF-8 bytes | Reported outcome                      |
| ------------------------------------------------------------ | ----------------: | ----------: | ------------------------------------- |
| 11 ASCII characters                                          |                11 |          11 | Rejected locally                      |
| 12 ASCII characters                                          |                12 |          12 | Accepted by local validation          |
| 128 ASCII characters                                         |               128 |         128 | Real registration and login confirmed |
| 128 occurrences of U+00E9                                    |               128 |         256 | Real registration and login confirmed |
| 64 supplementary Unicode code points (each two UTF-16 units) |               128 |         256 | Accepted by local validation tests    |
| 129 ASCII characters                                         |               129 |         129 | Rejected locally                      |

The password and its confirmation are compared exactly, without
trim, case conversion, or Unicode normalization. Confirmation
is only a frontend form field and is not part of the API
payload. No additional requirements for uppercase letters,
digits, or special characters are introduced. The password
input deliberately has no maxLength truncation; invalid length
is reported by explicit validation.

#### Successful Registration

The backend contract and real successful response are:

```http
201 Created
Content-Type: application/json
```

```json
{
  "id": "00000000-0000-4000-8000-000000000000"
}
```

The identifier is illustrative. The actual backend generates
the UUID.

The feature operation validates a non-null, non-array object
with an id string matching the canonical UUID shape. It returns
only the id and ignores unrelated response fields. The shared
JSON helper requires a successful HTTP response with a valid
JSON body; the feature operation does not impose a separate
strict status-201 check on every successful response. HTTP 201
is the documented and operationally observed contract.

The page navigates to `/login` with replace navigation and
the state `{ registrationSucceeded: true }`. The LoginPage
checks that the state is an object containing the exact boolean
true before showing the success message. The navigation state
contains no password, email, or account UUID. It is associated
with that history entry, not proof of authentication; an ordinary
navigation to login without that state does not display it.

The account creation result does not establish an authenticated
session. The user logs in explicitly, and authentication
requires successful identity confirmation via `GET /api/auth/me`.

#### Registration Errors

| Status | Meaning                              |
| ------ | ------------------------------------ |
| 400    | Invalid account information.         |
| 403    | Missing or invalid CSRF information. |
| 409    | Username or email already used.      |

A real invalid registration request during the initial backend
integration returned:

```json
{
  "detail": "One or more account fields are invalid.",
  "instance": "/api/users",
  "status": 400,
  "title": "Invalid account data"
}
```

The invalid input response did not identify the individual
rejected field. The conflict contract likewise does not
distinguish a duplicate username from a duplicate email:

```json
{
  "title": "Account data already in use",
  "status": 409,
  "detail": "An account cannot be created with the provided credentials."
}
```

The latter is a representation of the documented backend
contract, not a retained network capture.

The RegistrationPage provides contextual Portuguese feedback for
HTTP 400, 403, and 409 rather than exposing raw exceptions or
assuming that a particular identity field caused a conflict.
HTTP 409 was reproduced through the actual frontend for duplicate
username, duplicate email, and duplicate username after lowercase
normalization. HTTP 400 and 403 handling at the permanent page
boundary was exercised by automated tests; no new live invalid
CSRF registration request was recorded during this branch.

Unexpected response formats, malformed registration identifiers,
HTTP 5xx, and transport failures are treated as an unconfirmed
creation outcome. A request may have reached the server even if
the response was lost. The page instructs the user to verify
whether login is possible before retrying. It does not
automatically replay a mutation or assume rollback.

#### Registration Behavior

The functional `/register` page
(`src/features/auth/pages/RegistrationPage.tsx`) reuses the
shared Input, Button, and ErrorState components and CSS Modules.

- Checking: session verification feedback, no registration form.
- Authenticated: redirect to a validated protected return destination
  when present, otherwise the home route.
- Error: session recovery through refreshSession; duplicate
  recovery controls in the header are suppressed.
- Unauthenticated: accessible five-field form, field errors,
  and focus on the first invalid field.
- Submission: local isSubmitting state and an active
  AbortController reference prevent overlapping submissions.
  Both password fields are cleared when valid submission begins.
  Identification fields remain available after a failed attempt.
- Unmount: pending registration is aborted and obsolete
  completion is ignored. Cancellation cannot undo a server
  mutation that already completed.
- Success: redirect to login without initiating login or
  changing the AuthProvider session state. A validated return
  destination is preserved alongside the registration confirmation.

Links between login and registration are available in the main
layout and within the forms. The existing router transfers focus
to the main content after route changes. Registration does not
create a new provider, global authentication operation, or
automatic sign-in behavior.

Real backend integration and the scope of the automated
registration tests are recorded in Sections 27.2 and 27.3.

### 8.3. Login

Endpoint:

```http
POST /api/auth/login
```

Login uses form-encoded credentials rather than
a JSON request body.

Request content type:

```text
application/x-www-form-urlencoded
```

The request fields are:

- `username`.
- `password`.

The implemented authentication API uses native `URLSearchParams`
to construct the form-encoded body.

CSRF information must be obtained and included
according to the backend security configuration.

The inspected backend success handler establishes
HTTP 200 without a response body.

Successful real authentication was validated through
`httpVoid()`.

Invalid credentials with valid CSRF information
returned:

```http
401 Unauthorized
Content-Type: application/problem+json;charset=UTF-8
```

```json
{
  "title": "Authentication failed",
  "status": 401,
  "detail": "Invalid username or password."
}
```

The frontend must distinguish invalid credentials
from unexpected transport failures.

The previously observed missing-CSRF response inconsistency
was corrected in `backend-mvp-v0.1.1` and the correction is
preserved in the current integration baseline (see Section 7.4).

After successful authentication, the frontend must
retrieve the current authenticated identity.

It must not infer a confirmed session solely from
the submission of valid-looking credentials.

The implemented login page at `/login` delegates to the
authentication provider. The provider retrieves fresh CSRF
information, submits credentials, and confirms the current
identity through `GET /api/auth/me` before establishing the
authenticated state.

The form checks that a username and password are present,
does not silently normalize submitted credentials, disables
submission during an authentication operation, clears the
password after submission, and retains the username. It
provides contextual, user-facing failure messages without
exposing raw backend errors.

Successful identity confirmation allows the login page to
navigate to a validated internal protected return destination.
Direct login and absent or invalid return destinations fall back
to the home route. An already-authenticated user visiting login
uses the same return policy. A user arriving from successful
registration sees the confirmation message when the corresponding
navigation state is present. Links between the authentication
forms and their shared navigation controls preserve a validated
return destination without treating registration as login.
The target route independently checks authentication and, where
required, the effective role (Sections 8.7 and 8.8).

### 8.4. Current Authenticated Identity

Endpoint:

```http
GET /api/auth/me
```

The response establishes the frontend session representation.

The earlier username-only response was verified against the
original MVP and through the registration baseline. Since
`backend-mvp-v0.1.4`, the response includes the effective roles
of the current Spring Security authentication. The updated
controller and CurrentUserResponse DTO were inspected before
frontend implementation.

Authenticated regular user (HTTP 200):

```json
{
  "username": "reader",
  "roles": ["USER"]
}
```

Authenticated administrator (HTTP 200):

```json
{
  "username": "moderator",
  "roles": ["USER", "ADMIN"]
}
```

The usernames are illustrative. The backend returns a non-null
array with public role values USER and ADMIN, in deterministic
order (USER before ADMIN), without duplicates. Unrecognized
authorities are not exposed; the controller does not infer
authorities that are absent from the current authentication.

The feature API defines:

```typescript
export type UserRole = 'USER' | 'ADMIN'

export interface CurrentUser {
  username: string
  roles: UserRole[]
}
```

The frontend reads the payload as unknown JSON and requires:

- A non-null object that is not an array.
- A non-blank string username.
- An array of effective roles containing only USER or ADMIN.
- No duplicate role values.

A missing or malformed role array is invalid, including an
old username-only successful response. The validation does not
require ordering or infer additional roles: an empty role array
or an array containing only ADMIN is structurally valid and
grants only the privileges represented by the supplied values.
Unknown object fields are not used to establish identity.

A malformed identity result fails validation and the provider
treats the session as indeterminate rather than extending
privileges or assuming logout. Identity requests use
`cache: 'no-store'`.

The API does not expose user UUID, email, display name, raw
Spring Security authority strings, passwords, or hashes.
UserRole describes public effective roles, not the internal
authority names or a client-managed account record.

An unauthenticated request returns:

```http
401 Unauthorized
```

```json
{
  "title": "Authentication required",
  "status": 401,
  "detail": "Authentication is required to access this resource."
}
```

Real authenticated identity retrieval confirmed regular and
administrative effective roles through the shared HTTP client
and browser-managed session cookies. The backend remains
authoritative for authorization; the frontend must never
infer a role from a username or local flag.

### 8.5. Session State

**Status:** Implemented and validated.

The session lifecycle is coordinated by
`src/app/providers/AuthProvider.tsx` using the authentication
context and hook in `src/features/auth/authContext.ts`.

The provider is mounted at the application level, inside
ThemeProvider and outside BrowserRouter. Navigation among
application layouts therefore does not recreate session state
or repeat initialization by itself.

The discriminated `AuthState` represents four conditions.

| State             | Meaning                                      |
| ----------------- | -------------------------------------------- |
| `checking`        | Authentication state is being determined.    |
| `authenticated`   | Current identity has been confirmed.         |
| `unauthenticated` | No valid authenticated session is available. |
| `error`           | Session state could not be determined.       |

The separate `AuthOperation` state identifies whether an
interactive session operation is active.

| Operation     | Meaning                              |
| ------------- | ------------------------------------ |
| `idle`        | No interactive operation is pending. |
| `logging-in`  | Login and identity confirmation.     |
| `logging-out` | Logout is in progress.               |
| `refreshing`  | Session is being revalidated.        |

A successful identity response provides evidence of
the current authenticated session.

HTTP 401 from the identity endpoint indicates that
the corresponding request is not authenticated.

Unexpected HTTP statuses, transport failures, invalid
response formats, and invalid user data establish an
indeterminate session instead of being interpreted as logout.

For example, a `502 Bad Gateway` response during backend
unavailability must not be treated as evidence of an
expired or invalidated session.

#### Initialization

Application startup begins in the checking state and requests
the current identity from the backend. An authenticated identity
is established only after a valid successful response.

The provider uses an AbortController and operation coordination
to cancel outstanding requests during cleanup and prevent
obsolete results from updating session state. Development
StrictMode effect cleanup and remount behavior are explicitly
tested. A cancelled or obsolete initialization must not replace
a more recent state.

#### Login and Logout Coordination

The provider serializes authentication operations and rejects
operations that are incompatible with the current state.

Login is available to an unauthenticated session. A successful
login response must be followed by a successful identity check
before authentication is established.

A rejected login with HTTP 401 or 403 before identity
confirmation does not establish an authenticated session.
An HTTP 401 during identity confirmation establishes the
unauthenticated state; other ambiguous failures require
session reconciliation.

Logout is available to an authenticated session. A confirmed
logout clears the authenticated identity. An HTTP 403 rejection
does not establish that logout succeeded. Other uncertain
failures require reconciliation.

The interface disables actions while another authentication
operation is active, and the provider independently enforces
mutual exclusion and valid state transitions.

#### Explicit Session Revalidation

The context exposes `refreshSession()` for explicit session
revalidation when the provider is idle.

Revalidation preserves the current session representation
while the request is pending. A valid identity response
establishes authentication, and HTTP 401 establishes the
unauthenticated state.

Other unexpected results establish the error state and
allow a later explicit retry. An operation failure must
not be reported as successful authentication or logout.

The login page, registration page, and shared authentication
controls provide appropriate feedback and a retry action when
session state cannot be determined. On the login and registration
routes, the page owns the recovery controls, avoiding duplicate
header recovery actions.

#### Tab Visibility Revalidation

An authenticated, idle session is revalidated when a
`visibilitychange` event indicates that the document is
visible.

This behavior is intentionally limited:

- No periodic polling or background timer is introduced.
- Initialization does not trigger an additional visibility check.
- Hidden documents do not initiate visibility-based revalidation.
- Checking, unauthenticated, and error states do not automatically
  initiate visibility-based revalidation.
- A pending login, logout, or refresh prevents another
  authentication operation from starting.
- The listener is removed when the provider is unmounted.

An HTTP 401 during revalidation clears the authenticated
identity. Unexpected errors enter the error state instead.

This allows the frontend to detect an invalidated session
when returning to an authenticated tab. It does not promise
instantaneous synchronization among tabs or immediate
detection of every session change while a document stays
visible. Session requests may contribute to backend session
activity according to server configuration.

#### Interface and Access Boundaries

Main and management layouts expose authentication controls
appropriate to the current state, including the confirmed
username, logout, unauthenticated entry points, and session
recovery. The reader layout is unchanged.

Public application shell content remains accessible while
session initialization is pending or an identity request fails.

Protected navigation and authorization-aware route presentation
are implemented under `feature/protected-navigation`. Route guards
consume the same confirmed identity and operation state rather
than creating an independent authentication provider. A pending
revalidation preserves the authenticated representation until its
result is known. A valid response can update effective roles;
HTTP 401 removes the authenticated identity; an indeterminate
result exposes recovery feedback without treating it as logout.
See Sections 8.7 and 8.8.

The backend remains responsible for authorizing every protected
resource request.

### 8.6. Logout

Endpoint:

```http
POST /api/auth/logout
```

The implemented logout operation retrieves fresh backend-provided
CSRF information and includes the returned header.

The inspected backend logout success handler establishes
HTTP 200 without a response body.

The operation was validated through `httpVoid()` using
a real authenticated browser session.

A subsequent request to `/api/auth/me` returned HTTP 401,
confirming that authenticated access was no longer available.

CSRF information could be retrieved again after logout.

After confirmed logout, the implemented provider clears its
authenticated identity and establishes the unauthenticated state.
The authentication controls update without requiring a page
reload. No CSRF token cache is retained and no unconditional
redirect is introduced.

The protected-route guard removes protected content when the
session ends and redirects to login, preserving a validated
internal destination. Public routes remain public. The provider
does not own navigation or force a redirect from every route.
Future resource features must clear their session-dependent
state when the identity changes or the session ends.

Ambiguous logout failures require session
reconciliation rather than an unconditional
success message.

Immediate browser cookie removal is not the sole
criterion for establishing logout success.

The backend remains authoritative for session validity.

The exact immediate cookie removal behavior was not
recorded during the initial manual logout validation.

The automated frontend tests verify that an HTTP 403 logout
rejection does not incorrectly clear an authenticated identity.
The independent v0.1.3 operational validation confirmed
rejection of operations without valid CSRF and session
invalidation after a valid logout. The protected navigation
validation additionally confirmed cross-tab logout detection.
Immediate cookie removal and an exhaustive operation-specific
CSRF lifecycle audit remain separate verification concerns.

### 8.7. Administrative Authorization

The backend distinguishes regular and administrative accounts.
The backend authority ROLE_ADMIN is required for administrative
moderation endpoints under `/api/admin/**`. The public identity
role ADMIN corresponds to that authority in the current
authentication. Regular accounts are still created as USER;
public registration cannot request administrative privileges.

The frontend uses `src/app/router/RequireRole.tsx`. The
administrative route nests the role guard with role ADMIN
inside RequireAuthentication and outside the administrative
ManagementLayout. Authorization is evaluated only against
the confirmed effective roles in AuthContext.

- Authenticated with ADMIN: render the protected outlet.
- Authenticated without ADMIN: render AccessDeniedPage without
  mounting the administrative layout or protected content.
- Other authentication states: the parent authentication guard
  owns loading, recovery, or login redirection; RequireRole
  defensively renders no protected content.
- Revalidation: retain the confirmed authorized content while
  a refresh is pending; evaluate the new roles when a valid
  identity is received.

AccessDeniedPage provides accessible main content, focus,
an appropriate document title, and a return link to public home.
The current destination (including query and fragment) is
preserved. This denial does not log the user out, navigate
back to login, trigger an administrative request, or generate
a synthetic HTTP response. If a subsequent confirmed identity
contains ADMIN, the authorized outlet may be rendered; if it
loses ADMIN, access-denied feedback replaces the protected content.

The shared main navigation and the Studio management navigation
offer the Moderação link only when the authenticated identity
contains ADMIN. The moderation management section retains its
own navigation. A regular or indeterminate identity cannot gain
administrative capabilities from a username, browser storage
flag, or a guessed role.

These route and navigation decisions improve presentation and
navigation; they are not enforcement of backend authorization.
Every actual request is independently authorized by the backend.
A real administrative report collection request was confirmed
to return HTTP 401 when anonymous, HTTP 403 when authenticated
without ADMIN, and HTTP 200 when authenticated with ADMIN.
The HTTP 403 result preserved the regular user's authenticated
session. Functional moderation report retrieval and mutation
interfaces remain planned (Section 20).

### 8.8. Protected Navigation and Authentication Return Destinations

**Status:** Implemented and locally validated against
`backend-mvp-v0.1.4`.

AppRouter applies `src/app/router/RequireAuthentication.tsx`
before the relevant protected layouts. The guard uses the
existing useAuth hook and state, without triggering a new
identity request on each navigation.

| Route                                                       | Authentication requirement                                |
| ----------------------------------------------------------- | --------------------------------------------------------- |
| `/`                                                         | Public                                                    |
| `/works/:workId`                                            | Public                                                    |
| `/works/:workId/read/:installmentId`                        | Public                                                    |
| `/login`, `/register`                                       | Public authentication entry; confirmed identity redirects |
| `/library`                                                  | Authenticated                                             |
| `/studio`                                                   | Authenticated                                             |
| `/studio/works/new`                                         | Authenticated                                             |
| `/studio/works/:workId`                                     | Authenticated                                             |
| `/studio/works/:workId/edit`                                | Authenticated                                             |
| `/studio/works/:workId/installments/:installmentId`         | Authenticated                                             |
| `/studio/works/:workId/installments/:installmentId/preview` | Authenticated                                             |
| `/admin/moderation`                                         | Authenticated with ADMIN                                  |

Unknown routes retain the application's not-found behavior.
Library and Studio protection requires confirmed authentication,
not a separately inferred USER role. Resource ownership,
publication visibility, and permission to act on particular
resources remain backend responsibilities.

The authentication guard behaves according to the current state:

| State           | Route behavior                                                                         |
| --------------- | -------------------------------------------------------------------------------------- |
| Checking        | Accessible session verification feedback; protected layout and content are not mounted |
| Unauthenticated | Replace the history entry with /login and eligible return state                        |
| Authenticated   | Render the outlet; keep the currently confirmed content during revalidation            |
| Error           | Session recovery feedback, explicit retry, and a public home link; no protected outlet |

Public discovery and public reading routes remain available
while identity is checking or indeterminate. Protected content
is not mounted before the required identity is confirmed.
Focus is transferred to relevant main content during navigation
and recovery transitions.

#### Return Destination Validation

The helper at `src/features/auth/navigation/returnDestination.ts`
validates proposed destinations and reads them from React Router
navigation state. The allowlist consists of the eight protected
routes listed above, including their supported dynamic parameters.

The guard constructs a candidate from the current pathname,
search, and hash. Valid destinations are passed to login as
`location.state.returnTo`; invalid candidates are omitted.
Login and registration validate the value again before use.

The validation policy:

- Accept only an unambiguous internal absolute path starting
  with a single slash and matching a protected route.
- Require a valid path representation; reject external or
  protocol-relative destinations, raw backslashes, ambiguous
  path separators, control characters, malformed escapes,
  dot segments, and encoded path separators or ambiguous
  encodings.
- Use exact protected route matching rather than an unrestricted
  path prefix; reject public, authentication, API, and unknown
  paths as post-authentication return destinations.
- Match the pathname separately and preserve the original
  accepted query string and fragment, without interpreting them
  as a separate redirect target.
- Fall back to the home route when a destination is absent or
  invalid.

No return destination is stored in localStorage or sessionStorage,
encoded as credentials, or treated as an authorization claim.
Safe destinations are carried through the login and registration
form links and relevant header authentication links in navigation
state. Successful registration keeps its independent
`registrationSucceeded: true` confirmation and any valid
return destination before the user explicitly logs in.
A destination is not unconditionally propagated to unrelated
navigation.

For example, anonymous access to:

```text
/studio/works/example-work/edit?tab=metadata#description
```

redirects to login, and confirmed authentication returns to
that exact route. Direct login returns to home. If the preserved
destination is administrative, the role guard makes its own
decision after login; an authenticated regular user receives
access-denied feedback at the original administrative URL.

Navigation redirects are implemented in the router and
authentication pages, not by the shared Fetch client. There is
no unconditional redirect or automatic retry on HTTP 401/403
from arbitrary feature requests. Resource features will handle
those responses in their appropriate context.

## 9. CSRF Integration

### 9.1. CSRF Retrieval

**Status:** Implemented and validated.

Endpoint:

```http
GET /api/auth/csrf
```

The frontend obtains the token information required
for protected state-changing operations.

The response was verified through real browser requests.

The confirmed backend representation contains:

```typescript
interface CsrfResponse {
  headerName: string
  parameterName: string
  token: string
}
```

Observed response properties:

| Property        | Observed Value   |
| --------------- | ---------------- |
| `headerName`    | `X-CSRF-TOKEN`   |
| `parameterName` | `_csrf`          |
| `token`         | Non-empty string |

The actual token value must not be included in
documentation or diagnostic output.

The implemented helper resides in `src/shared/api/csrf.ts`:

```typescript
declare function fetchCsrfHeaders(signal?: AbortSignal): Promise<Headers>
```

The helper requests unknown JSON from the CSRF endpoint with
`cache: 'no-store'` and the optional cancellation signal.

Its runtime validation requires a non-null object (not an array)
with non-blank string `headerName` and `token` properties. It
constructs a native Headers object from the backend-provided
header name and token, including validation of native header
syntax. The `parameterName` field is not needed for this
header-based strategy.

Malformed response properties or incompatible header values
are rejected rather than silently accepted.

Feature API operations can use the returned headers directly:

```typescript
const csrfHeaders = await fetchCsrfHeaders(signal)

await httpVoid('/api/auth/logout', {
  method: 'POST',
  headers: csrfHeaders,
  signal,
})
```

The shared HTTP client supports native request headers but
does not independently retrieve, cache, refresh, or persist
CSRF tokens.

### 9.2. CSRF Storage

The implemented helper obtains CSRF information on demand.

The returned headers are held only for the relevant request
sequence. No global mutable token store or persistent browser
storage is introduced.

Tokens must not be unnecessarily logged or exposed through
diagnostic output.

Session identifiers remain managed by the browser and backend.

### 9.3. CSRF Lifecycle

The implemented mutation sequence is:

1. Retrieve fresh CSRF information with the current session
   context before the protected mutation.
2. Construct the dynamic header supplied by the backend.
3. Submit the mutation with the corresponding session cookie.
4. Obtain fresh CSRF information before the next applicable
   mutation, including after login or logout.

The same optional abort signal is propagated from CSRF
retrieval to the associated login, registration, or logout
mutation.

A failed, malformed, or cancelled CSRF retrieval prevents
the mutation from being submitted.

The helper does not cache tokens, eagerly retrieve a new token
after every authentication transition, or automatically repeat
a rejected mutation.

The initial real integration confirmed:

- CSRF retrieval without authentication.
- Successful registration with CSRF information.
- Successful login with CSRF information.
- CSRF retrieval after authentication.
- Successful logout using CSRF information obtained
  in the authenticated context.
- CSRF retrieval after logout.

Permanent login and logout now exercise the on-demand
strategy through the actual frontend interface against
`backend-mvp-v0.1.1`. No reuse of the pre-login token is
required for logout. Registration and subsequent explicit
authentication exercise the same on-demand strategy against
`backend-mvp-v0.1.2`, including fresh CSRF retrieval before
each attempted registration.

The initial integration did not establish exhaustive
token invalidation behavior.

In particular, explicit rejection of previously
obtained tokens after login or logout remains subject
to additional validation.

Comparing token strings alone must not be treated
as conclusive evidence of token lifecycle changes,
because the backend may apply token masking.

### 9.4. Registration, Login, and Logout Sequences

```mermaid
sequenceDiagram
    participant User
    participant UI as Registration Page
    participant API as Registration API
    participant Backend

    User->>UI: Submit account data and confirmation
    UI->>UI: Validate form
    UI->>API: registerUser(request, signal)
    API->>Backend: GET /api/auth/csrf
    Backend-->>API: CSRF information
    API->>Backend: POST /api/users (JSON)
    Backend-->>API: HTTP 201 and account UUID
    API-->>UI: Validated registration result
    UI-->>User: Navigate to login with success and validated return state
```

Registration does not invoke AuthProvider.login. Invalid local
input prevents the sequence from starting; failed CSRF retrieval
prevents the POST request. Mutation failures are handled
contextually without automatic retry.

```mermaid
sequenceDiagram
    participant User
    participant UI as Login Page
    participant Provider as AuthProvider
    participant API as Authentication API
    participant Backend

    User->>UI: Submit credentials
    UI->>Provider: login(credentials)
    Provider->>API: login(credentials, signal)
    API->>Backend: GET /api/auth/csrf
    Backend-->>API: CSRF information
    API->>Backend: POST /api/auth/login
    Backend-->>API: HTTP 200 empty response and session cookie
    API-->>Provider: Login request completed
    Provider->>API: getCurrentUser(signal)
    API->>Backend: GET /api/auth/me
    Backend-->>API: HTTP 200 username and roles
    API-->>Provider: Validated identity
    Provider-->>UI: Authenticated state
    UI-->>User: Navigate to validated protected destination or home
```

This diagram represents the implemented successful login
sequence. The destination route independently checks
authentication and any required role. It does not require an additional CSRF request
between successful login and the read-only identity check.

A rejected CSRF retrieval, unsuccessful mutation, or
unsuccessful identity confirmation must not establish a
confirmed authenticated identity.

```mermaid
sequenceDiagram
    participant User
    participant UI as Auth Controls
    participant Provider as AuthProvider
    participant API as Authentication API
    participant Backend

    User->>UI: Select logout
    UI->>Provider: logout()
    Provider->>API: logout(signal)
    API->>Backend: GET /api/auth/csrf
    Backend-->>API: Fresh CSRF information
    API->>Backend: POST /api/auth/logout
    Backend-->>API: HTTP 200 empty response
    API-->>Provider: Logout confirmed
    Provider-->>UI: Unauthenticated state
```

After a confirmed logout, a subsequent identity request
returns HTTP 401. Another protected mutation requires fresh
CSRF information.

### 9.5. Invalid CSRF Information

The frontend must not automatically repeat every
mutation following a `403` response.

The application should distinguish known CSRF
failures from authorization failures where the
backend provides sufficient information.

If that distinction cannot be established, the
operation must fail safely and provide appropriate
feedback.

The initial integration against `backend-mvp-v0.1.0`
confirmed that the backend CSRF filter rejected requests
without valid CSRF information, but error dispatch changed
the final HTTP 403 into HTTP 401 in the investigated
anonymous login scenario.

That backend defect was corrected in
`backend-mvp-v0.1.1` (see Sections 7.4 and 26.1).
The backend operational validation confirmed HTTP 403
for the rejected login request.

The shared helper propagates CSRF retrieval failures, and
the feature API propagates mutation failures without automatic
retries or status rewriting. The authentication provider
and interface handle their contextual consequences.

The frontend must not bypass CSRF protection or conceal
the backend response status.

## 10. Public Discovery Integration

### 10.1. Discovery Endpoint

```http
GET /api/works
```

Supported documented query parameters:

| Parameter | Default | Responsibility         |
| --------- | ------- | ---------------------- |
| `title`   | None    | Partial title search.  |
| `genre`   | None    | Genre filtering.       |
| `page`    | `0`     | Zero-based page index. |
| `size`    | `20`    | Requested page size.   |

The documented page size range is 1 through 50.

The frontend should initially use a consistent
page size of 20 unless interface requirements
justify another value.

The default public work collection was retrieved
successfully through:

- Direct backend HTTP requests.
- Requests through the Vite development proxy.
- `httpRequest()` in the browser.
- `httpJson()` in the browser.

The default page index and page size were confirmed.

Search and genre filtering remain subject to
feature-specific integration validation.

### 10.2. URL State

Discovery search and pagination should use
URL search parameters.

Example:

```text
/?title=dragon&genre=FANTASY&page=0
```

Corresponding API request:

```http
GET /api/works?title=dragon&genre=FANTASY&page=0&size=20
```

The frontend should construct query parameters
using `URLSearchParams`.

Search and genre changes should reset the
current page appropriately.

Empty search values should not create unnecessary
query parameters.

### 10.3. Pagination Representation

The public work collection was confirmed to contain:

- `content`.
- `page`.
- `size`.
- `totalElements`.
- `totalPages`.

An illustrative frontend transport type is:

```typescript
interface PageResponse<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}
```

This representation was verified for the public
work discovery endpoint.

It must still be validated against other paginated
backend responses before general reuse.

The observed default page contained 20 work summaries,
with a zero-based page index.

Collection size and total page count depend on the
current backend data.

Development database contents must not be treated as
fixed integration contract values.

An empty page must not automatically be treated
as a request error.

### 10.4. Search Behavior

Title search, genre filtering, ordering, and
pagination remain backend responsibilities.

The frontend must not:

- Retrieve every work to implement local pagination.
- Independently redefine discovery ordering.
- Perform client-side filtering over only the
  current result page.
- Introduce an external search engine.

The interface should preserve the currently applied
search criteria and provide clear empty states.

The consuming feature should use request cancellation
and appropriate response coordination to prevent
outdated search responses from replacing newer results.

### 10.5. Public Work Summary

The public discovery representation was confirmed
to include:

- `id`.
- `title`.
- `type`.
- `genres`.
- `coverUrl`.

An illustrative response item is:

```json
{
  "id": "00000000-0000-4000-8000-000000000001",
  "title": "Example Work",
  "type": "COMIC",
  "genres": ["SCI_FI"],
  "coverUrl": null
}
```

The identifier and title are illustrative.

The observed representation confirmed:

- UUID identifiers represented as strings.
- Work type represented by a textual enum value.
- Genres represented by an array.
- Cover URLs represented by relative API paths or `null`.

Additional fields must not be assumed.

The public work summary should remain distinct
from creator-specific work representations.

The final TypeScript domain models remain part
of the Public Discovery milestone.

### 10.6. Public Work Details

```http
GET /api/works/{workId}
```

The work details representation provides the information
required for the public details screen.

Relevant documented fields include:

- Work identification.
- Title and description.
- Work type.
- Reading direction.
- Presentation mode.
- Genres.
- Public cover URL.
- Published installment summaries.

The frontend should use the published installment
collection returned by this endpoint rather than
assume a separate public installment listing endpoint.

The complete work details representation remains
subject to verification during feature implementation.

### 10.7. Public Availability

Public work availability depends on backend
publication and visibility rules.

The frontend must treat the returned resource
availability as authoritative.

A previously discovered work may subsequently
become unavailable.

Discovery and work details must handle this
situation without exposing protected content.

Public discovery must remain accessible without
an authenticated session.

Unauthenticated public collection retrieval was
confirmed during manual integration.

## 11. Public Reading Integration

### 11.1. Published Installment Retrieval

```http
GET /api/installments/{installmentId}
```

The documented representation includes:

- `id`.
- `workId`.
- `type`.
- `number`.
- `title`.
- `pages`.

Page information includes identifiers, page numbers,
and content types.

The public representation does not expose internal
physical storage references.

The frontend must validate consistency between the
route's work identifier and the installment's work
relationship.

### 11.2. Reading Configuration

Reading direction and presentation mode are obtained
from the relevant public work representation.

The frontend should not infer these values from
the work type or artistic category.

The exact supported enum values must be obtained
from the backend implementation.

### 11.3. Page Content

```http
GET /api/pages/{pageId}/content
```

Published page content should normally be rendered
through an image element using the appropriate
resource URL.

Illustrative React usage:

```tsx
<img src={`/api/pages/${pageId}/content`} alt={`Página ${pageNumber}`} />
```

Generic page identification does not constitute
a complete textual description of the artwork.

The frontend should not convert page content into
Base64 or store all image bytes in React state
without a justified requirement.

Direct image resource requests remain subject
to backend access restrictions.

### 11.4. Page Ordering

The frontend should preserve the page sequence
provided by the backend.

Reading direction controls interaction and navigation
behavior rather than independently changing persisted
page order.

The reader must support non-destructive artwork
presentation.

### 11.5. Adjacent Installments

Previous and next installment navigation should
be derived from the published installment collection
associated with the selected work.

The frontend must not assume consecutive installment
numbers.

Missing numbers and different installment types
must be handled according to the available collection.

### 11.6. Image Loading

The initial reading experience should use:

- Appropriate lazy loading.
- Progressive content loading.
- Selective adjacent-page preloading.
- Contextual image failure feedback.

Preloading should remain limited to avoid
unnecessary network and memory usage.

### 11.7. Unavailable Reading Content

If a requested installment or page becomes unavailable:

- Display contextual feedback.
- Avoid rendering protected content.
- Provide appropriate return navigation.
- Allow retry when the failure is recoverable.

Public reading must not depend on personal library
membership or authenticated progress persistence.

Real binary content integration remains part of the
Reading Experience milestone.

## 12. Personal Library Integration

### 12.1. Library Retrieval

```http
GET /api/library
```

The documented library entry representation includes:

- `id`.
- `workId`.
- `title`.
- `type`.
- `addedAt`.

The entry identifier and work identifier must remain
distinct in frontend models.

The work identifier is used for work-related
navigation and library operations.

### 12.2. Library Membership

No dedicated library membership endpoint is included
in the documented API inventory.

The initial frontend may determine membership using
the authenticated user's library collection.

This state should be reused appropriately rather than
retrieved independently for every work card.

### 12.3. Adding a Work

```http
POST /api/library/works/{workId}
```

The backend determines the library owner from
the authenticated session.

A duplicate addition conflict should trigger
appropriate membership state reconciliation.

The frontend must not create a competing
client-side library persistence mechanism.

### 12.4. Removing a Work

```http
DELETE /api/library/works/{workId}
```

Library state must be updated after confirmed
operation completion.

The frontend must handle unavailable or previously
removed entries appropriately.

### 12.5. Library Presentation

The documented library representation does not
include cover URLs or reading progress information.

The initial implementation should avoid making
an additional work details request for every entry
solely to enrich the library collection.

Possible presentation strategies include:

- Displaying the available library metadata.
- Retrieving work details when selected.
- Introducing additional enrichment only when
  justified by actual interface requirements.

A backend contract extension may be evaluated
if efficient library presentation requires
additional data.

Library membership remains independent of reading progress.

## 13. Reading Progress Integration

### 13.1. Retrieve Progress

```http
GET /api/reading/progress/works/{workId}
```

The documented response includes:

- `id`.
- `workId`.
- `installmentId`.
- `pageId`.
- `updatedAt`.

The frontend must use the stored page identifier
rather than assume that a persisted page number
exists in the response.

### 13.2. Missing Progress

When no reading progress exists, the backend
documents a `404 Not Found` response.

For this operation, a missing progress record
should normally represent an empty initial
reading state.

It should not produce a general application
failure message.

The absence of progress does not prevent the
user from starting to read.

### 13.3. Save Progress

```http
PUT /api/reading/progress/pages/{pageId}
```

The page identifier determines the reading position.

The frontend does not need to provide the
user, work, or installment identifier in an
additional request body.

Progress persistence requires authentication
and appropriate CSRF information.

### 13.4. Progress Update Coordination

Progress updates should be coordinated to
avoid uncontrolled concurrent mutations.

The proposed initial strategy is:

1. Identify a meaningful current reading position.
2. Avoid duplicate writes for the same position.
3. Allow one progress request to remain in flight.
4. Retain the latest pending position.
5. Send the pending position after the current
   operation completes when appropriate.

This strategy reduces the possibility of older
requests overwriting newer reading positions.

The coordination mechanism must account for
session and work changes.

The exact timing of progress updates will be
established during reader implementation.

### 13.5. Reading Resumption

When previous progress exists:

1. Retrieve the associated published installment.
2. Confirm that the content remains available.
3. Locate the recorded page identifier.
4. Open the reader at the appropriate position.

If the stored installment or page is unavailable,
provide an appropriate fallback.

Stored progress does not guarantee current
public content availability.

### 13.6. Preview Isolation

Creator preview must never invoke reading
progress mutation operations.

Public reading and protected preview reuse
presentation components but maintain distinct
integration responsibilities.

## 14. Creator Work Integration

### 14.1. Work Creation

```http
POST /api/works
```

Relevant request fields:

- `title`.
- `description`.
- `type`.
- `readingDirection`.
- `presentationMode`.
- `genres`.

The backend field is named `type`, not `workType`.

The frontend must not send an independently
selected `ownerId`.

The created work identifier should be used to
navigate to the appropriate management context.

### 14.2. Work Metadata Updates

```http
PUT /api/works/{workId}
```

The update represents the complete editable
metadata state.

The frontend must not treat this operation
as a partial PATCH request.

Existing editable values should be preserved
when submitting an update.

Optional fields and empty values must follow
backend normalization rules.

### 14.3. Owned Work Collection

```http
GET /api/me/works
```

This endpoint supplies the Creator Studio
work collection.

The frontend must not use the public discovery
endpoint as a replacement for owned work retrieval.

Owned work access and public availability
represent different contexts.

### 14.4. Owned Work Details

```http
GET /api/me/works/{workId}
```

This endpoint supplies the creator's work
management and editing contexts.

The documented owned work representation uses
`hasCover` rather than relying on `coverUrl`.

The frontend must not assume that all public
and private work DTO fields are interchangeable.

### 14.5. Visibility Representation

The backend distinguishes work visibility from
installment publication state.

The documented visibility states are:

- `PUBLIC`.
- `RESTRICTED`.

The documented owned work response examples do
not explicitly expose a visibility field.

Before implementing creator-facing visibility
indicators, inspect the actual response DTOs
and integration tests.

If the required visibility information is absent,
a backend contract extension may be necessary.

The frontend must not fabricate visibility
information from installment status alone.

### 14.6. Work Deletion

```http
DELETE /api/works/{workId}
```

Work deletion is only available when the
backend permits the operation.

The frontend should evaluate the owned
installment collection before presenting
the deletion action.

The operation requires explicit confirmation.

A successful deletion should return the user
to the Creator Studio collection.

If the backend rejects deletion because
installments exist, refresh the relevant state
and provide contextual feedback.

The frontend must not attempt a cascading
deletion of installments or pages.

## 15. Cover Image Integration

### 15.1. Upload or Replace Cover

```http
PUT /api/works/{workId}/cover
```

The request uses multipart form data.

The relevant field is `file`.

Illustrative request construction:

```typescript
const formData = new FormData()

formData.append('file', file)
```

The browser must generate the multipart content
type and boundary.

The frontend must not manually set a multipart
boundary.

The shared HTTP client preserves native `FormData`
request bodies without automatically assigning
a JSON content type.

Actual cover upload transmission, file validation,
and backend response handling must be verified
during Creator Work Management implementation.

### 15.2. Remove Cover

```http
DELETE /api/works/{workId}/cover
```

Cover removal requires appropriate confirmation.

The frontend should refresh the owned work
representation following the operation.

The backend documents cover removal as
idempotent.

### 15.3. Protected Cover Retrieval

```http
GET /api/me/works/{workId}/cover
```

The creator interface should use this endpoint
when a protected cover is available.

The `hasCover` field determines whether a
cover resource is expected to exist.

A neutral placeholder should be used when
no cover is available.

### 15.4. Public Cover Retrieval

```http
GET /api/works/{workId}/cover
```

Public interfaces should use the public
cover URL supplied by the backend.

The frontend must not use owner-restricted
cover access in public discovery.

The public discovery response confirmed that cover
URLs may be relative API paths or `null`.

Actual binary cover retrieval remains subject
to feature-specific integration validation.

### 15.5. Image Refresh

After cover replacement, the frontend should
ensure that the displayed image reflects the
updated resource.

The implementation must account for browser
caching when necessary.

Local object URLs used for selected-file
previews should be released when no longer
required.

### 15.6. File Validation

Supported image formats, file size limits,
and image validation requirements must be
obtained from the actual backend contract.

The frontend may perform preliminary validation
to improve usability.

Backend file validation remains authoritative.

## 16. Installment Integration

### 16.1. Installment Creation

```http
POST /api/works/{workId}/installments
```

Relevant request fields:

- `type`.
- `number`.
- `title`.

Documented installment types:

- `CHAPTER`.
- `ISSUE`.
- `EPISODE`.
- `STRIP`.

A newly created installment begins in a
draft context.

The frontend must follow the actual creation
response when determining subsequent navigation.

### 16.2. Owned Installment Collection

```http
GET /api/me/works/{workId}/installments
```

This collection is used for creator-side
installment management.

It includes draft and published installments.

The public installment collection must not
be used as a substitute.

### 16.3. Owned Installment Details

```http
GET /api/me/installments/{installmentId}
```

The creator representation includes installment
metadata, publication status, and page information.

The frontend must verify consistency between
the installment's work relationship and the
current route context.

### 16.4. Installment Metadata Update

```http
PUT /api/installments/{installmentId}
```

Editable metadata includes installment type,
number, and title.

Frontend validation must reflect backend constraints.

The backend remains responsible for validating
duplicate installment numbering and the
current publication state.

### 16.5. Draft Deletion

```http
DELETE /api/installments/{installmentId}
```

Draft deletion requires explicit confirmation.

Published installments must not be presented
as eligible for draft deletion.

After confirmed deletion, refresh the relevant
owned installment collection.

### 16.6. Publication

```http
POST /api/installments/{installmentId}/publish
```

Publication is an explicit user operation.

The frontend must:

- Present a confirmation interface.
- Prevent uncontrolled duplicate submission.
- Submit the publication request.
- Handle backend validation failures.
- Refresh the resulting installment state.

Successful publication must not be interpreted
as overriding administrative work restrictions.

### 16.7. Installment State

The documented installment states are:

- `DRAFT`.
- `PUBLISHED`.

The creator interface should distinguish
editable drafts from published content.

Published content modification restrictions
remain enforced by the backend.

## 17. Page Management Integration

### 17.1. Page Upload

```http
POST /api/installments/{installmentId}/pages
```

The endpoint receives multipart form data
containing:

- `number`.
- `file`.

Illustrative request construction:

```typescript
const formData = new FormData()

formData.append('number', String(pageNumber))
formData.append('file', file)
```

Page numbers must follow the backend numbering
and uniqueness constraints.

The existing shared HTTP client supports the native
request body required for this operation.

Real multipart transmission and page upload behavior
remain subject to Creator Publication validation.

### 17.2. Multiple File Selection

The interface may allow multiple files to be
selected for convenience.

The initial upload strategy will use sequential
requests to the single-page upload endpoint.

The frontend must not assume that a batch upload
endpoint exists.

Each upload should retain its own operation state.

### 17.3. Upload Feedback

File-level feedback may include:

- Pending.
- Uploading.
- Completed.
- Failed.

The interface may display the number of completed
uploads relative to the selected collection.

The initial Fetch-based implementation does not
provide portable byte-level upload progress.

The frontend must not present estimated upload
percentages as measured byte progress.

### 17.4. Partial Upload Failure

If a sequence of uploads partially fails:

- Preserve confirmed successful uploads.
- Identify failed files.
- Refresh backend page information when necessary.
- Avoid duplicating confirmed successful pages.
- Allow appropriate retries for failed operations.

An ambiguous upload result requires resource
state reconciliation before another upload attempt.

### 17.5. Page Removal

```http
DELETE /api/installments/{installmentId}/pages/{pageId}
```

Page removal requires appropriate confirmation.

The frontend must verify that the current
management context is consistent with the
selected page.

Backend validation remains responsible for
resource ownership and draft eligibility.

### 17.6. Page Reordering

```http
PUT /api/installments/{installmentId}/pages/order
```

The request contains the ordered page identifiers.

Illustrative frontend request type:

```typescript
interface ReorderPagesRequest {
  pageIds: string[]
}
```

The ordered collection must include every
applicable page identifier exactly once.

The frontend should submit the complete
desired order rather than independent
page-number mutations.

After successful reordering, refresh or
reconcile the authoritative page collection.

The frontend must not assume that page numbers
remain unchanged after the operation.

### 17.7. Protected Page Content

```http
GET /api/me/pages/{pageId}/content
```

This endpoint is used for owner-restricted
page inspection and creator previews.

It must not replace the public reading
content endpoint.

## 18. Creator Preview Integration

The creator preview uses owner-restricted
work, installment, and page operations.

Relevant retrieval endpoints:

```http
GET /api/me/works/{workId}
GET /api/me/installments/{installmentId}
GET /api/me/pages/{pageId}/content
```

The work representation supplies the
reading configuration.

The installment representation supplies
the ordered page information.

The protected page endpoint supplies
visual content.

Reader presentation components may be
reused across public and preview contexts.

However:

- Preview authorization remains distinct.
- Preview data must not be exposed publicly.
- Preview must not record reading progress.
- Preview must not assume public availability.
- Preview must return to the appropriate
  creator management context.

## 19. Work Reporting Integration

### 19.1. Report Submission

```http
POST /api/works/{workId}/reports
```

The request includes:

- `reason`.
- `description`.

The backend determines the reporting user
from the authenticated session.

The frontend must use supported report
reason values.

The exact `ReportReason` enumeration and
description validation constraints must
be verified before implementing the form.

### 19.2. Submission Behavior

The reporting interface should:

- Require authentication.
- Validate relevant input.
- Prevent uncontrolled duplicate submissions.
- Submit the report.
- Communicate confirmed success or failure.

Successful report submission does not
independently restrict the work.

### 19.3. Reporting Scope

The MVP supports work-level reporting.

The frontend must not introduce independent
installment-level or page-level reporting
without an approved backend contract change.

## 20. Administrative Moderation Integration

### 20.1. Report Collection

```http
GET /api/admin/moderation/reports
```

The documented query parameters include:

| Parameter | Default   |
| --------- | --------- |
| `status`  | No filter |
| `page`    | `0`       |
| `size`    | `20`      |

The documented page size range is 1 through 50.

Administrative report retrieval requires
`ROLE_ADMIN`.

The protected T11 route and administrative navigation are
implemented; the report collection UI and API operation remain
planned. Controlled real requests to the report collection
confirmed the 401/403/200 authorization distinction in
v0.1.4 (Section 27.3).

The frontend should support pagination and
status filtering when implementing T11.

The exact report response fields and
pagination representation must be verified
before defining final TypeScript DTOs.

### 20.2. Report Details

No dedicated individual report retrieval
endpoint is included in the documented
API inventory.

The contextual report details panel should
initially use the data supplied by the
administrative report collection.

If the returned data is insufficient for
responsible moderation, a backend contract
extension must be evaluated.

The frontend must not invent a report
details endpoint.

### 20.3. Start Review

```http
POST /api/admin/moderation/reports/{reportId}/start-review
```

The request includes `note`.

The administrative note must satisfy the
backend validation constraints.

The documented start-review note limit
is 2000 characters.

A successful operation should update
the displayed report state.

### 20.4. Resolve Report

```http
POST /api/admin/moderation/reports/{reportId}/resolve
```

Relevant request fields:

- `decision`.
- `note`.

Supported documented resolution decisions:

- `NO_VIOLATION`.
- `WORK_RESTRICTED`.

The interface must distinguish resolution
without a visibility change from resolution
that restricts a work.

A consequential restriction requires
explicit confirmation.

### 20.5. Restore Work

```http
POST /api/admin/moderation/reports/{reportId}/restore
```

The request includes `note`.

Restoration is a separate administrative
operation.

It is not an additional report resolution
decision.

The frontend must not replace the original
resolution decision when displaying a
subsequent restoration.

Restoration eligibility must follow backend
state and validation.

### 20.6. Report Lifecycle

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> UNDER_REVIEW: Start review
    UNDER_REVIEW --> RESOLVED: Resolve report
```

Work visibility and report status are
related but distinct state representations.

Restoring a work does not reopen its
resolved report.

### 20.7. Work Visibility Lifecycle

```mermaid
stateDiagram-v2
    PUBLIC --> RESTRICTED: Authorized restriction
    RESTRICTED --> PUBLIC: Authorized restoration
```

The frontend must not expose arbitrary
visibility state transitions.

Only operations supported and authorized
by the backend are available.

### 20.8. Moderation State Refresh

After successful administrative operations,
the frontend should refresh relevant report
information.

If the current state has changed or a
transition is rejected, retrieve the
authoritative state before allowing another
operation.

The frontend must not independently
simulate backend moderation decisions.

## 21. TypeScript Contract Strategy

### 21.1. Transport Types

Backend requests and responses should be
represented using TypeScript types.

The shared HTTP infrastructure currently implements:

- Native Fetch-based request configuration.
- Generic JSON response interpretation.
- Normalized Problem Details.
- Shared HTTP error representations.

The implemented authentication API defines `UserRole`,
`CurrentUser` and `LoginCredentials`. CurrentUser represents
the confirmed username and effective roles; LoginCredentials
represents the username and password required by the
form-encoded login request.

The shared CSRF helper validates the backend response as
unknown JSON and returns native Headers rather than exposing
a persistent token model.

The implemented registration API defines RegistrationRequest
and RegistrationResponse. Confirmation and field-error
representations belong to the separate form validation layer.

Potential additional feature transport models include:

- Public work summary.
- Public work details.
- Owned work summary.
- Owned work details.
- Installment summary.
- Owned installment details.
- Public installment details.
- Page information.
- Library entry.
- Reading progress.
- Moderation report summary.
- Paginated response.

The other names describe planned feature models.

The registration models are implemented and validated.
Public discovery representations have received initial contract
verification; their permanent feature-specific TypeScript models
remain to be introduced.

Final names and fields must follow the actual
backend contracts.

### 21.2. Resource Identifiers

Backend UUIDs should initially be represented
as strings.

The frontend must treat resource identifiers
as opaque values.

Identifiers must not be used to infer
authorization or ownership.

### 21.3. Public and Private Representations

Public work, owned work, public installment,
and owned installment models should remain
distinct when their contracts differ.

Avoid creating a universal resource type
containing every possible field as optional.

### 21.4. Enumerations

Backend-supported enum values must be
represented consistently in the frontend.

Relevant domains include:

- Effective identity roles (USER and ADMIN; implemented).
- Work type.
- Genre.
- Reading direction.
- Presentation mode.
- Installment type.
- Installment status.
- Work visibility.
- Report reason.
- Report status.
- Moderation decision.

The frontend should separate backend enum
values from Brazilian Portuguese display labels.

For example, a backend value may remain
`GRAPHIC_NOVEL` while the interface displays
`Romance gráfico`.

Unsupported values must not be sent to
the backend.

### 21.5. Runtime Validation

TypeScript declarations do not validate
runtime response bodies.

The generic `httpJson<T>()` function validates
the expected response format and parses JSON.

It does not validate that the resulting object
conforms to the supplied TypeScript type.

Unexpected response structures should
be handled appropriately.

The implemented current identity operation validates the
username and effective role array (including known values
and duplicate rejection). The shared CSRF helper validates the
dynamic header name and token before constructing Headers.
The registration API validates the returned identifier against
the canonical UUID shape and narrows the result to the documented
id field.

These checks do not introduce a general-purpose runtime
schema library. Additional validation may be introduced
when justified by actual integration requirements.

Problem Details normalization performs limited
runtime field validation within the shared error
representation.

It does not establish a general-purpose
application schema validation mechanism.

### 21.6. Contract Ownership

Feature-specific transport models should
remain within their corresponding features.

Common pagination models may reside within
shared infrastructure when their reuse is justified.

The implemented HTTP error models reside in
`src/shared/api/httpError.ts`.

The authentication API models reside in
`src/features/auth/api/authApi.ts`. Session state types and
the authentication context reside in
`src/features/auth/authContext.ts`. Registration transport
models reside in `src/features/auth/api/registrationApi.ts`;
form-only values and validation errors reside in
`src/features/auth/validation/registrationValidation.ts`.

The frontend must not directly depend on
backend Java class implementations.

The REST contract remains the integration
boundary between the repositories.

## 22. Data Consistency

### 22.1. Authoritative State

The backend remains authoritative for
persisted resource state.

After relevant successful mutations,
the frontend should refresh or reconcile
affected information.

### 22.2. Stale Responses

Asynchronous responses must not overwrite
newer resource selections or search criteria.

The frontend should use cancellation and
appropriate request coordination.

The shared client supplies cancellation support.

Feature-level coordination remains necessary
because cancellation alone does not guarantee
that every obsolete response is prevented
from affecting application state.

The authentication provider combines cancellation,
active operation identity, current state tracking, and
mount lifecycle checks to prevent obsolete session results
from replacing current state.

RegistrationPage independently cancels its active registration
request on unmount and prevents aborted completion from updating
its local feedback or initiating success navigation.

### 22.3. Duplicate Mutations

The frontend should prevent uncontrolled
duplicate submissions through suitable
interaction state and request coordination.

Disabling a button alone does not replace
backend concurrency or business validation.

The authentication provider independently serializes login,
logout, and session revalidation. The interface disables
or guards incompatible actions, but the provider also rejects
operations that would overlap or violate its state contract.
RegistrationPage independently uses its local submission state
and active request reference to guard duplicate submissions.
Neither guard replaces backend uniqueness or authorization.

The shared HTTP client does not automatically
retry failed mutations.

### 22.4. Optimistic Updates

The initial MVP should prefer confirmed
backend state for consequential mutations.

Optimistic updates may be considered later
for suitable low-risk operations when
rollback and reconciliation behavior are
clearly defined.

### 22.5. Session Changes

Session changes must invalidate relevant
private application state.

The frontend must prevent information
associated with one authenticated user
from remaining visible to another user.

The shared HTTP client does not manage
session-dependent application state.

The implemented authentication provider reconciles the
current identity independently of the shared HTTP client.

The provider clears its authenticated identity on confirmed
logout or an unauthenticated identity response. Protected
resource features must invalidate their own session-dependent
data as those features are introduced.

Protected route and role guards prevent mounting protected
content when the confirmed session or required role is lost.
The current branch does not introduce private-resource caching
or implement future resource-specific invalidation policies.

## 23. Security Considerations

Frontend integration must preserve:

- Backend authorization.
- Session-based authentication.
- CSRF protection.
- Resource ownership boundaries.
- Public content visibility restrictions.
- Safe rendering of user-generated content.
- Safe authentication return destinations.
- Appropriate error information disclosure.

The frontend must not expose:

- Database credentials.
- Backend secrets.
- Private API keys.
- Physical file storage references.
- User passwords.
- Session identifiers.
- CSRF token values.
- Sensitive administrative information.

Frontend route guards and hidden controls
are not security boundaries.

Protected backend endpoints must independently
validate every relevant request.

The shared HTTP path validation policy is a transport
configuration boundary rather than an authorization
mechanism.

Session cookies remain managed by the browser and
backend.

The observed HttpOnly and explicit SameSite=Lax session
cookie configuration is compatible with the selected session-based
frontend architecture.

Production readiness must evaluate:

- HTTPS enforcement across the public origin and sensitive
  traffic across deployment boundaries.
- HTTP Strict Transport Security (HSTS) at the public HTTPS origin.
- Secure and HttpOnly session cookie configuration.
- Preservation of the explicit SameSite=Lax policy within the
  selected same-origin architecture, retaining CSRF protection.
- Appropriate session expiration behavior.
- Production API routing.
- Credential, session identifier, and CSRF redaction in logs
  and diagnostics across frontend, backend, and proxy.
- Absence of sensitive values from URLs, responses, and
  persistent browser storage.
- XSS protections, especially when rendering user-generated content.
- Error response consistency.

The registration validation confirmed that the login request body
and session/CSRF headers are observable in the user's own browser
DevTools. This is expected at the client endpoint and does not
establish exposure of HTTPS traffic to outside observers. The
local HTTP setup is restricted to loopback and synthetic accounts,
not production. HTTPS/TLS remains mandatory for live traffic.
URL encoding, JSON, and masking a password field are not transport
encryption. Frontend custom password hashing is not a substitute
for TLS or the server-side password encoder.

Session cookies and tokens must not be copied into shared
screenshots or HAR files; credentials must not be logged.
The manual review did not establish a complete production TLS,
XSS, logging, or deployment audit.

Development logging must not expose credentials,
CSRF tokens, or session identifiers.

Temporary security DEBUG logging used during manual
integration was enabled through runtime arguments
and did not modify versioned backend configuration.

The historical backend security response inconsistency
was corrected independently in `backend-mvp-v0.1.1`
without weakening CSRF protection or authorization rules.

The authentication provider, registration API, and CSRF helper
preserve that distinction and do not rewrite HTTP status codes.
The backend password-encoding correction in
`backend-mvp-v0.1.2` preserves the documented password policy
and legacy credential verification without changing the
frontend authentication request contract.
Credentials and CSRF information are not persisted in
browser storage. Backend v0.1.3 explicitly configured SameSite=Lax,
and v0.1.4 adds the effective identity roles without weakening
server authorization. Route guards and the validated destination
allowlist do not create an additional trusted security boundary.

During local operational validation, the frontend and backend
HTTP servers were bound to loopback. Production deployment
and its cookie, session-expiration, and network exposure
policies remain separate readiness responsibilities.

## 24. API-to-Screen Mapping

| Screen                          | API Capability                                 |
| ------------------------------- | ---------------------------------------------- |
| T01 — Public Discovery          | Public work collection and covers              |
| T02 — Public Work Details       | Work details, library, progress, reporting     |
| T03 — Reader                    | Published installments, page content, progress |
| T04 — Login                     | CSRF, login, current identity                  |
| T05 — Registration              | Account registration                           |
| T06 — Personal Library          | Library retrieval and removal                  |
| T07 — Creator Studio            | Owned work collection                          |
| T08 — Work Form                 | Work creation and metadata updates             |
| T09 — Work Management           | Owned details, covers, deletion, installments  |
| T10 — Installment Editor        | Draft editing, pages, preview, publication     |
| T11 — Administrative Moderation | Report collection and administrative actions   |

Shared navigation also depends on session
identity and logout operations.

Creator preview uses protected content endpoints
while reusing appropriate reader components.

T12 report details remain part of T11.

The Application Shell establishes the relevant
route and layout representations.

The existence of a route does not establish
functional API integration or authorized access
to backend resources.

T04 login and the shared main and management authentication
controls integrate with the authentication API. T05 registration
integrates with the registration API, shared CSRF retrieval,
and local form validation. The reader layout is unchanged.

Protected navigation now gates the library, Studio, preview, and
administrative moderation routes, while the resource screens
remain placeholders pending integration in their corresponding
milestones. The role-protected route does not imply functional
administrative report retrieval.

## 25. Integration Verification Requirements

The backend API documentation provides the
initial contract reference.

Contract verification uses an appropriate combination of:

- Backend documentation.
- Backend source code.
- Backend automated tests.
- Frontend automated tests.
- Controlled HTTP execution.
- Real browser integration.

The following table distinguishes verified contracts
from remaining integration responsibilities.

| Contract                | Current Verification Status                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| Shared HTTP client      | Implemented and validated against the original backend baseline.                                |
| Development proxy       | Implemented and validated across the historical and current backend references.                 |
| Current identity        | Username and effective role array validated at runtime against v0.1.4.                          |
| Administrative identity | Effective USER/ADMIN roles confirmed; administrative guard and navigation implemented.          |
| CSRF response           | Dynamic header and token validated by the shared helper.                                        |
| CSRF lifecycle          | On-demand retrieval before login, registration, and logout implemented.                         |
| Login response          | Empty success response and invalid credentials confirmed.                                       |
| Login interface         | Implemented; identity confirmation precedes authenticated UI.                                   |
| Registration            | Implemented; request fields, CSRF, validation, and UUID confirmed.                              |
| Registration errors     | HTTP 400 historically observed; HTTP 409 reproduced in the frontend; 400/403 page paths tested. |
| Password contract       | ASCII and multibyte maximum length, trailing differences, and spaces validated against v0.1.2.  |
| Session cookie          | HttpOnly and rotation confirmed; v0.1.3 establishes and validates explicit SameSite=Lax.        |
| Session initialization  | Authenticated, anonymous, and indeterminate outcomes tested.                                    |
| Session revalidation    | Explicit recovery and authenticated-visible-tab checks validated.                               |
| Cross-tab session loss  | Logout in a second tab detected on returning to the first tab.                                  |
| Logout                  | Successful logout and subsequent HTTP 401 confirmed.                                            |
| Protected navigation    | Eight protected destinations; session gating and safe return navigation validated.              |
| Administrative access   | Real report collection: anonymous 401, USER 403 with session retained, ADMIN 200.               |
| Public discovery        | Default pagination and work summary confirmed.                                                  |
| Security error status   | HTTP 401/403 correction validated at backend v0.1.1.                                            |
| Error responses         | Initial structured and unstructured responses validated.                                        |
| Request cancellation    | Shared HTTP, authentication lifecycle, and registration cancellation tested.                    |
| Transport failure       | Real browser offline behavior validated during initial integration.                             |
| Backend unavailability  | Initial proxy HTTP 502; session and registration recovery subsequently validated.               |
| Multipart requests      | Native body preservation validated in automated tests.                                          |

The following details remain subject to verification
during the corresponding feature implementations.

| Contract               | Verification Required                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| Registration errors    | Live registration-specific 400/403 scenarios beyond local form validation and mocked page tests. |
| CSRF lifecycle         | Explicit rejection of obsolete tokens.                                                           |
| Logout protection      | Additional logout-specific CSRF lifecycle verification beyond the completed backend validation.  |
| Logout cookie behavior | Immediate cookie removal or replacement behavior.                                                |
| Session expiration     | Exact inactivity timeout and expiration behavior.                                                |
| Discovery queries      | Search, filtering, ordering, and boundary behavior.                                              |
| Work metadata          | Required fields, limits, nullable values, and enums.                                             |
| Owned work visibility  | Availability of visibility in creator DTOs.                                                      |
| Installment creation   | Exact success response and identifier representation.                                            |
| Publication            | Complete eligibility and validation requirements.                                                |
| Image uploads          | Formats, file limits, multipart transmission, errors.                                            |
| Binary resources       | Public and protected binary response behavior.                                                   |
| Library                | Behavior for restricted or unavailable saved works.                                              |
| Progress               | Missing records and restricted work behavior.                                                    |
| Administrative reports | Complete paginated DTO and available detail fields.                                              |
| Restoration            | Available information for determining eligibility.                                               |
| Production integration | HTTPS, cookies, routing, and deployment behavior.                                                |

A verification requirement does not necessarily indicate
that the corresponding backend implementation is defective.

It identifies a detail that must not be inferred from
incomplete documentation examples or insufficient
integration evidence.

The historical security response and password-encoding defects
were addressed through independent backend corrections described
in Sections 26.1 and 26.2. Explicit SameSite hardening and
effective identity roles were subsequently completed (Sections
26.3 and 26.4).

If a required field or capability is unavailable,
the frontend implementation must not fabricate it.

## 26. Backend Contract Evolution

The frontend MVP initially targeted the original backend
reference tag and now uses the independently extended
`backend-mvp-v0.1.4` baseline.

Backend changes should only be introduced when
a validated integration requirement justifies them.

When a backend change becomes necessary:

1. Identify the frontend requirement.
2. Inspect the existing backend contract.
3. Determine whether the existing API can
   satisfy the requirement.
4. Evaluate the smallest appropriate backend change.
5. Implement the change in the backend repository.
6. Add or update backend automated tests.
7. Update backend API documentation.
8. Review and merge the backend pull request.
9. Establish the updated integration reference.
10. Continue frontend implementation.

The original `backend-mvp-v0.1.0` and prior references
`backend-mvp-v0.1.1`, `backend-mvp-v0.1.2`, and
`backend-mvp-v0.1.3` remain preserved as historical integration
references.

The frontend must not silently assume changes
that have not been implemented in the backend.

Backward-compatible contract extensions should
be preferred when appropriate.

### 26.1. Completed Backend Correction

The initial real integration identified the
security error response inconsistency described
in Section 7.4.

The correction was implemented independently in the
backend repository under `fix/security-error-responses`.

| Reference                 | Result                           |
| ------------------------- | -------------------------------- |
| Integration date          | December 15, 2026                |
| Backend pull request      | PR #41                           |
| Merge commit              | `2c9134e`                        |
| Updated reference tag     | `backend-mvp-v0.1.1`             |
| Historical reference tag  | `backend-mvp-v0.1.0`             |
| Automated tests           | 504 passed                       |
| Failures, errors, skipped | 0                                |
| CI                        | Pre- and post-merge passed       |
| Operational validation    | Executable JAR and HTTP requests |

The correction preserved the actual distinction between
HTTP 401 and HTTP 403 while retaining session authentication,
CSRF protection, and existing authorization rules.

The backend documentation was updated and the new reference
tag was created and published. The historical tag was not
modified.

This correction was completed before the implementation of
permanent frontend authentication. The frontend shared HTTP
client did not require a status-rewriting workaround.

The frontend session authentication feature uses the corrected
baseline.

### 26.2. Completed Backend Password-Encoding Correction

The registration contract verification found that the declared
password constraint (12–128 UTF-16 code units) could accept input
that the previous BCrypt encoder rejected above 72 UTF-8 bytes.
This was a backend implementation mismatch. The frontend must
not reproduce that byte limit as a validation constraint.

The correction was implemented independently in the backend under
`fix/password-encoding`.

| Reference                 | Result                           |
| ------------------------- | -------------------------------- |
| Integration date          | December 22, 2026                |
| Backend pull request      | PR #42                           |
| Merge commit              | `61c312a`                        |
| Updated reference tag     | `backend-mvp-v0.1.2`             |
| Prior corrected tag       | `backend-mvp-v0.1.1`             |
| Historical reference tag  | `backend-mvp-v0.1.0`             |
| Automated tests           | 522 passed                       |
| Failures, errors, skipped | 0                                |
| CI                        | Pre- and post-merge passed       |
| Operational validation    | Executable JAR and HTTP requests |

The backend now uses DelegatingPasswordEncoder with Argon2id as
the default for new passwords while retaining BCrypt for
verification of existing credentials. Bouncy Castle
(`bcprov-jdk18on:1.87`) was introduced on the backend; no
frontend dependency change was required. The selected Argon2id
configuration uses a 16-byte salt, 32-byte hash, parallelism 1,
19456 KiB of memory (19 MiB), and two iterations.

The public registration and login contracts are unchanged.
The backend's 18 added tests cover security configuration
(10 tests) and registration integration (8 tests). Operational
validation confirmed ASCII and multibyte maximum-length
registration, rejection of passwords differing after 72 bytes,
correct authentication, recovery of identity, legacy BCrypt
compatibility with unchanged hashes, and HTTP 401/403 behavior.
The new 105-character hashes fit the existing VARCHAR(255)
column. No schema migration, password reset, automatic legacy
hash upgrade, or destructive hash migration was introduced.

The backend documentation was updated; both earlier reference
tags remain unchanged. The frontend uses the corrected policy
without introducing a client-side encoding constraint.

### 26.3. Completed Backend Session Cookie Hardening

During registration integration, the JSESSIONID Set-Cookie
header did not specify SameSite. HttpOnly and identifier
rotation after login were confirmed. No exploitable flaw was
demonstrated by the missing attribute alone.

The independent backend branch `fix/session-cookie-samesite`
established the explicit policy.

| Reference                 | Result                                     |
| ------------------------- | ------------------------------------------ |
| Integration date          | December 26, 2026                          |
| Backend pull request      | PR #43                                     |
| Merge commit              | `0f14fdf`                                  |
| Full commit               | `0f14fdfb5982feb7699fe1228b4c701c9e34163a` |
| Updated reference tag     | `backend-mvp-v0.1.3`                       |
| Automated tests           | 524 passed                                 |
| Failures, errors, skipped | 0                                          |
| CI                        | Pre- and post-merge passed                 |
| Operational validation    | Executable JAR, real HTTP, Chrome DevTools |

The backend uses the native Spring Boot property:

```properties
server.servlet.session.cookie.same-site=lax
```

The test configuration was relocated to
`src/test/resources/config/application.properties`. Two new
real HTTP server integration tests were added. No new dependency,
migration, HTTP contract change, or frontend code change was
required.

Operational validation confirmed registration, login, authenticated
reload, session rotation, cookie attributes, rejection of
operations without CSRF, and session termination after logout.
HttpOnly, authentication, authorization and CSRF were preserved.
The backend documentation and integration reference were updated.
Production HTTPS, HSTS, Secure cookies and related deployment
hardening remain separate readiness responsibilities.

### 26.4. Completed Effective Current User Roles Extension

The previous username-only identity contract could not express
the effective administrative authorities needed by protected
navigation. The frontend branch was paused during contract
verification and the backend extension was implemented
independently under `feature/current-user-roles`.

| Reference                 | Result                                         |
| ------------------------- | ---------------------------------------------- |
| Integration date          | December 27, 2026                              |
| Backend pull request      | PR #44                                         |
| Merge commit              | `fd21ac0`                                      |
| Updated reference tag     | `backend-mvp-v0.1.4`                           |
| Automated tests           | 530 passed                                     |
| Failures, errors, skipped | 0                                              |
| CI                        | Pre- and post-merge passed                     |
| Operational validation    | Executable JAR and real authenticated requests |

GET /api/auth/me now returns username and roles, derived from
the effective authorities of the current authentication.
The public USER and ADMIN roles are returned in deterministic
order without duplicates or unknown authorities. No authority
is inferred by the controller. Regular authentication normally
has USER, and administrative authentication normally has USER
and ADMIN. Anonymous identity still returns HTTP 401.

The operational validation confirmed HTTP 403 for a regular
user on the administrative report collection, HTTP 200 for an
administrator, independent sessions, preservation of the regular
user's session after denial, valid logout, and preservation of
CSRF, HttpOnly, SameSite=Lax and session rotation.

The backend remains authoritative for access decisions. The
frontend integrates the new identity representation without
adding a separate authorization endpoint, generating roles, or
changing the public registration request. The earlier identity
contract is historical; the updated frontend requires the
role array in successful current identity responses.

### 26.5. Potential Future Contract Extensions

Additional contract evaluation may be required for:

- Efficient library presentation.
- Creator-facing work visibility.
- Moderation detail requirements.

These are evaluation points rather than approved
backend feature implementations.

Any change must follow the independent backend
contract evolution process.

## 27. Integration Testing Strategy

Integration validation covers the shared HTTP infrastructure
and the implemented authentication, registration, and protected
navigation features. It will progressively
cover additional feature-specific API behavior.

### 27.1. HTTP Client Tests

The implemented automated tests reside in:

```text
src/shared/api/httpClient.test.ts
src/shared/api/httpError.test.ts
src/shared/api/httpRequestOptions.test.ts
```

The tests cover responsibilities including:

- Relative API path validation.
- Native request configuration.
- Default and explicit headers.
- Same-origin credentials.
- Explicit redirect behavior.
- Successful JSON responses.
- Successful empty responses.
- HTTP error normalization.
- Authentication and authorization error representations.
- Problem Details normalization.
- Empty and malformed error bodies.
- Unexpected response formats.
- Transport failures.
- Response-body reading failures.
- JSON request serialization.
- Invalid JSON request values.
- Request body exclusivity.
- Native form-encoded request bodies.
- Native multipart request bodies.
- Dynamic CSRF header configuration.
- Request cancellation.
- Preservation of cancellation reasons.

The tests use Vitest and mocked Fetch behavior.

Native request and response representations are used
where appropriate.

These tests establish the behavior of the shared
HTTP client in isolation.

They do not establish that every backend endpoint
or browser network behavior has been exercised.

The original HTTP client and error infrastructure has 52 passing
automated tests across three test files.

The new shared CSRF helper adds 17 tests covering dynamic
header construction, fresh retrieval on each invocation,
malformed response shapes and header values, HTTP and transport
failures, and cancellation. The combined shared API layer has
69 passing tests across four test files.

Detailed coverage measurements, execution results,
and validation history are maintained in
[Testing Strategy](./TESTING.md).

### 27.2. Feature Integration Tests

Feature-level tests should verify:

- Correct HTTP methods.
- Correct endpoint paths.
- Correct query parameters.
- Correct request bodies.
- Appropriate response interpretation.
- Contextual error handling.
- State reconciliation following mutations.

Initial tests may mock Fetch directly.

An additional request interception library
may be considered if justified.

Feature tests must not independently reproduce
all shared transport behavior when existing
HTTP client tests already establish that contract.

Session authentication has been implemented and tested
using Vitest, React Testing Library, and mocked API or Fetch
behavior appropriate to each test boundary.

| Test File                          | Passing Tests |
| ---------------------------------- | ------------: |
| `csrf.test.ts`                     |            17 |
| `authApi.test.ts`                  |            20 |
| `AuthProvider.test.tsx`            |            12 |
| `AuthProvider.operations.test.tsx` |            17 |
| `AuthProvider.refresh.test.tsx`    |            12 |
| `AuthProvider.visibility.test.tsx` |            13 |
| `LoginPage.test.tsx`               |            13 |
| `AuthControls.test.tsx`            |            11 |

The eight new test files contribute 115 tests. Updates to
existing application, router, and layout tests contribute
six additional tests, for a net increase of 121.

The feature tests cover initialization, identity validation,
authentication mutations, CSRF prerequisite failures,
cancellation, StrictMode cleanup, mutually exclusive operations,
HTTP 401 versus HTTP 403, indeterminate session recovery,
visibility-based revalidation, user feedback, and routing continuity.

The final consolidated frontend validation completed with:

- Prettier, ESLint, TypeScript, and production build passing.
- 267 passing tests across 24 test files.
- 100% shared API and authentication API/context coverage
  across all four reported metrics.
- Global statements: 98.20%.
- Global branches: 97.15%.
- Global functions: 100%.
- Global lines: 98.19%.

The remaining uncovered authentication implementation lines
were reviewed as defensive lifecycle or operation guards.
No artificial tests were added solely to execute those lines.

These measurements describe the historical session authentication
validation before its documentation closure; it was subsequently
integrated via frontend PR #10 (merge commit `492103f`).

Registration adds tests at the API, validation, page, router,
and shared authentication control boundaries:

| Test file                        | Passing tests | Change from prior baseline |
| -------------------------------- | ------------: | -------------------------: |
| `registrationApi.test.ts`        |            30 |                        +30 |
| `registrationValidation.test.ts` |            48 |                        +48 |
| `RegistrationPage.test.tsx`      |            26 |                        +26 |
| `AppRouter.test.tsx`             |            30 |                         +8 |
| `AuthControls.test.tsx`          |            13 |                         +2 |

The new three test files and updates to the existing two files
contribute 114 additional tests. LoginPage retains its 13 tests.

The registration API tests verify JSON field selection, raw
password preservation, valid and invalid UUID response data,
HTTP 400/403/409/500 propagation, malformed responses, fresh
CSRF retrieval, failure before POST, transport failure, and
cancellation. Validation tests cover required fields, normalized
identification limits, basic email structure, UTF-16 password
boundaries, exact confirmation, and unchanged input values.

Page tests verify session gating and recovery, local validation,
focus, submission state, duplicate prevention, credential clearing,
success navigation without login, contextual errors, uncertain
outcomes, explicit retry, and unmount cancellation. Router and
AuthControls tests cover the real frontend routes with mocked
API behavior, registration confirmation state, focus transfer,
and single-owner session recovery.

On December 24, 2026, the consolidated frontend checks passed
at `f9941f8` with 381 tests in 27 test files. Prettier, ESLint,
TypeScript, and Vite production build passed. Coverage:

| Metric     | Session authentication baseline | Registration validation |
| ---------- | ------------------------------: | ----------------------: |
| Statements |                          98.20% |                  98.47% |
| Branches   |                          97.15% |                  97.39% |
| Functions  |                            100% |                    100% |
| Lines      |                          98.19% |                  98.44% |

Registration API and form validation each have 100% coverage
across all four metrics. RegistrationPage has 98.66% statements,
94.87% branches, 100% functions, and 98.59% lines. The uncovered
line 159 is the defensive disabled-operation return in the
session recovery handler. Disabled recovery is exercised through
the UI; no artificial test was added solely to execute the guard.
Existing defensive gaps remain documented in TESTING.md.

The registration measurements above are historical. Registration
was subsequently integrated through frontend PR #11 (merge
commit `04a9398`), with successful pre- and post-merge CI.

Protected navigation adds and updates tests at the identity API,
route guards, return-destination validation, router integration,
and layout boundaries. The other session lifecycle tests were
updated to use the role-bearing identity representation.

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

The net increase is 165 tests and four test files. Tests verify
effective role validation, no role inference, all protected
routes, public access during session uncertainty, loading and
recovery, disappearance of protected content after session loss,
focus on state changes, access denial and role changes, safe
return allowlisting and rejection of ambiguous or external
destinations, preservation of query and fragment, registration
and login navigation, and conditional administrative links.

Consolidated validation at implementation commit `4bf1b2a`:

- Prettier, ESLint, TypeScript, and Vite production build passed.
- 546 tests passed across 31 test files.
- The coverage run also passed all 546 tests.

| Metric     | Registration baseline | Protected navigation |
| ---------- | --------------------: | -------------------: |
| Statements |                98.47% |               98.67% |
| Branches   |                97.39% |               97.94% |
| Functions  |                  100% |                 100% |
| Lines      |                98.44% |               98.65% |

AppRouter, RequireAuthentication, RequireRole, AccessDeniedPage,
returnDestination, authApi, and MainLayout have 100% coverage
across all four metrics. Coverage of defensive guards remains
subject to appropriate behavioral tests, not artificial execution
solely to improve percentages.

The production Vite 8.4.0 build transformed 132 modules. The
output sizes were 0.39 kB HTML (0.26 kB gzip), 10.04 kB CSS
(2.12 kB gzip), and 285.60 kB JavaScript (89.32 kB gzip).
These measurements describe local build artifacts, not
production network performance.

The local suite and manual browser integration are not
automated browser end-to-end coverage and do not establish
production deployment readiness.

### 27.3. Real Backend Integration

#### Initial HTTP Client Validation

The initial real backend integration was performed
during `feature/http-client` on December 10–11, 2026.

The validated backend reference was:

```text
backend-mvp-v0.1.0
4bfc47e
```

The validation used:

- The existing PostgreSQL development environment.
- The Spring Boot backend.
- The Vite development server.
- curl.
- Chrome DevTools.
- The actual shared HTTP client.
- The native browser Fetch API.

The shared TypeScript module was imported through
the Vite development server in the browser console.

No temporary application routes or permanent test
interfaces were required.

The validation established real communication
between the frontend development origin and
the backend API.

#### Validated Integration Scenarios

| Scenario                              | Observed Result             |
| ------------------------------------- | --------------------------- |
| Direct public discovery               | HTTP 200                    |
| Public discovery through the proxy    | HTTP 200                    |
| Native HTTP response                  | Response                    |
| JSON collection interpretation        | Successful                  |
| Unauthenticated identity              | HTTP 401                    |
| Invalid registration                  | HTTP 400                    |
| Successful registration               | HTTP 201 and account ID     |
| CSRF retrieval                        | HTTP 200 and token metadata |
| Invalid credentials with CSRF         | HTTP 401                    |
| Successful login with CSRF            | Empty successful response   |
| Authenticated identity                | Username                    |
| Session cookie                        | JSESSIONID                  |
| Session loss                          | HTTP 401                    |
| Reauthentication                      | Successful                  |
| CSRF retrieval after authentication   | Successful                  |
| Logout with CSRF                      | Empty successful response   |
| Identity retrieval after logout       | HTTP 401                    |
| CSRF retrieval after logout           | Successful                  |
| Unexpected non-empty response         | HttpResponseError           |
| Cancellation before request execution | Original AbortError         |
| Cancellation after request initiation | Original AbortError         |
| Simulated browser network failure     | HttpTransportError          |
| Network recovery                      | HTTP 200                    |
| Direct backend unavailability         | Connection failure          |
| Backend unavailability through proxy  | HTTP 502                    |
| Recovery after backend restart        | HTTP 200                    |

The missing-CSRF login response inconsistency was
reproduced and diagnosed through temporary Spring
Security DEBUG logging.

See Sections 7.4 and 26.1.

The validation required no permanent frontend
or backend source code changes.

A regular development account was created through
the backend registration API.

Its credentials, session identifiers, and CSRF
token values are not retained in this documentation.

The existence of development test data must not
be treated as a reproducible automated test fixture.

#### Validation Boundaries

The initial HTTP-client-only manual integration did not establish:

- Complete automated browser end-to-end coverage.
- Integration of every documented backend endpoint.
- Permanent authentication forms or session providers.
- Comprehensive administrative authorization validation.
- Exhaustive CSRF token invalidation behavior.
- Real multipart upload validation.
- Complete binary content integration.
- Production deployment validation.

The initial integration demonstrated the shared
HTTP infrastructure and verified the principal
authentication-related backend contracts.

The session authentication responsibilities were subsequently
implemented and validated as described below. The other
responsibilities remain part of their corresponding milestones.

#### Session Authentication Validation

The permanent authentication feature was operationally validated
on December 18–20, 2026, against:

```text
backend-mvp-v0.1.1
2c9134eda8ed9c37f007ae32a0af984dcb7648db
```

The frontend implementation was at commit `078cd5e` on
`feature/session-authentication`. The backend reference was
verified against the published tag.

The validation used the executable Spring Boot JAR, PostgreSQL
through Docker Compose, the isolated local database
`metopa_test`, temporary backend file storage, the Vite
development proxy, and the actual browser interface.

The backend artifact was built using:

```bash
./mvnw clean package -DskipTests
```

This command generated the executable artifact for integration.
It did not rerun the backend's previously validated 504-test
suite.

From the backend repository, with Docker operational and the
test database available:

```bash
docker compose up -d
docker compose exec -T postgres pg_isready
```

The JAR was started with credentials scoped to a subshell,
without printing their values:

```bash
(
  set -e

  export SPRING_DATASOURCE_URL="jdbc:postgresql://localhost:5432/metopa_test"
  export SPRING_DATASOURCE_USERNAME="$(
    docker compose exec -T postgres sh -ec 'printf "%s" "$POSTGRES_USER"'
  )"
  export SPRING_DATASOURCE_PASSWORD="$(
    docker compose exec -T postgres sh -ec 'printf "%s" "$POSTGRES_PASSWORD"'
  )"

  test -n "$SPRING_DATASOURCE_USERNAME"
  test -n "$SPRING_DATASOURCE_PASSWORD"

  export SPRING_DOCKER_COMPOSE_ENABLED=false
  export METOPA_STORAGE_ROOT="$(mktemp -d /tmp/metopa-session.XXXXXX)"

  java -jar target/metopa-0.0.1-SNAPSHOT.jar \
    --server.address=127.0.0.1 \
    --server.port=8080
)
```

The temporary storage path and test database are for controlled
local integration, not normal development or production data. The database
contained existing test data and was not a deterministic E2E
fixture.

The frontend was started independently:

```bash
nvm use
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

The browser used `http://127.0.0.1:5173` consistently.
For the cross-tab scenario, two tabs in the same private browser
window shared the same origin and session context.

A disposable regular test account was created through the
backend registration API. No passwords, session cookie values,
or CSRF token values are retained in the documentation.

Observed results:

| Scenario                                 | Observed Result                                  |
| ---------------------------------------- | ------------------------------------------------ |
| Frontend root                            | HTTP 200                                         |
| Anonymous identity through proxy         | HTTP 401                                         |
| CSRF retrieval through proxy             | HTTP 200                                         |
| Invalid credentials                      | HTTP 401                                         |
| Successful login sequence                | CSRF 200, login 200, identity 200                |
| Authenticated main layout                | Confirmed username and logout controls visible   |
| Browser reload with valid session        | Identity recovered from backend                  |
| Navigation across application layouts    | Session state preserved                          |
| Logout                                   | Authenticated identity cleared                   |
| Identity retrieval after logout          | HTTP 401                                         |
| No visibility change or explicit refresh | No periodic identity requests observed           |
| Logout in another same-session tab       | Session invalidated by backend                   |
| Return to previously authenticated tab   | Identity HTTP 401; controls updated              |
| Backend unavailable during revalidation  | Indeterminate state and retry feedback           |
| Retry while backend remains unavailable  | Error state retained; recovery remains usable    |
| Backend restarted                        | Explicit retry reconciles session without reload |
| Subsequent login after session recovery  | Successful                                       |

The failure response during the later outage was not recorded
with an exact HTTP status. The validation does not assume the
same response status as the historical proxy outage test.

The development servers could be stopped independently.
The PostgreSQL container could be stopped with
`docker compose stop` without deleting the database volume.

No frontend implementation fix or backend code change was
required during this real integration validation.

#### Session Authentication Validation Boundaries

These historical browser scenarios establish actual authentication
integration and recovery with the v0.1.1 backend baseline.
The following were outside that validation; subsequent completed
features are recorded in the later subsections:

- Complete automated end-to-end browser coverage.
- A measured session inactivity timeout or instantaneous
  cross-tab synchronization.
- Exhaustive CSRF token invalidation behavior.
- Complete authorization-aware protected navigation.
- A permanent frontend registration interface.
- Administrative identity representation.
- Real multipart uploads or comprehensive binary content retrieval.
- Production HTTPS, session cookie, deployment, or network policies.

The automated session lifecycle tests model errors and
cancellation independently of the manual integration scenarios.

#### Account Registration Validation

Operational registration was validated on December 23–24, 2026,
against:

```text
backend-mvp-v0.1.2
61c312a15fb705f4f146350e146e3a85676cfe9b
```

The frontend reference was `f9941f8` on
`feature/user-registration`. The published backend tag was
verified when resuming frontend implementation. Integration used
the JAR, Docker Compose PostgreSQL, `metopa_test`, a temporary
storage directory created with `mktemp -d /tmp/metopa-registration.XXXXXX`,
the existing Vite proxy, and actual Chrome browser interactions.

The same isolated loopback setup and credential-scoped subshell
described above were used with the updated backend artifact.
The artifact was built using `./mvnw clean package -DskipTests`;
the already validated 522 backend tests were not rerun as part of
the frontend integration procedure. Browser tests used a private
window and a consistent `http://127.0.0.1:5173` origin. Existing
test data were preserved, not assumed to be reproducible fixtures.

| Scenario                                     | Confirmed result                                                                   |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| Frontend root and proxy readiness            | Root 200; anonymous identity 401; CSRF 200                                         |
| Conventional registration                    | CSRF 200; POST /api/users 201; login redirect and success message                  |
| Identity immediately after registration      | HTTP 401; no automatic login                                                       |
| Explicit login using created account         | CSRF 200; login 200; identity 200                                                  |
| Logout                                       | Identity cleared; subsequent identity 401                                          |
| Required inputs and invalid local values     | Field feedback, first-invalid-field focus, no registration request                 |
| Mismatching password confirmation            | Submission blocked locally                                                         |
| Password of 129 ASCII characters             | Full input preserved; local length rejection, no submission                        |
| Duplicate username                           | HTTP 409 and generic conflict feedback                                             |
| Duplicate email                              | HTTP 409 and the same generic conflict feedback                                    |
| Duplicate username differing only in case    | HTTP 409 after backend normalization                                               |
| 128 ASCII units                              | HTTP 201; correct password authenticates; last-character difference returns 401    |
| 128 multibyte U+00E9 units (256 UTF-8 bytes) | HTTP 201; correct password authenticates; last-character difference returns 401    |
| Leading and trailing password spaces         | HTTP 201; removing either or both spaces returns 401; exact password authenticates |
| Backend unavailable before CSRF retrieval    | Failure feedback; no registration POST; no automatic retry                         |
| Reload and explicit retry during outage      | Indeterminate session; single page recovery control                                |
| Backend restarted                            | Retry restores anonymous state without reload; subsequent registration returns 201 |

The successful signup scenarios confirmed that account creation
and authentication are separate operations. Identification values
were retained and password fields cleared after submission
failures, with the form re-enabled for renewed user intent.

The security review additionally confirmed local HttpOnly,
session identifier rotation after login, inaccessibility of
JSESSIONID through document.cookie, and the absence of
credentials in the URL. The session and CSRF headers and
credential payload were visible in the browser's developer
tools as expected. The observed SameSite attribute was absent.
Explicit backend SameSite hardening was agreed as a follow-up,
not performed in this branch.

The outage validation stopped the backend before the
registration attempt, ensuring that CSRF retrieval failed before
the mutation. After a reload and failed recovery attempt, the
same backend artifact was restarted; explicit recovery reconciled
the session without reloading. The actual proxy failure status
was not separately recorded. Failure after submission of a
mutation remains modeled by automated tests, and cancellation
is not evidence of server rollback.

No production credentials, passwords, session identifiers, CSRF
token values, or private browser network captures are retained
in this document.

#### Account Registration Validation Boundaries

The recorded real scenarios and automated tests validate the
current account registration and subsequent authentication flow.
They do not establish:

- Automated browser E2E infrastructure or deterministic fixtures.
- Exhaustive email/Unicode validator parity or every input shape.
- Real registration-specific POST rejection with invalid CSRF;
  the page HTTP 403 path was modeled by automated tests and
  the backend security-response baseline was independently tested.
- Live registration HTTP 400 handling beyond the historical
  direct backend validation and local form checks.
- Server-side rollback following transport failure or client abort.
- A complete session expiration, authorization, or XSS audit.
- Production HTTPS, Secure-cookie, logging, and deployment readiness.
- Implementation of the explicit SameSite change within the registration
  branch. It was subsequently completed independently in backend v0.1.3.

#### Protected Navigation and Role-Based Integration (December 28–29, 2026)

The real integration reference was:

```text
backend-mvp-v0.1.4
fd21ac09269271a8c7d859e2c9ba340e94405d3f
```

The frontend implementation reference was `4bf1b2a` on
`feature/protected-navigation`. Both references were verified.
The backend executable JAR was built with
`./mvnw clean package -DskipTests`; the already approved 530
backend tests were not rerun during this frontend validation.
Docker Compose PostgreSQL, the isolated `metopa_test` database,
temporary storage, backend loopback on port 8080, and the
frontend Vite proxy on `http://127.0.0.1:5173` were used.
Database credentials stayed within the launch subshell.

Synthetic regular and administrative accounts were used. The
administrative test account was created through public
registration and explicitly assigned ADMIN only in the local
test database. No frontend registration privilege parameter
or administrative account creation API was introduced.

| Scenario                                           | Confirmed result                                                                                                            |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Frontend and proxy readiness                       | Frontend 200; anonymous /api/auth/me 401; CSRF 200                                                                          |
| Public navigation                                  | Home, public work details and public reader available independently of authentication                                       |
| Anonymous protected access                         | All eight protected routes redirect to login without a redirect loop                                                        |
| Internal navigation to a protected route           | Smooth transition to login; no additional identity request observed                                                         |
| Login with a protected destination                 | Original internal path, query and fragment restored after confirmed identity                                                |
| Direct login                                       | Home route used when no return destination exists                                                                           |
| Registration in a protected return flow            | Creation 201; confirmation at login; no automatic authentication; destination retained after login                          |
| USER identity                                      | Valid username and USER role; administrative navigation absent                                                              |
| USER access to administrative URL                  | Access-denied feedback at the requested URL; authenticated session preserved                                                |
| ADMIN identity and navigation                      | USER and ADMIN effective roles; authorized moderation route and permitted navigation links                                  |
| ADMIN after reload                                 | Confirmed identity restores the role-dependent presentation                                                                 |
| Cross-tab logout                                   | Returning to a tab with an invalidated session revalidates identity (401), removes protected content and redirects to login |
| Reauthentication after administrative session loss | Valid administrative destination restored after login                                                                       |
| Real administrative API request, anonymous         | HTTP 401                                                                                                                    |
| Real administrative API request, USER              | HTTP 403; subsequent current identity returns 200                                                                           |
| Real administrative API request, ADMIN             | HTTP 200                                                                                                                    |

The protected destination checks included
`/library?page=2#favorites` and
`/studio/works/example-work/edit?tab=metadata#description`.
Registration-to-login navigation preserved the destination
through form and authentication navigation links. Direct
administrative access and post-login administrative access
were checked for both effective role contexts.

During direct page bootstrap in the development environment,
a brief session verification transition and two identity requests
were observed. This is consistent with development lifecycle
behavior but the precise cause of the duplicate observation
was not separately isolated. The in-app navigation check was
smooth and did not issue a new identity request. No redirect
loop or recurring identity requests were observed. This does
not establish production performance or a measured inactivity
timeout.

The real backend authorization checks used controlled same-origin
requests to:

```http
GET /api/admin/moderation/reports?page=0&size=10
```

The expected distinction was confirmed independently of client
route guards. No functional administrative report fetching UI
was implemented. Test credentials, session identifiers, CSRF
tokens and private network captures are not recorded here.

#### Protected Navigation Validation Boundaries

This validation establishes current identity roles, local route
presentation, safe return navigation, and the distinction between
authentication and administrative authorization in the tested
backend reference. It does not establish:

- Resource-specific authorization or ownership coverage for
  every future feature and endpoint.
- A live administrative role-editing interface or immediate
  refresh of authorities after a database role change.
- A global automatic HTTP error interceptor or session polling.
- A complete production security audit, network configuration,
  TLS deployment, or session expiration measurement.
- Functional library, Studio, reader, or moderation resource
  integration beyond the corresponding existing route shells.
- Automated browser E2E infrastructure or completed frontend
  pull request and post-merge validation.

### 27.4. End-to-End Integration

Browser-based end-to-end tests will validate
important interactions using the actual
frontend and backend applications.

The E2E environment should use:

- An isolated test database.
- Controlled test accounts.
- Controlled resource fixtures.
- Isolated backend file storage.
- An explicit backend integration reference.
- Reproducible application startup and readiness checks.

The existing local development database must not
be assumed to provide isolated or deterministic
end-to-end test data.

Initial E2E infrastructure remains planned under
`ci/e2e-foundation`.

Detailed testing responsibilities are defined
in [Testing Strategy](./TESTING.md).

## 28. Integration Implementation Sequence

API integration is introduced incrementally.

| Milestone               | Integration Responsibility                                                           |
| ----------------------- | ------------------------------------------------------------------------------------ |
| HTTP and Authentication | Shared HTTP client, CSRF, session, login, registration, logout, protected navigation |
| Public Discovery        | Public work collection, search, filtering, pagination, details                       |
| Reading Experience      | Published installments and page content                                              |
| Library and Progress    | Personal library and reading resumption                                              |
| Creator Work Management | Owned works, metadata, covers, deletion                                              |
| Creator Publication     | Installments, pages, preview, publication                                            |
| Moderation              | Reporting, administrative review, resolution, restoration                            |
| MVP Stabilization       | Cross-feature validation and regression testing                                      |

### 28.1. Current Integration Status

The following responsibilities were implemented and validated
within `feature/http-client`, integrated through frontend PR #9
(merge commit `28a8fba`):

- Vite development proxy.
- Shared HTTP request infrastructure.
- JSON and empty response handling.
- HTTP error normalization.
- Transport error normalization.
- Unexpected response error normalization.
- JSON request serialization.
- Native request body support.
- Request cancellation.
- Dynamic CSRF header support.
- Initial real backend connectivity.

The backend security response correction was completed
independently through backend PR #41 before session
authentication implementation.

The following responsibilities were implemented and validated
within `feature/session-authentication`, integrated through
frontend PR #10 (merge commit `492103f`), against
`backend-mvp-v0.1.1`:

- On-demand shared CSRF retrieval and runtime validation.
- Authentication feature API and current identity validation.
- Shared authentication context and application-level provider.
- Session initialization and coordinated authentication operations.
- Login page and backend identity confirmation.
- Logout and session-aware main/management layout controls.
- Explicit session revalidation and recovery feedback.
- Authenticated idle session revalidation on tab visibility changes.
- Real browser login, logout, cross-tab invalidation, and
  backend-unavailability recovery.
- Full frontend regression, coverage, and production build validation.

The password-encoding correction was completed independently
through backend PR #42 before the frontend registration API
was implemented.

The following responsibilities were implemented and locally
validated within `feature/user-registration` against
`backend-mvp-v0.1.2`:

- Registration contract verification and feature API with runtime
  UUID validation.
- Pure form validation respecting the existing password policy.
- Accessible registration form with local submission state and
  cancellation, contextual errors, and recovery.
- Functional /register route, login navigation and confirmation,
  and shared control recovery coordination.
- Real creation, separate authentication, uniqueness conflicts,
  password boundaries, and backend outage recovery.
- Consolidated quality checks, 381 tests, coverage, and build.

Registration was integrated through frontend PR #11
(merge commit `04a9398`), with successful pre- and post-merge CI.

Backend PR #43 established explicit SameSite=Lax in v0.1.3.
Contract verification for protected navigation then identified
the need for effective roles in the current identity response.
Backend PR #44 independently implemented that extension in
v0.1.4 before frontend implementation resumed.

The following responsibilities have been implemented and
locally validated within `feature/protected-navigation`:

- Effective current identity role validation and propagation
  through the existing authentication context.
- Authentication guard for protected routes and session
  recovery without mounting protected layouts.
- Validated internal return destinations through login and
  registration, including query strings and fragments.
- Administrative role guard, access-denied feedback, and
  role-aware navigation links.
- Actual browser session and backend authorization validation,
  including HTTP 401, 403, and 200.
- Consolidated quality checks, 546 passing tests in 31 files,
  coverage, and production build.

The branch is at documentation closure. Its frontend pull
request, protected merge, and post-merge CI are not yet
recorded as completed. M03 remains in progress.

### 28.2. Remaining M03 Integration Responsibilities

The protected navigation branch still requires documentation
validation, its protected pull request, and post-merge checks.

The remaining planned frontend development branch after its
integration is:

| Branch              | Responsibility                    |
| ------------------- | --------------------------------- |
| `ci/e2e-foundation` | Initial end-to-end infrastructure |

Backend security-response, password-encoding, explicit
SameSite, and effective identity role work is complete in the
published backend references (Section 26).

The detailed implementation order, branch integration
status, and milestone completion criteria are maintained
in [Frontend Roadmap](./ROADMAP.md).

## 29. Integration Boundaries

The frontend MVP does not introduce:

- Direct database access.
- Direct backend filesystem access.
- Independent frontend authentication services.
- A separate Backend for Frontend application.
- Frontend-managed business persistence.
- External search infrastructure.
- Unapproved API endpoints.
- A frontend interface for storage reconciliation.
- A general-purpose administrative work management API.

The shared HTTP infrastructure does not introduce:

- Axios or an additional HTTP client dependency.
- A global interceptor system.
- Automatic mutation retries.
- A global response cache.
- Automatic authentication redirects.
- Automatic CSRF retrieval within the HTTP client or automatic retry
  orchestration.
- Automatic session invalidation.
- Feature-specific business operations.
- General-purpose runtime schema validation.

The separate shared CSRF helper and authentication feature API
provide explicit per-mutation CSRF retrieval. The authentication
provider manages session lifecycle rather than introducing a
global HTTP interceptor. The registration API also uses the
shared CSRF helper; the registration page manages its submission
state independently of session operations. Route protection,
access-denied feedback, and safe return destination validation
remain in the router and authentication feature. They do not
alter transport behavior or replace backend authorization.

Additional abstractions should only be introduced
when actual frontend requirements justify them.

Operational file reconciliation remains a backend
maintenance responsibility.

## 30. Integration Decisions Summary

| Decision                 | Selected Approach                                                     |
| ------------------------ | --------------------------------------------------------------------- |
| API boundary             | Existing Metopa REST API                                              |
| Backend baseline         | `backend-mvp-v0.1.4`                                                  |
| Prior backend references | `backend-mvp-v0.1.1`, `backend-mvp-v0.1.2`, `backend-mvp-v0.1.3`      |
| Historical baseline      | `backend-mvp-v0.1.0`                                                  |
| HTTP client              | Native Fetch API                                                      |
| API ownership            | Shared transport and feature-specific operations                      |
| API paths                | Relative paths within `/api/`                                         |
| Local integration        | Vite development proxy                                                |
| Production preference    | Same-origin HTTPS integration                                         |
| Credentials              | `same-origin`                                                         |
| Redirect policy          | `error`                                                               |
| Native responses         | `httpRequest()`                                                       |
| JSON responses           | `httpJson<T>()`                                                       |
| Empty responses          | `httpVoid()`                                                          |
| JSON requests            | Explicit `json` request option                                        |
| Native request bodies    | `RequestInit.body`                                                    |
| HTTP errors              | `HttpError`                                                           |
| Transport errors         | `HttpTransportError`                                                  |
| Response errors          | `HttpResponseError`                                                   |
| Cancellation             | Native AbortSignal and original cancellation reason                   |
| Authentication           | Backend HTTP session                                                  |
| CSRF                     | Fresh backend token and dynamic header before mutations               |
| Session state            | Application AuthProvider and auth context                             |
| Registration             | Feature API, pure form validation, local submission state             |
| Registration success     | Navigate to login; no automatic authentication                        |
| Password policy          | 12–128 UTF-16 units; preserve supplied password exactly               |
| Session cookie policy    | Explicit SameSite=Lax implemented; Secure for production HTTPS        |
| Identity confirmation    | GET /api/auth/me with runtime username and role validation            |
| Session revalidation     | Explicit recovery and authenticated tab visibility                    |
| Authentication storage   | In-memory state; browser-managed session cookie                       |
| Protected navigation     | RequireAuthentication and RequireRole; backend authorization enforced |
| Return navigation        | Allowlisted internal protected route in router navigation state       |
| Administrative access    | Confirmed ADMIN role; access-denied feedback without logout           |
| Data authority           | Backend                                                               |
| Discovery                | Backend search, filtering, and pagination                             |
| Image rendering          | Direct content URLs                                                   |
| Uploads                  | Native FormData                                                       |
| Multiple page uploads    | Sequential requests initially                                         |
| Page reordering          | Complete ordered page identifier collection                           |
| Reading progress         | Coordinated authenticated updates                                     |
| Creator preview          | Owner-restricted content without progress persistence                 |
| Moderation               | Report-centered administrative workflow                               |
| Mutation retries         | Explicit contextual recovery                                          |
| Contract changes         | Independent reviewed backend pull requests                            |

## 31. Document Status

This document combines the backend MVP API inventory,
implemented shared HTTP infrastructure, session authentication,
account registration, protected navigation, verified integration
contracts, and planned resource-specific feature integration.

The current backend reference is `backend-mvp-v0.1.4` (merge
commit `fd21ac0`, backend PR #44, 530 passing tests). All four
earlier tags remain preserved: the original MVP, security
response correction, password-encoding correction and explicit
session cookie policy.

Shared HTTP infrastructure and the Vite development proxy were
integrated through frontend PR #9. Session authentication was
integrated through frontend PR #10 (merge commit `492103f`)
after successful local and real backend validation with 267
automated tests. Registration was integrated through frontend
PR #11 (merge commit `04a9398`), with 381 tests in 27 files.
Pre- and post-merge CI for registration succeeded.

The protected navigation branch implements effective role
validation, authentication and administrative route guards,
safe authentication return navigation, access-denied feedback,
and conditional administrative navigation. Real backend
validation confirmed role-dependent presentation and session
reconciliation, as well as the actual administrative API
distinction between HTTP 401, 403, and 200.

Consolidated local validation at implementation commit
`4bf1b2a` passed 546 tests in 31 test files, Prettier, ESLint,
TypeScript, and the production build. Global coverage is
98.67% statements, 97.94% branches, 100% functions, and
98.65% lines. The branch is undergoing documentation closure;
its frontend pull request and protected merge are not yet
recorded as complete.

Explicit SameSite=Lax is implemented by the backend since
v0.1.3. HTTPS, HSTS, Secure cookies, safe logging, and wider
security and deployment verification remain production
readiness responsibilities.

Initial automated browser E2E infrastructure remains planned
as part of M03 — HTTP and Authentication, which remains in
progress. Resource-specific API operations and functional
library, Studio, and moderation screens remain planned under
their corresponding milestones.

Contract details identified for further verification must be
resolved during their corresponding implementation milestones.

This document must evolve alongside validated frontend
and backend integration behavior.
