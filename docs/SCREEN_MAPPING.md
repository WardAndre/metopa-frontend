# Frontend Screen Mapping

## 1. Purpose

This document defines the primary screens, auxiliary interfaces, application routes, navigation relationships, and access requirements for the Metopa frontend MVP.

It establishes a connection between functional requirements, user journeys, and frontend implementation.

The document distinguishes planned functional screens from implemented routing and layout infrastructure.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Design System](./DESIGN_SYSTEM.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

### 1.1. Current Implementation Context

M01 — Technical Foundation was formally completed on December 3, 2026.

Frontend development is currently progressing through M02 — Visual Foundation and Navigation.

The planned code implementation of `feature/application-shell` has been completed and locally validated.

The latest validated code reference is:

`343c68e`

The Application Shell establishes:

- Application composition.
- Declarative client-side routing.
- Three shared application layouts.
- All thirteen planned MVP URL patterns.
- General application navigation.
- Contextual management navigation.
- Unknown route handling.
- Initial responsive layout foundations.
- Route-specific document titles.
- Programmatically focusable main content.
- Keyboard-accessible skip links.
- Navigation focus management.
- Current-page navigation semantics.
- Visual identification of the active Studio section.

The current route-level components primarily represent temporary placeholders.

The home route provides initial platform identification and descriptive content.

The unknown route fallback provides an implemented recovery interface.

The remaining functional screen responsibilities have not yet been implemented.

Documentation updates, final validation, and protected pull request integration remain pending.

### 1.2. Implementation Status Conventions

The following distinctions apply throughout this document.

| Status                | Meaning                                                         |
| --------------------- | --------------------------------------------------------------- |
| Planned               | The corresponding functionality has not yet been implemented.   |
| Route established     | The URL pattern is defined in the application router.           |
| Placeholder           | The route renders temporary content within its intended layout. |
| Implemented           | The described implementation responsibility is available.       |
| Locally validated     | Relevant local validation has completed successfully.           |
| Functionally complete | Applicable functional and integration requirements are met.     |

An established route does not establish functional completion of its corresponding screen.

A placeholder does not represent a completed user journey.

An access classification describes the intended security requirements of a screen rather than the current presence of frontend authorization guards.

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
- Maintain predictable navigation behavior.
- Provide clear page identification.
- Avoid unnecessary visual competition with published artwork.

Screens describe user-facing responsibilities rather than individual React components.

A screen may contain multiple reusable components and auxiliary interfaces.

The current Application Shell introduces initial structural conventions supporting these principles.

The definitive visual foundation will be introduced through `feature/design-tokens` and `feature/shared-ui`.

The screen specifications in Section 8 describe the approved functional MVP requirements unless an implementation status explicitly indicates otherwise.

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

Reader and creator capabilities are available through the same authenticated account.

The five application areas represent functional organization rather than independent frontend applications.

### 3.1. Current Application Area Representation

All five functional areas have initial route representations within the Application Shell.

| Application Area             | Current Representation                 |
| ---------------------------- | -------------------------------------- |
| Public Discovery and Reading | Home, work details, and reader routes. |
| Authentication               | Login and registration placeholders.   |
| Personal Area                | Personal library placeholder.          |
| Creator Studio               | Management and preview placeholders.   |
| Administration               | Administrative moderation placeholder. |

The current representation establishes application navigation and layout structure.

It does not establish completed business functionality within any of these areas.

## 4. Access Classification

| Access Level     | Description                                                      |
| ---------------- | ---------------------------------------------------------------- |
| Public           | Available without authentication.                                |
| Guest-oriented   | Intended primarily for unauthenticated users.                    |
| Authenticated    | Requires an authenticated user session.                          |
| Owner-restricted | Requires authentication and ownership of the requested resource. |
| Administrative   | Requires backend administrative authorization.                   |

Frontend navigation restrictions improve usability but do not replace backend authorization.

Protected data must only be retrieved through the appropriate backend endpoints.

### 4.1. Intended Access Requirements

Public discovery and public reading must remain available without authentication.

Authentication is required for personalized reading capabilities and creator management operations.

Owner-restricted screens must use the appropriate backend resource access contracts.

Administrative screens must require backend-confirmed administrative authorization.

An authenticated session alone does not establish ownership or administrative permissions.

### 4.2. Current Access Implementation Boundary

The Application Shell establishes the route definitions associated with all five access classifications.

However, the current frontend does not implement:

- Session initialization.
- Authentication guards.
- Guest-oriented route redirection.
- Owner-restricted resource retrieval.
- Administrative authorization checks.
- Session-dependent navigation.
- Access-denied handling based on backend responses.

The current authenticated, owner-restricted, and administrative route representations render temporary placeholders.

These placeholders do not retrieve private backend resources or execute protected business operations.

The existence of a route must not be interpreted as permission to access its corresponding functionality.

The Management Layout section property controls presentation context only.

Authentication and protected navigation remain responsibilities of M03 — HTTP and Authentication.

Resource-specific ownership and authorization behavior must also be validated during the corresponding functional milestones.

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

T12, Report Details, is represented as a contextual auxiliary interface within T11 rather than a dedicated primary screen.

T13, General Administrative Work Management, is outside the approved MVP scope.

### 5.1. Current Screen Implementation Status

The current Application Shell establishes route representations for all eleven primary screens.

| ID  | Screen                    | Routing Status     | Functional Status |
| --- | ------------------------- | ------------------ | ----------------- |
| T01 | Public Discovery          | Route established  | Planned           |
| T02 | Public Work Details       | Route established  | Planned           |
| T03 | Reader                    | Routes established | Planned           |
| T04 | Login                     | Route established  | Planned           |
| T05 | Registration              | Route established  | Planned           |
| T06 | Personal Library          | Route established  | Planned           |
| T07 | Creator Studio            | Route established  | Planned           |
| T08 | Work Form                 | Routes established | Planned           |
| T09 | Work Management           | Route established  | Planned           |
| T10 | Installment Editor        | Route established  | Planned           |
| T11 | Administrative Moderation | Route established  | Planned           |

The home route currently displays the Metopa platform heading and description.

The remaining primary screen route representations use temporary placeholder content.

T03 and T08 each support two route contexts.

The eleven primary screens therefore correspond to thirteen planned MVP URL patterns.

The unknown route fallback is an auxiliary application-wide state and does not increase the number of primary screens.

## 6. Route Mapping

The following routes establish the approved application navigation structure.

All thirteen route patterns have been introduced through the Application Shell implementation.

Route identifiers and parameters use English terminology.

The route structure is a frontend contract and does not need to mirror backend REST API paths.

| Screen        | Route                                                       | Intended Access  | Layout     |
| ------------- | ----------------------------------------------------------- | ---------------- | ---------- |
| T01           | `/`                                                         | Public           | Main       |
| T02           | `/works/:workId`                                            | Public           | Main       |
| T03           | `/works/:workId/read/:installmentId`                        | Public           | Reader     |
| T04           | `/login`                                                    | Guest-oriented   | Main       |
| T05           | `/register`                                                 | Guest-oriented   | Main       |
| T06           | `/library`                                                  | Authenticated    | Main       |
| T07           | `/studio`                                                   | Authenticated    | Management |
| T08           | `/studio/works/new`                                         | Authenticated    | Management |
| T08           | `/studio/works/:workId/edit`                                | Owner-restricted | Management |
| T09           | `/studio/works/:workId`                                     | Owner-restricted | Management |
| T10           | `/studio/works/:workId/installments/:installmentId`         | Owner-restricted | Management |
| T03 — Preview | `/studio/works/:workId/installments/:installmentId/preview` | Owner-restricted | Reader     |
| T11           | `/admin/moderation`                                         | Administrative   | Management |

Some screens support multiple routes.

The work creation and editing routes are intended to reuse the same work form with different operation contexts.

The draft preview route is intended to reuse reading components while maintaining a separate protected navigation context.

The current implementation establishes these route contexts but does not yet implement their shared functional components.

Detailed route definitions may be refined during implementation, provided that access boundaries, screen responsibilities, and approved user journeys remain unchanged.

### 6.1. Route Parameters

| Parameter       | Responsibility             |
| --------------- | -------------------------- |
| `workId`        | Identifies a work.         |
| `installmentId` | Identifies an installment. |

Resource identifiers must be treated as opaque values.

The frontend must not infer ownership, authorization, publication state, or resource availability from route identifiers.

When both work and installment identifiers are present, the application must maintain consistency with the relationship returned by the backend.

The current Application Shell supports dynamic route matching.

Its temporary route components do not retrieve or validate the corresponding backend resources.

A matched dynamic route does not establish that the identified resource exists.

### 6.2. Discovery Search Parameters

Discovery state should be represented through URL search parameters where appropriate.

| Parameter | Responsibility              |
| --------- | --------------------------- |
| `title`   | Selected title search term. |
| `genre`   | Selected genre filter.      |
| `page`    | Current discovery page.     |

Example:

```text
/?title=example&genre=FANTASY&page=0
```

The genre value above is illustrative.

Supported genre values must be obtained from the backend contract.

Search and filter changes should reset pagination appropriately.

The initial implementation should use a consistent page numbering convention and translate it when necessary for backend requests.

Page size may initially be controlled internally by the application.

URL-based discovery state should support:

- Browser refresh.
- Backward and forward navigation.
- Returning from work details.
- Sharing a discovery location.

The current Application Shell does not implement discovery search, filtering, or pagination.

However, its navigation focus policy preserves the currently focused element when only URL search parameters change.

This behavior provides an initial accessibility foundation for future discovery interactions.

### 6.3. Implemented Route Organization

The application uses React Router 8.5.3 in Declarative Mode.

The route configuration is maintained in:

`src/app/router/AppRouter.tsx`

The application composition root establishes `BrowserRouter`.

Shared layouts are selected through independent layout route groups.

Each layout renders the matched child route using `Outlet`.

The route configuration currently establishes four presentation contexts across three reusable layouts.

| Route Context             | Layout Component   | MVP Route Patterns |
| ------------------------- | ------------------ | -----------------: |
| General application       | `MainLayout`       |                  5 |
| Reading and preview       | `ReaderLayout`     |                  2 |
| Creator management        | `ManagementLayout` |                  5 |
| Administrative moderation | `ManagementLayout` |                  1 |
| **Total**                 |                    |             **13** |

Creator management and administrative moderation reuse the same Management Layout component with different section values.

The wildcard fallback is rendered within the Main Layout and is not included in the thirteen planned MVP route patterns.

The current route organization preserves the approved navigation structure without introducing additional functional screens.

### 6.4. Current Route Representations

The following table records the visible page headings established by the Application Shell.

| Route                                                       | Current Heading   |
| ----------------------------------------------------------- | ----------------- |
| `/`                                                         | Metopa            |
| `/works/:workId`                                            | Detalhes da obra  |
| `/works/:workId/read/:installmentId`                        | Leitor            |
| `/login`                                                    | Entrar            |
| `/register`                                                 | Cadastro          |
| `/library`                                                  | Minha biblioteca  |
| `/studio`                                                   | Creator Studio    |
| `/studio/works/new`                                         | Criar obra        |
| `/studio/works/:workId/edit`                                | Editar obra       |
| `/studio/works/:workId`                                     | Gerenciar obra    |
| `/studio/works/:workId/installments/:installmentId`         | Editar publicação |
| `/studio/works/:workId/installments/:installmentId/preview` | Pré-visualização  |
| `/admin/moderation`                                         | Moderação         |

The home route displays the following platform description:

```text
Plataforma de publicação e leitura de narrativas visuais.
```

The other primary screen routes display temporary descriptions identifying their planned responsibilities.

These headings and descriptions are provisional.

Functional pages may introduce more specific headings based on actual resource information.

For example, a public work details page may display the title of the selected work rather than the generic placeholder heading.

The current interface uses Brazilian Portuguese.

Route identifiers, source code identifiers, and technical documentation use English.

### 6.5. Unknown Route Handling

The Application Shell establishes a wildcard fallback for unmatched application routes.

The fallback:

- Renders within the Main Layout.
- Provides an understandable page heading.
- Displays explanatory feedback.
- Provides a return link to the home route.
- Preserves the general application navigation structure.
- Establishes a corresponding document title.

Current interface content:

| Element         | Content                                                |
| --------------- | ------------------------------------------------------ |
| Heading         | Página não encontrada                                  |
| Description     | A página solicitada não existe ou não está disponível. |
| Recovery action | Voltar ao início                                       |
| Destination     | `/`                                                    |
| Document title  | Página não encontrada \| Metopa                        |

Representative locally validated unknown route scenarios include:

- `/unknown`
- `/studio/unknown`

The fallback represents an unknown client-side route.

It does not independently establish an HTTP 404 response from the hosting server.

It must remain distinguishable from missing, unpublished, restricted, or unauthorized backend resources.

Resource-specific unavailable states will be implemented within their corresponding functional contexts.

### 6.6. Navigation Accessibility

The current route configuration establishes a consistent initial navigation accessibility policy.

Each shared layout provides a primary content region using:

```tsx
<main id="main-content" tabIndex={-1}>
  <Outlet />
</main>
```

Individual layouts may apply their own component-specific styling.

The main content element is programmatically focusable without becoming an additional stop in ordinary sequential keyboard navigation.

The Main and Management layouts provide a keyboard-accessible skip link targeting the main content region.

The route configuration transfers focus to the main content when the current pathname changes.

The current policy is:

| Navigation Context      | Focus Behavior                    |
| ----------------------- | --------------------------------- |
| Initial rendering       | Preserve initial focus.           |
| Pathname change         | Focus the main content.           |
| Search parameter change | Preserve current focus.           |
| Fragment-only change    | No pathname-based focus transfer. |

The current implementation does not provide specialized scroll restoration.

Reader position restoration, dialog focus management, form validation focus, and asynchronous resource focus behavior remain responsibilities of their corresponding implementation contexts.

### 6.7. Document Titles

The Application Shell establishes route-specific browser document titles.

The title convention is:

| Context     | Title Format           |
| ----------- | ---------------------- |
| Home route  | `Metopa`               |
| Other pages | `Page title \| Metopa` |

Examples:

| Route               | Document Title             |
| ------------------- | -------------------------- |
| `/`                 | Metopa                     |
| `/login`            | Entrar \| Metopa           |
| `/library`          | Minha biblioteca \| Metopa |
| `/studio`           | Creator Studio \| Metopa   |
| `/admin/moderation` | Moderação \| Metopa        |

The initial document title is derived from the temporary page heading.

Future functional screen implementations should preserve meaningful document title behavior.

Resource-specific screens may update their titles when the corresponding resource information becomes available.

Client-side document title management does not independently establish server-rendered metadata or search engine indexing behavior.

### 6.8. Route Validation Baseline

All thirteen planned MVP route patterns are covered by the current routing integration test suite.

The tests also cover representative unknown routes and navigation between shared layouts.

The Application Shell local validation contains:

- Five automated test files.
- 33 passing automated tests.
- 21 routing integration test cases within `AppRouter.test.tsx`.

The current routing tests verify route resolution, layout selection, semantic content regions, document titles, and selected navigation accessibility behavior.

They do not establish completed functional screens, backend resource availability, or access authorization.

Detailed test scenarios and validation results are maintained in the [Testing Strategy](./TESTING.md).

## 7. Application Layouts

The MVP uses three primary application layouts.

All three layouts have been introduced through the Application Shell implementation.

| Layout     | Component          | Current Status                     |
| ---------- | ------------------ | ---------------------------------- |
| Main       | `MainLayout`       | Implemented and locally validated. |
| Reader     | `ReaderLayout`     | Implemented and locally validated. |
| Management | `ManagementLayout` | Implemented and locally validated. |

The layout implementations establish shared application structure.

Their future functional responsibilities will evolve alongside the corresponding application features.

### 7.1. Main Layout

Used by public discovery, public work details, authentication, and the personal library.

The Main Layout also provides the context for unknown route recovery.

Responsibilities:

- Provide the application identity.
- Provide primary navigation.
- Display authentication-related navigation.
- Provide access to the personal library when authenticated.
- Provide access to Creator Studio when authenticated.
- Provide administrative navigation when authorized.
- Maintain responsive navigation behavior.
- Provide shared page-level structure.
- Provide a keyboard-accessible path to the main content region.

The Main Layout must avoid unnecessary complexity and excessive visual competition with published artwork.

#### Current Implementation

The current Main Layout provides:

- A shared application header.
- A platform identification link.
- A semantic primary navigation region.
- General application navigation links.
- Current-page navigation styling.
- A shared skip link.
- A programmatically focusable main content region.
- Rendering of the matched child route.
- Flexible header and navigation wrapping.
- Component-scoped CSS Modules.

The current primary navigation contains:

| Interface Label | Destination |
| --------------- | ----------- |
| Início          | `/`         |
| Biblioteca      | `/library`  |
| Studio          | `/studio`   |
| Entrar          | `/login`    |
| Cadastrar       | `/register` |

The platform name also links to `/`.

The navigation is currently independent of authentication session state.

The simultaneous presence of library, Studio, login, and registration links represents provisional navigation infrastructure.

It does not establish authenticated access.

The Main Layout does not currently include a direct administrative moderation link.

#### Planned Evolution

The Main Layout will subsequently introduce:

- Session-aware navigation.
- Authenticated identity-related presentation where appropriate.
- Login and registration navigation appropriate to the current session.
- Logout.
- Authorized administrative navigation.
- Shared visual tokens.
- Theme-related interface behavior.

The current primary navigation must evolve when authentication and authorization become operational.

### 7.2. Reader Layout

Used by public reading and authorized creator previews.

Responsibilities:

- Prioritize the visual content.
- Provide reading controls.
- Display reading position information.
- Provide navigation between available installments.
- Provide a contextual exit or return action.
- Minimize unrelated navigation and visual distractions.

The Reader Layout may use a reading-specific dark presentation by default.

Published artwork must not be recolored or altered by the application theme.

#### Current Implementation

The current Reader Layout provides:

- A dedicated semantic main content region.
- A programmatically focusable main content target.
- Rendering of the matched child route.
- A provisional dark reading environment.
- A vertically extensible content region.
- Component-scoped CSS Modules.

The Reader Layout does not include the general application header.

It does not include primary or management navigation.

It does not currently require a skip link because no repeated navigation region precedes its main content.

The layout is reused by both the public reader route and the creator preview route.

This reuse establishes shared presentation infrastructure only.

#### Planned Evolution

The functional reader context will subsequently introduce:

- Work and installment identification.
- Artwork presentation.
- Reading controls.
- Reading position information.
- Presentation mode behavior.
- Reading direction behavior.
- Adjacent installment navigation.
- Contextual exit actions.
- Public content retrieval.
- Authorized creator preview content retrieval.

Public reading and creator preview must maintain separate resource access responsibilities.

The shared Reader Layout must not independently determine whether the requested content is authorized.

### 7.3. Management Layout

Used by Creator Studio and administrative moderation.

Responsibilities:

- Provide contextual management navigation.
- Organize forms, lists, and resource actions.
- Display relevant resource states.
- Provide appropriate operation feedback.
- Maintain responsive management interfaces.
- Provide a keyboard-accessible path to the main content region.

Creator and administrative navigation must remain logically separated even when sharing layout components.

Sharing a layout does not imply shared authorization.

#### Current Implementation

The current Management Layout provides:

- A shared management header.
- Platform identification.
- A return link to the home route.
- A contextual management navigation region.
- A shared skip link.
- A programmatically focusable main content region.
- A responsive management workspace.
- Rendering of the matched child route.
- Component-scoped CSS Modules.

The component receives an explicit section value:

```ts
type ManagementSection = 'studio' | 'moderation'
```

The route configuration selects the corresponding presentation context.

| Section      | Navigation Label | Destination         |
| ------------ | ---------------- | ------------------- |
| `studio`     | Studio           | `/studio`           |
| `moderation` | Moderação        | `/admin/moderation` |

The two contexts do not expose each other's navigation links.

The Management Layout provides a return action labeled `Voltar ao início`.

The section property does not represent an authorization mechanism.

#### Responsive Organization

The management workspace uses a mobile-first CSS Grid structure.

On smaller viewports:

- Navigation is positioned above the main content.
- The navigation region uses a content-sized row.
- The main content occupies the remaining workspace.

On larger viewports:

- Navigation is positioned alongside the main content.
- The main content uses a flexible column.

Current provisional dimensions:

| Property                        | Value   |
| ------------------------------- | ------- |
| Desktop layout breakpoint       | `48rem` |
| Desktop navigation column width | `14rem` |

These dimensions describe the current implementation rather than definitive design system requirements.

#### Current Page and Active Section

Studio navigation distinguishes the current page from the active management section.

The Studio landing link uses exact matching for current-page semantics.

A separate route match identifies whether the current location belongs to the Studio section.

Expected behavior:

| Route                                               | Studio Section Active | Studio Link Is Current Page |
| --------------------------------------------------- | --------------------- | --------------------------- |
| `/studio`                                           | Yes                   | Yes                         |
| `/studio/works/new`                                 | Yes                   | No                          |
| `/studio/works/:workId`                             | Yes                   | No                          |
| `/studio/works/:workId/edit`                        | Yes                   | No                          |
| `/studio/works/:workId/installments/:installmentId` | Yes                   | No                          |

The visual active-section state must not incorrectly declare the linked Studio landing page to be the current page.

The protected creator preview route uses the Reader Layout instead of the Management Layout.

Consequently, the Studio management navigation is not displayed during preview.

#### Planned Evolution

The Management Layout will subsequently support the visual and navigational foundations required by:

- Owned work collections.
- Work creation and editing.
- Work cover management.
- Installment collections.
- Page upload and organization.
- Publication operations.
- Administrative report collections.
- Contextual moderation actions.

Feature-specific data retrieval and business operations should remain outside the shared layout.

### 7.4. Shared Layout Conventions

The three established layouts follow these conventions:

- Only the layout associated with the matched route is rendered.
- Layouts are independently selected rather than nested inside one another.
- Each layout provides a single primary content region.
- The shared main content target uses `main-content`.
- Feature-specific page components should not introduce nested main regions.
- Component-specific styling uses CSS Modules.
- General and contextual navigation use semantic navigation elements.
- Repeated navigation regions provide a keyboard-accessible skip link.
- Navigation semantics distinguish current pages from active sections.
- The application focus policy remains consistent across layout transitions.

Layout responsibilities must remain separate from authentication, authorization, and feature-specific business behavior.

### 7.5. Visual and Accessibility Implementation Boundary

The current layout colors, spacing, typography, borders, and responsive dimensions are provisional.

Shared visual tokens, explicit light and dark theme management, and general-purpose reusable components remain planned.

The current automated tests verify selected layout and accessibility-related behavior.

They do not independently establish complete responsive behavior in real browsers or full WCAG conformance.

The applicable manual browser validation must be recorded separately from automated test results.

Detailed visual conventions are maintained in the [Design System](./DESIGN_SYSTEM.md).

## 8. Primary Screen Specifications

The following specifications describe the approved functional responsibilities of the eleven primary screens.

Each screen includes its current implementation status to distinguish the established Application Shell from planned feature behavior.

### 8.1. T01 — Public Discovery

**Route:** `/`

**Access:** Public.

**Layout:** Main.

**Implementation status:** Route established; initial home representation available; functional discovery planned.

**Primary functional milestone:** M04 — Public Discovery.

**Purpose:**

Allow users to discover publicly available visual storytelling works.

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

Authenticated navigation actions must only be displayed when appropriate.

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

#### Current Representation

The home route renders:

- The Main Layout.
- The Metopa heading.
- The platform description.
- General application navigation.

The document title is `Metopa`.

The current implementation does not retrieve public works or provide search, filtering, pagination, or work collection presentation.

The existing home representation will be replaced by the functional discovery page during M04.

### 8.2. T02 — Public Work Details

**Route:** `/works/:workId`

**Access:** Public.

**Layout:** Main.

**Implementation status:** Route established; placeholder available; functional work details planned.

**Primary functional milestone:** M04 — Public Discovery.

**Subsequent milestones:** M06 and M09.

**Purpose:**

Present the public information of a selected work and provide access to its published installments.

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

#### Current Representation

The route renders the Main Layout with a temporary `Detalhes da obra` heading and descriptive content.

The dynamic `workId` route parameter is supported by the route configuration.

The current placeholder does not retrieve or validate the corresponding work.

Public work metadata, installment collections, reading navigation, library actions, progress actions, and reporting remain planned.

### 8.3. T03 — Reader

**Public route:**

`/works/:workId/read/:installmentId`

**Protected preview route:**

`/studio/works/:workId/installments/:installmentId/preview`

**Access:** Public reading or owner-restricted preview.

**Layout:** Reader.

**Implementation status:** Both routes established; shared Reader Layout available; functional reader and preview planned.

**Primary functional milestone:** M05 — Reading Experience.

**Subsequent milestones:** M06 and M08.

**Purpose:**

Provide a content-focused reading experience that respects the configuration of the selected work.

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

Presentation mode and reading direction must follow the work configuration and supported backend values.

**Authenticated reading:**

- Retrieve recorded progress where appropriate.
- Record and update reading progress through the backend.
- Preserve access to public content when progress persistence fails.

**Creator preview:**

- Use authorized creator content endpoints.
- Display unpublished content only when permitted.
- Provide a clear preview context.
- Avoid writing personal reading progress.
- Return to the installment editor.

Public reading and creator preview may reuse rendering and navigation components, but must maintain separate resource access responsibilities.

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

#### Current Representation

The public reading route renders the Reader Layout with the heading `Leitor`.

The creator preview route renders the same layout with the heading `Pré-visualização`.

Both routes establish their respective document titles.

Neither route displays general application or management navigation.

The current implementation does not retrieve artwork, implement reader controls, persist reading progress, or verify creator preview authorization.

The two routes currently reuse structural layout infrastructure rather than completed reader presentation components.

### 8.4. T04 — Login

**Route:** `/login`

**Access:** Guest-oriented.

**Layout:** Main.

**Implementation status:** Route established; placeholder available; authentication planned.

**Primary functional milestone:** M03 — HTTP and Authentication.

**Purpose:**

Authenticate registered users and restore access to protected functionalities.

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

An authenticated user accessing the login route may be redirected to an appropriate destination.

**Related requirements:**

- RF-002.
- RF-004 to RF-006.
- RF-063 to RF-067.
- RF-069.

**Related journeys:**

- J-02.

#### Current Representation

The route renders the Main Layout with the heading `Entrar`.

The login route is accessible through general application navigation.

No credential form, authentication request, session management, or authentication-related redirection has been implemented.

### 8.5. T05 — Registration

**Route:** `/register`

**Access:** Guest-oriented.

**Layout:** Main.

**Implementation status:** Route established; placeholder available; account registration planned.

**Primary functional milestone:** M03 — HTTP and Authentication.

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

Registration must not require the user to select separate reader or creator roles.

Successful registration must not be treated as successful authentication unless confirmed by the backend.

**Navigation:**

- T04 — Login.
- T01 — Public Discovery.

**Related requirements:**

- RF-001.
- RF-063 to RF-067.
- RF-069.

**Related journeys:**

- J-02.

#### Current Representation

The route renders the Main Layout with the heading `Cadastro`.

The registration route is accessible through general application navigation.

No registration form, account creation request, backend validation feedback, or successful registration flow has been implemented.

### 8.6. T06 — Personal Library

**Route:** `/library`

**Access:** Authenticated.

**Layout:** Main.

**Implementation status:** Route established; placeholder available; personal library functionality planned.

**Primary functional milestone:** M06 — Personal Library and Reading Progress.

**Purpose:**

Provide access to works saved in the authenticated user's personal library.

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

Library presentation must respect the information available through the backend library contract.

The initial implementation should avoid unnecessary requests to enrich every saved work.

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

#### Current Representation

The route renders the Main Layout with the heading `Minha biblioteca`.

The provisional general navigation provides access to this route.

No authentication guard, library retrieval, membership mutation, or saved work presentation has been implemented.

The current placeholder does not expose personal library information.

### 8.7. T07 — Creator Studio

**Route:** `/studio`

**Access:** Authenticated.

**Layout:** Management.

**Implementation status:** Route established; Studio management context available; functional creator management planned.

**Primary functional milestone:** M07 — Creator Work Management.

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

The Creator Studio must be available to authenticated users without requiring a separate creator registration process.

The initial Studio does not include advanced creator analytics or performance dashboards.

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

#### Current Representation

The route renders the Management Layout with:

- Section value `studio`.
- Heading `Creator Studio`.
- Contextual Studio navigation.
- Return navigation to the home route.
- Keyboard-accessible skip link.

No authenticated owned work collection, work creation action, or creator resource retrieval has been implemented.

The current layout context does not establish creator authorization.

### 8.8. T08 — Work Form

**Creation route:**

`/studio/works/new`

**Editing route:**

`/studio/works/:workId/edit`

**Access:** Authenticated for creation; owner-restricted for editing.

**Layout:** Management.

**Implementation status:** Both routes established; temporary creation and editing representations available; work form planned.

**Primary functional milestone:** M07 — Creator Work Management.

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

The creation and editing contexts should reuse form components and validation logic where appropriate.

Supported values and validation constraints must follow the backend contract.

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

#### Current Representation

The creation route renders the heading `Criar obra`.

The editing route renders the heading `Editar obra`.

Both routes use the Management Layout with the Studio presentation context.

The static work creation route and dynamic editing route are independently represented.

The current implementation does not provide work form inputs, metadata validation, work retrieval, ownership verification, or creation and update operations.

The intended reusable work form remains planned.

### 8.9. T09 — Work Management

**Route:** `/studio/works/:workId`

**Access:** Owner-restricted.

**Layout:** Management.

**Implementation status:** Route established; placeholder available; functional work management planned.

**Primary functional milestones:** M07 — Creator Work Management and M08 — Creator Publication.

**Purpose:**

Provide the main management interface for an individual owned work.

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

The deletion action must respect the backend restriction that a work can only be deleted when it contains no installments.

The application must not infer that deleting a work will automatically delete its installments.

Installment creation is presented through a contextual auxiliary interface.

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

#### Current Representation

The route renders the Management Layout with the Studio presentation context and the heading `Gerenciar obra`.

The route configuration supports the dynamic `workId` parameter.

The Studio section remains visually identified while the Studio landing link is not incorrectly marked as the current page.

No owned work retrieval, metadata management, cover management, installment collection, or deletion operation has been implemented.

### 8.10. T10 — Installment Editor

**Route:**

`/studio/works/:workId/installments/:installmentId`

**Access:** Owner-restricted.

**Layout:** Management.

**Implementation status:** Route established; placeholder available; installment editing and publication planned.

**Primary functional milestone:** M08 — Creator Publication.

**Purpose:**

Manage the metadata, pages, preview, and publication lifecycle of an owned installment.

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

Publication and destructive operations require explicit confirmation.

The interface must reflect backend restrictions for published installments.

Controls for operations that are no longer permitted must not be presented as unrestricted actions.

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

#### Current Representation

The route renders the Management Layout with the Studio presentation context and the heading `Editar publicação`.

The route configuration supports both `workId` and `installmentId`.

The current placeholder does not retrieve installment information or verify the relationship between the work and installment identifiers.

Metadata editing, page management, preview navigation, publication, and draft deletion remain planned.

### 8.11. T11 — Administrative Moderation

**Route:** `/admin/moderation`

**Access:** Administrative.

**Layout:** Management.

**Implementation status:** Route established; administrative management context available; moderation functionality planned.

**Primary functional milestone:** M09 — Reporting and Moderation.

**Purpose:**

Provide the minimum administrative interface required for work-level reporting and moderation.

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

The restoration workflow remains associated with the appropriate report and backend moderation rules.

No separate general-purpose administrative work management screen is included in the MVP.

Administrative data must not be exposed to unauthorized users.

**Navigation:**

- T01 — Public Discovery.
- T12 — Contextual Report Details panel.

T12 does not require an independent page or dedicated backend report detail endpoint.

**Related requirements:**

- RF-055 to RF-062.
- RF-063 to RF-069.

**Related journeys:**

- J-10.
- J-11.

#### Current Representation

The route renders the Management Layout with:

- Section value `moderation`.
- Heading `Moderação`.
- Contextual administrative navigation.
- Return navigation to the home route.
- Keyboard-accessible skip link.

The current administrative context does not display Studio navigation.

No report retrieval, report details panel, administrative mutation, or authorization check has been implemented.

The current placeholder does not expose administrative backend information.

Actual administrative functionality must depend on verified backend authorization.

## 9. Auxiliary Interfaces

Auxiliary interfaces support contextual operations without introducing unnecessary primary screens.

They may be implemented as dialogs, panels, inline sections, reusable forms, or shared route-level states, depending on their accessibility and interaction requirements.

The following identifiers organize the approved auxiliary interface inventory.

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

**Status:** Planned.

Responsibilities:

- Collect the report information required by the backend.
- Validate user input.
- Submit the report.
- Communicate submission success or failure.

Authentication is required.

Reporting is restricted to the work level.

The report form remains a contextual interface within public work details.

No independent reporting route is required.

### 9.2. AUX-02 — Report Details Panel

**Status:** Planned.

Responsibilities:

- Display relevant selected report information.
- Display the available moderation state.
- Present eligible review and resolution actions.
- Present restoration when permitted.

This interface preserves the responsibilities previously assigned to T12.

The initial implementation should use the information available through the administrative report collection contract.

A dedicated report detail endpoint must not be assumed.

The Application Shell does not introduce an independent T12 route.

### 9.3. AUX-03 — Installment Creation Form

**Status:** Planned.

Responsibilities:

- Collect required installment metadata.
- Validate input.
- Submit installment creation.
- Open the editor after successful creation.

Creation must occur within an owned work context.

The initial installment creation interface remains contextual to Work Management.

No separate primary installment creation screen is required.

### 9.4. AUX-04 — Cover Image Management

**Status:** Planned.

Responsibilities:

- Select a cover image.
- Display the existing or selected image when appropriate.
- Upload a cover.
- Replace an existing cover.
- Remove an existing cover.
- Display validation and upload feedback.

File constraints must follow the backend contract.

Cover management remains associated with the owned work management context.

### 9.5. AUX-05 — Page Upload and Organization

**Status:** Planned.

Responsibilities:

- Select page image files.
- Upload eligible images.
- Display successful and failed uploads.
- Display uploaded page information.
- Support page reordering.
- Support eligible page removal.
- Synchronize the displayed collection with backend state.

Page ordering must remain consistent with the backend.

Successful uploads must not be silently duplicated when retrying failed operations.

Page reordering must support accessible interaction alternatives.

Drag-and-drop must not be the only available page reordering mechanism.

### 9.6. AUX-06 — Protected Reader Preview

**Status:** Route and layout established; functional preview planned.

Responsibilities:

- Reuse appropriate reader components.
- Display authorized installment and page content.
- Respect work reading configuration.
- Clearly identify preview mode.
- Provide a return action to the installment editor.

The preview interface must not update personal reading progress.

#### Current Implementation

The following route has been established:

`/studio/works/:workId/installments/:installmentId/preview`

The route reuses the Reader Layout.

It displays the temporary heading `Pré-visualização`.

The current implementation does not retrieve protected content, verify ownership, render artwork, or provide functional return navigation to the installment editor.

The actual protected preview remains assigned to M08.

### 9.7. AUX-07 — Operation Confirmation

**Status:** Planned.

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

The exact confirmation presentation should reflect the consequences of the operation.

Confirmation interfaces should maintain appropriate accessible names, keyboard behavior, and focus management.

The corresponding reusable interface infrastructure will be introduced when required by actual operations.

### 9.8. AUX-08 — Access Denied State

**Status:** Planned.

Responsibilities:

- Communicate that the requested operation or resource is not accessible.
- Avoid exposing protected information.
- Provide navigation to an accessible destination.
- Distinguish authentication requirements from authorization failures.

This state may be rendered contextually or as a route-level fallback.

The current Application Shell does not implement backend-driven access-denied behavior.

Authentication and authorization-related navigation will be introduced during M03 and subsequent protected feature implementation.

The unknown route fallback must not be treated as a replacement for an access-denied state.

### 9.9. AUX-09 — Not Found State

**Status:** Unknown route handling implemented and locally validated; backend resource-specific handling planned.

Responsibilities:

- Handle unknown application routes.
- Handle unavailable resources where appropriate.
- Communicate the situation clearly.
- Provide navigation to an accessible destination.

Unknown routes and unavailable backend resources may require different messages.

The application must not reveal whether protected resources exist when the backend intentionally conceals that information.

#### Current Implementation

The Application Shell introduces `NotFoundPage` as an application-wide client-side route fallback.

It provides:

- The heading `Página não encontrada`.
- A short explanatory description.
- A recovery link to the home route.
- The Main Layout.
- A route-specific document title.
- Participation in the shared navigation focus policy.

The fallback handles unmatched route patterns.

Representative unknown route behavior has been covered by automated routing integration tests.

The recovery link also supports keyboard activation.

Backend resource-specific unavailable states have not yet been implemented.

### 9.10. Auxiliary Interface Implementation Status

| ID     | Interface                    | Current Status                   |
| ------ | ---------------------------- | -------------------------------- |
| AUX-01 | Work Report Form             | Planned                          |
| AUX-02 | Report Details Panel         | Planned                          |
| AUX-03 | Installment Creation Form    | Planned                          |
| AUX-04 | Cover Image Management       | Planned                          |
| AUX-05 | Page Upload and Organization | Planned                          |
| AUX-06 | Protected Reader Preview     | Route and layout established     |
| AUX-07 | Operation Confirmation       | Planned                          |
| AUX-08 | Access Denied State          | Planned                          |
| AUX-09 | Not Found State              | Client-side fallback implemented |

The current Application Shell provides initial structural support for AUX-06 and AUX-09.

The functional protected preview remains planned.

The unknown route portion of AUX-09 is operational and locally validated.

Resource-specific unavailable state handling remains planned.

The approved inventory continues to contain nine auxiliary interfaces.

## 10. Navigation Structure

The navigation structure describes the relationships required to support the approved user journeys.

The intended navigation structure must remain distinguishable from the navigation links currently available in the Application Shell.

### 10.1. Public Navigation

The public navigation structure provides access to:

- Public Discovery.
- Public Work Details.
- Public Reader.
- Login.
- Registration.

Reading must remain available without authentication.

Public discovery and work details must provide appropriate navigation to publicly available reading content.

### 10.2. Authenticated Navigation

Authenticated navigation additionally provides access to:

- Personal Library.
- Creator Studio.
- Logout.

Reading progress is integrated into the public work details and reader experiences.

It does not require a separate primary screen.

Authentication-related navigation must preserve meaningful user context when an intended activity requires a valid session.

### 10.3. Creator Navigation

The Creator Studio navigation follows the owned resource hierarchy:

1. Creator Studio.
2. Work Management.
3. Installment Editor.
4. Protected Reader Preview.

The work form supports work creation and editing contexts.

Users must be able to return to the appropriate parent management screen.

The creator preview context must provide an appropriate return path to the installment editor.

The creator resource hierarchy does not establish permission to access resources solely through their route parameters.

### 10.4. Administrative Navigation

Authorized administrators may access the administrative moderation area.

Report details, review, resolution, and restoration remain within the moderation context.

The MVP does not introduce a separate administrative dashboard.

Administrative navigation must depend on verified authorization rather than the presence of an authenticated session alone.

### 10.5. Current Application Shell Navigation

The current Application Shell establishes general and contextual navigation without session-dependent presentation.

#### General Application Navigation

The Main Layout provides the following navigation links:

| Link Label | Destination |
| ---------- | ----------- |
| Metopa     | `/`         |
| Início     | `/`         |
| Biblioteca | `/library`  |
| Studio     | `/studio`   |
| Entrar     | `/login`    |
| Cadastrar  | `/register` |

The current navigation supports direct movement between the established home, library, Studio, login, and registration route representations.

General navigation remains visible within public work details and unknown route representations because they use the Main Layout.

The current navigation does not depend on an authenticated session.

#### Creator Management Navigation

The Studio management context provides:

| Link Label       | Destination |
| ---------------- | ----------- |
| Studio           | `/studio`   |
| Voltar ao início | `/`         |

The Studio navigation remains visually active on matching descendant management routes.

Current-page semantics apply only when the linked Studio landing page is the current page.

The existing management placeholders do not provide functional work creation, work editing, installment editing, or preview navigation actions.

#### Administrative Management Navigation

The moderation management context provides:

| Link Label       | Destination         |
| ---------------- | ------------------- |
| Moderação        | `/admin/moderation` |
| Voltar ao início | `/`                 |

The moderation context does not display Studio navigation.

The current Main Layout does not expose a direct moderation link.

The administrative route may currently be reached directly through its URL.

This is a temporary route representation rather than authorized administrative functionality.

#### Reader Navigation

The current Reader Layout does not provide general navigation, management navigation, or functional reader controls.

The public reader and creator preview routes may currently be reached through their respective URLs.

Functional contextual reader navigation will be introduced during M05 and M08.

#### Unknown Route Recovery

The unknown route fallback provides a direct recovery link to `/`.

The fallback also preserves the Main Layout navigation.

Keyboard activation of the recovery link is covered by automated routing integration tests.

### 10.6. Current and Planned Navigation Capabilities

| Navigation Capability                   | Current Status |
| --------------------------------------- | -------------- |
| General application links               | Implemented    |
| Navigation between Main and Management  | Implemented    |
| Contextual Studio navigation            | Implemented    |
| Contextual moderation navigation        | Implemented    |
| Unknown route recovery                  | Implemented    |
| Current-page navigation semantics       | Implemented    |
| Active Studio section presentation      | Implemented    |
| Route-specific document titles          | Implemented    |
| Navigation focus management             | Implemented    |
| Keyboard-accessible skip links          | Implemented    |
| Session-aware navigation                | Planned        |
| Authentication-required redirection     | Planned        |
| Safe authentication return destinations | Planned        |
| Administrative authorization handling   | Planned        |
| Discovery-to-work navigation            | Planned        |
| Work-to-reader navigation               | Planned        |
| Adjacent installment navigation         | Planned        |
| Contextual creator resource navigation  | Planned        |
| Reader exit and preview return actions  | Planned        |
| Reading position restoration            | Planned        |

The implemented navigation infrastructure is locally validated.

Actual user journeys must be completed through their corresponding functional milestones.

## 11. Navigation Relationships

The navigation diagrams describe relationships between screens and application contexts.

Planned functional relationships must not be interpreted as already available navigation controls.

### 11.1. Public Discovery and Reading

The approved public discovery and reading flow is:

```mermaid
flowchart TD
    T01["T01 - Public Discovery"] --> T02["T02 - Work Details"]
    T02 --> T03["T03 - Reader"]
    T03 --> T02
    T03 --> T03
    T02 --> T01
```

This relationship represents the intended discovery and reading journey.

The Application Shell establishes the corresponding route patterns and layouts.

Work selection, installment selection, adjacent installment navigation, and contextual return actions remain planned.

### 11.2. Current Layout and Route Relationships

The established application router selects the corresponding shared layout.

```mermaid
flowchart TD
    Router["AppRouter"]

    Main["MainLayout"]
    Reader["ReaderLayout"]
    Studio["ManagementLayout: studio"]
    Admin["ManagementLayout: moderation"]

    Router --> Main
    Router --> Reader
    Router --> Studio
    Router --> Admin

    Main --> Home["T01 - Home"]
    Main --> Work["T02 - Work Details"]
    Main --> Login["T04 - Login"]
    Main --> Register["T05 - Registration"]
    Main --> Library["T06 - Personal Library"]
    Main --> NotFound["AUX-09 - Unknown Route"]

    Reader --> PublicReader["T03 - Public Reader"]
    Reader --> Preview["T03 / AUX-06 - Creator Preview"]

    Studio --> StudioHome["T07 - Creator Studio"]
    Studio --> CreateWork["T08 - Create Work"]
    Studio --> EditWork["T08 - Edit Work"]
    Studio --> ManageWork["T09 - Work Management"]
    Studio --> Installment["T10 - Installment Editor"]

    Admin --> Moderation["T11 - Administrative Moderation"]
```

The diagram represents route composition and layout selection.

It does not indicate that every route representation provides direct navigation links to all other routes within the same layout.

The two management contexts reuse the same layout component.

The primary screen route inventory contains thirteen URL patterns.

The wildcard fallback is represented separately.

### 11.3. Current General Navigation

The current general navigation provides the following direct destinations:

```mermaid
flowchart TD
    Main["MainLayout Navigation"]

    Main --> Home["Home"]
    Main --> Library["Library Placeholder"]
    Main --> Login["Login Placeholder"]
    Main --> Register["Registration Placeholder"]
    Main --> Studio["Studio Placeholder"]

    Studio --> Return["Return to Home"]
    Return --> Home

    NotFound["Unknown Route"]
    NotFound --> Main
    NotFound --> Home
```

The general navigation is currently provisional and session-independent.

The Studio route changes the active layout from Main to Management.

The management return action restores the Main Layout through navigation to the home route.

The home, library, Studio, login, and registration destinations do not yet provide their planned business capabilities.

### 11.4. Planned Authentication Navigation

Authentication must preserve meaningful navigation continuity.

```mermaid
flowchart TD
    Activity["Intended Protected Activity"]
    Session{"Authenticated Session?"}
    Login["T04 - Login"]
    Register["T05 - Registration"]
    Destination["Validated Internal Destination"]

    Activity --> Session
    Session -->|Yes| Destination
    Session -->|No| Login
    Login --> Register
    Register --> Login
    Login -->|Successful Authentication| Destination
```

This diagram represents intended future navigation behavior.

It does not establish current authentication implementation.

Authentication return destinations must be validated as safe internal application locations.

Previously requested mutations must not be automatically repeated solely because authentication succeeded.

### 11.5. Planned Creator Navigation

The intended creator navigation follows the owned resource hierarchy.

```mermaid
flowchart TD
    Studio["T07 - Creator Studio"]
    Create["T08 - Create Work"]
    Edit["T08 - Edit Work"]
    Work["T09 - Work Management"]
    Installment["T10 - Installment Editor"]
    Preview["T03 / AUX-06 - Protected Preview"]

    Studio --> Create
    Studio --> Work
    Create -->|Confirmed Creation| Work
    Work --> Studio
    Work --> Edit
    Edit --> Work
    Work --> Installment
    Installment --> Work
    Installment --> Preview
    Preview --> Installment
```

The Application Shell establishes all corresponding route patterns.

The functional navigation actions and resource retrieval behavior remain planned.

Creator access and ownership must be enforced according to backend contracts.

The protected preview route changes the active presentation context from Management Layout to Reader Layout.

### 11.6. Planned Administrative Navigation

Administrative moderation remains within a single primary screen.

```mermaid
flowchart TD
    Admin["T11 - Administrative Moderation"]
    Details["T12 / AUX-02 - Report Details"]
    Review["Start Review"]
    Resolution["Resolve Report"]
    Restore["Restore Eligible Work"]

    Admin --> Details
    Details --> Review
    Details --> Resolution
    Details --> Restore
    Review --> Details
    Resolution --> Details
    Restore --> Details
```

The administrative actions represent contextual operations rather than independent primary screens.

Available actions must depend on authoritative report state and backend authorization.

The diagram does not imply that every action is available for every report.

The Application Shell currently establishes only the administrative moderation route and its management presentation context.

### 11.7. Navigation Validation Boundaries

The current Application Shell routing and layout tests verify:

- Resolution of all thirteen planned MVP route patterns.
- Correct shared layout selection.
- Rendering of the corresponding page headings.
- General application navigation.
- Contextual management navigation.
- Navigation between layouts.
- Unknown route recovery.
- Current-page semantics.
- Active Studio section identification.
- Route-specific document titles.
- Keyboard activation of skip links.
- Main content focus transfer during pathname changes.
- Focus preservation during search parameter changes.

The current test suite does not independently establish:

- Completed discovery and reading journeys.
- Functional authentication.
- Authenticated navigation continuity.
- Resource ownership enforcement.
- Administrative authorization.
- Functional creator navigation.
- Complete browser history behavior.
- Complete responsive layout behavior.
- Complete accessibility conformance.

The corresponding functional and browser-based validation must be introduced during the appropriate implementation milestones.

Detailed validation evidence remains in the [Testing Strategy](./TESTING.md).

### 11.8. Screen Mapping Evolution

The established Application Shell preserves the approved screen and route inventory.

The remaining M02 implementation will introduce:

- Shared design tokens.
- Theme management.
- Consistent visual conventions.
- Initial reusable interface components.

Subsequent milestones will replace temporary route representations with functional feature pages.

The current implementation does not require additional primary screens or route patterns.

Future screen mapping changes should remain traceable to:

- Approved functional requirements.
- User journeys.
- Access requirements.
- Backend contracts.
- Architectural responsibilities.
- Accessibility considerations.
- Actual implementation needs.

Screen identifiers and route relationships should only be changed when justified and reviewed.

The application should continue to distinguish structural implementation, functional completion, and confirmed validation.

The objective is to provide a coherent, minimal, accessible, and content-focused navigation experience throughout the Metopa frontend MVP.
