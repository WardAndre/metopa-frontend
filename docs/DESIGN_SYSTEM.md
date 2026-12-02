# Frontend Design System

## 1. Purpose

This document defines the visual identity, interface principles,
design tokens, styling conventions, accessibility requirements,
and component design strategy for the Metopa frontend MVP.

The design system prioritizes simplicity, readability,
consistency, accessibility, and visual storytelling content.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

## 2. Design Philosophy

Metopa adopts a minimal editorial design approach.

The interface should provide a neutral and consistent
environment for discovering, reading, creating, and
managing visual storytelling content.

The artwork published by creators should remain the
primary visual focus of the application.

The design system must support different forms of
visual storytelling without favoring a specific
artistic tradition or publication format.

Supported content may include:

- Comics.
- Manga.
- Webtoons.
- Graphic novels.
- Other forms of visual storytelling.

The visual identity should remain appropriate across
these different content categories.

### 2.1. Design Principles

The following principles guide interface design:

- Content first.
- Editorial minimalism.
- Clear visual hierarchy.
- Consistent interaction patterns.
- Neutral visual foundations.
- Restrained use of color.
- Responsive behavior.
- Accessible interaction.
- Predictable navigation.
- Incremental component development.

Visual complexity must be justified by user needs.

Decorative elements should not interfere with
content discovery, reading, or management.

### 2.2. Content-First Experience

Published artwork should receive greater visual
prominence than decorative interface elements.

The application should avoid:

- Excessive gradients.
- Unnecessary animations.
- Large decorative banners.
- Excessive shadows.
- Visually competing backgrounds.
- Unnecessary interface ornamentation.
- Overly complex navigation structures.

Interface elements should support content
rather than compete with it.

## 3. Brand Identity

### 3.1. Brand Name

The application is named Metopa.

The product name should remain consistent
throughout user-facing interfaces and
technical documentation.

### 3.2. Wordmark

The initial brand direction prioritizes
a simple typographic wordmark.

A lowercase presentation of the wordmark
may be explored as part of the visual
foundation milestone.

The wordmark should remain:

- Legible.
- Recognizable.
- Minimal.
- Adaptable to light and dark themes.
- Suitable for different viewport sizes.

The final type treatment is not yet established.

### 3.3. Brand Symbol

A simple geometric symbol may be introduced
if it complements the typographic identity.

Potential applications include:

- Application favicon.
- Compact navigation identity.
- Future application icons.
- Other appropriate brand representations.

A dedicated symbol is not required before
the corresponding visual identity is established.

### 3.4. Brand Neutrality

The visual identity should not exclusively
represent manga, Western comics, webtoons,
or any other specific storytelling category.

The platform identity must remain sufficiently
neutral to accommodate different artistic styles.

## 4. Visual Foundations

### 4.1. Color Strategy

The application uses a predominantly neutral
color palette with a restrained accent color.

Neutral colors provide:

- Interface backgrounds.
- Content surfaces.
- Text hierarchy.
- Borders and separators.
- Secondary interface elements.

Accent colors provide emphasis for:

- Primary actions.
- Interactive links.
- Selected navigation elements.
- Active controls.
- Relevant focus indicators.

Semantic colors communicate operation states
when appropriate.

Color must not be the only mechanism used
to communicate meaning.

### 4.2. Initial Light Theme Palette

The following values establish a proposed
starting palette for the light theme.

| Token                    | Value     | Responsibility                  |
| ------------------------ | --------- | ------------------------------- |
| `--color-background`     | `#FAFAFA` | Main application background.    |
| `--color-surface`        | `#FFFFFF` | Content and component surfaces. |
| `--color-text-primary`   | `#18181B` | Primary text.                   |
| `--color-text-secondary` | `#52525B` | Secondary text.                 |
| `--color-border`         | `#E4E4E7` | Borders and separators.         |
| `--color-accent`         | `#3659A2` | Interactive emphasis.           |

### 4.3. Initial Dark Theme Palette

The following values establish a proposed
starting palette for the dark theme.

| Token                    | Value     | Responsibility                  |
| ------------------------ | --------- | ------------------------------- |
| `--color-background`     | `#18181B` | Main application background.    |
| `--color-surface`        | `#27272A` | Content and component surfaces. |
| `--color-text-primary`   | `#FAFAFA` | Primary text.                   |
| `--color-text-secondary` | `#A1A1AA` | Secondary text.                 |
| `--color-border`         | `#3F3F46` | Borders and separators.         |
| `--color-accent`         | `#A9BFFF` | Interactive emphasis.           |

These values are initial design references.

They do not represent a finalized or fully
accessibility-validated color system.

Color combinations must be evaluated during
implementation, including text, interactive
controls, focus indicators, and semantic states.

### 4.4. Semantic Colors

Additional semantic colors may be introduced
for the following responsibilities:

| Semantic Role | Responsibility                               |
| ------------- | -------------------------------------------- |
| Success       | Successful operations and positive feedback. |
| Error         | Failed operations and invalid input.         |
| Warning       | Potentially consequential situations.        |
| Information   | Contextual guidance and neutral feedback.    |
| Destructive   | Actions that remove or restrict resources.   |

Semantic colors must remain distinguishable
in both light and dark themes.

Messages and status indicators must provide
textual or other accessible information in
addition to color.

Exact semantic color values will be established
when the corresponding components are implemented.

## 5. Typography

### 5.1. Font Strategy

The initial frontend uses a system font stack.

Proposed font stack:

```css
font-family:
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  'Segoe UI',
  sans-serif;
```

This approach provides:

- Native platform typography.
- Reduced external resource requirements.
- No mandatory font download.
- Straightforward implementation.
- Consistent use of familiar system fonts.

The initial MVP does not require external
font services or custom downloadable fonts.

A dedicated brand typeface may be considered
in the future if justified by the visual identity.

### 5.2. Typography Scale

The initial typography scale uses a small
set of recurring text sizes.

| Token             | Reference Size | Responsibility                        |
| ----------------- | -------------- | ------------------------------------- |
| `--font-size-xs`  | 12px           | Supplementary metadata.               |
| `--font-size-sm`  | 14px           | Secondary text and supporting labels. |
| `--font-size-md`  | 16px           | Default body text and controls.       |
| `--font-size-lg`  | 20px           | Section headings.                     |
| `--font-size-xl`  | 24px           | Page and prominent section headings.  |
| `--font-size-2xl` | 32px           | Primary headings when appropriate.    |

These sizes are reference values.

Relative CSS units should be preferred for
text sizing to respect browser and user
font preferences.

Typography must remain readable across
supported viewport sizes.

### 5.3. Font Weights

The initial typography system prioritizes
a limited set of font weights.

| Weight | Responsibility                    |
| ------ | --------------------------------- |
| 400    | Regular body text.                |
| 500    | Labels and moderate emphasis.     |
| 600    | Headings and prominent actions.   |
| 700    | Strong emphasis when appropriate. |

Excessive variation in font weights should
be avoided.

### 5.4. Text Hierarchy

Typography should establish hierarchy through:

- Font size.
- Font weight.
- Spacing.
- Semantic document structure.
- Appropriate text color.

Visual heading styles must not replace
semantic heading elements.

Heading levels should reflect the logical
structure of the page.

### 5.5. Readability

Body text should use comfortable line spacing.

A line height of approximately `1.5` provides
an initial reference for ordinary text.

Long descriptions should remain readable
without unnecessarily wide text columns.

User-generated titles and descriptions must
support wrapping and varying content lengths.

Text should not be unnecessarily truncated
when it contains essential information.

## 6. Spacing System

The initial spacing system follows a
four-pixel reference grid.

Shared spacing values should be represented
through CSS Custom Properties.

| Token       | Value     | Reference Size |
| ----------- | --------- | -------------- |
| `--space-1` | `0.25rem` | 4px            |
| `--space-2` | `0.5rem`  | 8px            |
| `--space-3` | `0.75rem` | 12px           |
| `--space-4` | `1rem`    | 16px           |
| `--space-6` | `1.5rem`  | 24px           |
| `--space-8` | `2rem`    | 32px           |

Pixel equivalents assume a 16px root font size.

Spacing should communicate relationships
between interface elements.

Related elements should generally be positioned
closer together than unrelated sections.

Components should use the shared spacing
scale when appropriate.

Additional spacing values may be introduced
when justified by actual layout requirements.

## 7. Borders, Radii, and Surfaces

### 7.1. Borders

Borders should provide subtle visual separation
between interface elements.

They may be used for:

- Form controls.
- Content sections.
- Cards.
- Dialogs.
- Navigation separators.
- Management interfaces.

Borders should remain visually restrained.

Interactive controls must remain identifiable
without relying exclusively on subtle borders.

### 7.2. Border Radii

The initial design uses modest corner rounding.

| Token         | Value | Responsibility                         |
| ------------- | ----- | -------------------------------------- |
| `--radius-sm` | `4px` | Small controls and interface elements. |
| `--radius-md` | `8px` | Cards, dialogs, and larger surfaces.   |

Fully rounded elements should only be used
when justified by the component's purpose.

Published artwork must not be unnecessarily
cropped or altered through decorative styling.

### 7.3. Shadows

Shadows are not a primary visual mechanism
in the initial design system.

Subtle shadows may be introduced for
interfaces that require visual elevation,
such as floating panels or dialogs.

Excessive elevation effects should be avoided.

### 7.4. Surfaces

The application should distinguish content
and component surfaces without introducing
unnecessary visual containers.

Not every interface section requires
a card, border, or separate background.

Whitespace and typography should remain
important mechanisms for visual organization.

## 8. Design Token Architecture

Shared design values are represented through
CSS Custom Properties.

Design tokens should describe semantic
responsibilities rather than individual
component implementations.

For example:

- `--color-background`
- `--color-surface`
- `--color-text-primary`
- `--color-text-secondary`
- `--color-border`
- `--color-accent`
- `--space-4`
- `--radius-md`
- `--font-size-md`

Components should consume shared tokens
instead of repeatedly declaring equivalent
literal values.

### 8.1. Illustrative Token Structure

The following example demonstrates the
proposed token organization.

```css
:root {
  --color-background: #fafafa;
  --color-surface: #ffffff;
  --color-text-primary: #18181b;
  --color-text-secondary: #52525b;
  --color-border: #e4e4e7;
  --color-accent: #3659a2;

  --font-family-base: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;
  --font-size-2xl: 2rem;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;

  --radius-sm: 4px;
  --radius-md: 8px;

  color-scheme: light;
}

:root[data-theme='dark'] {
  --color-background: #18181b;
  --color-surface: #27272a;
  --color-text-primary: #fafafa;
  --color-text-secondary: #a1a1aa;
  --color-border: #3f3f46;
  --color-accent: #a9bfff;

  color-scheme: dark;
}
```

This example is illustrative.

Additional tokens for interactive states,
semantic feedback, focus indicators, and
component-specific requirements will be
introduced during implementation.

The example does not constitute a complete
theme management implementation.

### 8.2. Token Responsibilities

Design tokens should represent:

- Colors.
- Typography.
- Spacing.
- Borders.
- Border radii.
- Interactive states.
- Theme-specific values.
- Additional shared visual properties
  when justified.

Avoid introducing tokens that have no
current or reasonably established use.

### 8.3. Component-Specific Values

Not every CSS property requires a global token.

Component-specific dimensions and layout
values may remain within their corresponding
CSS Modules.

Shared tokens should represent recurring
design decisions rather than every
individual CSS declaration.

## 9. Theme Management

The application supports light and dark themes.

Theme management remains a shared application
presentation responsibility.

### 9.1. Theme Preferences

The planned theme preferences are:

- System.
- Light.
- Dark.

The default preference follows the user's
operating system or browser preference.

An explicit user preference overrides
the system preference.

### 9.2. Theme Resolution

The application should distinguish between:

- The user's selected theme preference.
- The effective theme currently applied.

For example, the selected preference may be
system while the effective theme is dark.

When the selected preference is system,
the application should respond appropriately
to changes in system color preference.

### 9.3. Theme Persistence

An explicit theme preference may be
persisted using local storage.

Only non-sensitive presentation preferences
should be stored through this mechanism.

Theme persistence must not include:

- Authentication credentials.
- Session identifiers.
- Private user information.
- Protected backend resources.

Unavailable browser storage must not
prevent the application from rendering.

### 9.4. Theme Initialization

Theme initialization should occur early
enough to minimize unnecessary visual
changes during application startup.

The application should apply a consistent
effective theme to its shared interface.

Native browser controls should remain
compatible with the active color scheme.

### 9.5. Reader Theme

The reader may use a dedicated dark
presentation by default.

Reader-specific presentation may remain
independent of the general application theme.

Artwork must retain its original colors.

The application must not apply:

- Automatic artwork color inversion.
- Unnecessary color filters.
- Automatic image recoloring.
- Theme-dependent transformations that
  alter the published artwork.

## 10. Responsive Design

The application follows a mobile-first
responsive design strategy.

The same web application supports mobile,
tablet, and desktop usage.

### 10.1. Mobile-First Approach

Base component styles should support
smaller viewport sizes.

Larger layouts should be introduced
when additional viewport space permits.

Responsive behavior should adapt
to content requirements rather than
specific device models.

### 10.2. Layout Techniques

Native CSS should provide the primary
responsive layout capabilities.

Recommended techniques include:

- CSS Flexbox.
- CSS Grid.
- Relative dimensions.
- Flexible content containers.
- Responsive media queries.
- Appropriate intrinsic sizing.

### 10.3. Breakpoints

Breakpoints should be established according
to actual layout requirements.

The MVP does not require a large collection
of predefined device-specific breakpoints.

A small number of shared breakpoints may
be introduced when recurring layout
requirements become clear.

### 10.4. Content Width

Text-heavy interfaces should maintain
comfortable reading widths.

Discovery collections may use additional
horizontal space to display more works.

Management interfaces should adapt forms,
lists, and actions to the available space.

The reader should prioritize artwork size
and proportions rather than enforce the
same content width as other application pages.

### 10.5. Touch and Pointer Interaction

Interactive elements must support
appropriate touch and pointer interaction.

Essential actions must not depend
exclusively on hover behavior.

Interactive targets should provide sufficient
usable space for their intended interaction.

Responsive layouts must preserve access
to important actions.

## 11. Application Layouts

The design system supports three primary
application layouts.

### 11.1. Main Layout

The Main Layout is used for:

- Public discovery.
- Public work details.
- Login.
- Registration.
- Personal library.

Visual responsibilities include:

- Consistent application identity.
- Primary navigation.
- Responsive content organization.
- Clear page headings.
- Appropriate content spacing.

Navigation should remain compact and
avoid competing with published artwork.

### 11.2. Reader Layout

The Reader Layout is used for:

- Public reading.
- Authorized creator previews.

Visual responsibilities include:

- Immersive reading presentation.
- Minimal surrounding interface.
- Appropriate reading controls.
- Clear reading position information.
- Contextual navigation.

The reader should not display unrelated
application navigation or decorative
content unnecessarily.

### 11.3. Management Layout

The Management Layout is used for:

- Creator Studio.
- Work management.
- Installment management.
- Administrative moderation.

Visual responsibilities include:

- Clear contextual navigation.
- Readable forms and collections.
- Resource status presentation.
- Accessible management actions.
- Appropriate operation feedback.

Management interfaces may provide greater
information density than public reading
interfaces when justified by their tasks.

Shared layout presentation does not imply
shared access permissions.

## 12. Shared Component Strategy

The frontend uses an incremental
application-owned design system.

An external UI component framework
is not required for the initial MVP.

Shared components should be introduced
when their responsibilities become clear.

### 12.1. Candidate Components

The following components represent
potential shared responsibilities.

| Component          | Responsibility                              |
| ------------------ | ------------------------------------------- |
| Button             | User actions.                               |
| Input              | Text and other input controls.              |
| Textarea           | Multiline text input.                       |
| Select             | Selection from available options.           |
| Checkbox           | Independent or multiple selections.         |
| Dialog             | Contextual modal interactions.              |
| ConfirmationDialog | Confirmation of consequential operations.   |
| LoadingIndicator   | Operation or retrieval feedback.            |
| EmptyState         | Empty collection presentation.              |
| ErrorState         | Recoverable or contextual failure feedback. |
| Pagination         | Navigation between result pages.            |
| Badge              | Concise status information.                 |

This inventory is not a requirement
to implement every component immediately.

Components should be created when
corresponding features require them.

### 12.2. Component Responsibilities

Shared components should:

- Provide clear visual behavior.
- Support semantic HTML.
- Expose meaningful component properties.
- Support appropriate accessibility.
- Remain independent of feature-specific APIs.
- Use shared design tokens where appropriate.
- Include relevant automated tests.

Feature-specific behavior should remain
within the corresponding feature.

### 12.3. Styling Components

Component-specific styling uses CSS Modules.

Example:

```text
Button.tsx
Button.module.css
Button.test.tsx
```

Global styles should remain limited
to shared application responsibilities.

A component should not require unrelated
global CSS selectors to function correctly.

## 13. Buttons and Interactive Controls

### 13.1. Action Hierarchy

Actions should reflect their relative
importance within the current context.

Initial action categories include:

- Primary actions.
- Secondary actions.
- Subtle or text-based actions.
- Destructive actions.

A screen should not present every action
with equal visual prominence.

The most important next action should
remain identifiable.

### 13.2. Interactive States

Interactive components should account
for relevant states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Disabled.
- Loading.

Exact visual treatments should be defined
during component implementation.

Disabled or loading states should not
permit uncontrolled duplicate submissions.

### 13.3. Destructive Actions

Destructive actions must be clearly
distinguishable from ordinary operations.

Examples include:

- Delete work.
- Delete draft installment.
- Remove draft page.
- Remove cover.
- Restrict work through moderation.

Consequential operations require
appropriate confirmation.

Color alone must not communicate
the destructive nature of an action.

### 13.4. Icon-Only Controls

Icon-only controls require accessible names.

Their purpose should remain understandable
without relying exclusively on hover tooltips.

Icons should not replace important text
labels when doing so reduces clarity.

## 14. Form Design

Forms should use native HTML semantics
and accessible control relationships.

### 14.1. Form Structure

Forms should provide:

- Clear field labels.
- Appropriate input controls.
- Required-field information.
- Contextual guidance when necessary.
- Validation feedback.
- Submission actions.
- Loading and operation feedback.

Placeholder text must not replace
persistent accessible labels.

### 14.2. Validation Feedback

Validation feedback should:

- Identify the affected field.
- Explain the relevant problem.
- Provide guidance when appropriate.
- Remain understandable without color alone.
- Preserve valid user input where possible.

Frontend validation must remain consistent
with backend-supported constraints.

### 14.3. Form Layout

Forms should prioritize a clear reading
and interaction order.

Single-column layouts are preferred
when they improve usability.

Multiple-column arrangements may be
introduced on larger viewports when
they preserve understandable field relationships.

### 14.4. File Upload Interfaces

Cover and page image upload interfaces
should communicate:

- Supported file requirements.
- Selected files.
- Current upload state.
- Successful uploads.
- Failed uploads.
- Available retry actions.

File constraints must follow the backend
contract.

Upload feedback must not imply byte-level
progress when that information is unavailable.

## 15. Content Discovery Interfaces

Public discovery should prioritize
cover artwork and clear work identification.

### 15.1. Work Collections

Work collections should:

- Adapt to the available viewport.
- Maintain consistent spacing.
- Preserve clear work identification.
- Support accessible navigation.
- Handle missing cover images.

The collection should avoid excessive
decorative treatment.

### 15.2. Work Cards

Work cards may display:

- Cover image.
- Work title.
- Relevant work type.
- Selected metadata when useful.

Work cards should remain concise.

The initial MVP does not require popularity
rankings, engagement metrics, or
recommendation indicators.

Card content must follow the information
available through the backend contract.

### 15.3. Cover Images

Cover presentation should preserve
artwork proportions where practical.

A consistent cover container may be used
to maintain an organized discovery layout.

Image presentation must avoid unnecessary
distortion.

Missing covers should use a neutral
placeholder rather than a visually
dominant decorative element.

### 15.4. Search and Filtering

Search and genre filtering should remain
easy to identify and operate.

Active search criteria should remain
understandable.

The interface should provide:

- Appropriate input labels.
- Clear selected filter state.
- A mechanism to clear search criteria.
- Paginated result navigation.
- Loading and empty result feedback.

The discovery interface should not introduce
advanced filtering beyond the approved
MVP requirements.

## 16. Work Details Interface

The work details interface should
communicate the identity and available
content of a selected work.

Visual priorities include:

1. Work identification.
2. Cover artwork.
3. Relevant work information.
4. Reading and resumption actions.
5. Published installment collection.
6. Contextual library and reporting actions.

Long descriptions should remain readable.

The installment collection should provide
clear navigation to available reading content.

Personalized actions must not unnecessarily
obstruct access to public content.

## 17. Reading Experience

The reading experience is a central
design responsibility of Metopa.

The reader should provide an immersive,
minimal, content-focused environment.

### 17.1. Artwork Presentation

Reader artwork must:

- Preserve original proportions.
- Preserve original colors.
- Remain visually prominent.
- Adapt appropriately to viewport size.
- Avoid unnecessary surrounding decoration.

The reader should not stretch pages
to fill arbitrary dimensions.

### 17.2. Paged Reading

Paged reading presents content according
to the configured reading mode and direction.

The interface should provide:

- Clear previous and next actions.
- Current reading position.
- Appropriate first and last page behavior.
- Accessible navigation controls.
- Contextual installment navigation.

Navigation must respect the reading
direction configured for the work.

### 17.3. Continuous Reading

Continuous reading presents ordered
page content within a continuous layout.

The interface should:

- Preserve page order.
- Preserve artwork proportions.
- Support progressive content loading.
- Avoid unnecessary visual separators.
- Communicate the current reading position
  where appropriate.

### 17.4. Reader Controls

Reader controls should remain concise.

Potential controls include:

- Previous page.
- Next page.
- Reading position indicator.
- Previous installment.
- Next installment.
- Return to work details.
- Exit preview.

Controls should be available when relevant
to the current reader mode.

Unavailable navigation actions should not
be presented as active controls.

### 17.5. Reader Feedback

The reader should communicate:

- Content loading.
- Page loading failures.
- Unavailable installments.
- End of available content.
- Appropriate retry actions.

Reading progress failures should not
unnecessarily interrupt public reading.

### 17.6. Creator Preview

Creator previews reuse appropriate
reader presentation components.

The preview must clearly indicate
that the creator is inspecting content
within a protected management context.

A contextual return action should
lead back to the installment editor.

Preview behavior must not record
personal reading progress.

## 18. Creator Studio Design

Creator Studio should provide clear,
functional content management interfaces.

The visual approach prioritizes:

- Resource identification.
- Readable metadata.
- Clear publication state.
- Predictable forms.
- Contextual actions.
- Reliable operation feedback.

### 18.1. Work Management

Owned work collections should communicate
available work information and relevant
visibility states.

Creation and editing interfaces should
reuse appropriate form presentation.

Cover management and installment actions
should remain clearly associated with
the selected work.

### 18.2. Installment Editor

The installment editor should clearly
distinguish:

- Installment metadata.
- Current publication state.
- Existing pages.
- Upload operations.
- Page organization.
- Preview actions.
- Publication actions.

The interface must reflect restrictions
associated with published installments.

### 18.3. Page Organization

Uploaded pages should display clear
ordering information.

Page reordering must provide an
accessible interaction mechanism.

Drag-and-drop may be considered as
an additional interaction, but must
not be the only available mechanism.

The interface should communicate
successful and failed page operations.

### 18.4. Publication Feedback

Publication actions should be visually
distinct from ordinary editing actions.

The confirmation interface must identify
the affected installment and communicate
the consequences of publication.

The resulting state must follow the
backend response.

## 19. Moderation Interface Design

Administrative moderation should prioritize
clarity and reliable decision-making.

The interface should present:

- Report identification.
- Relevant report information.
- Current report status.
- Available moderation actions.
- Contextual decision feedback.

The moderation interface should avoid
unnecessary dashboard complexity.

Report details remain within a contextual
panel rather than a separate primary screen.

Consequential moderation actions require
appropriate confirmation.

Report and work states must not rely
exclusively on colored indicators.

## 20. Shared Interface States

Common interface states should remain
visually consistent throughout the application.

### 20.1. Loading States

Loading indicators should communicate
that an operation is in progress.

The application should avoid excessive
or distracting loading animations.

Loading feedback should be appropriate
to the scope of the operation.

### 20.2. Empty States

Empty states should communicate:

- What content is currently absent.
- Why the state may have occurred,
  when appropriate.
- A relevant next action, when available.

Examples include:

- No discovery results.
- Empty personal library.
- No owned works.
- No installments.
- No uploaded pages.
- No moderation reports.

### 20.3. Error States

Error feedback should be:

- Clear.
- Contextual.
- Understandable.
- Accessible.
- Actionable when recovery is possible.

Internal exceptions and stack traces
must not be displayed to users.

### 20.4. Success Feedback

Successful operations should provide
appropriate confirmation.

Success feedback must only be displayed
after the operation has been confirmed.

Notification presentation should remain
proportionate to the operation.

A global notification system is not
required before actual interaction
requirements justify it.

### 20.5. Confirmation Interfaces

Confirmation interfaces should:

- Identify the affected resource.
- Describe the requested action.
- Explain relevant consequences.
- Provide clear confirmation.
- Provide clear cancellation.
- Prevent uncontrolled duplicate actions.

Dialogs must support appropriate
keyboard and focus behavior.

## 21. Accessibility

The frontend targets WCAG 2.2 Level AA
accessibility requirements.

This target guides implementation
and validation.

It does not represent an existing
claim of complete conformance.

Reference:

https://www.w3.org/TR/WCAG22/

### 21.1. Semantic HTML

Prefer appropriate native HTML elements
for their intended responsibilities.

Examples include:

- `header`
- `nav`
- `main`
- `section`
- `article`
- `button`
- `form`
- `label`

Native semantics should be preferred
before introducing unnecessary
custom interaction behavior.

### 21.2. Keyboard Navigation

Essential functionality must support
keyboard interaction.

Relevant considerations include:

- Logical focus order.
- Visible focus indicators.
- Accessible navigation.
- Operable form controls.
- Accessible dialog behavior.
- Keyboard-accessible page organization.

### 21.3. Color Contrast

Text and interactive components must
maintain appropriate contrast.

Color combinations should be evaluated
for both light and dark themes.

Initial palette values must be adjusted
when necessary to satisfy accessibility
requirements.

### 21.4. Accessible Names

Interactive elements must have
understandable accessible names.

Labels and instructions should remain
associated with their corresponding
controls.

Icon-only controls require appropriate
accessible naming.

### 21.5. Focus Management

Focus should remain predictable during:

- Navigation.
- Dialog opening.
- Dialog closing.
- Validation failures.
- Contextual interface changes.

Modal dialogs should prevent inappropriate
interaction with background content.

Closing a dialog should restore focus
to an appropriate location.

### 21.6. Dynamic Feedback

Important asynchronous feedback should
be communicated to assistive technologies
when appropriate.

Relevant examples include:

- Validation messages.
- Operation failures.
- Upload status.
- Successful submissions.
- Important resource state changes.

Live announcements should avoid
unnecessary repetition.

### 21.7. Images and Artwork

Image alternatives should reflect
the purpose of the image.

Decorative images may use an empty
text alternative when appropriate.

Cover images and published pages should
have suitable accessible identification.

The initial MVP does not assume that
the backend provides complete textual
descriptions or transcripts for every
published page.

Generic page identification is not
equivalent to an accessible description
of the artwork's narrative content.

Content-level accessibility limitations
must remain explicit.

### 21.8. Reduced Motion

Non-essential motion should respect
the user's reduced motion preference.

Animations must not be required to
understand important information.

### 21.9. Accessibility Validation

Accessibility validation should combine:

- Semantic markup review.
- Keyboard interaction review.
- Contrast evaluation.
- Automated component tests.
- Appropriate browser-based evaluation.
- Manual accessibility review.

Automated tests alone do not establish
complete accessibility conformance.

## 22. Iconography

The initial visual identity may use
simple and consistent icons.

Icons should communicate recognizable
interface responsibilities.

A dedicated icon library may be
introduced when justified by actual
implementation requirements.

Lucide is a possible candidate.

It is not currently a mandatory
production dependency.

Icons should:

- Maintain consistent visual weight.
- Use understandable meanings.
- Support light and dark themes.
- Remain accessible.
- Complement textual information.

Unnecessary decorative icon usage
should be avoided.

## 23. Motion and Transitions

Motion should remain restrained.

Potential uses include:

- Subtle interactive feedback.
- Contextual panel transitions.
- Theme transitions when appropriate.
- Loading feedback.

Animations should not unnecessarily
delay user actions.

The initial MVP does not require
an external animation library.

Reduced motion preferences must
be respected.

## 24. Interface Language

The user-facing interface uses
Brazilian Portuguese (`pt-BR`).

Interface text should prioritize:

- Clarity.
- Conciseness.
- Consistent terminology.
- Understandable instructions.
- Contextual feedback.

Technical documentation and source code
identifiers remain in English.

Backend technical terminology should
not be exposed directly when a clearer
user-facing description is available.

A complete internationalization
infrastructure remains outside the
initial MVP scope.

Terminology should remain consistent
across discovery, reading, Creator Studio,
and moderation interfaces.

## 25. CSS Organization

The design system uses:

- Native CSS.
- CSS Modules.
- CSS Custom Properties.

The planned shared style organization
may include:

```text
src/
└── shared/
    └── styles/
        ├── tokens.css
        ├── themes.css
        └── global.css
```

This structure is illustrative.

Style files should only be created
when corresponding responsibilities
are implemented.

### 25.1. Global Styles

Global styles should contain
application-wide foundations such as:

- Base typography.
- Box sizing.
- Document-level styles.
- Theme integration.
- Common accessibility utilities.

### 25.2. Design Tokens

Shared token definitions should remain
centralized within shared styling
infrastructure.

### 25.3. Theme Styles

Theme-specific overrides should preserve
consistent semantic token names.

Components should not need to duplicate
complete style definitions for each theme.

### 25.4. Component Styles

Component-specific styles should remain
colocated with their components.

Feature-specific layout rules should
not unnecessarily become global styles.

## 26. Design System Implementation Strategy

The design system will be implemented
incrementally.

### 26.1. Visual Foundation

The initial visual foundation introduces:

- Global style foundations.
- Shared layouts.
- Application identity.
- Initial color tokens.
- Typography.
- Spacing.
- Border radii.
- Light and dark theme management.

### 26.2. Shared UI Foundation

Shared interface components will be
introduced according to actual
application needs.

Initial candidates include:

- Buttons.
- Form controls.
- Loading feedback.
- Empty states.
- Error states.
- Confirmation interfaces.

### 26.3. Feature Development

Subsequent features will extend
the design system through actual
interaction requirements.

Examples include:

- Discovery work cards.
- Work details.
- Reader controls.
- Library interfaces.
- Creator forms.
- Page organization.
- Moderation states.

Feature-specific components should
remain within their corresponding
feature boundaries.

### 26.4. Stabilization

Final MVP stabilization includes:

- Responsive interface review.
- Theme consistency review.
- Accessibility evaluation.
- Component consistency review.
- Interaction feedback review.
- Reading experience review.
- Visual regression investigation
  when appropriate.

The design system should evolve
with implemented functionality.

## 27. Design System Boundaries

The initial MVP does not require:

- An external UI component framework.
- A CSS utility framework.
- A runtime CSS-in-JS library.
- A dedicated animation framework.
- A paid font service.
- A comprehensive standalone component
  documentation platform.
- A separate design token build system.
- A complete component library before
  feature development.

Tools such as Storybook may be
reconsidered if component complexity
or documentation needs justify them.

The objective is a practical and
maintainable design system rather
than additional infrastructure.

## 28. Design Decisions Summary

| Decision           | Selected Approach                           |
| ------------------ | ------------------------------------------- |
| Visual identity    | Minimal editorial design                    |
| Brand direction    | Typographic wordmark                        |
| Color strategy     | Neutral palette with restrained accent      |
| Themes             | Light, dark, and system preference          |
| Typography         | System font stack                           |
| Spacing            | Four-pixel reference grid                   |
| Border radii       | Modest rounding                             |
| Styling            | Native CSS and CSS Modules                  |
| Design tokens      | CSS Custom Properties                       |
| Responsiveness     | Mobile-first                                |
| Accessibility      | WCAG 2.2 Level AA target                    |
| Reader             | Immersive and content-focused               |
| Artwork            | Preserve original colors and proportions    |
| Shared components  | Incremental application-owned design system |
| Iconography        | Minimal and consistent                      |
| Interface language | Brazilian Portuguese                        |

These decisions establish the initial
visual direction of the frontend MVP.

The exact token values, final brand
identity, and component implementations
remain subject to implementation
and accessibility validation.

## 29. Design System Evolution

Design changes should be motivated by:

- User requirements.
- Accessibility findings.
- Responsive layout requirements.
- Interaction consistency.
- Component reuse.
- Observed usability limitations.
- Maintainability considerations.

Changes to shared visual foundations
should consider their impact across
existing application features.

New visual patterns should not be
introduced without evaluating existing
components and design conventions.

The design system must remain aligned
with the approved frontend architecture
and MVP scope.

Its primary objective is to support
visual storytelling through a clear,
accessible, reliable, and unobtrusive
user interface.
