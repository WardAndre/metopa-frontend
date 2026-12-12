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

The frontend MVP initially targets the completed backend MVP.

| Reference                | Value                |
| ------------------------ | -------------------- |
| Repository               | `WardAndre/metopa`   |
| Reference tag            | `backend-mvp-v0.1.0` |
| Reference commit         | `4bfc47e`            |
| API prefix               | `/api`               |
| Authentication           | HTTP session         |
| Session cookie           | `JSESSIONID`         |
| Administrative authority | `ROLE_ADMIN`         |

Authoritative backend API documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/API.md

Backend architecture documentation:

https://github.com/WardAndre/metopa/blob/backend-mvp-v0.1.0/docs/ARCHITECTURE.md

The backend reference establishes the initial integration baseline.

The shared HTTP infrastructure and initial real backend integration
were validated against this reference during the `feature/http-client`
development branch.

No backend source code or versioned configuration changes were
required to establish the initial frontend connectivity.

The original backend MVP tag remains preserved.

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

The frontend and backend run independently.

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
npm run dev -- --port 5173 --strictPort
```

The strict port option prevents the frontend development server
from silently selecting a different port.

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

The observed local development behavior was:

```http
502 Bad Gateway
Content-Type: text/plain
```

This response is distinct from a browser-level transport failure.

The proxy resumed normal operation after the backend was restarted,
without requiring a frontend server restart.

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
current implementation scope.

## 5. Endpoint Inventory

The backend MVP documents 38 distinct HTTP method and path
combinations.

Query parameter variations do not represent separate endpoints.

This inventory describes available backend operations.

It does not imply that every operation has already been
integrated into the frontend application.

### 5.1. Identity and Authentication

| Method | Endpoint           | Access        | Responsibility             |
| ------ | ------------------ | ------------- | -------------------------- |
| POST   | `/api/users`       | Public        | Register an account.       |
| GET    | `/api/auth/csrf`   | Public        | Obtain CSRF information.   |
| POST   | `/api/auth/login`  | Public        | Authenticate credentials.  |
| GET    | `/api/auth/me`     | Authenticated | Retrieve current identity. |
| POST   | `/api/auth/logout` | Authenticated | End the session.           |

Total: 5 operations.

All five operations were exercised during the initial
manual backend integration.

Their permanent frontend feature implementations remain
part of the HTTP and Authentication milestone.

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

The shared HTTP infrastructure resides in `src/shared/api`.

```text
src/shared/api/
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

The examples reference feature-level models and variables
that will be defined during the corresponding implementation.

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

Feature-specific operations should remain within their
corresponding feature boundaries.

| Capability                              | Planned Ownership     |
| --------------------------------------- | --------------------- |
| Registration and authentication forms   | `features/auth`       |
| Shared session lifecycle                | `shared/session`      |
| Public work discovery                   | `features/discovery`  |
| Public reading and reading progress     | `features/reader`     |
| Personal library                        | `features/library`    |
| Creator work and installment management | `features/studio`     |
| Reporting and administrative moderation | `features/moderation` |

The shared HTTP client must not contain all application
endpoint operations.

Feature-specific API operations define:

- Endpoint paths.
- HTTP methods.
- Query parameters.
- Request bodies.
- Expected response types.
- Contextual operation handling.

These operations will be introduced incrementally.

The shared HTTP infrastructure does not establish a
complete frontend session provider, discovery service,
or other feature-specific API layer.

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
await httpJson<CreateUserResponse>('/api/users', {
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

Feature-specific runtime validation may be introduced
when justified.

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

The cancellation behavior was validated through automated
tests and real browser requests, including:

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

A `401` response during login may indicate invalid
credentials.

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

Session-specific decisions belong to the future
session infrastructure.

#### Known Backend Security Response Inconsistency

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

The behavior was reproduced:

- Through the frontend development proxy.
- Directly against the backend using curl.

Temporary Spring Security DEBUG logging confirmed
the following sequence:

1. The security filter chain processes `POST /api/auth/login`.
2. `CsrfFilter` rejects the missing or invalid CSRF information.
3. `AccessDeniedHandlerImpl` determines an HTTP 403 response.
4. Internal error processing reaches `GET /error`.
5. The security filter chain processes the error dispatch.
6. The final response received by the anonymous client is HTTP 401.

The observed behavior is consistent with the internal
error dispatch being subject to authentication requirements.

The CSRF rejection itself was confirmed.

No CSRF bypass was identified in the investigated scenario.

The defect concerns preservation of the original HTTP
status and the accuracy of the final error representation.

The frontend HTTP client correctly preserves the actual
response received from the backend.

It must not translate this response into an artificial
HTTP 403.

A separate backend correction is proposed under:

```text
fix/security-error-responses
```

The correction should evaluate:

- Preservation of the original HTTP 403 status.
- Consistent access-denied responses.
- CSRF-specific error representation.
- Appropriate internal error dispatch handling.
- Automated regression tests.
- Validation through a real HTTP server.

The preferred integration order is to complete the
backend correction before implementing permanent
frontend session authentication behavior.

The backend MVP reference must remain preserved.

The proposed correction has not yet been implemented
or validated.

### 7.5. Mutation Retry Strategy

Mutations must not be automatically repeated without
evaluating their semantics.

A network failure may occur after the backend has
already completed the requested operation.

When mutation completion is uncertain:

1. Preserve relevant user input.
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
were inspected and exercised during the initial manual
integration.

Permanent frontend authentication forms, shared session
state, and protected navigation remain planned.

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

#### Observed Session Cookie Attributes

The authenticated session cookie was inspected through
Chrome DevTools.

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

Secure and SameSite configuration remain production
readiness responsibilities.

A browser session cookie does not imply unlimited
server-side session validity.

During manual integration, a previously authenticated
session subsequently returned HTTP 401.

Reauthentication was successful.

The exact cause of the session loss was not confirmed.

This observation must not be recorded as a verified
session timeout measurement.

### 8.2. Account Registration

Endpoint:

```http
POST /api/users
```

Request content type:

```text
application/json
```

The verified request representation contains:

```typescript
interface RegistrationRequest {
  username: string
  email: string
  displayName: string
  password: string
}
```

These interfaces describe verified contracts for future
feature implementation.

They are not yet implemented registration-specific
frontend types.

#### Validation Constraints

The backend `CreateUserCommand` was inspected during
manual integration.

| Field         | Constraint                          |
| ------------- | ----------------------------------- |
| `username`    | Required; 3–50 characters.          |
| `email`       | Required; valid email; maximum 254. |
| `displayName` | Required; maximum 100 characters.   |
| `password`    | Required; 12–128 characters.        |

The listed constraints reflect the inspected command
validation annotations.

Additional domain or persistence behavior must be
considered where relevant.

The command applies the following normalization:

- Username: trim and lowercase using `Locale.ROOT`.
- Email: trim and lowercase using `Locale.ROOT`.
- Display name: trim.
- Password: no normalization at the command level.

Username and email must be unique.

The frontend must not independently normalize or
silently alter a supplied password.

Frontend validation should reflect the backend constraints
while preserving backend validation as authoritative.

The frontend must not include a role selection field.

Public registration creates a regular user account.

Administrative privileges cannot be requested through
the public registration contract.

#### Successful Registration

The verified successful response is:

```http
201 Created
Content-Type: application/json
```

```json
{
  "id": "00000000-0000-4000-8000-000000000000"
}
```

The identifier above is illustrative.

The actual response contains the UUID generated by
the backend.

The corresponding future transport type can be:

```typescript
interface CreateUserResponse {
  id: string
}
```

#### Registration Errors

The documented registration error responses include:

| Status | Meaning                         |
| ------ | ------------------------------- |
| 400    | Invalid account information.    |
| 409    | Username or email already used. |

A real invalid registration request returned:

```json
{
  "detail": "One or more account fields are invalid.",
  "instance": "/api/users",
  "status": 400,
  "title": "Invalid account data"
}
```

The invalid input response did not identify the
individual rejected field.

A subsequent registration using input satisfying
the inspected constraints returned HTTP 201.

The initial integration did not separately reproduce
the duplicate account conflict.

#### Registration Behavior

Registration was performed with backend-provided
CSRF information.

Successful registration must not automatically be
treated as a confirmed authenticated session.

The registration journey may continue to login.

The frontend must not persist the supplied password
after the operation.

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

The frontend should use native `URLSearchParams`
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

The known missing-CSRF response inconsistency is
documented in Section 7.4.

After successful authentication, the frontend must
retrieve the current authenticated identity.

It must not infer a confirmed session solely from
the submission of valid-looking credentials.

### 8.4. Current Authenticated Identity

Endpoint:

```http
GET /api/auth/me
```

The response is used to establish the frontend
session representation.

The complete response DTO was inspected and confirmed
through real authenticated requests.

The verified representation contains only:

```json
{
  "username": "reader"
}
```

The username above is illustrative.

The corresponding future frontend transport type can be:

```typescript
interface CurrentUserResponse {
  username: string
}
```

The current contract does not expose:

- User UUID.
- Email.
- Display name.
- Role.
- Authorities.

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

Authenticated identity retrieval was validated through
the shared HTTP client and real session cookies.

Administrative navigation must not depend on invented
client-side role information.

### 8.5. Session State

The planned frontend session infrastructure must represent
at least four distinct conditions.

| State           | Meaning                                      |
| --------------- | -------------------------------------------- |
| Checking        | Authentication state is being determined.    |
| Authenticated   | Current identity has been confirmed.         |
| Unauthenticated | No valid authenticated session is available. |
| Error           | Session state could not be determined.       |

A successful identity response provides evidence of
the current authenticated session.

HTTP 401 from the identity endpoint indicates that
the corresponding request is not authenticated.

Unexpected network and backend errors must not
automatically be interpreted as logout.

For example, a `502 Bad Gateway` response during backend
unavailability must not be treated as evidence of an
expired or invalidated session.

Protected content must not be prematurely displayed
while authentication is being determined.

Public discovery and reading should remain usable
without a valid authenticated session.

The future session infrastructure must reconcile
authentication changes without modifying the
shared transport error semantics.

### 8.6. Logout

Endpoint:

```http
POST /api/auth/logout
```

The frontend must submit logout using valid backend-provided
CSRF information.

The inspected backend logout success handler establishes
HTTP 200 without a response body.

The operation was validated through `httpVoid()` using
a real authenticated browser session.

A subsequent request to `/api/auth/me` returned HTTP 401,
confirming that authenticated access was no longer available.

CSRF information could be retrieved again after logout.

After confirmed logout, the future frontend session
infrastructure must:

- Clear the authenticated identity.
- Clear cached session-dependent information.
- Invalidate locally held CSRF information.
- Prevent access to protected interfaces.
- Navigate to an appropriate accessible route.

Ambiguous logout failures require session
reconciliation rather than an unconditional
success message.

Immediate browser cookie removal is not the sole
criterion for establishing logout success.

The backend remains authoritative for session validity.

The exact immediate cookie removal behavior was not
recorded during the initial manual logout validation.

Explicit evidence of logout rejection without CSRF
and preservation of the authenticated session after
that rejection remains pending.

### 8.7. Administrative Authorization

The backend distinguishes regular and administrative
accounts.

Administrative moderation requires `ROLE_ADMIN`.

The current verified identity response exposes only
the username.

Consequently, the current `/api/auth/me` contract
does not establish administrative capabilities for
frontend navigation purposes.

An appropriate integration solution must be evaluated
during `feature/protected-navigation`.

A minimal backend contract extension may be considered
if required.

The frontend must not infer administrative authorization
from a username, email address, or browser storage flag.

Backend authorization remains mandatory regardless
of frontend navigation behavior.

## 9. CSRF Integration

### 9.1. CSRF Retrieval

Endpoint:

```http
GET /api/auth/csrf
```

The frontend obtains the token information required
for protected state-changing operations.

The response was verified through real browser requests.

The confirmed representation contains:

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

The future session and authentication infrastructure
must use the header name returned by the backend.

Example:

```typescript
const csrfHeaders = {
  [csrf.headerName]: csrf.token,
}
```

The shared HTTP client already supports this configuration
through native request headers.

It does not independently retrieve, cache, refresh,
or persist CSRF tokens.

The response type and token lifecycle orchestration
remain responsibilities of the corresponding
authentication and session implementation.

### 9.2. CSRF Storage

CSRF information should initially remain in memory.

The frontend does not require persistent browser
storage for CSRF tokens.

Tokens must not be unnecessarily logged or exposed
through diagnostic output.

The shared HTTP infrastructure does not establish
a global mutable CSRF token store.

The future session infrastructure must coordinate
CSRF information with authentication transitions.

### 9.3. CSRF Lifecycle

The intended integration sequence is:

1. Retrieve CSRF information before a protected mutation.
2. Include the token using the backend-provided header.
3. Refresh CSRF information after successful login.
4. Clear locally held information after logout.
5. Retrieve fresh information when required.

The initial real integration confirmed:

- CSRF retrieval without authentication.
- Successful registration with CSRF information.
- Successful login with CSRF information.
- CSRF retrieval after authentication.
- Successful logout using CSRF information obtained
  in the authenticated context.
- CSRF retrieval after logout.

The lifecycle orchestration remains to be implemented
within the frontend session infrastructure.

The initial integration did not establish exhaustive
token invalidation behavior.

In particular, explicit rejection of previously
obtained tokens after login or logout remains subject
to additional validation.

Comparing token strings alone must not be treated
as conclusive evidence of token lifecycle changes,
because the backend may apply token masking.

### 9.4. Login Sequence

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend

    User->>Frontend: Submit credentials
    Frontend->>Backend: GET /api/auth/csrf
    Backend-->>Frontend: CSRF information
    Frontend->>Backend: POST /api/auth/login
    Backend-->>Frontend: Authentication response and session cookie
    Frontend->>Backend: GET /api/auth/csrf
    Backend-->>Frontend: Refreshed CSRF information
    Frontend->>Backend: GET /api/auth/me
    Backend-->>Frontend: Current identity
    Frontend-->>User: Continue authorized navigation
```

This diagram represents the intended permanent
frontend authentication sequence.

The underlying operations were exercised during
manual backend integration.

The complete frontend orchestration, state transitions,
error recovery, and navigation behavior remain planned.

### 9.5. Invalid CSRF Information

The frontend must not automatically repeat every
mutation following a `403` response.

The application should distinguish known CSRF
failures from authorization failures where the
backend provides sufficient information.

If that distinction cannot be established, the
operation must fail safely and provide appropriate
feedback.

The initial integration confirmed that the backend
CSRF filter rejects a login request without valid
CSRF information.

However, the final HTTP response was converted
from the initial HTTP 403 rejection into HTTP 401
during backend error processing.

See Section 7.4 for the diagnosed inconsistency
and proposed backend correction.

The frontend must not bypass CSRF protection,
rewrite the returned HTTP status, or automatically
repeat rejected mutations to conceal this behavior.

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

Potential feature transport models include:

- Current authenticated identity.
- CSRF information.
- Registration request.
- Registration response.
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

These names describe planned feature models.

The registration, identity, CSRF, and public discovery
representations have received initial contract verification.

Their permanent feature-specific TypeScript models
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

Additional runtime validation may be
introduced when justified by actual
integration requirements.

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

### 22.3. Duplicate Mutations

The frontend should prevent uncontrolled
duplicate submissions through suitable
interaction state and request coordination.

Disabling a button alone does not replace
backend concurrency or business validation.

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

These responsibilities belong to the future
session infrastructure and consuming features.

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

The observed HttpOnly session cookie configuration
is compatible with the selected session-based
frontend architecture.

Production readiness must evaluate:

- HTTPS enforcement.
- Secure session cookie configuration.
- Explicit SameSite policy.
- Appropriate session expiration behavior.
- Production API routing.
- Error response consistency.

Development logging must not expose credentials,
CSRF tokens, or session identifiers.

Temporary security DEBUG logging used during manual
integration was enabled through runtime arguments
and did not modify versioned backend configuration.

The known backend security response inconsistency
must be addressed independently without weakening
CSRF protection or authorization rules.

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

Permanent feature integration will be introduced
incrementally through the corresponding milestones.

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

| Contract                | Current Verification Status                               |
| ----------------------- | --------------------------------------------------------- |
| Shared HTTP client      | Implemented and validated.                                |
| Development proxy       | Implemented and validated.                                |
| Current identity        | Username-only response confirmed.                         |
| Administrative identity | Authorization information remains unavailable in `/me`.   |
| CSRF response           | Exact fields and header representation confirmed.         |
| CSRF lifecycle          | Main retrieval and authentication transitions validated.  |
| Login response          | Empty success response and invalid credentials confirmed. |
| Registration            | Request fields, validation annotations, and ID confirmed. |
| Registration errors     | HTTP 400 observed; HTTP 409 remains to be exercised.      |
| Session cookie          | Local cookie attributes inspected.                        |
| Logout                  | Successful logout and subsequent HTTP 401 confirmed.      |
| Public discovery        | Default pagination and work summary confirmed.            |
| Error responses         | Initial structured and unstructured responses validated.  |
| Security error status   | Backend HTTP 401/403 inconsistency diagnosed.             |
| Request cancellation    | Automated and real browser behavior validated.            |
| Transport failure       | Real browser offline behavior validated.                  |
| Backend unavailability  | Proxy HTTP 502 and subsequent recovery validated.         |
| Multipart requests      | Native body preservation validated in automated tests.    |

The following details remain subject to verification
during the corresponding feature implementations.

| Contract               | Verification Required                                 |
| ---------------------- | ----------------------------------------------------- |
| Administrative access  | Appropriate identity or authorization representation. |
| CSRF lifecycle         | Explicit rejection of obsolete tokens.                |
| Logout protection      | Rejection without CSRF and session preservation.      |
| Logout cookie behavior | Immediate cookie removal or replacement behavior.     |
| Session expiration     | Exact timeout and expiration behavior.                |
| Discovery queries      | Search, filtering, ordering, and boundary behavior.   |
| Work metadata          | Required fields, limits, nullable values, and enums.  |
| Owned work visibility  | Availability of visibility in creator DTOs.           |
| Installment creation   | Exact success response and identifier representation. |
| Publication            | Complete eligibility and validation requirements.     |
| Image uploads          | Formats, file limits, multipart transmission, errors. |
| Binary resources       | Public and protected binary response behavior.        |
| Library                | Behavior for restricted or unavailable saved works.   |
| Progress               | Missing records and restricted work behavior.         |
| Administrative reports | Complete paginated DTO and available detail fields.   |
| Restoration            | Available information for determining eligibility.    |
| Production integration | HTTPS, cookies, routing, and deployment behavior.     |

A verification requirement does not necessarily indicate
that the corresponding backend implementation is defective.

It identifies a detail that must not be inferred from
incomplete documentation examples or insufficient
integration evidence.

The diagnosed security error status inconsistency is a
known backend defect and is tracked separately.

If a required field or capability is unavailable,
the frontend implementation must not fabricate it.

## 26. Backend Contract Evolution

The frontend MVP initially targets the established
backend reference tag.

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

The original `backend-mvp-v0.1.0` tag must
remain preserved as a historical reference.

The frontend must not silently assume changes
that have not been implemented in the backend.

Backward-compatible contract extensions should
be preferred when appropriate.

### 26.1. Identified Backend Correction

The initial real integration identified the
security error response inconsistency described
in Section 7.4.

The proposed backend development branch is:

```text
fix/security-error-responses
```

The correction should be implemented independently
in the backend repository.

Its intended scope is:

- Preserve the original HTTP 403 rejection status.
- Establish consistent access-denied responses.
- Evaluate CSRF-specific Problem Details.
- Preserve existing authentication and authorization rules.
- Avoid unintended error dispatch behavior.
- Add appropriate regression tests.
- Validate the corrected behavior through a real HTTP server.
- Execute the consolidated backend validation suite.
- Update the backend API documentation.

The correction must not disable CSRF protection or
weaken protected resource access.

The frontend must continue preserving actual HTTP statuses.

The preferred implementation order is to complete
this correction before `feature/session-authentication`.

No backend correction has yet been merged.

An updated integration reference must only be recorded
after the corresponding backend change has been
implemented, reviewed, and validated.

### 26.2. Potential Future Contract Extensions

Additional contract evaluation may be required for:

- Administrative authorization representation.
- Efficient library presentation.
- Creator-facing work visibility.
- Moderation detail requirements.

These are evaluation points rather than approved
backend feature implementations.

Any change must follow the independent backend
contract evolution process.

## 27. Integration Testing Strategy

Integration validation covers the shared HTTP infrastructure
and will progressively cover feature-specific API behavior.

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

The shared HTTP infrastructure has 52 passing
automated tests across three test files.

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

### 27.3. Real Backend Integration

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

The initial manual integration does not establish:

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

The remaining responsibilities belong to the
corresponding feature milestones.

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

| Milestone               | Integration Responsibility                                     |
| ----------------------- | -------------------------------------------------------------- |
| HTTP and Authentication | Shared HTTP client, CSRF, session, login, registration, logout |
| Public Discovery        | Public work collection, search, filtering, pagination, details |
| Reading Experience      | Published installments and page content                        |
| Library and Progress    | Personal library and reading resumption                        |
| Creator Work Management | Owned works, metadata, covers, deletion                        |
| Creator Publication     | Installments, pages, preview, publication                      |
| Moderation              | Reporting, administrative review, resolution, restoration      |
| MVP Stabilization       | Cross-feature validation and regression testing                |

### 28.1. Current Integration Status

The following responsibilities have been implemented
and locally validated within `feature/http-client`:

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

The initial authentication-related backend contracts
have also been inspected and manually exercised.

These results do not establish a completed frontend
authentication feature.

The M03 — HTTP and Authentication milestone
remains in progress.

### 28.2. Remaining M03 Integration Responsibilities

The remaining planned frontend development branches are:

| Branch                           | Responsibility                       |
| -------------------------------- | ------------------------------------ |
| `feature/session-authentication` | Session lifecycle and authentication |
| `feature/user-registration`      | Account registration interface       |
| `feature/protected-navigation`   | Session-aware and protected routes   |
| `ci/e2e-foundation`              | Initial end-to-end infrastructure    |

The diagnosed backend security response correction
is proposed as a separate backend development branch.

Its preferred execution point is before permanent
frontend session authentication implementation.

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
- Automatic CSRF retrieval or retry orchestration.
- Automatic session invalidation.
- Feature-specific business operations.
- General-purpose runtime schema validation.

Additional abstractions should only be introduced
when actual frontend requirements justify them.

Operational file reconciliation remains a backend
maintenance responsibility.

## 30. Integration Decisions Summary

| Decision              | Selected Approach                                     |
| --------------------- | ----------------------------------------------------- |
| API boundary          | Existing Metopa REST API                              |
| Backend baseline      | `backend-mvp-v0.1.0`                                  |
| HTTP client           | Native Fetch API                                      |
| API ownership         | Shared transport and feature-specific operations      |
| API paths             | Relative paths within `/api/`                         |
| Local integration     | Vite development proxy                                |
| Production preference | Same-origin HTTPS integration                         |
| Credentials           | `same-origin`                                         |
| Redirect policy       | `error`                                               |
| Native responses      | `httpRequest()`                                       |
| JSON responses        | `httpJson<T>()`                                       |
| Empty responses       | `httpVoid()`                                          |
| JSON requests         | Explicit `json` request option                        |
| Native request bodies | `RequestInit.body`                                    |
| HTTP errors           | `HttpError`                                           |
| Transport errors      | `HttpTransportError`                                  |
| Response errors       | `HttpResponseError`                                   |
| Cancellation          | Native AbortSignal and original cancellation reason   |
| Authentication        | Backend HTTP session                                  |
| CSRF                  | Backend-provided token and dynamic header             |
| Session state         | Planned shared frontend session infrastructure        |
| Data authority        | Backend                                               |
| Discovery             | Backend search, filtering, and pagination             |
| Image rendering       | Direct content URLs                                   |
| Uploads               | Native FormData                                       |
| Multiple page uploads | Sequential requests initially                         |
| Page reordering       | Complete ordered page identifier collection           |
| Reading progress      | Coordinated authenticated updates                     |
| Creator preview       | Owner-restricted content without progress persistence |
| Moderation            | Report-centered administrative workflow               |
| Mutation retries      | Explicit contextual recovery                          |
| Contract changes      | Independent reviewed backend pull requests            |

## 31. Document Status

This document combines the backend MVP API inventory,
implemented shared HTTP infrastructure, verified
integration contracts, and planned feature integration.

The endpoint inventory remains based on the backend
API documentation at the established reference tag.

The shared HTTP infrastructure and Vite development
proxy have been implemented and locally validated.

Initial real backend integration confirmed successful
HTTP communication, public discovery retrieval,
account registration, session authentication,
CSRF header handling, logout, cancellation,
transport error handling, and connectivity recovery.

The integration identified a backend security error
response inconsistency that requires an independent
backend correction.

The shared HTTP client does not require modification
to preserve the actual responses observed during
this validation.

Permanent frontend authentication lifecycle management,
registration interfaces, protected navigation,
feature-specific API operations, and end-to-end
testing infrastructure remain planned.

The frontend application does not yet establish
complete functional backend integration merely
through the availability of the shared HTTP client.

The M03 — HTTP and Authentication milestone
remains in progress.

Contract details identified for further verification
must be resolved during the corresponding
implementation milestones.

This document must evolve alongside validated
frontend and backend integration behavior.
