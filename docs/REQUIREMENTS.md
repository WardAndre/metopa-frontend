# Frontend MVP Requirements

## 1. Purpose

This document defines the functional requirements, non-functional
requirements, scope boundaries, and acceptance criteria for the
Metopa frontend Minimum Viable Product (MVP).

Metopa is a platform for publishing, discovering, and reading comics,
manga, webtoons, graphic novels, and other forms of visual storytelling.

The frontend MVP prioritizes simplicity, usability, accessibility,
maintainability, and reliable integration with the existing backend.

## 2. Backend Baseline

The frontend MVP is designed to integrate with the completed Metopa
backend MVP.

- Repository: https://github.com/WardAndre/metopa
- Reference tag: `backend-mvp-v0.1.0`
- Reference commit: `4bfc47e`

The backend remains the authoritative source for business rules,
authentication, authorization, publication state, moderation decisions,
and data persistence.

The frontend must not bypass or independently redefine backend
business rules.

## 3. User Profiles

The frontend supports four user profiles:

| Profile       | Description                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------- |
| Visitor       | An unauthenticated user who discovers and reads publicly available works.                   |
| Reader        | An authenticated user who can maintain a library, track reading progress, and report works. |
| Creator       | An authenticated user who creates, manages, and publishes visual storytelling works.        |
| Administrator | An authorized user responsible for reviewing reports and performing moderation actions.     |

Reader and creator capabilities belong to the same user account.

Users are not required to select a separate reader or creator role
during registration.

Administrative capabilities depend on backend authorization.

## 4. Functional Requirements

The MVP contains 70 functional requirements organized by capability.

### 4.1. Authentication and Account Access

| ID     | Requirement                                                                              |
| ------ | ---------------------------------------------------------------------------------------- |
| RF-001 | Allow visitors to create a user account.                                                 |
| RF-002 | Allow registered users to authenticate using their username and password.                |
| RF-003 | Allow authenticated users to log out.                                                    |
| RF-004 | Retrieve and display the current authenticated user identity when applicable.            |
| RF-005 | Restrict access to functionalities that require authentication.                          |
| RF-006 | Handle invalid credentials, authentication failures, and expired sessions appropriately. |

Public discovery and reading must remain accessible without
authentication.

### 4.2. Public Work Discovery

| ID     | Requirement                                                                  |
| ------ | ---------------------------------------------------------------------------- |
| RF-007 | Allow visitors and authenticated users to discover publicly available works. |
| RF-008 | Allow users to search publicly available works by title.                     |
| RF-009 | Allow users to filter publicly available works by genre.                     |
| RF-010 | Allow title search and genre filtering to be combined.                       |
| RF-011 | Provide pagination for public work discovery results.                        |
| RF-012 | Display relevant work information in discovery results.                      |
| RF-013 | Allow users to access the public details of a selected work.                 |
| RF-014 | Display the publicly available published installments of a selected work.    |

Search, filtering, pagination, and public visibility must respect
the behavior provided by the backend.

### 4.3. Reading Experience

| ID     | Requirement                                                                           |
| ------ | ------------------------------------------------------------------------------------- |
| RF-015 | Allow users to read publicly available published installments without authentication. |
| RF-016 | Display installment pages in their configured order.                                  |
| RF-017 | Provide navigation between installment pages.                                         |
| RF-018 | Respect the reading direction configured for the work.                                |
| RF-019 | Support the presentation mode configured for the work.                                |
| RF-020 | Allow navigation between adjacent published installments when available.              |
| RF-021 | Provide an indication of the current reading position.                                |
| RF-022 | Handle unavailable installments, pages, and reading content appropriately.            |

The reading interface must prioritize the visual content of the work.

Reading direction and presentation mode must be derived from the
work configuration rather than assumed by the frontend.

### 4.4. Personal Library

| ID     | Requirement                                                                          |
| ------ | ------------------------------------------------------------------------------------ |
| RF-023 | Allow authenticated users to add publicly available works to their personal library. |
| RF-024 | Allow authenticated users to remove works from their personal library.               |
| RF-025 | Allow authenticated users to view their personal library.                            |
| RF-026 | Indicate whether a work belongs to the authenticated user's personal library.        |

Library membership must remain independent of reading progress.

Adding a work to the library must not be required to read it or
record reading progress.

### 4.5. Reading Progress

| ID     | Requirement                                                               |
| ------ | ------------------------------------------------------------------------- |
| RF-027 | Automatically record reading progress for authenticated users.            |
| RF-028 | Update existing reading progress as the user advances through a work.     |
| RF-029 | Retrieve previously recorded reading progress.                            |
| RF-030 | Allow authenticated users to resume reading from their recorded position. |

Reading progress must be persisted through the backend.

Unauthenticated users must remain able to read public content,
but authenticated reading progress persistence is not available
to them.

Creator previews must not update personal reading progress.

### 4.6. Creator Studio and Work Management

| ID     | Requirement                                                                   |
| ------ | ----------------------------------------------------------------------------- |
| RF-031 | Allow authenticated users to create works.                                    |
| RF-032 | Allow creators to list and access their own works.                            |
| RF-033 | Allow creators to edit the metadata of their own works.                       |
| RF-034 | Allow creators to select the supported work type.                             |
| RF-035 | Allow creators to configure the reading direction of a work.                  |
| RF-036 | Allow creators to configure the presentation mode of a work.                  |
| RF-037 | Allow creators to assign multiple supported genres to a work.                 |
| RF-038 | Allow creators to upload, replace, and remove work cover images.              |
| RF-039 | Allow creators to access their own unpublished works.                         |
| RF-040 | Display the publication and visibility state of works managed by the creator. |

Work creation and management must follow the metadata constraints,
ownership rules, and supported values defined by the backend.

### 4.7. Installment and Publication Management

| ID     | Requirement                                                                              |
| ------ | ---------------------------------------------------------------------------------------- |
| RF-041 | Allow creators to create installments for their own works.                               |
| RF-042 | Allow creators to list installments belonging to their own works.                        |
| RF-043 | Allow creators to edit draft installment metadata.                                       |
| RF-044 | Allow creators to delete draft installments.                                             |
| RF-045 | Allow creators to upload page images to draft installments.                              |
| RF-046 | Allow creators to preview draft installments and their pages.                            |
| RF-047 | Allow creators to reorder draft installment pages.                                       |
| RF-048 | Allow creators to remove pages from draft installments.                                  |
| RF-049 | Allow creators to publish eligible draft installments.                                   |
| RF-050 | Display the current publication state of an installment.                                 |
| RF-051 | Require explicit confirmation before publishing an installment.                          |
| RF-052 | Restrict modifications to published installments according to backend publication rules. |

Publication must respect the validation and state transitions
enforced by the backend.

Draft previews must remain restricted to authorized creators
and must not be exposed as public reading content.

### 4.8. Reporting and Moderation

| ID     | Requirement                                                                                                |
| ------ | ---------------------------------------------------------------------------------------------------------- |
| RF-053 | Allow authenticated users to report publicly available works.                                              |
| RF-054 | Allow users to provide the report information required by the backend.                                     |
| RF-055 | Allow authorized administrators to list submitted reports.                                                 |
| RF-056 | Allow authorized administrators to inspect report details.                                                 |
| RF-057 | Allow authorized administrators to initiate the review of a report.                                        |
| RF-058 | Allow authorized administrators to resolve reports without restricting the reported work when appropriate. |
| RF-059 | Allow authorized administrators to resolve reports by restricting the reported work when appropriate.      |
| RF-060 | Allow authorized administrators to restore restricted works according to backend rules.                    |
| RF-061 | Display relevant report and moderation states to administrators.                                           |
| RF-062 | Restrict administrative moderation functionalities to authorized users.                                    |

Reporting is supported at the work level only.

The MVP does not introduce installment-level or page-level reporting.

Moderation actions must follow backend-defined state transitions.

Administrative report details may be presented contextually within
the moderation interface.

A separate general-purpose administrative work management screen
is outside the frontend MVP scope.

### 4.9. Cross-Cutting Interface Requirements

| ID     | Requirement                                                                        |
| ------ | ---------------------------------------------------------------------------------- |
| RF-063 | Display appropriate loading states during asynchronous operations.                 |
| RF-064 | Provide clear feedback when user operations succeed.                               |
| RF-065 | Provide meaningful feedback when user operations fail.                             |
| RF-066 | Display appropriate empty states when no content is available.                     |
| RF-067 | Provide form validation and communicate invalid input to users.                    |
| RF-068 | Require confirmation before destructive operations.                                |
| RF-069 | Handle unavailable content and allow appropriate retry operations when applicable. |

Feedback must be contextual, understandable, and consistent
throughout the application.

The frontend must not expose internal exception details,
stack traces, or sensitive implementation information to users.

### 4.10. Work Deletion

| ID     | Requirement                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------- |
| RF-070 | Allow creators to delete their own works when no installments exist, after explicit confirmation. |

Work deletion remains subject to backend ownership and business
rule validation.

The existence of installments must prevent work deletion,
according to the backend contract.

## 5. Non-Functional Requirements

### 5.1. Usability

- Provide clear and consistent navigation.
- Minimize unnecessary steps in common user journeys.
- Use understandable labels and contextual feedback.
- Preserve a content-focused reading experience.
- Avoid unnecessary interface complexity.

### 5.2. Responsiveness

- Adopt a mobile-first approach.
- Support desktop, tablet, and mobile viewport sizes.
- Adapt reading and creator interfaces to available screen space.
- Avoid unintended horizontal scrolling outside content that
  explicitly requires it.

### 5.3. Accessibility

- Target WCAG 2.2 Level AA.
- Prefer semantic HTML elements.
- Support keyboard navigation.
- Provide visible keyboard focus indicators.
- Maintain sufficient interface contrast.
- Provide accessible names for interactive elements.
- Associate form labels with their corresponding controls.
- Communicate loading, validation, and error states accessibly.

Accessibility conformance must be evaluated during implementation.

The existence of this requirement does not represent a claim
that the application is already WCAG compliant.

### 5.4. Performance

- Minimize unnecessary production dependencies.
- Avoid unnecessary network requests.
- Use backend-supported pagination for discovery.
- Load visual content progressively when appropriate.
- Avoid blocking the reading experience while retrieving
  unrelated information.
- Monitor production build size as the application evolves.

Performance optimizations must be justified by observed needs.

### 5.5. Security

- Rely on backend authentication and authorization.
- Preserve the backend session-based authentication model.
- Respect backend CSRF protection requirements.
- Avoid storing authentication credentials or session identifiers
  in browser storage.
- Avoid exposing secrets through frontend environment variables.
- Treat backend responses as authoritative for protected operations.
- Display safe and appropriate error messages.

Frontend route protection is a usability mechanism and must not
be treated as an authorization boundary.

### 5.6. Reliability

- Handle network failures and unavailable backend resources.
- Provide consistent loading, success, error, and empty states.
- Avoid uncontrolled duplicate mutation requests.
- Preserve consistency between displayed information and
  backend state.
- Recover appropriately from expired authentication sessions.

### 5.7. Maintainability

- Follow a simplified feature-based architecture.
- Maintain clear separation of responsibilities.
- Prioritize high cohesion and low coupling.
- Avoid premature abstractions.
- Prefer reusable components when reuse is justified.
- Use TypeScript for static type safety.
- Maintain consistent formatting and static analysis conventions.

### 5.8. Testability

- Support automated unit and component testing.
- Keep business-independent frontend logic testable.
- Test observable user behavior rather than implementation details.
- Introduce end-to-end testing incrementally.
- Monitor code coverage without treating coverage as an
  isolated quality objective.
- Validate formatting, linting, types, tests, and production builds.

### 5.9. Compatibility

- Support modern browsers.
- Maintain a responsive web application rather than separate
  desktop and mobile applications.
- Validate browser-specific behavior during implementation.
- Avoid unnecessary platform-specific dependencies.

### 5.10. Localization

- Use Brazilian Portuguese (`pt-BR`) for the MVP user interface.
- Use English for source code, technical documentation,
  route identifiers, commit messages, and pull request descriptions.

A complete internationalization infrastructure is outside
the initial MVP scope.

## 6. Scope Boundaries

### 6.1. Included in the MVP

- Account registration and authentication.
- Public work discovery.
- Title search and genre filtering.
- Paginated discovery results.
- Public work details.
- Public reading experience.
- Personal library.
- Authenticated reading progress and reading resumption.
- Creator Studio.
- Work creation and management.
- Cover image management.
- Draft installment management.
- Page upload and organization.
- Draft installment preview.
- Installment publication.
- Work deletion when no installments exist.
- Work-level reporting.
- Basic administrative moderation.
- Responsive and accessible interface foundations.
- Automated testing and continuous integration foundations.

### 6.2. Excluded from the MVP

The following capabilities are intentionally deferred:

- Comments and reviews.
- Likes and reactions.
- Social feeds.
- Following creators or other users.
- Personalized recommendations.
- Rankings and popularity charts.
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
- External search engines such as Elasticsearch.
- Frontend interfaces for storage reconciliation.

Password recovery must be reconsidered before a public
production launch.

Storage reconciliation remains a backend operational
responsibility.

Excluded functionality must not be introduced implicitly
through unrelated implementation branches.

## 7. General Acceptance Criteria

A frontend requirement is considered implemented when:

1. Its expected user behavior is available.
2. The implementation respects backend business rules.
3. Applicable authentication and authorization constraints
   are respected.
4. Loading, error, success, and empty states are handled
   where applicable.
5. The interface behaves appropriately across supported
   viewport sizes.
6. Applicable accessibility requirements are considered.
7. Relevant automated tests are implemented and passing.
8. Formatting, linting, and TypeScript validation pass.
9. The production build succeeds.
10. Relevant technical documentation is updated.
11. The changes are reviewed through the pull request workflow.
12. Required continuous integration checks pass once configured.

Requirements must be implemented incrementally according
to the frontend MVP roadmap.

## 8. Requirements Summary

| Capability                             | Requirement Range    |  Total |
| -------------------------------------- | -------------------- | -----: |
| Authentication and account access      | RF-001 to RF-006     |      6 |
| Public work discovery                  | RF-007 to RF-014     |      8 |
| Reading experience                     | RF-015 to RF-022     |      8 |
| Personal library                       | RF-023 to RF-026     |      4 |
| Reading progress                       | RF-027 to RF-030     |      4 |
| Creator Studio and work management     | RF-031 to RF-040     |     10 |
| Installment and publication management | RF-041 to RF-052     |     12 |
| Reporting and moderation               | RF-053 to RF-062     |     10 |
| Cross-cutting interface requirements   | RF-063 to RF-069     |      7 |
| Work deletion                          | RF-070               |      1 |
| **Total**                              | **RF-001 to RF-070** | **70** |

## 9. Requirements Management

This document establishes the planned frontend MVP scope.

The presence of a requirement in this document does not
indicate that the corresponding functionality has already
been implemented.

Implementation progress is tracked through the frontend
roadmap, development branches, pull requests, and automated
validation.

Changes to the approved MVP scope must be documented and
reviewed explicitly.

When backend integration reveals a limitation or contract
difference, the requirement and integration strategy must
be reviewed before introducing incompatible behavior.
