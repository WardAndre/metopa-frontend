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

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

## 2. Backend Reference

The frontend MVP targets the completed backend MVP.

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

Endpoint availability, request constraints, response representations,
and security behavior must be validated against this baseline
during implementation.

Examples in the backend documentation must not be assumed to
represent exhaustive response schemas.

When required, the corresponding backend DTOs, controllers,
security configuration, and integration tests must be inspected.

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
- API integration must evolve incrementally with frontend features.

The frontend must not introduce undocumented endpoints or
assume response fields that are not available through the
backend contract.

## 4. Integration Environment

### 4.1. Local Development

The planned local development environment consists of:

| Service                     | Address                 |
| --------------------------- | ----------------------- |
| Frontend development server | `http://localhost:5173` |
| Backend application         | `http://localhost:8080` |
| PostgreSQL                  | `localhost:5432`        |

The frontend and backend run independently.

PostgreSQL remains part of the backend development environment.

The frontend does not require a separate database.

### 4.2. Development Proxy

The Vite development server will provide an API proxy.

Browser requests should use relative `/api` paths.

The planned proxy configuration is:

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

This configuration is illustrative and will be validated
during the HTTP integration milestone.

The proxy should preserve:

- HTTP methods.
- Request bodies.
- Query parameters.
- Relevant HTTP headers.
- Session cookies.
- CSRF information.
- Backend response status codes.
- Binary content responses.

The frontend must not remove or rewrite the `/api` prefix
unless explicitly required by the backend contract.

### 4.3. Local Request Flow

```mermaid
flowchart LR
    Browser["Browser"]
    Vite["Vite Development Server"]
    Backend["Metopa Backend"]
    Database[("PostgreSQL")]
    Storage["File Storage"]

    Browser <-->|Relative API Requests| Vite
    Vite <-->|Development Proxy| Backend
    Backend --> Database
    Backend --> Storage
```

The development proxy is a development convenience.

It is not an authentication or authorization boundary.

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

The production hosting and reverse proxy configuration
are outside the current implementation scope.

## 5. Endpoint Inventory

The backend MVP documents 38 distinct HTTP method and path
combinations.

Query parameter variations do not represent separate endpoints.

### 5.1. Identity and Authentication

| Method | Endpoint           | Access        | Responsibility             |
| ------ | ------------------ | ------------- | -------------------------- |
| POST   | `/api/users`       | Public        | Register an account.       |
| GET    | `/api/auth/csrf`   | Public        | Obtain CSRF information.   |
| POST   | `/api/auth/login`  | Public        | Authenticate credentials.  |
| GET    | `/api/auth/me`     | Authenticated | Retrieve current identity. |
| POST   | `/api/auth/logout` | Authenticated | End the session.           |

Total: 5 operations.

### 5.2. Public Discovery

| Method | Endpoint                    | Access | Responsibility                      |
| ------ | --------------------------- | ------ | ----------------------------------- |
| GET    | `/api/works`                | Public | Discover, search, and filter works. |
| GET    | `/api/works/{workId}`       | Public | Retrieve public work details.       |
| GET    | `/api/works/{workId}/cover` | Public | Retrieve public cover content.      |

Total: 3 operations.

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

## 6. HTTP Communication Architecture

### 6.1. Shared HTTP Client

The shared HTTP infrastructure will reside in `src/shared/api`.

It will centralize common Fetch API behavior without
absorbing feature-specific business operations.

Responsibilities include:

- Relative API path handling.
- Common request configuration.
- Credential handling.
- JSON request serialization.
- Response parsing.
- Empty response handling.
- HTTP error normalization.
- CSRF header integration.
- Request cancellation support.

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

### 6.4. Supported Request Formats

| Format                              | Usage                                         |
| ----------------------------------- | --------------------------------------------- |
| `application/json`                  | Structured resource creation and updates.     |
| `application/x-www-form-urlencoded` | Login credentials.                            |
| `multipart/form-data`               | Cover and page uploads.                       |
| No request body                     | Applicable retrieval and mutation operations. |

The shared client must not unconditionally assign a JSON
content type to every request.

In particular, multipart boundaries must be generated
by the browser.

### 6.5. Response Handling

The frontend must distinguish:

- JSON responses.
- Successful responses without a body.
- Binary content responses.
- Structured error responses.
- Unexpected or non-JSON error responses.

A `204 No Content` response must not be parsed as JSON.

The frontend must inspect HTTP status codes explicitly.

Fetch does not reject promises solely because a response
contains an unsuccessful HTTP status.

### 6.6. Request Cancellation

Requests should support `AbortSignal` where appropriate.

Cancellation is particularly relevant for:

- Discovery search.
- Genre filtering.
- Pagination.
- Route changes.
- Resource selection changes.
- Component unmounting.

Cancelled requests should not produce misleading
user-facing failure messages.

Cancellation of a mutation does not guarantee that
the backend operation was cancelled.

## 7. HTTP Error Handling

### 7.1. Common Status Codes

| Status | Frontend Interpretation                             |
| ------ | --------------------------------------------------- |
| 200    | Successful retrieval.                               |
| 201    | Resource creation confirmed.                        |
| 204    | Successful operation without a response body.       |
| 400    | Invalid request or input.                           |
| 401    | Authentication is required or no longer valid.      |
| 403    | Access denied or security validation failure.       |
| 404    | Resource unavailable or context-specific absence.   |
| 409    | Business rule conflict or invalid state transition. |
| 5xx    | Unexpected backend failure.                         |

Additional HTTP statuses may occur.

The frontend must not assume this table exhaustively
describes every possible backend response.

### 7.2. Contextual Error Interpretation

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

### 7.3. Problem Details

The backend may return structured Problem Details responses.

The frontend may recognize common properties such as:

- `type`
- `title`
- `status`
- `detail`
- `instance`

These fields must not be assumed to exist in every error response.

The frontend must tolerate empty, malformed, or unexpected
error bodies.

Backend error information should be translated into
appropriate user-facing feedback.

Internal exception details must not be displayed directly.

### 7.4. Authentication and Authorization Failures

A `401` response from a protected operation may require
session reconciliation or renewed authentication.

A `403` response must not automatically be interpreted
as an expired session.

It may indicate:

- Insufficient authorization.
- Resource ownership failure.
- Missing or invalid CSRF information.

The frontend must not implement an unconditional
retry for all `403` responses.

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

## 8. Authentication and Session Integration

### 8.1. Session Model

Metopa uses the existing backend HTTP session
authentication model.

The browser manages the `JSESSIONID` cookie.

The frontend must not:

- Read or construct session identifiers manually.
- Store session identifiers in local storage.
- Persist user passwords.
- Generate trusted authorization claims.
- Introduce JWT authentication independently.

Requests must preserve the appropriate browser
credential behavior.

Same-origin API requests will use the corresponding
cookie-based session automatically when configured
correctly.

### 8.2. Account Registration

Endpoint:

```http
POST /api/users
```

Request fields include:

- `username`
- `email`
- `displayName`
- `password`

The exact validation limits must follow the backend
registration contract.

The frontend must not include a role selection field.

Public registration creates a regular user account.

Successful registration should not be treated as a
confirmed authenticated session.

The registration journey may continue to login.

### 8.3. Login

Endpoint:

```http
POST /api/auth/login
```

Login uses form-encoded credentials rather than
a JSON request body.

The request fields are:

- `username`
- `password`

The frontend should use `URLSearchParams` or an
equivalent native mechanism to construct the
form-encoded body.

CSRF information must be obtained and included
according to the backend security configuration.

After successful authentication, the frontend
must retrieve the current authenticated identity.

### 8.4. Current Authenticated Identity

Endpoint:

```http
GET /api/auth/me
```

The response is used to establish the frontend
session representation.

The documented response example contains `username`.

The complete response DTO must be verified before
implementing assumptions about user identifiers,
display names, roles, or authorities.

Administrative navigation must not depend on
invented client-side role information.

### 8.5. Session State

The frontend represents session state using at
least four distinct conditions.

| State           | Meaning                                      |
| --------------- | -------------------------------------------- |
| Checking        | Authentication state is being determined.    |
| Authenticated   | Current identity has been confirmed.         |
| Unauthenticated | No valid authenticated session is available. |
| Error           | Session state could not be determined.       |

Unexpected network and backend errors must not
automatically be interpreted as logout.

Protected content must not be prematurely displayed
while authentication is being determined.

Public discovery and reading should remain usable
without a valid authenticated session.

### 8.6. Logout

Endpoint:

```http
POST /api/auth/logout
```

The frontend must submit logout according to
the backend security contract.

After confirmed logout:

- Clear the authenticated identity.
- Clear cached session-dependent information.
- Invalidate locally held CSRF information.
- Prevent access to protected interfaces.
- Navigate to an appropriate accessible route.

Ambiguous logout failures require session
reconciliation rather than an unconditional
success message.

### 8.7. Administrative Authorization

The backend distinguishes regular and administrative
accounts.

Administrative moderation requires `ROLE_ADMIN`.

The frontend must verify which identity or authorization
information is exposed through the actual backend contract.

If the available contract cannot establish administrative
capabilities for navigation purposes, an appropriate
integration solution must be evaluated.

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

The request header name must follow the value
provided by the backend.

The exact response schema must be confirmed before
defining the frontend CSRF response type.

### 9.2. CSRF Storage

CSRF information should initially remain in memory.

The frontend does not require persistent browser
storage for CSRF tokens.

Tokens must not be unnecessarily logged or exposed
through diagnostic output.

### 9.3. CSRF Lifecycle

The proposed integration sequence is:

1. Retrieve CSRF information before a protected mutation.
2. Include the token using the backend-provided header.
3. Refresh CSRF information after successful login.
4. Clear locally held information after logout.
5. Retrieve fresh information when required.

The lifecycle must be tested against the actual
Spring Security configuration.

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

This diagram represents the planned frontend
authentication sequence.

Exact response handling and security behavior
must be validated during implementation.

### 9.5. Invalid CSRF Information

The frontend must not automatically repeat every
mutation following a `403` response.

The application should distinguish known CSRF
failures from authorization failures where the
backend provides sufficient information.

If that distinction cannot be established, the
operation must fail safely and provide appropriate
feedback.

## 10. Public Discovery Integration

### 10.1. Discovery Endpoint

```http
GET /api/works
```

Supported query parameters:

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

The common pagination representation is expected
to contain:

- `content`
- `page`
- `size`
- `totalElements`
- `totalPages`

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

The type must be validated against each
paginated backend response before reuse.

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

### 10.5. Public Work Summary

The documented public discovery representation
includes:

- `id`
- `title`
- `type`
- `genres`
- `coverUrl`

Additional fields must not be assumed.

The public work summary should remain distinct
from creator-specific work representations.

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

### 10.7. Public Availability

Public work availability depends on backend
publication and visibility rules.

The frontend must treat the returned resource
availability as authoritative.

A previously discovered work may subsequently
become unavailable.

Discovery and work details must handle this
situation without exposing protected content.

## 11. Public Reading Integration

### 11.1. Published Installment Retrieval

```http
GET /api/installments/{installmentId}
```

The documented representation includes:

- `id`
- `workId`
- `type`
- `number`
- `title`
- `pages`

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

## 12. Personal Library Integration

### 12.1. Library Retrieval

```http
GET /api/library
```

The documented library entry representation includes:

- `id`
- `workId`
- `title`
- `type`
- `addedAt`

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

- `id`
- `workId`
- `installmentId`
- `pageId`
- `updatedAt`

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

The page identifier determines the reading
position.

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

- `title`
- `description`
- `type`
- `readingDirection`
- `presentationMode`
- `genres`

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

- `PUBLIC`
- `RESTRICTED`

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

- `type`
- `number`
- `title`

Documented installment types:

- `CHAPTER`
- `ISSUE`
- `EPISODE`
- `STRIP`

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

Frontend validation must reflect backend
constraints.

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

- `DRAFT`
- `PUBLISHED`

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

- `number`
- `file`

Illustrative request construction:

```typescript
const formData = new FormData()

formData.append('number', String(pageNumber))
formData.append('file', file)
```

Page numbers must follow the backend numbering
and uniqueness constraints.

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

The request contains the ordered page
identifiers.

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

- `reason`
- `description`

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

- `decision`
- `note`

Supported documented resolution decisions:

- `NO_VIOLATION`
- `WORK_RESTRICTED`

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

Potential transport models include:

- Current authenticated identity.
- CSRF information.
- Registration request.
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
- API error information.

These names describe planned frontend models.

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

Unexpected response structures should
be handled appropriately.

Additional runtime validation may be
introduced when justified by actual
integration requirements.

### 21.6. Contract Ownership

Feature-specific transport models should
remain within their corresponding features.

Common pagination and HTTP error models
may reside within shared infrastructure
when their reuse is justified.

The frontend must not directly depend on
backend Java class implementations.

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

### 22.3. Duplicate Mutations

The frontend should prevent uncontrolled
duplicate submissions through suitable
interaction state and request coordination.

Disabling a button alone does not replace
backend concurrency or business validation.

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
- Sensitive administrative information.

Frontend route guards and hidden controls
are not security boundaries.

Protected backend endpoints must independently
validate every relevant request.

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

## 25. Integration Verification Requirements

The backend API documentation provides the
initial contract reference.

The following details require explicit verification
against backend source code, tests, or controlled
HTTP execution before implementation.

| Contract               | Verification Required                                                       |
| ---------------------- | --------------------------------------------------------------------------- |
| Current identity       | Complete `/api/auth/me` response and administrative capability information. |
| CSRF response          | Exact response fields and header representation.                            |
| CSRF lifecycle         | Token validity before and after login and logout.                           |
| Login response         | Success, failure, cookie, and response-body behavior.                       |
| Registration           | Exact validation limits and error representations.                          |
| Work metadata          | Required fields, limits, nullable values, and supported enums.              |
| Owned work visibility  | Availability of visibility information in creator DTOs.                     |
| Installment creation   | Exact success response and identifier representation.                       |
| Publication            | Complete eligibility and validation requirements.                           |
| Image uploads          | Supported formats, file limits, and validation errors.                      |
| Library                | Exact behavior for restricted or unavailable saved works.                   |
| Progress               | Missing records, restricted works, and response consistency.                |
| Administrative reports | Complete paginated DTO and available detail fields.                         |
| Restoration            | Whether available DTOs expose enough information to determine eligibility.  |
| Error responses        | Structured and unstructured error representations.                          |

These verification requirements do not indicate
that the backend implementations are defective.

They identify integration details that must not
be inferred from incomplete documentation examples.

If a required field or capability is unavailable,
the frontend implementation must not fabricate it.

## 26. Backend Contract Evolution

The frontend MVP targets the established backend
reference tag.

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

## 27. Integration Testing Strategy

Integration validation should cover the shared
HTTP infrastructure and feature-specific
API behavior.

### 27.1. HTTP Client Tests

Initial test scenarios include:

- Successful JSON response.
- Successful empty response.
- HTTP validation failure.
- Authentication failure.
- Authorization failure.
- Resource unavailable.
- Business conflict.
- Network failure.
- Unexpected response body.
- Request cancellation.
- CSRF header configuration.
- Multipart request construction.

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

### 27.3. Real Backend Integration

Browser-based end-to-end tests will validate
important interactions using the actual
frontend and backend applications.

The E2E environment should use an isolated
test database and controlled test data.

The backend reference used by E2E tests
must be explicit and reproducible.

Detailed testing responsibilities are defined
in the [Testing Strategy](./TESTING.md).

## 28. Integration Implementation Sequence

API integration will be introduced incrementally.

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

The detailed implementation order is maintained
in the [Frontend Roadmap](./ROADMAP.md).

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

Operational file reconciliation remains a backend
maintenance responsibility.

## 30. Integration Decisions Summary

| Decision              | Selected Approach                                     |
| --------------------- | ----------------------------------------------------- |
| API boundary          | Existing Metopa REST API                              |
| Backend baseline      | `backend-mvp-v0.1.0`                                  |
| HTTP client           | Native Fetch API                                      |
| API ownership         | Shared transport and feature-specific operations      |
| Local integration     | Vite development proxy                                |
| Production preference | Same-origin HTTPS integration                         |
| Authentication        | Backend HTTP session                                  |
| CSRF                  | Backend-provided token and header                     |
| Session state         | Shared frontend session infrastructure                |
| Data authority        | Backend                                               |
| Discovery             | Backend search, filtering, and pagination             |
| Image rendering       | Direct content URLs                                   |
| Uploads               | Native FormData                                       |
| Multiple page uploads | Sequential requests initially                         |
| Page reordering       | Complete ordered page identifier collection           |
| Reading progress      | Coordinated authenticated updates                     |
| Creator preview       | Owner-restricted content without progress persistence |
| Moderation            | Report-centered administrative workflow               |
| Contract changes      | Independent reviewed backend pull requests            |

## 31. Document Status

This document combines the backend MVP API inventory
with the planned frontend integration architecture.

The endpoint inventory is based on the backend API
documentation at the established reference tag.

The frontend integration patterns are planned
implementation decisions.

The HTTP client, authentication lifecycle, feature API
operations, and complete frontend integration have
not yet been implemented at the time of this
document's initial creation.

Contract details identified for verification must
be resolved during the corresponding implementation
milestones.

The document must evolve alongside validated
frontend and backend integration behavior.
