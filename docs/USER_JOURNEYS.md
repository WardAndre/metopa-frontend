# Frontend User Profiles and Journeys

## 1. Purpose

This document defines the user profiles, capabilities, and primary
user journeys supported by the Metopa frontend MVP.

It translates the functional requirements into user-oriented
interaction flows and establishes a reference for screen mapping,
navigation, interface design, and automated testing.

Related document: [Frontend MVP Requirements](./REQUIREMENTS.md).

## 2. User Profiles

The frontend supports four user profiles:

- Visitor.
- Reader.
- Creator.
- Administrator.

These profiles represent capabilities and interaction contexts.

They do not necessarily represent separate backend roles or
independent account types.

### 2.1. Visitor

A visitor is an unauthenticated user who accesses Metopa to discover
and read publicly available visual storytelling content.

Primary objectives:

- Discover published works.
- Search for works by title.
- Filter works by genre.
- Access public work details.
- Read published installments.
- Navigate between available installments.
- Create an account when additional capabilities are desired.

Restrictions:

- Cannot manage a personal library.
- Cannot persist authenticated reading progress.
- Cannot submit work reports.
- Cannot access Creator Studio.
- Cannot access administrative moderation functionalities.

Public discovery and reading must not require authentication.

### 2.2. Reader

A reader is an authenticated user who consumes publicly available
content and uses personalized reading functionalities.

Primary objectives:

- Perform all public discovery and reading activities.
- Add and remove works from a personal library.
- Access saved works.
- Automatically persist reading progress.
- Resume reading from a previously recorded position.
- Submit reports for publicly available works.

Library membership and reading progress remain independent
capabilities.

A reader does not need to add a work to the library before reading
it or recording reading progress.

### 2.3. Creator

A creator is an authenticated user who creates and publishes
visual storytelling content.

Primary objectives:

- Access Creator Studio.
- Create and manage owned works.
- Configure work metadata.
- Manage cover images.
- Create draft installments.
- Upload and organize installment pages.
- Preview unpublished content.
- Publish eligible installments.
- Manage existing publications according to backend rules.
- Delete owned works when no installments exist.

A creator retains all reader capabilities.

Creating content does not require registration through a separate
creator account.

Ownership restrictions and publication rules remain enforced
by the backend.

### 2.4. Administrator

An administrator is an authenticated user with the authorization
required to perform administrative moderation operations.

Primary objectives:

- Access the moderation interface.
- List submitted work reports.
- Inspect report details.
- Initiate report reviews.
- Resolve reports.
- Restrict works when appropriate.
- Restore restricted works according to backend rules.

Administrative access must depend on backend authorization.

The frontend must not independently grant administrative
permissions or treat hidden navigation elements as a security
boundary.

## 3. Capability Matrix

| Capability                       | Visitor | Reader | Creator | Administrator |
| -------------------------------- | ------- | ------ | ------- | ------------- |
| Discover public works            | Yes     | Yes    | Yes     | Yes           |
| Search and filter works          | Yes     | Yes    | Yes     | Yes           |
| View public work details         | Yes     | Yes    | Yes     | Yes           |
| Read published installments      | Yes     | Yes    | Yes     | Yes           |
| Register an account              | Yes     | N/A    | N/A     | N/A           |
| Authenticate                     | Yes     | N/A    | N/A     | N/A           |
| Log out                          | No      | Yes    | Yes     | Yes           |
| Manage personal library          | No      | Yes    | Yes     | Yes           |
| Persist reading progress         | No      | Yes    | Yes     | Yes           |
| Resume reading                   | No      | Yes    | Yes     | Yes           |
| Report public works              | No      | Yes    | Yes     | Yes           |
| Access Creator Studio            | No      | Yes    | Yes     | Yes           |
| Create works                     | No      | Yes    | Yes     | Yes           |
| Manage owned works               | No      | Yes    | Yes     | Yes           |
| Preview owned drafts             | No      | Yes    | Yes     | Yes           |
| Publish owned installments       | No      | Yes    | Yes     | Yes           |
| Access administrative moderation | No      | No     | No      | Yes           |
| Review and resolve reports       | No      | No     | No      | Yes           |
| Restore restricted works         | No      | No     | No      | Yes           |

### 3.1. Account Model

Reader and creator capabilities are available through the same
authenticated account.

The distinction between reader and creator describes the user's
current interaction context rather than an exclusive account role.

An authenticated reader may become a creator by creating a work.

An authenticated creator may continue using all reading and
library functionalities.

No separate reader or creator registration flow is required.

The capability matrix does not imply that administrators may
modify works owned by other users outside the moderation
operations provided by the backend.

## 4. Journey Overview

The frontend MVP defines eleven primary user journeys.

| ID   | Journey                                         | Primary Profile |
| ---- | ----------------------------------------------- | --------------- |
| J-01 | Discover and read a work                        | Visitor         |
| J-02 | Authenticate and return to an intended activity | Visitor         |
| J-03 | Manage a work in the personal library           | Reader          |
| J-04 | Read and resume reading                         | Reader          |
| J-05 | Report a work                                   | Reader          |
| J-06 | Create a work                                   | Creator         |
| J-07 | Create and publish an installment               | Creator         |
| J-08 | Continue editing a draft installment            | Creator         |
| J-09 | Manage owned works                              | Creator         |
| J-10 | Review and resolve a report                     | Administrator   |
| J-11 | Restore a restricted work                       | Administrator   |

Journeys may be interconnected.

For example, a visitor may discover a work, authenticate to save
it, and subsequently resume reading through an authenticated
reading journey.

## 5. Primary User Journeys

### 5.1. J-01 — Discover and Read a Work

**Primary actor:** Visitor.

**Objective:** Discover publicly available content and begin reading
without requiring authentication.

**Preconditions:**

- The public discovery interface is accessible.
- The selected work and installment are publicly available.

**Main flow:**

1. The user accesses the public discovery interface.
2. The application displays paginated published works.
3. The user optionally searches by title.
4. The user optionally filters works by genre.
5. The application displays matching results.
6. The user selects a work.
7. The application displays the public work details.
8. The user selects an available published installment.
9. The reading interface displays the installment pages.
10. The user navigates through the available content.
11. The user optionally continues to an adjacent published installment.

**Alternative flows:**

- No works match the selected search and filter criteria.
- The selected work is no longer publicly available.
- The selected installment is unavailable.
- A page image fails to load.
- No adjacent published installment exists.

**Expected outcome:**

The user discovers and reads publicly available content without
being required to create an account or authenticate.

**Related requirements:**

- RF-007 to RF-022.
- RF-063.
- RF-065.
- RF-066.
- RF-069.

### 5.2. J-02 — Authenticate and Return to an Intended Activity

**Primary actor:** Visitor.

**Objective:** Authenticate to access protected functionality
without unnecessarily interrupting the original user journey.

**Preconditions:**

- The user is not authenticated or the previous session
  has expired.

**Main flow:**

1. The user chooses to authenticate or requests a protected
   functionality.
2. The application presents the authentication interface.
3. The user provides a username and password.
4. The application submits the credentials to the backend.
5. The backend authenticates the user.
6. The application retrieves the authenticated user identity.
7. The application updates its session state.
8. The user returns to the intended activity when applicable.

**Alternative flows:**

- The user does not have an account.
- The user accesses the registration interface.
- Registration data is invalid.
- The supplied credentials are invalid.
- Authentication fails because of a backend or network error.
- The intended destination is no longer available.
- The authenticated user lacks authorization for the requested
  activity.

**Expected outcome:**

The user gains access to authorized functionality while preserving
navigation continuity where possible.

Authentication does not automatically grant administrative access.

**Related requirements:**

- RF-001 to RF-006.
- RF-063 to RF-067.
- RF-069.

### 5.3. J-03 — Manage a Work in the Personal Library

**Primary actor:** Reader.

**Objective:** Save and organize works of interest in the personal
library.

**Preconditions:**

- The user is authenticated.
- The work is available for the requested operation.

**Main flow:**

1. The reader discovers or accesses a public work.
2. The application displays its library membership state.
3. The reader chooses to add the work to the library.
4. The application submits the request to the backend.
5. The application confirms the updated library membership.
6. The reader accesses the personal library.
7. The application displays the saved works.
8. The reader optionally accesses a saved work or removes it
   from the library.

**Alternative flows:**

- The user is not authenticated.
- The library contains no saved works.
- The work becomes unavailable.
- The library mutation fails.
- The user session expires.

**Expected outcome:**

The reader can maintain a personal collection of works without
affecting independent reading progress records.

**Related requirements:**

- RF-023 to RF-026.
- RF-005.
- RF-006.
- RF-063 to RF-066.
- RF-069.

### 5.4. J-04 — Read and Resume Reading

**Primary actor:** Reader.

**Objective:** Read published content and resume from a previously
recorded reading position.

**Preconditions:**

- The reader is authenticated.
- The requested reading content is publicly available.

**Main flow:**

1. The reader accesses a public work.
2. The application retrieves the available reading progress.
3. The reader starts or resumes reading.
4. The reading interface loads the selected installment.
5. The application displays pages according to the configured
   reading direction and presentation mode.
6. The reader advances through the content.
7. The application records or updates reading progress through
   the backend.
8. The reader leaves the reading interface.
9. The reader subsequently accesses the same work.
10. The application retrieves the previously recorded position.
11. The reader resumes reading when the recorded content
    remains available.

**Alternative flows:**

- No previous reading progress exists.
- The recorded installment or page is unavailable.
- A reading progress update fails.
- The session expires during reading.
- A page fails to load.
- No adjacent published installment exists.

**Expected outcome:**

The reader can continue reading across authenticated sessions
using backend-persisted reading progress.

A reading progress failure should not unnecessarily interrupt
access to publicly available reading content.

Library membership is not a prerequisite for this journey.

**Related requirements:**

- RF-015 to RF-022.
- RF-027 to RF-030.
- RF-006.
- RF-063.
- RF-065.
- RF-069.

### 5.5. J-05 — Report a Work

**Primary actor:** Reader.

**Objective:** Submit a report concerning a publicly available work.

**Preconditions:**

- The user is authenticated.
- The selected work is eligible for reporting according to
  backend rules.

**Main flow:**

1. The reader accesses the public details of a work.
2. The reader selects the reporting action.
3. The application presents the report form.
4. The reader provides the information required by the backend.
5. The application validates the supplied input.
6. The reader submits the report.
7. The backend processes the request.
8. The application confirms successful submission.

**Alternative flows:**

- The user is not authenticated.
- The report information is invalid.
- The work is no longer available.
- The backend rejects the report.
- A network error prevents submission.
- The session expires.

**Expected outcome:**

A valid work-level report is submitted for administrative
moderation.

Submitting a report does not independently restrict the work.

Installment-level and page-level reporting remain outside
the MVP scope.

**Related requirements:**

- RF-053.
- RF-054.
- RF-005.
- RF-006.
- RF-063 to RF-065.
- RF-067.
- RF-069.

### 5.6. J-06 — Create a Work

**Primary actor:** Creator.

**Objective:** Create a new visual storytelling work and prepare
it for future publication.

**Preconditions:**

- The user is authenticated.

**Main flow:**

1. The creator accesses Creator Studio.
2. The creator selects the work creation action.
3. The application presents the work creation form.
4. The creator provides the required metadata.
5. The creator selects the work type.
6. The creator configures the reading direction.
7. The creator configures the presentation mode.
8. The creator selects the supported genres.
9. The application validates the supplied input.
10. The creator submits the work creation request.
11. The backend creates the work.
12. The application opens the work management interface.
13. The creator optionally uploads a cover image.

**Alternative flows:**

- Required metadata is missing.
- Supplied values are invalid.
- Work creation fails.
- The cover image is invalid.
- Cover image upload fails.
- The session expires.

**Expected outcome:**

The creator owns a newly created work that can be managed
through Creator Studio.

Creating a work does not automatically make it publicly
available.

Public visibility remains dependent on backend publication
and moderation rules.

**Related requirements:**

- RF-031 to RF-040.
- RF-063 to RF-067.
- RF-069.

### 5.7. J-07 — Create and Publish an Installment

**Primary actor:** Creator.

**Objective:** Prepare and publish an installment for an owned work.

**Preconditions:**

- The creator is authenticated.
- The selected work belongs to the creator.
- The backend permits installment creation and publication.

**Main flow:**

1. The creator accesses Creator Studio.
2. The creator selects an owned work.
3. The creator initiates installment creation.
4. The creator provides the required installment metadata.
5. The application submits the creation request.
6. The backend creates a draft installment.
7. The creator accesses the installment editor.
8. The creator uploads page images.
9. The creator reviews the uploaded pages.
10. The creator optionally reorders or removes draft pages.
11. The creator previews the installment.
12. The creator requests publication.
13. The application presents a publication confirmation.
14. The creator confirms the publication.
15. The backend validates and publishes the installment.
16. The application displays the updated publication state.

**Alternative flows:**

- Installment metadata is invalid.
- Draft installment creation fails.
- An uploaded page is invalid.
- One or more page uploads fail.
- The creator retries an eligible failed upload.
- Page reordering fails.
- Preview content is unavailable.
- The installment does not satisfy publication requirements.
- The backend rejects the publication request.
- The creator cancels publication confirmation.
- The session expires.

**Expected outcome:**

An eligible draft installment is successfully published.

The installment becomes publicly accessible when permitted
by backend visibility and moderation rules.

Published content is subject to backend-defined modification
restrictions.

Draft previews must not record personal reading progress.

**Related requirements:**

- RF-041 to RF-052.
- RF-040.
- RF-063 to RF-069.

### 5.8. J-08 — Continue Editing a Draft Installment

**Primary actor:** Creator.

**Objective:** Resume the preparation of an existing unpublished
installment.

**Preconditions:**

- The creator is authenticated.
- The selected installment belongs to an owned work.
- The installment remains in an editable draft state.

**Main flow:**

1. The creator accesses Creator Studio.
2. The creator selects an owned work.
3. The application displays its installments.
4. The creator selects an existing draft installment.
5. The application retrieves the current installment metadata
   and page information.
6. The creator optionally updates draft metadata.
7. The creator optionally uploads additional pages.
8. The creator optionally reorders or removes existing pages.
9. The creator previews the current draft.
10. The creator leaves the installment unpublished or proceeds
    to the publication journey.

**Alternative flows:**

- The selected draft no longer exists.
- The installment has already been published.
- The creator is no longer authorized to access the resource.
- An editing or upload operation fails.
- The session expires.

**Expected outcome:**

The creator can continue preparing a previously created draft
without recreating the installment.

Successful changes are persisted through the backend.

Draft content remains private until publication is authorized
and completed.

**Related requirements:**

- RF-042 to RF-048.
- RF-050.
- RF-052.
- RF-063 to RF-069.

### 5.9. J-09 — Manage Owned Works

**Primary actor:** Creator.

**Objective:** Maintain existing works and their associated
installments.

**Preconditions:**

- The creator is authenticated.

**Main flow:**

1. The creator accesses Creator Studio.
2. The application displays the creator's owned works.
3. The creator selects a work.
4. The application displays its metadata, visibility state,
   and installments.
5. The creator optionally edits work metadata.
6. The creator optionally uploads, replaces, or removes
   the cover image.
7. The creator optionally accesses an installment.
8. The creator optionally manages or deletes an eligible
   draft installment.
9. The application refreshes the affected resource state
   following successful mutations.

**Conditional work deletion flow:**

1. The creator selects an owned work without installments.
2. The creator requests work deletion.
3. The application presents a destructive action confirmation.
4. The creator confirms deletion.
5. The backend validates ownership and the absence of installments.
6. The backend deletes the work.
7. The application returns to the list of owned works.

**Alternative flows:**

- The creator has no owned works.
- The selected work is unavailable.
- Updated metadata is invalid.
- A cover image operation fails.
- The requested modification is not permitted.
- The work contains installments and cannot be deleted.
- The creator cancels a destructive action.
- The backend rejects the operation.
- The session expires.

**Expected outcome:**

The creator can maintain owned content while respecting
ownership, publication, and deletion rules.

Deleting a work must not implicitly delete its installments.

**Related requirements:**

- RF-032 to RF-040.
- RF-042 to RF-044.
- RF-050.
- RF-052.
- RF-070.
- RF-063 to RF-069.

### 5.10. J-10 — Review and Resolve a Report

**Primary actor:** Administrator.

**Objective:** Review a submitted work report and perform an
appropriate moderation decision.

**Preconditions:**

- The administrator is authenticated.
- The backend grants administrative moderation authorization.
- The selected report is eligible for the requested operation.

**Main flow:**

1. The administrator accesses the moderation interface.
2. The application retrieves the available reports.
3. The administrator selects a report.
4. The application displays the relevant report details.
5. The administrator initiates the review when applicable.
6. The backend updates the report review state.
7. The administrator evaluates the available report information.
8. The administrator selects an appropriate resolution.
9. The application requests confirmation when the resolution
   restricts the reported work.
10. The administrator submits the resolution.
11. The backend validates and applies the moderation decision.
12. The application displays the updated report and moderation
    state.

**Supported resolution outcomes:**

- Resolve the report without restricting the work.
- Resolve the report by restricting the work.

**Alternative flows:**

- The user lacks administrative authorization.
- No reports are available.
- The selected report is no longer eligible for review.
- The requested state transition is invalid.
- The administrator cancels confirmation.
- The backend rejects the moderation action.
- The session expires.

**Expected outcome:**

The selected report is resolved according to backend-defined
moderation rules.

When a work is restricted, its public availability must reflect
the resulting backend moderation state.

**Related requirements:**

- RF-055 to RF-059.
- RF-061.
- RF-062.
- RF-063 to RF-069.

### 5.11. J-11 — Restore a Restricted Work

**Primary actor:** Administrator.

**Objective:** Restore a restricted work when permitted by
backend moderation rules.

**Preconditions:**

- The administrator is authenticated.
- The backend grants administrative moderation authorization.
- The selected report and restricted work are eligible for
  restoration.

**Main flow:**

1. The administrator accesses the moderation interface.
2. The administrator identifies the relevant resolved report.
3. The application displays the associated moderation state.
4. The administrator requests restoration.
5. The application presents a confirmation.
6. The administrator confirms the operation.
7. The backend validates and applies the restoration.
8. The application refreshes the relevant report and work state.
9. Public visibility follows the resulting backend state.

**Alternative flows:**

- The user lacks administrative authorization.
- The associated report is unavailable.
- The work is not eligible for restoration.
- The relevant moderation state has changed.
- The administrator cancels confirmation.
- The backend rejects restoration.
- The session expires.

**Expected outcome:**

The work is restored according to backend moderation rules.

Restoration does not independently guarantee public visibility
if other publication requirements are not satisfied.

The restoration workflow remains associated with the relevant
moderation report.

A separate general-purpose administrative work management
interface is not required.

**Related requirements:**

- RF-055.
- RF-056.
- RF-060 to RF-062.
- RF-063 to RF-065.
- RF-068.
- RF-069.

## 6. Cross-Cutting Interaction Flows

### 6.1. Authentication Required

When an unauthenticated user requests protected functionality:

1. Explain that authentication is required.
2. Present or navigate to the authentication interface.
3. Preserve the intended activity when appropriate.
4. Restore navigation context after successful authentication.

Authentication must not be required for public discovery
or public reading.

Returning to an intended activity must not automatically
execute a previously requested destructive operation.

### 6.2. Expired Session

When the backend indicates that authentication is no longer valid:

1. Update the frontend session state.
2. Explain that authentication is required again.
3. Prevent unauthorized protected operations.
4. Preserve public navigation when possible.
5. Allow the user to authenticate again.

An expired session must not unnecessarily prevent access
to publicly available content.

### 6.3. Unauthorized Access

When an authenticated user lacks the required authorization:

- Do not expose protected data.
- Display appropriate access-denied feedback.
- Provide navigation to an accessible destination.
- Do not treat authorization failures as authentication failures
  without evaluating the backend response.

Backend authorization remains authoritative.

### 6.4. Empty States

The application must provide contextual empty states when:

- No discovery results match the selected criteria.
- The personal library contains no works.
- The creator owns no works.
- A work contains no installments.
- A draft contains no pages.
- No moderation reports are available.

Empty states should explain the current situation and provide
a relevant next action when applicable.

### 6.5. Unavailable Content

When a requested work, installment, or page is unavailable:

- Display a contextual message.
- Avoid exposing restricted or unpublished content.
- Preserve navigation to accessible resources when possible.
- Provide a retry action when the failure is recoverable.
- Avoid presenting unavailable content as successfully loaded.

### 6.6. Network and Backend Failures

When a request fails:

- Communicate the failure clearly.
- Preserve valid user input where possible.
- Allow appropriate retry operations.
- Avoid uncontrolled duplicate mutations.
- Refresh authoritative resource state when necessary.

A failed mutation must not be presented as successful.

### 6.7. Image Upload Failures

When a cover or page image upload fails:

- Identify the affected upload.
- Communicate the failure.
- Preserve successfully uploaded content.
- Allow eligible failed uploads to be retried.
- Avoid silently duplicating uploaded resources.
- Synchronize displayed content with backend state.

### 6.8. Destructive Actions

Destructive actions require explicit user confirmation.

Examples include:

- Deleting an eligible work.
- Deleting a draft installment.
- Removing a draft page.
- Removing a work cover.
- Restricting a work through moderation.

Confirmation must identify the affected resource and
communicate the relevant consequences.

Cancellation must not execute the requested mutation.

Publication and restoration also require explicit confirmation
within their respective workflows.

### 6.9. End of Available Reading Content

When the reader reaches the end of an installment:

- Indicate the end of the available content.
- Provide navigation to the next published installment
  when available.
- Avoid presenting unavailable navigation actions as active.
- Provide an appropriate return path to the work details.

The absence of another published installment is not an error.

## 7. Journey Relationships

### 7.1. Public Discovery and Authentication

J-01 may lead to J-02 when a visitor requests a protected
functionality.

After authentication, the user may continue to:

- J-03 — Manage a work in the personal library.
- J-04 — Read and resume reading.
- J-05 — Report a work.
- J-06 — Create a work.

### 7.2. Personal Reading

J-03 and J-04 are independent but complementary journeys.

Library membership must not be required to initiate or
persist reading progress.

### 7.3. Content Creation

J-06 establishes the work required for subsequent creator
journeys.

J-07 and J-08 represent different entry points into the
installment preparation and publication workflow.

J-09 provides ongoing access to owned works and installments.

### 7.4. Moderation

J-05 creates reports that may subsequently be processed
through J-10.

J-10 may result in a restricted work.

J-11 provides the restoration workflow when the backend
permits restoration.

## 8. Journey Traceability

The following matrix identifies the primary functional
requirement groups associated with each journey.

Cross-cutting requirements apply where relevant.

| Journey | Primary Functional Requirements                            |
| ------- | ---------------------------------------------------------- |
| J-01    | RF-007 to RF-022                                           |
| J-02    | RF-001 to RF-006                                           |
| J-03    | RF-023 to RF-026                                           |
| J-04    | RF-015 to RF-022; RF-027 to RF-030                         |
| J-05    | RF-053 to RF-054                                           |
| J-06    | RF-031 to RF-040                                           |
| J-07    | RF-041 to RF-052                                           |
| J-08    | RF-042 to RF-048; RF-050; RF-052                           |
| J-09    | RF-032 to RF-040; RF-042 to RF-044; RF-050; RF-052; RF-070 |
| J-10    | RF-055 to RF-059; RF-061; RF-062                           |
| J-11    | RF-055; RF-056; RF-060 to RF-062                           |

RF-063 to RF-069 represent cross-cutting interface requirements
that apply according to each journey's interaction context.

Authentication and authorization requirements also apply
to all protected journeys.

## 9. Journey Design Principles

All journeys must follow these principles:

- Prioritize the user's primary objective.
- Minimize unnecessary navigation and interaction steps.
- Avoid mandatory authentication for public content.
- Preserve navigation continuity when appropriate.
- Respect backend authentication and authorization.
- Keep reader and creator capabilities within the same account.
- Maintain consistent loading, success, error, and empty states.
- Provide clear confirmation for consequential operations.
- Preserve accessibility and responsive behavior.
- Avoid introducing functionality outside the approved MVP scope.

## 10. Implementation and Validation

This document describes intended user behavior rather than
completed functionality.

Each journey will be implemented incrementally according
to the frontend MVP roadmap.

Journey implementation must remain consistent with:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [API Integration](./API_INTEGRATION.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

User journeys provide a reference for component testing
and future end-to-end testing.

Changes to approved journeys must be reviewed when they
affect functional requirements, screen responsibilities,
backend contracts, or MVP scope.
