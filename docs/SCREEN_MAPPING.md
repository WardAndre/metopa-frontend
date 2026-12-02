# Frontend Screen Mapping

## 1. Purpose

This document defines the primary screens, auxiliary interfaces,
application routes, navigation relationships, and access requirements
for the Metopa frontend MVP.

It establishes a connection between functional requirements,
user journeys, and frontend implementation.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).

## 2. Screen Design Principles

The frontend MVP follows these principles:

- Provide a single responsive web application.
- Adopt a mobile-first approach.
- Keep public discovery and reading accessible without authentication.
- Preserve navigation continuity when authentication is required.
- Separate public, authenticated, creator, and administrative contexts.
- Reuse interfaces when their responsibilities are equivalent.
- Avoid creating dedicated screens for simple contextual operations.
- Maintain clear loading, success, error, and empty states.
- Use semantic and accessible interface elements.
- Respect backend authentication, authorization, and business rules.

Screens describe user-facing responsibilities rather than
individual React components.

A screen may contain multiple reusable components and auxiliary
interfaces.

## 3. Application Areas

The application is organized into five functional areas.

| Area                         | Responsibility                                            |
| ---------------------------- | --------------------------------------------------------- |
| Public Discovery and Reading | Discover, inspect, and read publicly available works.     |
| Authentication               | Register accounts and authenticate users.                 |
| Personal Area                | Access the authenticated user's personal library.         |
| Creator Studio               | Create, manage, and publish owned content.                |
| Administration               | Review reports and perform authorized moderation actions. |

All areas belong to the same frontend application.

Reader and creator capabilities are available through the same
authenticated account.

## 4. Access Classification

| Access Level     | Description                                                      |
| ---------------- | ---------------------------------------------------------------- |
| Public           | Available without authentication.                                |
| Guest-oriented   | Intended primarily for unauthenticated users.                    |
| Authenticated    | Requires an authenticated user session.                          |
| Owner-restricted | Requires authentication and ownership of the requested resource. |
| Administrative   | Requires backend administrative authorization.                   |

Frontend navigation restrictions improve usability but do not
replace backend authorization.

Protected data must only be retrieved through the appropriate
backend endpoints.

## 5. Primary Screen Inventory

The MVP contains eleven primary screens.

| ID  | Screen                    | Access Level                      | Layout     |
| --- | ------------------------- | --------------------------------- | ---------- |
| T01 | Public Discovery          | Public                            | Main       |
| T02 | Public Work Details       | Public                            | Main       |
| T03 | Reader                    | Public / Owner-restricted preview | Reader     |
| T04 | Login                     | Guest-oriented                    | Main       |
| T05 | Registration              | Guest-oriented                    | Main       |
| T06 | Personal Library          | Authenticated                     | Main       |
| T07 | Creator Studio            | Authenticated                     | Management |
| T08 | Work Form                 | Authenticated / Owner-restricted  | Management |
| T09 | Work Management           | Owner-restricted                  | Management |
| T10 | Installment Editor        | Owner-restricted                  | Management |
| T11 | Administrative Moderation | Administrative                    | Management |

The original screen identifiers are preserved for traceability.

T12, Report Details, is represented as a contextual auxiliary
interface within T11 rather than a dedicated primary screen.

T13, General Administrative Work Management, is outside the
approved MVP scope.

## 6. Route Mapping

The following routes establish the planned application navigation
structure.

Route identifiers and parameters use English terminology.

The route structure is a frontend contract and does not need
to mirror backend REST API paths.

| Screen        | Route                                                       | Access           |
| ------------- | ----------------------------------------------------------- | ---------------- |
| T01           | `/`                                                         | Public           |
| T02           | `/works/:workId`                                            | Public           |
| T03           | `/works/:workId/read/:installmentId`                        | Public           |
| T04           | `/login`                                                    | Guest-oriented   |
| T05           | `/register`                                                 | Guest-oriented   |
| T06           | `/library`                                                  | Authenticated    |
| T07           | `/studio`                                                   | Authenticated    |
| T08           | `/studio/works/new`                                         | Authenticated    |
| T08           | `/studio/works/:workId/edit`                                | Owner-restricted |
| T09           | `/studio/works/:workId`                                     | Owner-restricted |
| T10           | `/studio/works/:workId/installments/:installmentId`         | Owner-restricted |
| T03 — Preview | `/studio/works/:workId/installments/:installmentId/preview` | Owner-restricted |
| T11           | `/admin/moderation`                                         | Administrative   |

Some screens support multiple routes.

The work creation and editing routes reuse the same work form
with different operation contexts.

The draft preview route reuses reading components while maintaining
a separate protected navigation context.

Detailed route definitions may be refined during implementation,
provided that access boundaries, screen responsibilities, and
approved user journeys remain unchanged.

### 6.1. Route Parameters

| Parameter       | Responsibility             |
| --------------- | -------------------------- |
| `workId`        | Identifies a work.         |
| `installmentId` | Identifies an installment. |

Resource identifiers must be treated as opaque values.

The frontend must not infer ownership, authorization, publication
state, or resource availability from route identifiers.

When both work and installment identifiers are present, the
application must maintain consistency with the relationship
returned by the backend.

### 6.2. Discovery Search Parameters

Discovery state should be represented through URL search parameters
where appropriate.

| Parameter | Responsibility              |
| --------- | --------------------------- |
| `title`   | Selected title search term. |
| `genre`   | Selected genre filter.      |
| `page`    | Current discovery page.     |

Example:

`/?title=example&genre=FANTASY&page=0`

The genre value above is illustrative. Supported genre values
must be obtained from the backend contract.

Search and filter changes should reset pagination appropriately.

The initial implementation should use a consistent page numbering
convention and translate it when necessary for backend requests.

Page size may initially be controlled internally by the application.

URL-based discovery state should support:

- Browser refresh.
- Backward and forward navigation.
- Returning from work details.
- Sharing a discovery location.

## 7. Application Layouts

The MVP uses three primary application layouts.

### 7.1. Main Layout

Used by public discovery, public work details, authentication,
and the personal library.

Responsibilities:

- Provide the application identity.
- Provide primary navigation.
- Display authentication-related navigation.
- Provide access to the personal library when authenticated.
- Provide access to Creator Studio when authenticated.
- Provide administrative navigation when authorized.
- Maintain responsive navigation behavior.
- Provide shared page-level structure.

The main layout must avoid unnecessary complexity and excessive
visual competition with published artwork.

### 7.2. Reader Layout

Used by public reading and authorized creator previews.

Responsibilities:

- Prioritize the visual content.
- Provide reading controls.
- Display reading position information.
- Provide navigation between available installments.
- Provide a contextual exit or return action.
- Minimize unrelated navigation and visual distractions.

The reader layout may use a reading-specific dark presentation
by default.

Published artwork must not be recolored or altered by the
application theme.

### 7.3. Management Layout

Used by Creator Studio and administrative moderation.

Responsibilities:

- Provide contextual management navigation.
- Organize forms, lists, and resource actions.
- Display relevant resource states.
- Provide appropriate operation feedback.
- Maintain responsive management interfaces.

Creator and administrative navigation must remain logically
separated even when sharing layout components.

Sharing a layout does not imply shared authorization.

## 8. Primary Screen Specifications

### 8.1. T01 — Public Discovery

**Route:** `/`

**Access:** Public.

**Layout:** Main.

**Purpose:**

Allow users to discover publicly available visual storytelling
works.

**Main interface elements:**

- Application navigation.
- Title search input.
- Genre filter.
- Active search and filter state.
- Paginated work collection.
- Work cover images or placeholders.
- Work titles and relevant summary information.
- Pagination controls.
- Loading, empty, and error states.

**Primary actions:**

- Search works by title.
- Filter works by genre.
- Combine title search and genre filtering.
- Clear active search criteria.
- Navigate between result pages.
- Open public work details.

**Navigation:**

- T02 — Public Work Details.
- T04 — Login.
- T05 — Registration.
- T06 — Personal Library.
- T07 — Creator Studio.

Authenticated navigation actions must only be displayed when
appropriate.

Administrative navigation depends on authorization.

**Related requirements:**

- RF-007 to RF-012.
- RF-063.
- RF-065.
- RF-066.
- RF-069.

**Related journeys:**

- J-01.
- J-02.

### 8.2. T02 — Public Work Details

**Route:** `/works/:workId`

**Access:** Public.

**Layout:** Main.

**Purpose:**

Present the public information of a selected work and provide
access to its published installments.

**Main interface elements:**

- Work cover image or placeholder.
- Work title.
- Work description.
- Available work metadata.
- Genres.
- Published installment list.
- Reading action.
- Reading resumption action when applicable.
- Library membership action when applicable.
- Work reporting action.

**Primary actions:**

- Open a published installment.
- Start reading.
- Resume reading from an available recorded position.
- Add the work to the personal library.
- Remove the work from the personal library.
- Report the work.

Personalized actions require authentication.

Public work information must remain available to visitors.

**Navigation:**

- T01 — Public Discovery.
- T03 — Reader.
- T04 — Login.
- T06 — Personal Library.

Reporting is presented through a contextual auxiliary interface.

**Related requirements:**

- RF-013.
- RF-014.
- RF-023 to RF-026.
- RF-029.
- RF-030.
- RF-053.
- RF-054.
- RF-063 to RF-069.

**Related journeys:**

- J-01.
- J-02.
- J-03.
- J-04.
- J-05.

### 8.3. T03 — Reader

**Public route:**

`/works/:workId/read/:installmentId`

**Protected preview route:**

`/studio/works/:workId/installments/:installmentId/preview`

**Access:** Public reading or owner-restricted preview.

**Layout:** Reader.

**Purpose:**

Provide a content-focused reading experience that respects the
configuration of the selected work.

**Main interface elements:**

- Work and installment identification.
- Page content.
- Page loading and failure states.
- Reading position indicator.
- Reading controls.
- Adjacent installment navigation when available.
- Return or exit action.

**Primary actions:**

- Read installment pages.
- Navigate through available pages.
- Navigate to adjacent published installments.
- Return to work details.
- Return to the installment editor when previewing.

**Supported reading behavior:**

- Paged presentation.
- Continuous presentation.
- Backend-configured reading direction.
- Ordered installment pages.
- Contextual handling of unavailable content.

Presentation mode and reading direction must follow the work
configuration and supported backend values.

**Authenticated reading:**

- Retrieve recorded progress where appropriate.
- Record and update reading progress through the backend.
- Preserve access to public content when progress persistence
  fails.

**Creator preview:**

- Use authorized creator content endpoints.
- Display unpublished content only when permitted.
- Provide a clear preview context.
- Avoid writing personal reading progress.
- Return to the installment editor.

Public reading and creator preview may reuse rendering and
navigation components, but must maintain separate resource
access responsibilities.

**Navigation:**

- T02 — Public Work Details.
- T03 — Adjacent published installment.
- T10 — Installment Editor, in preview mode.

**Related requirements:**

- RF-015 to RF-022.
- RF-027 to RF-030.
- RF-046.
- RF-063.
- RF-065.
- RF-069.

**Related journeys:**

- J-01.
- J-04.
- J-07.
- J-08.

### 8.4. T04 — Login

**Route:** `/login`

**Access:** Guest-oriented.

**Layout:** Main.

**Purpose:**

Authenticate registered users and restore access to protected
functionalities.

**Main interface elements:**

- Username input.
- Password input.
- Authentication action.
- Registration navigation.
- Validation feedback.
- Authentication failure feedback.
- Loading state.

**Primary actions:**

- Submit credentials.
- Navigate to account registration.
- Return to public discovery.
- Continue an intended activity after authentication.

The frontend must use the backend authentication contract.

Credentials must not be persisted in browser storage.

**Navigation:**

- T05 — Registration.
- T01 — Public Discovery.
- A valid intended destination after successful authentication.

An authenticated user accessing the login route may be redirected
to an appropriate destination.

**Related requirements:**

- RF-002.
- RF-004 to RF-006.
- RF-063 to RF-067.
- RF-069.

**Related journeys:**

- J-02.

### 8.5. T05 — Registration

**Route:** `/register`

**Access:** Guest-oriented.

**Layout:** Main.

**Purpose:**

Allow visitors to create a Metopa user account.

**Main interface elements:**

- Registration form.
- Fields required by the backend account contract.
- Input validation feedback.
- Registration action.
- Success and failure feedback.
- Navigation to login.

**Primary actions:**

- Provide registration information.
- Submit account registration.
- Continue to authentication after successful registration.
- Return to public discovery.

Registration must not require the user to select separate
reader or creator roles.

Successful registration must not be treated as successful
authentication unless confirmed by the backend.

**Navigation:**

- T04 — Login.
- T01 — Public Discovery.

**Related requirements:**

- RF-001.
- RF-063 to RF-067.
- RF-069.

**Related journeys:**

- J-02.

### 8.6. T06 — Personal Library

**Route:** `/library`

**Access:** Authenticated.

**Layout:** Main.

**Purpose:**

Provide access to works saved in the authenticated user's
personal library.

**Main interface elements:**

- Saved work collection.
- Available work metadata.
- Library removal action.
- Public work navigation.
- Empty library state.
- Loading and error states.

**Primary actions:**

- View saved works.
- Open available work details.
- Remove a work from the personal library.
- Return to public discovery.

Library presentation must respect the information available
through the backend library contract.

The initial implementation should avoid unnecessary requests
to enrich every saved work.

Reading progress is independent of library membership.

**Navigation:**

- T01 — Public Discovery.
- T02 — Public Work Details.

**Related requirements:**

- RF-024 to RF-026.
- RF-005.
- RF-006.
- RF-063 to RF-069.

**Related journeys:**

- J-03.
- J-04.

### 8.7. T07 — Creator Studio

**Route:** `/studio`

**Access:** Authenticated.

**Layout:** Management.

**Purpose:**

Provide the primary entry point for managing owned works.

**Main interface elements:**

- Creator Studio heading.
- Owned work collection.
- Work cover images or placeholders.
- Relevant work metadata.
- Available publication and visibility information.
- Work creation action.
- Empty collection state.
- Loading and error states.

**Primary actions:**

- Create a work.
- Access an owned work.
- Navigate to work management.

The Creator Studio must be available to authenticated users
without requiring a separate creator registration process.

The initial Studio does not include advanced creator analytics
or performance dashboards.

**Navigation:**

- T08 — Work Form.
- T09 — Work Management.
- T01 — Public Discovery.

**Related requirements:**

- RF-031.
- RF-032.
- RF-039.
- RF-040.
- RF-063.
- RF-065.
- RF-066.
- RF-069.

**Related journeys:**

- J-06.
- J-07.
- J-08.
- J-09.

### 8.8. T08 — Work Form

**Creation route:**

`/studio/works/new`

**Editing route:**

`/studio/works/:workId/edit`

**Access:** Authenticated for creation; owner-restricted for editing.

**Layout:** Management.

**Purpose:**

Provide a reusable form for creating and updating work metadata.

**Main interface elements:**

- Title input.
- Description input.
- Work type selection.
- Reading direction selection.
- Presentation mode selection.
- Multiple genre selection.
- Validation feedback.
- Submit action.
- Cancel or return action.

**Primary actions:**

- Create a new work.
- Update metadata of an owned work.
- Cancel the operation.
- Return to the appropriate management context.

The creation and editing contexts should reuse form components
and validation logic where appropriate.

Supported values and validation constraints must follow the
backend contract.

The work cover is managed after a work identifier is available.

Work creation does not automatically publish the work.

**Navigation:**

- T07 — Creator Studio.
- T09 — Work Management.

**Related requirements:**

- RF-031.
- RF-033 to RF-037.
- RF-063 to RF-067.
- RF-069.

**Related journeys:**

- J-06.
- J-09.

### 8.9. T09 — Work Management

**Route:** `/studio/works/:workId`

**Access:** Owner-restricted.

**Layout:** Management.

**Purpose:**

Provide the main management interface for an individual
owned work.

**Main interface elements:**

- Work identification.
- Work metadata.
- Cover image management.
- Publication and visibility state.
- Owned installment list.
- Work editing action.
- Installment creation action.
- Eligible work deletion action.
- Contextual operation feedback.

**Primary actions:**

- Inspect owned work information.
- Edit work metadata.
- Upload a cover image.
- Replace a cover image.
- Remove a cover image.
- Create an installment.
- Access an existing installment.
- Delete an eligible work.

Work deletion requires explicit confirmation.

The deletion action must respect the backend restriction that
a work can only be deleted when it contains no installments.

The application must not infer that deleting a work will
automatically delete its installments.

Installment creation is presented through a contextual
auxiliary interface.

**Navigation:**

- T07 — Creator Studio.
- T08 — Work Form.
- T10 — Installment Editor.
- T02 — Public Work Details, when publicly available.

**Related requirements:**

- RF-032.
- RF-033.
- RF-038 to RF-042.
- RF-050.
- RF-063 to RF-070.

**Related journeys:**

- J-06.
- J-07.
- J-08.
- J-09.

### 8.10. T10 — Installment Editor

**Route:**

`/studio/works/:workId/installments/:installmentId`

**Access:** Owner-restricted.

**Layout:** Management.

**Purpose:**

Manage the metadata, pages, preview, and publication lifecycle
of an owned installment.

**Main interface elements:**

- Work and installment identification.
- Installment metadata.
- Publication status.
- Page image upload interface.
- Ordered page collection.
- Page previews.
- Page reordering controls.
- Page removal controls.
- Draft preview action.
- Publication action.
- Eligible draft deletion action.

**Primary actions:**

- Edit eligible installment metadata.
- Upload page images.
- Inspect uploaded pages.
- Reorder draft pages.
- Remove draft pages.
- Preview the installment.
- Publish an eligible draft.
- Delete an eligible draft installment.

Publication and destructive operations require explicit
confirmation.

The interface must reflect backend restrictions for published
installments.

Controls for operations that are no longer permitted must
not be presented as unrestricted actions.

The backend remains responsible for validating every mutation.

**Navigation:**

- T09 — Work Management.
- T03 — Protected Reader Preview.
- T03 — Public Reader, when publicly available.

**Related requirements:**

- RF-043 to RF-052.
- RF-063 to RF-069.

**Related journeys:**

- J-07.
- J-08.
- J-09.

### 8.11. T11 — Administrative Moderation

**Route:** `/admin/moderation`

**Access:** Administrative.

**Layout:** Management.

**Purpose:**

Provide the minimum administrative interface required for
work-level reporting and moderation.

**Main interface elements:**

- Moderation heading.
- Available report collection.
- Report status information.
- Selected report details panel.
- Review initiation action.
- Resolution actions.
- Eligible restoration action.
- Confirmation interfaces.
- Loading, empty, and error states.

**Primary actions:**

- List submitted reports.
- Inspect report details.
- Initiate report review.
- Resolve a report without restricting the work.
- Resolve a report by restricting the work.
- Restore an eligible restricted work.

Report details are presented contextually within this screen.

The restoration workflow remains associated with the
appropriate report and backend moderation rules.

No separate general-purpose administrative work management
screen is included in the MVP.

Administrative data must not be exposed to unauthorized users.

**Navigation:**

- T01 — Public Discovery.
- T12 — Contextual Report Details panel.

T12 does not require an independent page or dedicated
backend report detail endpoint.

**Related requirements:**

- RF-055 to RF-062.
- RF-063 to RF-069.

**Related journeys:**

- J-10.
- J-11.

## 9. Auxiliary Interfaces

Auxiliary interfaces support contextual operations without
introducing unnecessary primary screens.

They may be implemented as dialogs, panels, inline sections,
reusable forms, or shared route-level states, depending on
their accessibility and interaction requirements.

The following identifiers organize the proposed auxiliary
interface inventory.

| ID     | Interface                    | Associated Screen       |
| ------ | ---------------------------- | ----------------------- |
| AUX-01 | Work Report Form             | T02                     |
| AUX-02 | Report Details Panel (T12)   | T11                     |
| AUX-03 | Installment Creation Form    | T09                     |
| AUX-04 | Cover Image Management       | T09                     |
| AUX-05 | Page Upload and Organization | T10                     |
| AUX-06 | Protected Reader Preview     | T03, T10                |
| AUX-07 | Operation Confirmation       | T02, T06, T09, T10, T11 |
| AUX-08 | Access Denied State          | Protected screens       |
| AUX-09 | Not Found State              | Application-wide        |

These interfaces do not increase the number of primary screens.

### 9.1. AUX-01 — Work Report Form

Responsibilities:

- Collect the report information required by the backend.
- Validate user input.
- Submit the report.
- Communicate submission success or failure.

Authentication is required.

Reporting is restricted to the work level.

### 9.2. AUX-02 — Report Details Panel

Responsibilities:

- Display relevant selected report information.
- Display the available moderation state.
- Present eligible review and resolution actions.
- Present restoration when permitted.

This interface preserves the responsibilities previously
assigned to T12.

The initial implementation should use the information available
through the administrative report collection contract.

A dedicated report detail endpoint must not be assumed.

### 9.3. AUX-03 — Installment Creation Form

Responsibilities:

- Collect required installment metadata.
- Validate input.
- Submit installment creation.
- Open the editor after successful creation.

Creation must occur within an owned work context.

### 9.4. AUX-04 — Cover Image Management

Responsibilities:

- Select a cover image.
- Display the existing or selected image when appropriate.
- Upload a cover.
- Replace an existing cover.
- Remove an existing cover.
- Display validation and upload feedback.

File constraints must follow the backend contract.

### 9.5. AUX-05 — Page Upload and Organization

Responsibilities:

- Select page image files.
- Upload eligible images.
- Display successful and failed uploads.
- Display uploaded page information.
- Support page reordering.
- Support eligible page removal.
- Synchronize the displayed collection with backend state.

Page ordering must remain consistent with the backend.

Successful uploads must not be silently duplicated when
retrying failed operations.

### 9.6. AUX-06 — Protected Reader Preview

Responsibilities:

- Reuse appropriate reader components.
- Display authorized installment and page content.
- Respect work reading configuration.
- Clearly identify preview mode.
- Provide a return action to the installment editor.

The preview interface must not update personal reading progress.

### 9.7. AUX-07 — Operation Confirmation

Responsibilities:

- Identify the affected resource.
- Describe the requested operation.
- Communicate relevant consequences.
- Provide explicit confirmation and cancellation actions.
- Prevent uncontrolled duplicate submissions.

Applicable operations include:

- Library removal when confirmation is warranted.
- Cover removal.
- Work deletion.
- Draft installment deletion.
- Draft page removal.
- Installment publication.
- Work restriction.
- Work restoration.

The exact confirmation presentation should reflect the
consequences of the operation.

### 9.8. AUX-08 — Access Denied State

Responsibilities:

- Communicate that the requested operation or resource
  is not accessible.
- Avoid exposing protected information.
- Provide navigation to an accessible destination.
- Distinguish authentication requirements from authorization
  failures.

This state may be rendered contextually or as a route-level
fallback.

### 9.9. AUX-09 — Not Found State

Responsibilities:

- Handle unknown application routes.
- Handle unavailable resources where appropriate.
- Communicate the situation clearly.
- Provide navigation to an accessible destination.

Unknown routes and unavailable backend resources may require
different messages.

The application must not reveal whether protected resources
exist when the backend intentionally conceals that information.

## 10. Navigation Structure

### 10.1. Public Navigation

The public navigation structure provides access to:

- Public Discovery.
- Public Work Details.
- Public Reader.
- Login.
- Registration.

Reading must remain available without authentication.

### 10.2. Authenticated Navigation

Authenticated navigation additionally provides access to:

- Personal Library.
- Creator Studio.
- Logout.

Reading progress is integrated into the public work details
and reader experiences.

It does not require a separate primary screen.

### 10.3. Creator Navigation

The Creator Studio navigation follows the owned resource
hierarchy:

1. Creator Studio.
2. Work Management.
3. Installment Editor.
4. Protected Reader Preview.

The work form supports work creation and editing contexts.

Users must be able to return to the appropriate parent
management screen.

### 10.4. Administrative Navigation

Authorized administrators may access the administrative
moderation area.

Report details, review, resolution, and restoration remain
within the moderation context.

The MVP does not introduce a separate administrative dashboard.

## 11. Navigation Relationships

### 11.1. Public Discovery and Reading

```mermaid
flowchart TD
    T01["T01 - Public Discovery"] --> T02["T02 - Work Details"]
    T02 --> T03["T03 - Reader"]
    T03 --> T02
    T03 --> T03
    T02 --> T01
```
