# Frontend Design System

## 1. Purpose

This document defines the visual identity, interface principles, design tokens, styling conventions, accessibility requirements, and component design strategy for the Metopa frontend MVP.

The design system prioritizes simplicity, readability, consistency, accessibility, and visual storytelling content.

This document distinguishes established visual foundations from proposed design values and planned component implementations.

Related documents:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

### 1.1. Current Implementation Context

M01 — Technical Foundation was formally completed on December 3, 2026.

Frontend development is currently progressing through M02 — Visual Foundation and Navigation.

The planned code implementation of `feature/application-shell` has been completed and locally validated.

The latest validated code reference is:

`343c68e`

The Application Shell establishes:

- Initial global styles.
- Application identification.
- Three shared application layouts.
- Component-scoped CSS Modules.
- General application navigation.
- Contextual management navigation.
- Initial responsive layout foundations.
- A provisional dark reading environment.
- Semantic content regions.
- Keyboard-accessible skip links.
- Navigation focus management.
- Route-specific document titles.
- Current-page navigation semantics.
- Visual identification of the active Studio section.

The current visual values remain provisional.

The following responsibilities remain planned:

- Centralized design tokens.
- Semantic color definitions.
- Finalized typography conventions.
- Shared spacing and border conventions.
- Explicit light and dark themes.
- System theme preference handling.
- Theme preference persistence.
- Consistent shared focus styles.
- Initial general-purpose reusable UI components.

Documentation updates, final validation, and protected pull request integration remain pending.

The current Application Shell represents the structural foundation for the design system rather than its completed implementation.

### 1.2. Design System Status Conventions

| Status      | Meaning                                                         |
| ----------- | --------------------------------------------------------------- |
| Selected    | An approved design or implementation approach.                  |
| Proposed    | An initial value or convention requiring implementation review. |
| Provisional | An implemented value intended for subsequent refinement.        |
| Implemented | The corresponding capability exists in the current code.        |
| Validated   | Relevant validation has been performed successfully.            |
| Planned     | The corresponding implementation has not yet been introduced.   |

An approved design direction does not establish that its corresponding visual implementation is complete.

An implemented style does not independently establish visual consistency, responsive correctness, or accessibility conformance.

## 2. Design Philosophy

Metopa adopts a minimal editorial design approach.

The interface should provide a neutral and consistent environment for discovering, reading, creating, and managing visual storytelling content.

Published artwork should remain the central visual focus.

The design system must accommodate different storytelling traditions and publication formats without favoring a particular category.

Supported content may include:

- Comics.
- Manga.
- Webtoons.
- Graphic novels.
- Other forms of visual storytelling.

The visual identity should remain appropriate across these categories.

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

Decorative elements should not interfere with content discovery, reading, or management.

### 2.2. Content-First Experience

Published artwork should receive greater visual prominence than decorative interface elements.

The application should avoid:

- Excessive gradients.
- Unnecessary animations.
- Large decorative banners.
- Excessive shadows.
- Visually competing backgrounds.
- Unnecessary interface ornamentation.
- Overly complex navigation structures.

Interface elements should support content rather than compete with it.

### 2.3. Application Shell Alignment

The current Application Shell follows the selected minimalist direction through:

- Text-based application identification.
- Compact shared navigation.
- Limited visual decoration.
- Native CSS layout techniques.
- A dedicated reading presentation.
- Contextual management navigation.
- A small set of provisional visual values.

The current placeholders do not contain actual published artwork or completed feature interfaces.

Consequently, the content-first visual strategy must continue to be evaluated when discovery, reading, and creator functionality become available.

## 3. Brand Identity

### 3.1. Brand Name

The application is named Metopa.

The product name should remain consistent throughout user-facing interfaces and technical documentation.

### 3.2. Wordmark

The initial brand direction prioritizes a simple typographic wordmark.

A lowercase presentation may be explored during the visual foundation milestone.

The wordmark should remain:

- Legible.
- Recognizable.
- Minimal.
- Adaptable to light and dark themes.
- Suitable for different viewport sizes.

The final type treatment has not yet been established.

#### Current Implementation

The Application Shell uses the text:

`Metopa`

The Main Layout presents the platform name as a link to the home route.

The Management Layout presents the platform name as textual identification alongside a separate return action.

The current brand styling uses:

| Property  | Provisional Value |
| --------- | ----------------- |
| Font size | `1.25rem`         |
| Weight    | `700`             |

The Main Layout brand link inherits the surrounding text color and removes ordinary link underlining.

These values provide initial platform identification.

They do not establish the definitive Metopa wordmark.

### 3.3. Brand Symbol

A simple geometric symbol may be introduced if it complements the typographic identity.

Potential applications include:

- Application favicon.
- Compact navigation identity.
- Future application icons.
- Other appropriate brand representations.

A dedicated symbol is not required before the corresponding visual identity is established.

The Application Shell does not introduce a finalized brand symbol.

### 3.4. Brand Neutrality

The visual identity should not exclusively represent manga, Western comics, webtoons, or another specific storytelling category.

The platform identity must remain sufficiently neutral to accommodate different artistic styles.

## 4. Visual Foundations

### 4.1. Color Strategy

The application uses a predominantly neutral visual direction with a restrained accent color.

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

Semantic colors communicate operation states when appropriate.

Color must not be the only mechanism used to communicate meaning.

### 4.2. Initial Light Theme Palette

The following values establish the proposed starting palette for the light theme.

| Token                    | Value     | Responsibility                  |
| ------------------------ | --------- | ------------------------------- |
| `--color-background`     | `#FAFAFA` | Main application background.    |
| `--color-surface`        | `#FFFFFF` | Content and component surfaces. |
| `--color-text-primary`   | `#18181B` | Primary text.                   |
| `--color-text-secondary` | `#52525B` | Secondary text.                 |
| `--color-border`         | `#E4E4E7` | Borders and separators.         |
| `--color-accent`         | `#3659A2` | Interactive emphasis.           |

### 4.3. Initial Dark Theme Palette

The following values establish the proposed starting palette for the dark theme.

| Token                    | Value     | Responsibility                  |
| ------------------------ | --------- | ------------------------------- |
| `--color-background`     | `#18181B` | Main application background.    |
| `--color-surface`        | `#27272A` | Content and component surfaces. |
| `--color-text-primary`   | `#FAFAFA` | Primary text.                   |
| `--color-text-secondary` | `#A1A1AA` | Secondary text.                 |
| `--color-border`         | `#3F3F46` | Borders and separators.         |
| `--color-accent`         | `#A9BFFF` | Interactive emphasis.           |

These palettes remain initial design references.

They do not represent a finalized or fully accessibility-validated color system.

Color combinations must be evaluated during implementation, including:

- Primary and secondary text.
- Interactive controls.
- Links.
- Focus indicators.
- Semantic states.
- Control boundaries.
- Disabled states.

The proposed border colors must not automatically be assumed sufficient for identifying interactive controls.

Decorative separators and essential control boundaries may require different contrast characteristics.

### 4.4. Semantic Colors

Additional semantic colors may be introduced for the following responsibilities.

| Semantic Role | Responsibility                               |
| ------------- | -------------------------------------------- |
| Success       | Successful operations and positive feedback. |
| Error         | Failed operations and invalid input.         |
| Warning       | Potentially consequential situations.        |
| Information   | Contextual guidance and neutral feedback.    |
| Destructive   | Actions that remove or restrict resources.   |

Semantic colors must remain distinguishable in both light and dark themes.

Messages and status indicators must provide textual or other accessible information in addition to color.

Exact semantic color values will be established when the corresponding interface requirements emerge.

The Application Shell does not require a complete semantic feedback palette.

### 4.5. Current Application Shell Color Implementation

The current Application Shell does not establish centralized semantic color tokens.

The global stylesheet declares:

```css
color-scheme: light dark;
```

This declaration allows the browser to use compatible light or dark rendering for applicable native interface elements.

It does not independently implement application-controlled themes.

The Main and Management layouts use inherited text colors and provisional borders based on `currentColor`.

The Reader Layout defines its own dark presentation:

| Property         | Current Value |
| ---------------- | ------------- |
| Background color | `#18181B`     |
| Text color       | `#FAFAFA`     |
| Color scheme     | `dark`        |

These reader colors correspond to values included in the proposed dark palette.

However, they are currently declared directly within `ReaderLayout.module.css`.

They have not yet been migrated to shared design tokens.

The focused skip link uses browser system colors:

- `Canvas` for its background.
- `CanvasText` for its text.
- `currentColor` for its outline.

This provides a provisional focus presentation compatible with the surrounding browser color context.

### 4.6. Planned Color Migration

The `feature/design-tokens` branch will review the current provisional color declarations.

Expected responsibilities include:

- Centralize recurring semantic color values.
- Establish light and dark theme definitions.
- Review text and surface combinations.
- Replace provisional border colors where appropriate.
- Establish consistent interactive emphasis.
- Preserve the dedicated reading environment.
- Evaluate focus indicator contrast.
- Preserve compatibility with native browser controls.

The current Application Shell colors should be treated as migration inputs rather than permanent design constraints.

The approved starting palettes remain unchanged by this documentation update.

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
- Familiar system fonts.

The initial MVP does not require external font services or custom downloadable fonts.

A dedicated brand typeface may be considered in the future if justified by the visual identity.

### 5.2. Typography Scale

The initial typography scale uses a small set of recurring text sizes.

| Token             | Reference Size | Responsibility                        |
| ----------------- | -------------- | ------------------------------------- |
| `--font-size-xs`  | 12px           | Supplementary metadata.               |
| `--font-size-sm`  | 14px           | Secondary text and supporting labels. |
| `--font-size-md`  | 16px           | Default body text and controls.       |
| `--font-size-lg`  | 20px           | Section headings.                     |
| `--font-size-xl`  | 24px           | Page and prominent section headings.  |
| `--font-size-2xl` | 32px           | Primary headings when appropriate.    |

These sizes are reference values.

Relative CSS units should be preferred for text sizing to respect browser and user font preferences.

Typography must remain readable across supported viewport sizes.

### 5.3. Font Weights

The initial typography system prioritizes a limited set of font weights.

| Weight | Responsibility                    |
| ------ | --------------------------------- |
| 400    | Regular body text.                |
| 500    | Labels and moderate emphasis.     |
| 600    | Headings and prominent actions.   |
| 700    | Strong emphasis when appropriate. |

Excessive variation in font weights should be avoided.

### 5.4. Text Hierarchy

Typography should establish hierarchy through:

- Font size.
- Font weight.
- Spacing.
- Semantic document structure.
- Appropriate text color.

Visual heading styles must not replace semantic heading elements.

Heading levels should reflect the logical structure of the page.

Page identification should remain clear even when the corresponding visual presentation is minimal.

### 5.5. Readability

Body text should use comfortable line spacing.

A line height of approximately `1.5` provides an initial reference for ordinary text.

Long descriptions should remain readable without unnecessarily wide text columns.

User-generated titles and descriptions must support wrapping and varying content lengths.

Text should not be unnecessarily truncated when it contains essential information.

### 5.6. Current Typography Implementation

The current global stylesheet establishes:

```css
:root {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
}
```

The current shared layouts additionally use:

| Responsibility                 | Current Value |
| ------------------------------ | ------------- |
| Platform identification size   | `1.25rem`     |
| Platform identification weight | `700`         |
| Current navigation page weight | `600`         |
| Active Studio section weight   | `600`         |
| Management navigation heading  | `600`         |

The temporary route-level pages use semantic primary headings.

Their heading presentation currently relies on the initial stylesheet and browser defaults.

The full proposed typography scale has not yet been implemented.

The next visual foundation branch will review the current typography declarations and introduce shared typography values where appropriate.

## 6. Spacing System

The initial spacing system follows a four-pixel reference grid.

Shared spacing values should be represented through CSS Custom Properties.

| Token       | Value     | Reference Size |
| ----------- | --------- | -------------- |
| `--space-1` | `0.25rem` | 4px            |
| `--space-2` | `0.5rem`  | 8px            |
| `--space-3` | `0.75rem` | 12px           |
| `--space-4` | `1rem`    | 16px           |
| `--space-6` | `1.5rem`  | 24px           |
| `--space-8` | `2rem`    | 32px           |

Pixel equivalents assume a 16px root font size.

Spacing should communicate relationships between interface elements.

Related elements should generally be positioned closer together than unrelated sections.

Components should use the shared spacing scale where appropriate.

Additional values may be introduced when justified by actual layout requirements.

### 6.1. Current Spacing Implementation

The Application Shell uses a limited set of provisional spacing values.

| Responsibility                       | Current Value |
| ------------------------------------ | ------------- |
| Main content padding                 | `1rem`        |
| Header padding                       | `1rem`        |
| Header item gap                      | `1rem`        |
| Main navigation gap                  | `1rem`        |
| Management navigation padding        | `1rem`        |
| Management navigation item gap       | `0.75rem`     |
| Reader content padding               | `1rem`        |
| Skip link top and left offsets       | `0.5rem`      |
| Focused skip link vertical padding   | `0.75rem`     |
| Focused skip link horizontal padding | `1rem`        |

The current values align with portions of the proposed spacing scale.

They remain literal CSS declarations rather than centralized design tokens.

### 6.2. Spacing Migration

The design tokens implementation should replace recurring spacing values with the appropriate shared tokens.

Component-specific values may remain local when they do not represent a recurring design responsibility.

Spacing migration should preserve:

- Navigation wrapping.
- Content accessibility.
- Appropriate management layout density.
- Dedicated reader presentation.
- Focused skip link visibility.
- Responsive behavior.

The introduction of spacing tokens should not introduce unnecessary layout changes.

## 7. Borders, Radii, and Surfaces

### 7.1. Borders

Borders should provide subtle visual separation between interface elements.

They may be used for:

- Form controls.
- Content sections.
- Cards.
- Dialogs.
- Navigation separators.
- Management interfaces.

Borders should remain visually restrained.

Interactive controls must remain identifiable without relying exclusively on subtle borders.

Decorative separators and essential control boundaries should be evaluated according to their different visual responsibilities.

### 7.2. Border Radii

The initial design uses modest corner rounding.

| Token         | Value | Responsibility                         |
| ------------- | ----- | -------------------------------------- |
| `--radius-sm` | `4px` | Small controls and interface elements. |
| `--radius-md` | `8px` | Cards, dialogs, and larger surfaces.   |

Fully rounded elements should only be used when justified by their purpose.

Published artwork must not be unnecessarily cropped or altered through decorative styling.

### 7.3. Shadows

Shadows are not a primary visual mechanism in the initial design system.

Subtle shadows may be introduced for interfaces that require visual elevation, such as floating panels or dialogs.

Excessive elevation effects should be avoided.

### 7.4. Surfaces

The application should distinguish content and component surfaces without introducing unnecessary visual containers.

Not every interface section requires a card, border, or separate background.

Whitespace and typography should remain important mechanisms for visual organization.

### 7.5. Current Application Shell Implementation

The Main and Management layouts use provisional separators based on:

```css
border-bottom: 1px solid currentColor;
```

The desktop Management Layout uses a corresponding right border between navigation and main content.

The mobile management navigation uses a bottom border.

The current Application Shell does not introduce:

- A shared border token system.
- A shared radius token system.
- A general card surface convention.
- A component elevation system.
- Decorative shadow infrastructure.

These responsibilities will be introduced when required by the visual foundation and shared UI implementations.

The existing borders should be reviewed when semantic color tokens become available.

## 8. Design Token Architecture

Shared design values will be represented through CSS Custom Properties.

Design tokens should describe semantic responsibilities rather than individual component implementations.

Examples include:

- `--color-background`.
- `--color-surface`.
- `--color-text-primary`.
- `--color-text-secondary`.
- `--color-border`.
- `--color-accent`.
- `--space-4`.
- `--radius-md`.
- `--font-size-md`.

Components should consume shared tokens instead of repeatedly declaring equivalent literal values.

### 8.1. Illustrative Token Structure

The following example demonstrates the proposed token organization.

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

It has not been introduced into the current Application Shell source code.

Additional tokens for interactive states, semantic feedback, focus indicators, and component-specific requirements will be introduced when justified.

The example does not constitute a complete theme management implementation.

In particular, it does not independently implement system preference resolution or persisted theme selection.

### 8.2. Token Responsibilities

Design tokens should represent:

- Colors.
- Typography.
- Spacing.
- Borders.
- Border radii.
- Interactive states.
- Theme-specific values.
- Additional shared visual properties when justified.

Avoid introducing tokens that have no current or reasonably established use.

Token names should communicate stable visual responsibilities rather than temporary literal values.

### 8.3. Component-Specific Values

Not every CSS property requires a global token.

Component-specific dimensions and layout values may remain within their corresponding CSS Modules.

Shared tokens should represent recurring design decisions rather than every individual CSS declaration.

For example, a management-specific navigation width does not automatically need to become a general-purpose spacing token.

### 8.4. Current Token Implementation Status

The current Application Shell contains no centralized CSS Custom Property design token system.

Shared visual values are currently represented through:

- Initial global CSS declarations.
- Inherited styles.
- Component-specific CSS Modules.
- Literal spacing values.
- Literal typography values.
- Literal reader colors.
- Native browser system colors.

This implementation is intentionally provisional.

The absence of a centralized token system does not represent a deviation from the approved implementation roadmap.

### 8.5. Planned Token Migration

The next development branch is:

`feature/design-tokens`

The implementation should:

1. Review existing global and component-specific styles.
2. Identify recurring visual responsibilities.
3. Introduce the initial shared tokens.
4. Establish light and dark theme definitions.
5. Connect global styling to the shared token system.
6. Migrate layout styles where appropriate.
7. Preserve component-specific values that do not require global tokens.
8. Establish consistent focus presentation.
9. Validate theme behavior and visual consistency.
10. Preserve existing routing, layout, and accessibility-related behavior.

The exact implementation sequence may be divided into focused commits.

The migration should remain incremental and should not introduce unrelated feature functionality.

## 9. Theme Management

The design system will support light and dark themes.

Theme management is a shared application presentation responsibility.

### 9.1. Theme Preferences

The planned theme preferences are:

- System.
- Light.
- Dark.

The default preference follows the user's system or browser color scheme preference.

An explicit user preference overrides the system preference.

### 9.2. Theme Resolution

The application should distinguish between:

- The user's selected theme preference.
- The effective theme currently applied.

For example, the selected preference may be system while the effective theme is dark.

The following behavior is expected:

| Selected Preference | System Preference | Effective Theme |
| ------------------- | ----------------- | --------------- |
| System              | Light             | Light           |
| System              | Dark              | Dark            |
| Light               | Light             | Light           |
| Light               | Dark              | Light           |
| Dark                | Light             | Dark            |
| Dark                | Dark              | Dark            |

When the selected preference is system, the application should respond appropriately to changes in system color preference.

Explicit light or dark preferences should not be unexpectedly replaced by a system preference change.

The exact theme state implementation will be established during `feature/design-tokens`.

### 9.3. Theme Persistence

An explicit theme preference may be persisted using local storage.

Only non-sensitive presentation preferences should be stored through this mechanism.

Theme persistence must not include:

- Authentication credentials.
- Session identifiers.
- Private user information.
- Protected backend resources.

Unavailable browser storage must not prevent the application from rendering.

Invalid persisted preference values should be handled safely.

Persistence should represent the user's selected preference rather than unnecessarily duplicating derived effective theme state.

The exact storage key and implementation conventions remain to be established.

### 9.4. Theme Initialization

Theme initialization should occur early enough to minimize unnecessary visual changes during application startup.

The application should apply a consistent effective theme to its shared interface.

Native browser controls should remain compatible with the active color scheme.

The theme implementation should evaluate:

- Initial system preference.
- Previously persisted user preference.
- Invalid or unavailable persisted state.
- Effective document theme.
- Changes to system preference.
- Explicit user theme selection.

The implementation should remain compatible with the established client-side rendering architecture.

A separate rendering framework or external theme management dependency is not required by the current plan.

### 9.5. Reader Theme

The reader may use a dedicated dark presentation by default.

Reader-specific presentation may remain independent of the general application theme.

Artwork must retain its original colors.

The application must not apply:

- Automatic artwork color inversion.
- Unnecessary color filters.
- Automatic image recoloring.
- Theme-dependent transformations that alter published artwork.

#### Current Reader Theme

The Application Shell already establishes a provisional dark reading environment.

The current Reader Layout styles are:

```css
.reader {
  min-height: 100vh;
  min-height: 100dvh;
  padding: 1rem;
  background-color: #18181b;
  color: #fafafa;
  color-scheme: dark;
}
```

These declarations apply to both the public reading and creator preview route representations.

The Reader Layout currently contains no artwork or functional reader controls.

The design tokens implementation should preserve the established dedicated reading presentation.

Any future changes to the reader theme must preserve artwork colors and proportions.

### 9.6. Current General Theme Behavior

The initial global stylesheet declares:

```css
color-scheme: light dark;
```

This declaration represents browser-compatible color scheme support.

The current Application Shell does not implement:

- A theme provider.
- Explicit theme selection.
- A theme selection control.
- Centralized theme tokens.
- An application-controlled effective theme.
- Persisted theme preferences.
- Explicit system preference change handling.

The current behavior must not be documented as completed theme management.

### 9.7. Planned Theme Validation

Theme implementation should introduce appropriate automated tests for:

- Default theme resolution.
- System light preference.
- System dark preference.
- Explicit light selection.
- Explicit dark selection.
- Returning to system preference.
- Preference persistence.
- Restoration after application initialization.
- Invalid persisted preference handling.
- Relevant document state updates.
- System preference changes when applicable.

Additional browser-based review should verify:

- Theme consistency.
- Initial visual presentation.
- Text and surface contrast.
- Native control appearance.
- Focus visibility.
- Navigation readability.
- Preservation of the dedicated reader presentation.

The exact automated test cases should follow the selected implementation.

Detailed testing conventions remain defined in the [Testing Strategy](./TESTING.md).

## 10. Responsive Design

The application follows a mobile-first responsive design strategy.

The same web application supports mobile, tablet, and desktop usage.

### 10.1. Mobile-First Approach

Base component styles should support smaller viewport sizes.

Larger layouts should be introduced when additional viewport space permits.

Responsive behavior should adapt to content requirements rather than specific device models.

### 10.2. Layout Techniques

Native CSS should provide the primary responsive layout capabilities.

Recommended techniques include:

- CSS Flexbox.
- CSS Grid.
- Relative dimensions.
- Flexible content containers.
- Responsive media queries.
- Appropriate intrinsic sizing.

JavaScript-based viewport state should not be introduced when CSS can correctly handle the corresponding presentation behavior.

### 10.3. Breakpoints

Breakpoints should be established according to actual layout requirements.

The MVP does not require a large collection of predefined device-specific breakpoints.

A small number of shared breakpoint conventions may be introduced when recurring layout requirements become clear.

#### Current Management Breakpoint

The Management Layout currently uses:

```css
@media (min-width: 48rem) {
  .workspace {
    grid-template-columns: 14rem minmax(0, 1fr);
    grid-template-rows: 1fr;
  }

  .navigation {
    border-right: 1px solid currentColor;
    border-bottom: 0;
  }
}
```

The current breakpoint is `48rem`.

The desktop navigation column width is `14rem`.

These values correspond approximately to 768px and 224px, respectively, with the usual 16px reference font size.

They describe the current implementation rather than definitive shared breakpoint or spacing conventions.

### 10.4. Content Width

Text-heavy interfaces should maintain comfortable reading widths.

Discovery collections may use additional horizontal space to display more works.

Management interfaces should adapt forms, lists, and actions to the available space.

The reader should prioritize artwork size and proportions rather than enforce the same content width as other application pages.

### 10.5. Touch and Pointer Interaction

Interactive elements must support appropriate touch and pointer interaction.

Essential actions must not depend exclusively on hover behavior.

Interactive targets should provide sufficient usable space for their intended interaction.

Responsive layouts must preserve access to important actions.

### 10.6. Current Responsive Foundations

The current Application Shell uses the following responsive techniques.

| Layout     | Current Responsive Foundation                      |
| ---------- | -------------------------------------------------- |
| Main       | Flexible and wrapping header navigation.           |
| Reader     | Vertically extensible content with minimum height. |
| Management | Mobile-first workspace using CSS Grid.             |

The Main Layout uses wrapping Flexbox navigation.

The Reader Layout uses minimum viewport height rather than fixed viewport height.

The Management Layout provides:

- A vertically organized application structure.
- Content-sized mobile navigation.
- A flexible main content region.
- Side-by-side desktop navigation and content.
- A content column that can shrink when required.

The current mobile workspace uses:

```css
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  flex: 1;
}
```

The management content region uses:

```css
min-width: 0;
```

These declarations support flexible content organization.

They do not independently guarantee that all future feature content will fit every viewport.

### 10.7. Viewport Height

The Reader and Management layouts use:

```css
min-height: 100vh;
min-height: 100dvh;
```

The standard viewport height declaration provides a fallback.

The dynamic viewport height declaration improves the available viewport representation in supporting browsers.

Minimum height permits the content region to grow when its contents exceed the viewport.

The future reader and management features must preserve appropriate vertical content access.

### 10.8. Responsive Validation

Representative browser evaluation should include:

| Category      | Reference Width |
| ------------- | --------------: |
| Small mobile  |           320px |
| Mobile        |           390px |
| Tablet        |           768px |
| Desktop       |          1280px |
| Large desktop |          1440px |

These widths are validation references rather than mandatory CSS breakpoints.

The evaluation should also consider layouts near the current management breakpoint.

Applicable checks include:

- Header navigation wrapping.
- Unintended horizontal overflow.
- Management navigation positioning.
- Main content accessibility.
- Keyboard focus visibility.
- Skip link presentation.
- Browser zoom.
- Readable text.
- Available interaction targets.

The current automated component and routing tests do not perform complete browser layout validation.

The complete manual browser review has not yet been confirmed in the recorded validation evidence.

The applicable manual checklist is maintained in the [Testing Strategy](./TESTING.md).

## 11. Application Layouts

The design system supports three primary application layouts.

All three layouts have been introduced through the Application Shell implementation.

| Layout     | Component          | Current Status                     |
| ---------- | ------------------ | ---------------------------------- |
| Main       | `MainLayout`       | Implemented and locally validated. |
| Reader     | `ReaderLayout`     | Implemented and locally validated. |
| Management | `ManagementLayout` | Implemented and locally validated. |

The current implementation provides structural visual foundations.

The corresponding visual values remain provisional.

### 11.1. Main Layout

The Main Layout is used for:

- Public discovery.
- Public work details.
- Login.
- Registration.
- Personal library.
- Unknown route recovery.

Visual responsibilities include:

- Consistent application identity.
- Primary navigation.
- Responsive content organization.
- Clear page headings.
- Appropriate content spacing.

Navigation should remain compact and avoid competing with published artwork.

#### Current Implementation

The current Main Layout establishes:

- A shared header.
- Text-based platform identification.
- Primary navigation.
- A keyboard-accessible skip link.
- A semantic main content region.
- Rendering of matched child routes.
- Flexible header and navigation wrapping.
- Current-page navigation presentation.

Current navigation labels:

| Label      | Destination |
| ---------- | ----------- |
| Início     | `/`         |
| Biblioteca | `/library`  |
| Studio     | `/studio`   |
| Entrar     | `/login`    |
| Cadastrar  | `/register` |

The platform identification also links to `/`.

The navigation is currently provisional and independent of authentication state.

The current Main Layout does not provide explicit theme controls or authenticated account navigation.

#### Current Styling

The layout stylesheet uses:

- Flexbox.
- Wrapping header items.
- Wrapping navigation links.
- Centered vertical alignment.
- Inherited link colors.
- Provisional border separation.
- Font-weight emphasis for the current navigation page.

The corresponding styles are maintained in:

`src/app/layouts/MainLayout.module.css`

#### Planned Evolution

The Main Layout should evolve to consume shared visual tokens.

Future responsibilities include:

- Shared application theme presentation.
- Theme preference controls where appropriate.
- Consistent focus indicators.
- Refined typography and navigation spacing.
- Session-aware navigation.
- Authorized navigation presentation.

The definitive visual treatment should remain aligned with the selected editorial minimalism.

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

The reader should not display unrelated application navigation or decorative content unnecessarily.

#### Current Implementation

The current Reader Layout establishes:

- A dedicated semantic main region.
- A programmatically focusable main content target.
- A provisional dark background.
- A contrasting text color.
- Minimum viewport height.
- A vertically extensible content region.
- Rendering of matched child routes.

The layout does not display the general application header or management navigation.

It currently does not require a skip link because no repeated navigation block precedes its main content.

The same layout is reused for public reading and creator preview route representations.

Its styles are maintained in:

`src/app/layouts/ReaderLayout.module.css`

The current Reader Layout does not retrieve or render published artwork.

#### Planned Evolution

The functional reader should introduce:

- Artwork presentation.
- Reading mode behavior.
- Reading direction behavior.
- Accessible reading controls.
- Reading position presentation.
- Adjacent installment navigation.
- Contextual return actions.
- Content loading and failure feedback.

The reader must remain visually distinct from general application and management interfaces when that distinction supports the reading experience.

Theme changes must not alter published artwork.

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

Management interfaces may provide greater information density than public reading interfaces when justified by their tasks.

Shared layout presentation does not imply shared access permissions.

#### Current Implementation

The current Management Layout establishes:

- Text-based platform identification.
- A shared management header.
- Return navigation to the home route.
- A keyboard-accessible skip link.
- Contextual management navigation.
- A semantic main content region.
- A responsive workspace.
- Rendering of matched child routes.

The component supports two explicit presentation contexts.

| Section      | Navigation Label | Destination         |
| ------------ | ---------------- | ------------------- |
| `studio`     | Studio           | `/studio`           |
| `moderation` | Moderação        | `/admin/moderation` |

The two contexts do not expose each other's navigation links.

The management section value defines presentation context rather than authorization.

#### Current Responsive Presentation

On smaller viewports, navigation is positioned above the main content.

On larger viewports, navigation is positioned alongside the main content.

The mobile navigation occupies a content-sized row rather than unnecessarily expanding to fill the available workspace.

The desktop layout establishes a dedicated navigation column and a flexible content column.

The current layout dimensions are:

| Property                        | Provisional Value |
| ------------------------------- | ----------------- |
| Desktop layout breakpoint       | `48rem`           |
| Desktop navigation column width | `14rem`           |
| Navigation padding              | `1rem`            |
| Navigation item gap             | `0.75rem`         |
| Content padding                 | `1rem`            |

The styles are maintained in:

`src/app/layouts/ManagementLayout.module.css`

#### Current Page and Active Section

The Management Layout distinguishes the current linked page from the active Studio section.

The current styling applies moderate font-weight emphasis through:

```css
.navigation a[aria-current='page'],
.navigation .sectionActive {
  font-weight: 600;
}
```

The active section class identifies the Studio context on matching descendant routes.

The Studio landing link receives current-page semantics only when that linked page is the current page.

The visual emphasis may be refined during the design tokens implementation.

The semantic distinction must remain preserved.

#### Planned Evolution

Future management interfaces will introduce:

- Owned resource collections.
- Work and installment forms.
- Resource status indicators.
- Cover management.
- Page organization.
- Publication controls.
- Administrative report collections.
- Contextual moderation actions.
- Confirmation interfaces.

The shared Management Layout should provide visual structure without implementing feature-specific business behavior.

### 11.4. Shared Layout Conventions

The established layouts follow these conventions:

- Layouts are independently selected by application routing.
- Each layout provides one primary main content region.
- Component-specific styles remain colocated.
- General and contextual navigation use semantic elements.
- Repeated navigation regions provide a keyboard-accessible skip link.
- Current-page semantics remain distinct from active-section styling.
- The application-wide navigation focus policy applies consistently.
- Responsive presentation uses native CSS.

Feature-level pages should not introduce nested main content regions within the established layouts.

### 11.5. Layout Migration Strategy

The design tokens implementation should migrate the existing layouts to shared visual foundations without unnecessarily restructuring them.

The migration should preserve:

- Route selection.
- Layout separation.
- Navigation destinations.
- Management presentation contexts.
- Main content identifiers.
- Keyboard-accessible skip links.
- Current-page semantics.
- Active-section identification.
- Navigation focus transfer.
- Focus preservation during search parameter changes.

A visual foundation change should not silently introduce a navigation regression.

Detailed layout and route responsibilities are maintained in the [Frontend Architecture](./ARCHITECTURE.md) and [Screen Mapping](./SCREEN_MAPPING.md).

## 12. Shared Component Strategy

The frontend uses an incremental application-owned design system.

An external UI component framework is not required for the initial MVP.

Shared components should be introduced when their responsibilities become clear.

### 12.1. Candidate Components

The following components represent potential shared responsibilities.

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

This inventory is not a requirement to implement every component immediately.

Components should be created when corresponding features require them.

### 12.2. Component Responsibilities

Shared components should:

- Provide clear visual behavior.
- Support semantic HTML.
- Expose meaningful component properties.
- Support appropriate accessibility.
- Remain independent of feature-specific APIs.
- Use shared design tokens where appropriate.
- Include relevant automated tests.

Feature-specific behavior should remain within the corresponding feature.

### 12.3. Styling Components

Component-specific styling uses CSS Modules.

Illustrative component organization:

```text
Button.tsx
Button.module.css
Button.test.tsx
```

Global styles should remain limited to shared application responsibilities.

A component should not require unrelated global CSS selectors to function correctly.

### 12.4. Current Shared Component Implementation

The Application Shell introduces a small reusable layout-specific component:

`SkipLink`

Its responsibility is to provide keyboard users with direct access to the primary content region.

The component is maintained in:

```text
src/app/layouts/
├── SkipLink.tsx
└── SkipLink.module.css
```

It is reused by the Main and Management layouts.

The current component depends on the shared application layout content target.

It therefore remains within the application layout area.

Moving the component into general-purpose shared UI infrastructure is not currently required.

The component's behavior is covered by the existing routing integration tests.

### 12.5. General-Purpose Shared UI Status

The current Application Shell does not establish the `src/shared/ui` directory.

General-purpose Button, Input, Dialog, and interface state components remain planned.

The current implementation should not create empty shared component directories before their responsibilities exist.

The initial shared component foundation will be introduced through:

`feature/shared-ui`

This branch should build upon the shared design tokens and theme foundations established by the preceding visual foundation work.

## 13. Buttons and Interactive Controls

The following conventions guide future interactive component implementation.

### 13.1. Action Hierarchy

Actions should reflect their relative importance within the current context.

Initial action categories include:

- Primary actions.
- Secondary actions.
- Subtle or text-based actions.
- Destructive actions.

A screen should not present every action with equal visual prominence.

The most important next action should remain identifiable.

### 13.2. Interactive States

Interactive components should account for relevant states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Disabled.
- Loading.

Exact visual treatments should be defined during component implementation.

Disabled or loading states should not permit uncontrolled duplicate submissions.

Hover feedback must not be the only available mechanism for identifying interactive behavior.

### 13.3. Destructive Actions

Destructive actions must be clearly distinguishable from ordinary operations.

Examples include:

- Delete work.
- Delete draft installment.
- Remove draft page.
- Remove cover.
- Restrict work through moderation.

Consequential operations require appropriate confirmation.

Color alone must not communicate the destructive nature of an action.

### 13.4. Icon-Only Controls

Icon-only controls require accessible names.

Their purpose should remain understandable without relying exclusively on hover tooltips.

Icons should not replace important text labels when doing so reduces clarity.

### 13.5. Current Interactive Elements

The Application Shell currently uses navigation links and native anchor behavior.

It does not introduce a general-purpose Button component.

Current links serve navigation responsibilities rather than backend mutation operations.

Native link semantics should remain appropriate for navigation.

Future controls that execute actions rather than navigate should use appropriate button semantics.

The design tokens implementation should establish consistent interactive emphasis and focus presentation without introducing unnecessary custom controls.

## 14. Form Design

Forms should use native HTML semantics and accessible control relationships.

### 14.1. Form Structure

Forms should provide:

- Clear field labels.
- Appropriate input controls.
- Required-field information.
- Contextual guidance when necessary.
- Validation feedback.
- Submission actions.
- Loading and operation feedback.

Placeholder text must not replace persistent accessible labels.

### 14.2. Validation Feedback

Validation feedback should:

- Identify the affected field.
- Explain the relevant problem.
- Provide guidance when appropriate.
- Remain understandable without color alone.
- Preserve valid user input where possible.

Frontend validation must remain consistent with backend-supported constraints.

### 14.3. Form Layout

Forms should prioritize a clear reading and interaction order.

Single-column layouts are preferred when they improve usability.

Multiple-column arrangements may be introduced on larger viewports when they preserve understandable field relationships.

### 14.4. File Upload Interfaces

Cover and page image upload interfaces should communicate:

- Supported file requirements.
- Selected files.
- Current upload state.
- Successful uploads.
- Failed uploads.
- Available retry actions.

File constraints must follow the backend contract.

Upload feedback must not imply byte-level progress when that information is unavailable.

### 14.5. Current Form Implementation Status

The Application Shell establishes route representations for login, registration, work creation, work editing, and installment editing.

These routes currently render temporary placeholders.

No general-purpose form controls, validation feedback components, or file upload interfaces have been implemented.

Initial shared form component responsibilities will be introduced according to actual needs.

Functional forms will be implemented during the corresponding authentication and creator management milestones.

## 15. Content Discovery Interfaces

Public discovery should prioritize cover artwork and clear work identification.

### 15.1. Work Collections

Work collections should:

- Adapt to the available viewport.
- Maintain consistent spacing.
- Preserve clear work identification.
- Support accessible navigation.
- Handle missing cover images.

The collection should avoid excessive decorative treatment.

### 15.2. Work Cards

Work cards may display:

- Cover image.
- Work title.
- Relevant work type.
- Selected metadata when useful.

Work cards should remain concise.

The initial MVP does not require popularity rankings, engagement metrics, or recommendation indicators.

Card content must follow the information available through the backend contract.

### 15.3. Cover Images

Cover presentation should preserve artwork proportions where practical.

A consistent cover container may be used to maintain an organized discovery layout.

Image presentation must avoid unnecessary distortion.

Missing covers should use a neutral placeholder rather than a visually dominant decorative element.

### 15.4. Search and Filtering

Search and genre filtering should remain easy to identify and operate.

Active search criteria should remain understandable.

The interface should provide:

- Appropriate input labels.
- Clear selected filter state.
- A mechanism to clear search criteria.
- Paginated result navigation.
- Loading and empty result feedback.

The discovery interface should not introduce advanced filtering beyond the approved MVP requirements.

### 15.5. Current Discovery Representation

The current home route displays:

```text
Metopa

Plataforma de publicação e leitura de narrativas visuais.
```

The route uses the established Main Layout.

The current home representation does not include:

- Work collections.
- Work cards.
- Cover images.
- Search controls.
- Genre filters.
- Pagination controls.
- Backend data retrieval.

The current navigation focus policy preserves the focused element when only URL search parameters change.

This behavior provides a structural foundation for future discovery interactions.

The functional discovery interface remains planned for M04 — Public Discovery.

## 16. Work Details Interface

The work details interface should communicate the identity and available content of a selected work.

Visual priorities include:

1. Work identification.
2. Cover artwork.
3. Relevant work information.
4. Reading and resumption actions.
5. Published installment collection.
6. Contextual library and reporting actions.

Long descriptions should remain readable.

The installment collection should provide clear navigation to available reading content.

Personalized actions must not unnecessarily obstruct access to public content.

### 16.1. Current Implementation Status

The Application Shell establishes:

`/works/:workId`

The route renders the Main Layout with a temporary `Detalhes da obra` heading.

No work metadata, artwork, published installments, or personalized actions are currently displayed.

The functional work details presentation remains planned for M04, with library and progress interactions introduced in M06 and reporting introduced in M09.

## 17. Reading Experience

The reading experience is a central design responsibility of Metopa.

The reader should provide an immersive, minimal, content-focused environment.

### 17.1. Artwork Presentation

Reader artwork must:

- Preserve original proportions.
- Preserve original colors.
- Remain visually prominent.
- Adapt appropriately to viewport size.
- Avoid unnecessary surrounding decoration.

The reader should not stretch pages to fill arbitrary dimensions.

### 17.2. Paged Reading

Paged reading presents content according to the configured reading mode and direction.

The interface should provide:

- Clear previous and next actions.
- Current reading position.
- Appropriate first and last page behavior.
- Accessible navigation controls.
- Contextual installment navigation.

Navigation must respect the reading direction configured for the work.

### 17.3. Continuous Reading

Continuous reading presents ordered page content within a continuous layout.

The interface should:

- Preserve page order.
- Preserve artwork proportions.
- Support progressive content loading.
- Avoid unnecessary visual separators.
- Communicate the current reading position where appropriate.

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

Controls should be available when relevant to the current reader mode.

Unavailable navigation actions should not be presented as active controls.

### 17.5. Reader Feedback

The reader should communicate:

- Content loading.
- Page loading failures.
- Unavailable installments.
- End of available content.
- Appropriate retry actions.

Reading progress failures should not unnecessarily interrupt public reading.

### 17.6. Creator Preview

Creator previews reuse appropriate reader presentation components.

The preview must clearly indicate that the creator is inspecting content within a protected management context.

A contextual return action should lead back to the installment editor.

Preview behavior must not record personal reading progress.

Public reading and creator preview must preserve their distinct resource access responsibilities.

### 17.7. Current Reader Visual Foundation

The Application Shell establishes a shared Reader Layout for:

```text
/works/:workId/read/:installmentId
/studio/works/:workId/installments/:installmentId/preview
```

The public route displays the temporary heading `Leitor`.

The preview route displays the temporary heading `Pré-visualização`.

Both contexts establish their corresponding browser document titles.

The current Reader Layout provides a dedicated dark presentation without general application navigation.

The current implementation does not provide:

- Artwork retrieval.
- Image rendering.
- Page navigation.
- Reading direction behavior.
- Paged reading.
- Continuous reading.
- Reading position tracking.
- Progress persistence.
- Creator preview authorization.
- Functional reader exit controls.

The established visual foundation should be preserved and refined when functional reader responsibilities are introduced.

The shared layout alone does not establish a completed reading experience.

## 18. Creator Studio Design

Creator Studio should provide clear, functional content management interfaces.

The visual approach prioritizes:

- Resource identification.
- Readable metadata.
- Clear publication state.
- Predictable forms.
- Contextual actions.
- Reliable operation feedback.

### 18.1. Work Management

Owned work collections should communicate available work information and relevant visibility states.

Creation and editing interfaces should reuse appropriate form presentation.

Cover management and installment actions should remain clearly associated with the selected work.

### 18.2. Installment Editor

The installment editor should clearly distinguish:

- Installment metadata.
- Current publication state.
- Existing pages.
- Upload operations.
- Page organization.
- Preview actions.
- Publication actions.

The interface must reflect restrictions associated with published installments.

### 18.3. Page Organization

Uploaded pages should display clear ordering information.

Page reordering must provide an accessible interaction mechanism.

Drag-and-drop may be considered as an additional interaction but must not be the only available mechanism.

The interface should communicate successful and failed page operations.

### 18.4. Publication Feedback

Publication actions should be visually distinct from ordinary editing actions.

The confirmation interface must identify the affected installment and communicate the consequences of publication.

The resulting state must follow the backend response.

### 18.5. Current Creator Studio Foundation

The Application Shell establishes the Studio presentation context within the Management Layout.

The current context provides:

- Platform identification.
- Studio navigation.
- Return navigation.
- Responsive workspace structure.
- Page-specific headings.
- Active Studio section presentation.
- Keyboard-accessible skip navigation.

The current work and installment management routes render temporary placeholders.

No creator resources, forms, uploads, page controls, publication indicators, or business operations have been implemented.

The current Management Layout should provide a consistent visual foundation for the future creator interfaces.

Functional creator design responsibilities remain assigned to M07 and M08.

## 19. Moderation Interface Design

Administrative moderation should prioritize clarity and reliable decision-making.

The interface should present:

- Report identification.
- Relevant report information.
- Current report status.
- Available moderation actions.
- Contextual decision feedback.

The moderation interface should avoid unnecessary dashboard complexity.

Report details remain within a contextual panel rather than a separate primary screen.

Consequential moderation actions require appropriate confirmation.

Report and work states must not rely exclusively on colored indicators.

### 19.1. Current Moderation Foundation

The Application Shell establishes:

`/admin/moderation`

The route uses the Management Layout with the moderation presentation context.

The current page displays:

- The heading `Moderação`.
- Contextual moderation navigation.
- Return navigation to the home route.
- A keyboard-accessible skip link.
- A responsive management workspace.

The moderation context does not display Studio navigation.

The current implementation does not retrieve administrative reports or provide moderation actions.

The existence of the moderation layout context does not establish administrative authorization.

Functional administrative moderation remains planned for M09.

## 20. Shared Interface States

Common interface states should remain visually consistent throughout the application.

### 20.1. Loading States

Loading indicators should communicate that an operation is in progress.

The application should avoid excessive or distracting loading animations.

Loading feedback should be appropriate to the scope of the operation.

### 20.2. Empty States

Empty states should communicate:

- What content is currently absent.
- Why the state may have occurred, when appropriate.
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

Internal exceptions and stack traces must not be displayed to users.

### 20.4. Success Feedback

Successful operations should provide appropriate confirmation.

Success feedback must only be displayed after the operation has been confirmed.

Notification presentation should remain proportionate to the operation.

A global notification system is not required before actual interaction requirements justify it.

### 20.5. Confirmation Interfaces

Confirmation interfaces should:

- Identify the affected resource.
- Describe the requested action.
- Explain relevant consequences.
- Provide clear confirmation.
- Provide clear cancellation.
- Prevent uncontrolled duplicate actions.

Dialogs must support appropriate keyboard and focus behavior.

### 20.6. Current Unknown Route State

The Application Shell establishes a client-side unknown route representation.

The current interface provides:

| Element     | Content                                                |
| ----------- | ------------------------------------------------------ |
| Heading     | Página não encontrada                                  |
| Description | A página solicitada não existe ou não está disponível. |
| Action      | Voltar ao início                                       |
| Destination | `/`                                                    |

The fallback uses the Main Layout.

It provides understandable recovery navigation and participates in the shared document title and navigation focus behavior.

The current fallback is not a general-purpose ErrorState component.

It does not independently handle:

- Failed HTTP requests.
- Missing backend resources.
- Restricted content.
- Unpublished content.
- Authentication failures.
- Authorization failures.
- Unexpected React rendering errors.

These responsibilities remain planned for the appropriate shared UI and functional implementation contexts.

### 20.7. Shared State Component Status

General-purpose loading, empty, error, success, and confirmation interfaces have not yet been implemented.

Their initial visual conventions should build upon the shared design tokens.

Components should be introduced when corresponding application interactions justify them.

## 21. Accessibility

The frontend targets WCAG 2.2 Level AA accessibility requirements.

This target guides implementation and validation.

It does not represent an existing claim of complete conformance.

Reference:

https://www.w3.org/TR/WCAG22/

### 21.1. Semantic HTML

Prefer appropriate native HTML elements for their intended responsibilities.

Examples include:

- `header`.
- `nav`.
- `main`.
- `section`.
- `article`.
- `button`.
- `form`.
- `label`.

Native semantics should be preferred before introducing unnecessary custom interaction behavior.

Visual styling must preserve the meaning and usability of semantic elements.

### 21.2. Keyboard Navigation

Essential functionality must support keyboard interaction.

Relevant considerations include:

- Logical focus order.
- Visible focus indicators.
- Accessible navigation.
- Operable form controls.
- Accessible dialog behavior.
- Keyboard-accessible page organization.

The interface must not require pointer interaction for essential actions.

### 21.3. Color Contrast

Text and interactive components must maintain appropriate contrast.

Color combinations should be evaluated for both light and dark themes.

Initial palette values must be adjusted when necessary to satisfy accessibility requirements.

Contrast evaluation should distinguish between:

- Ordinary text.
- Large text.
- Interactive control boundaries.
- Focus indicators.
- Status information.
- Decorative separators.

The current proposed color palette has not yet undergone complete implementation-level contrast validation.

The Application Shell automated tests do not measure visual contrast.

### 21.4. Accessible Names

Interactive elements must have understandable accessible names.

Labels and instructions should remain associated with their corresponding controls.

Icon-only controls require appropriate accessible naming.

Navigation regions should have understandable names when multiple navigation contexts may exist.

### 21.5. Focus Management

Focus should remain predictable during:

- Navigation.
- Dialog opening.
- Dialog closing.
- Validation failures.
- Contextual interface changes.

Modal dialogs should prevent inappropriate interaction with background content.

Closing a dialog should restore focus to an appropriate location.

Focus indicators should not be removed without providing an appropriate replacement.

### 21.6. Dynamic Feedback

Important asynchronous feedback should be communicated to assistive technologies when appropriate.

Relevant examples include:

- Validation messages.
- Operation failures.
- Upload status.
- Successful submissions.
- Important resource state changes.

Live announcements should avoid unnecessary repetition.

### 21.7. Images and Artwork

Image alternatives should reflect the purpose of the image.

Decorative images may use an empty text alternative when appropriate.

Cover images and published pages should have suitable accessible identification.

The initial MVP does not assume that the backend provides complete textual descriptions or transcripts for every published page.

Generic page identification is not equivalent to an accessible description of the artwork's narrative content.

Content-level accessibility limitations must remain explicit.

### 21.8. Reduced Motion

Non-essential motion should respect the user's reduced motion preference.

Animations must not be required to understand important information.

### 21.9. Accessibility Validation

Accessibility validation should combine:

- Semantic markup review.
- Keyboard interaction review.
- Contrast evaluation.
- Automated component tests.
- Appropriate browser-based evaluation.
- Manual accessibility review.

Automated tests alone do not establish complete accessibility conformance.

### 21.10. Established Application Shell Accessibility

The Application Shell introduces initial structural and navigation accessibility behavior.

Implemented responsibilities include:

- Semantic header regions.
- Semantic navigation regions.
- Accessible navigation labels.
- Primary semantic main content regions.
- Route-specific primary headings.
- Route-specific document titles.
- Keyboard-accessible skip links.
- Programmatic main content focus.
- Focus transfer during pathname navigation.
- Focus preservation during search parameter changes.
- Semantic current-page identification.
- Visual active-section identification.
- Keyboard-accessible unknown route recovery.

These responsibilities provide a foundation for subsequent accessible interface development.

They do not independently establish complete accessibility conformance.

### 21.11. Main Content Target

The three shared layouts establish a common main content target.

Conceptually:

```tsx
<main id="main-content" tabIndex={-1}>
  <Outlet />
</main>
```

Individual layouts may apply additional component-specific styles.

The shared identifier allows consistent programmatic focus management.

The negative tab index allows the main element to receive programmatic focus without adding it to ordinary sequential keyboard navigation.

Only the corresponding matched application layout is rendered.

Feature-level pages should not introduce a nested main content region or duplicate the established main content identifier.

### 21.12. Skip Link

The Main and Management layouts provide a reusable skip link.

The component provides direct keyboard access to the primary content region.

The link targets:

`#main-content`

Its activation handler transfers focus to the main content element without introducing a fragment-only navigation entry.

The component remains available to keyboard navigation while visually concealed.

The Reader Layout does not currently include a skip link because its existing structure does not contain repeated navigation before the main content.

#### Current Skip Link Styling

The current stylesheet contains:

```css
.skipLink {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  z-index: 10;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.skipLink:focus {
  width: auto;
  height: auto;
  padding: 0.75rem 1rem;
  overflow: visible;
  clip-path: none;
  background-color: Canvas;
  color: CanvasText;
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

The component is visually concealed without being removed from keyboard navigation.

When focused, it becomes visible and provides an explicit outline.

The existing focused presentation uses native browser system colors.

The current styling remains provisional.

The design tokens implementation should preserve the skip link's accessibility behavior while evaluating its visual consistency with the established themes.

### 21.13. Navigation Focus Policy

The current application-wide focus policy distinguishes pathname navigation from URL search parameter changes.

| Navigation Context      | Current Focus Behavior            |
| ----------------------- | --------------------------------- |
| Initial rendering       | Preserve initial focus.           |
| Pathname change         | Focus the main content.           |
| Search parameter change | Preserve current focus.           |
| Fragment-only change    | No pathname-based focus transfer. |

The policy provides a consistent initial navigation behavior across the three shared layouts.

It avoids unnecessarily transferring focus during interactions that update search parameters.

The current implementation does not provide a complete solution for:

- Reader position restoration.
- Specialized scroll restoration.
- Asynchronous content focus.
- Dialog focus containment.
- Dialog focus restoration.
- Form validation focus.

These responsibilities must be addressed in their corresponding implementation contexts.

### 21.14. Current Page and Active Section

Navigation presentation must distinguish the current linked page from a broader active section.

The Main Layout uses current-page navigation semantics for the corresponding active navigation links.

The Management Layout uses exact current-page matching for the Studio landing link.

A separate active-section match provides visual emphasis for Studio descendant routes.

Expected behavior:

| Location                     | Studio Section Active | Studio Link Is Current Page |
| ---------------------------- | --------------------- | --------------------------- |
| `/studio`                    | Yes                   | Yes                         |
| `/studio/works/new`          | Yes                   | No                          |
| `/studio/works/:workId`      | Yes                   | No                          |
| `/studio/works/:workId/edit` | Yes                   | No                          |

The current visual emphasis uses font weight `600`.

Future styling may introduce additional emphasis while preserving appropriate semantics.

Visual state must not incorrectly communicate that the Studio landing page is the current page when the user is viewing a descendant route.

### 21.15. Document Titles

The Application Shell establishes meaningful browser document titles.

The current convention is:

| Context     | Title Format           |
| ----------- | ---------------------- |
| Home route  | `Metopa`               |
| Other pages | `Page title \| Metopa` |

Document titles provide page identification beyond the visible interface.

Future functional pages should preserve meaningful titles when replacing the current route placeholders.

Resource-specific titles may use actual work or installment information when available.

The document title convention is part of navigation accessibility rather than a visual styling responsibility alone.

### 21.16. Current Focus Styling Boundary

The current Application Shell provides an explicit focused skip link outline.

Other ordinary navigation focus presentation primarily relies on browser defaults.

The current implementation does not establish a complete shared focus styling system.

The next visual foundation branch should evaluate:

- Consistent focus indicators.
- Appropriate focus visibility in both themes.
- Focus contrast against surrounding surfaces.
- Focus visibility for links and future controls.
- Focus presentation within the reader environment.
- Preservation of programmatically focused content behavior.

Existing focus behavior must remain functional throughout the visual migration.

### 21.17. Established Automated Accessibility Validation

The current Application Shell suite contains five automated test files and 33 passing tests.

The tests cover selected accessibility-related responsibilities, including:

- Semantic content regions.
- Accessible navigation labels.
- Main content target configuration.
- Current-page semantics.
- Active Studio section behavior.
- Route-specific document titles.
- Keyboard activation of skip links.
- Navigation focus transfer.
- Focus preservation during search parameter changes.
- Keyboard recovery from unknown routes.

The accessibility-related tests use the existing Vitest, React Testing Library, Testing Library user-event, and jsdom infrastructure.

No additional accessibility-specific dependency was required.

Detailed validation evidence is maintained in the [Testing Strategy](./TESTING.md).

### 21.18. Remaining Accessibility Validation

The current automated results do not establish:

- Actual visual focus indicator quality.
- Complete keyboard navigation behavior in real browsers.
- Complete screen reader compatibility.
- Full light and dark theme contrast.
- Complete responsive behavior.
- Browser zoom accessibility across all interfaces.
- Complete artwork accessibility.
- WCAG 2.2 Level AA conformance.

Applicable manual browser evaluation remains necessary.

The complete Application Shell manual browser review has not yet been confirmed in the recorded validation evidence.

Accessibility findings should guide the design tokens, shared UI, functional implementation, and stabilization milestones.

## 22. Iconography

The initial visual identity may use simple and consistent icons.

Icons should communicate recognizable interface responsibilities.

A dedicated icon library may be introduced when justified by actual implementation requirements.

Lucide is a possible candidate.

It is not currently a mandatory production dependency.

Icons should:

- Maintain consistent visual weight.
- Use understandable meanings.
- Support light and dark themes.
- Remain accessible.
- Complement textual information.

Unnecessary decorative icon usage should be avoided.

### 22.1. Current Iconography Status

The current Application Shell uses textual application identification and navigation labels.

No dedicated icon library has been introduced.

The existing layout and navigation requirements do not currently demonstrate a need for an icon dependency.

An icon library may be evaluated when the shared UI or functional features establish actual iconography requirements.

The design system should not adopt a dependency solely to anticipate hypothetical future icons.

## 23. Motion and Transitions

Motion should remain restrained.

Potential uses include:

- Subtle interactive feedback.
- Contextual panel transitions.
- Theme transitions when appropriate.
- Loading feedback.

Animations should not unnecessarily delay user actions.

The initial MVP does not require an external animation library.

Reduced motion preferences must be respected.

### 23.1. Current Motion Implementation

The Application Shell does not introduce decorative animation infrastructure.

Navigation focus behavior does not depend on custom animation.

The current layout presentation uses native CSS without an external animation dependency.

### 23.2. Planned Motion Responsibilities

Future motion should be introduced only when it improves interaction clarity.

The theme management implementation does not require animated transitions.

If transitions are introduced, they should:

- Remain visually restrained.
- Avoid delaying interaction.
- Respect reduced motion preferences.
- Preserve focus visibility.
- Avoid unnecessary visual changes to published artwork.

## 24. Interface Language

The user-facing interface uses Brazilian Portuguese (`pt-BR`).

Interface text should prioritize:

- Clarity.
- Conciseness.
- Consistent terminology.
- Understandable instructions.
- Contextual feedback.

Technical documentation and source code identifiers remain in English.

Backend technical terminology should not be exposed directly when a clearer user-facing description is available.

Complete internationalization infrastructure remains outside the initial MVP scope.

Terminology should remain consistent across discovery, reading, Creator Studio, and moderation interfaces.

### 24.1. Established Application Shell Terminology

The current interface establishes the following navigation and page terminology.

| Responsibility           | Current Interface Text |
| ------------------------ | ---------------------- |
| Home navigation          | Início                 |
| Library navigation       | Biblioteca             |
| Personal library heading | Minha biblioteca       |
| Creator navigation       | Studio                 |
| Creator landing heading  | Creator Studio         |
| Login                    | Entrar                 |
| Registration navigation  | Cadastrar              |
| Registration heading     | Cadastro               |
| Public work details      | Detalhes da obra       |
| Reader                   | Leitor                 |
| Work creation            | Criar obra             |
| Work editing             | Editar obra            |
| Work management          | Gerenciar obra         |
| Installment editing      | Editar publicação      |
| Creator preview          | Pré-visualização       |
| Administration           | Moderação              |
| Home recovery            | Voltar ao início       |
| Unknown route            | Página não encontrada  |

The current HTML document identifies the interface language as `pt-BR`.

Existing terminology represents the Application Shell baseline.

It may be refined during functional implementation when more specific resource and interaction contexts become available.

The retained `Creator Studio` terminology represents the established product area name.

No complete localization framework has been introduced.

### 24.2. Interface Text Evolution

Temporary route descriptions should be replaced when their corresponding functional pages become available.

Interface copy should describe actual resource states and available actions.

Messages must not claim successful backend operations before confirmation.

Placeholder terminology should not be preserved solely to avoid updating automated tests.

Meaningful changes to interface text should remain consistent with the established product language and accessibility requirements.

## 25. CSS Organization

The design system uses:

- Native CSS.
- CSS Modules.
- CSS Custom Properties for planned shared design tokens.

The current implementation has established native CSS and component-scoped CSS Modules.

The centralized token and theme infrastructure remains planned.

### 25.1. Global Styles

Global styles should contain application-wide foundations such as:

- Base typography.
- Box sizing.
- Document-level styles.
- Theme integration.
- Common accessibility utilities.

The current global stylesheet is maintained in:

`src/index.css`

Its current implementation is:

```css
:root {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light dark;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
}

main {
  padding: 1rem;
}
```

This stylesheet is imported by `src/main.tsx`.

The current global styling establishes a minimal application foundation.

It does not contain centralized tokens or theme definitions.

### 25.2. Design Tokens

Shared token definitions should remain centralized within shared styling infrastructure.

Token names should represent consistent semantic responsibilities.

Global tokens should not become a collection of unrelated component-specific values.

### 25.3. Theme Styles

Theme-specific overrides should preserve consistent semantic token names.

Components should not need to duplicate complete style definitions for each theme.

Theme management should provide consistent effective values to components through the established styling architecture.

### 25.4. Component Styles

Component-specific styles should remain colocated with their components.

Feature-specific layout rules should not unnecessarily become global styles.

The current Application Shell uses CSS Modules for its shared layouts and skip link.

### 25.5. Current Styling Organization

The current source organization relevant to the design system is:

```text
src/
├── app/
│   └── layouts/
│       ├── MainLayout.module.css
│       ├── MainLayout.test.tsx
│       ├── MainLayout.tsx
│       ├── ManagementLayout.module.css
│       ├── ManagementLayout.test.tsx
│       ├── ManagementLayout.tsx
│       ├── ReaderLayout.module.css
│       ├── ReaderLayout.test.tsx
│       ├── ReaderLayout.tsx
│       ├── SkipLink.module.css
│       └── SkipLink.tsx
├── index.css
└── main.tsx
```

This tree contains only the files relevant to the current styling and layout responsibilities.

The complete source organization is documented in the [Frontend Architecture](./ARCHITECTURE.md).

The current project does not require an external CSS framework or runtime styling library.

Vite provides the existing CSS Modules integration.

### 25.6. Planned Shared Style Organization

The planned shared styling infrastructure may include:

```text
src/
└── shared/
    └── styles/
        ├── tokens.css
        ├── themes.css
        └── global.css
```

This structure is illustrative rather than a mandatory implementation template.

Style files should only be created when their corresponding responsibilities are implemented.

The exact organization will be established during `feature/design-tokens`.

The existing `src/index.css` may be reorganized or retained as an entry point according to the selected implementation.

Application-level theme state and provider placement should follow the established frontend architecture.

### 25.7. Styling Dependency Boundaries

Shared styling infrastructure should remain independent of specific feature implementations.

Component-specific CSS Modules may consume shared visual tokens.

Shared styles must not depend on unrelated feature internals.

Avoid:

- Unnecessary global selectors.
- Repeated literal design values.
- Theme-specific duplication of entire component stylesheets.
- Excessive selector specificity.
- Unnecessary use of `!important`.
- Speculative token definitions without identifiable responsibilities.

CSS organization should support incremental implementation rather than introduce unnecessary abstraction.

### 25.8. Migration Considerations

The current global `main` selector applies provisional padding.

The Reader and Management layouts also establish their own main content padding.

The design tokens implementation should review these overlapping styling responsibilities.

The migration should determine which values belong to:

- Global element foundations.
- Shared application layout conventions.
- Individual layout styles.
- Future feature-specific presentation.

This review should preserve existing behavior while reducing unnecessary repeated styling declarations.

The current navigation, responsive structure, and accessibility foundations must remain operational after migration.

## 26. Design System Implementation Strategy

The design system will be implemented incrementally.

Its development follows M02 — Visual Foundation and Navigation and subsequent functional milestones.

### 26.1. Application Shell

**Branch:** `feature/application-shell`.

**Status:** Code implementation complete and locally validated; documentation and integration pending.

The Application Shell establishes:

- Initial global styles.
- Shared application layouts.
- Initial platform identification.
- Component-scoped styling.
- Responsive navigation foundations.
- Contextual management presentation.
- Dedicated reader presentation.
- Semantic content regions.
- Keyboard-accessible skip links.
- Navigation focus management.
- Route-specific document titles.
- Current-page and active-section semantics.

The latest validated code reference is `343c68e`.

The current implementation provides the structural foundation for subsequent design system work.

The visual values remain provisional.

### 26.2. Visual Foundation and Design Tokens

**Branch:** `feature/design-tokens`.

**Status:** Planned.

The next development branch will introduce the shared visual foundation.

Expected responsibilities include:

- Review existing global styles.
- Establish shared styling organization.
- Introduce semantic color tokens.
- Introduce typography tokens.
- Introduce spacing tokens.
- Introduce border and radius conventions.
- Establish light and dark theme values.
- Resolve system theme preference.
- Support explicit theme selection.
- Persist non-sensitive theme preferences.
- Establish consistent focus presentation.
- Migrate existing layouts to shared visual values.
- Validate theme behavior.
- Preserve existing application behavior.

The implementation should follow the approved minimalist visual direction.

The proposed visual values remain subject to implementation-level accessibility review.

#### Design Tokens Scope Boundaries

The design tokens branch does not require:

- Backend communication.
- Authentication implementation.
- Public discovery implementation.
- Functional reader implementation.
- Creator resource management.
- Administrative moderation functionality.
- A complete general-purpose component library.

The initial design token infrastructure should be sufficient for the established layouts and forthcoming shared UI requirements.

#### Design Tokens Completion Considerations

Applicable completion considerations include:

- Shared visual tokens are established.
- Theme values remain semantically consistent.
- Light and dark themes operate correctly.
- System preference resolution operates correctly.
- Explicit preference selection operates correctly.
- Preference persistence operates correctly.
- Invalid or unavailable persisted preferences are handled.
- Existing layouts consume shared tokens where appropriate.
- Existing reader presentation is preserved.
- Existing navigation semantics are preserved.
- Existing accessibility-related behavior remains operational.
- Relevant automated tests are implemented and passing.
- Applicable browser-based visual review is completed.
- Relevant documentation is updated.
- Required local and remote validation succeeds.
- Protected pull request integration is completed.

These considerations describe planned implementation requirements.

They do not establish current completion of the branch.

The exact implementation increments and acceptance checks will be refined when the branch begins.

### 26.3. Shared UI Foundation

**Branch:** `feature/shared-ui`.

**Status:** Planned.

Shared interface components will be introduced according to actual application needs.

Initial candidates include:

- Buttons.
- Form controls.
- Loading feedback.
- Empty states.
- Error states.
- Confirmation interfaces.

The shared UI foundation should build upon the established design tokens and theme infrastructure.

Reusable components should include appropriate semantic behavior, accessibility conventions, component-specific styling, and relevant automated tests.

The complete candidate component inventory is not required before feature implementation begins.

### 26.4. Feature Development

Subsequent features will extend the design system through actual interaction requirements.

Examples include:

- Discovery work cards.
- Work details.
- Reader controls.
- Library interfaces.
- Creator forms.
- Page organization.
- Moderation states.

Feature-specific components should remain within their corresponding feature boundaries.

Repeated interface requirements may justify additions to the shared component foundation.

### 26.5. Stabilization

Final MVP stabilization includes:

- Responsive interface review.
- Theme consistency review.
- Accessibility evaluation.
- Component consistency review.
- Interaction feedback review.
- Reading experience review.
- Visual regression investigation when appropriate.

The design system should evolve with implemented functionality.

Final stabilization does not replace incremental accessibility and visual review during feature development.

### 26.6. Current Design System Progress

| Responsibility                     | Status                   |
| ---------------------------------- | ------------------------ |
| Editorial visual direction         | Selected                 |
| Initial platform identification    | Implemented; provisional |
| Definitive wordmark                | Not finalized            |
| Neutral palette                    | Proposed                 |
| Restrained accent palette          | Proposed                 |
| Initial system typography          | Implemented; provisional |
| Shared typography scale            | Proposed                 |
| Shared spacing scale               | Proposed                 |
| Border radius conventions          | Proposed                 |
| Initial global styles              | Implemented              |
| CSS Modules                        | Implemented              |
| Main Layout                        | Implemented              |
| Reader Layout                      | Implemented              |
| Management Layout                  | Implemented              |
| Responsive layout foundations      | Implemented              |
| Dedicated dark reader styling      | Implemented; provisional |
| Keyboard-accessible skip links     | Implemented              |
| Navigation focus management        | Implemented              |
| Document title management          | Implemented              |
| Current-page navigation semantics  | Implemented              |
| Active Studio section styling      | Implemented              |
| Shared design tokens               | Planned                  |
| Explicit theme management          | Planned                  |
| Theme preference persistence       | Planned                  |
| Shared focus styling               | Planned                  |
| General-purpose shared components  | Planned                  |
| Semantic operation state colors    | Planned                  |
| Functional feature interfaces      | Planned                  |
| Complete accessibility conformance | Not established          |

The implemented responsibilities refer to the locally validated Application Shell development branch.

Their integration into `main` remains pending at the current documentation snapshot.

### 26.7. Visual Foundation Validation Strategy

The current Application Shell local validation established:

- Five automated test files.
- 33 passing automated tests.
- Successful formatting validation.
- Successful ESLint validation.
- Successful TypeScript validation.
- Successful V8 coverage generation.
- Successful production build.

The remaining M02 branches should preserve relevant existing regression coverage.

Visual foundation validation should include:

- Layout composition.
- Responsive behavior.
- Navigation readability.
- Theme consistency.
- Focus visibility.
- Keyboard interaction.
- Contrast evaluation.
- Theme preference behavior.
- Relevant component interactions.

The current automated tests do not independently establish visual correctness.

Applicable real browser and manual validation must complement the automated suite.

Detailed validation responsibilities are maintained in the [Testing Strategy](./TESTING.md).

### 26.8. Incremental Development

Design system implementation should proceed through focused and reviewable changes.

Meaningful progress may be committed and pushed regularly, including when development continues within the same branch.

The project does not require artificial commits on days without relevant changes.

Shared styling, theme behavior, layout migration, accessibility improvements, and automated tests may be introduced through separate coherent implementation increments.

Documentation should be updated when meaningful visual foundation responsibilities have been established.

The complete documentation and validation workflow should remain proportionate to the actual implementation scope.

## 27. Design System Boundaries

The initial MVP does not require:

- An external UI component framework.
- A CSS utility framework.
- A runtime CSS-in-JS library.
- A dedicated animation framework.
- A paid font service.
- A comprehensive standalone component documentation platform.
- A separate design token build system.
- A complete component library before feature development.

Tools such as Storybook may be reconsidered if component complexity or documentation needs justify them.

The objective is a practical and maintainable design system rather than additional infrastructure.

### 27.1. Established Dependency Boundaries

The Application Shell introduces no dedicated visual styling, animation, iconography, or accessibility production dependency.

The current visual foundation relies on:

- React.
- Native HTML.
- Native CSS.
- CSS Modules.
- Native browser document capabilities.
- The established React Router infrastructure.

React Router is the only additional direct production dependency introduced during Application Shell development.

The design system should continue to prefer the existing application and browser capabilities where sufficient.

### 27.2. Functional Boundaries

The design system establishes presentation and interaction conventions.

It does not independently implement:

- Authentication.
- Authorization.
- Resource ownership.
- Publication rules.
- Moderation decisions.
- Backend persistence.
- HTTP communication.

Shared visual components should remain independent of feature-specific backend operations.

The current layout presentation contexts must not be interpreted as security boundaries.

### 27.3. Accessibility Boundaries

The design system provides shared foundations that support accessible implementation.

It does not independently guarantee complete application accessibility.

Feature-specific interactions and published content introduce additional responsibilities.

The current Application Shell accessibility foundations must continue to evolve through subsequent implementation and validation.

## 28. Design Decisions Summary

| Decision           | Selected Approach                            |
| ------------------ | -------------------------------------------- |
| Visual identity    | Minimal editorial design.                    |
| Brand direction    | Typographic wordmark.                        |
| Color strategy     | Neutral palette with restrained accent.      |
| Themes             | Light, dark, and system preference.          |
| Typography         | System font stack.                           |
| Spacing            | Four-pixel reference grid.                   |
| Border radii       | Modest rounding.                             |
| Styling            | Native CSS and CSS Modules.                  |
| Design tokens      | CSS Custom Properties.                       |
| Responsiveness     | Mobile-first.                                |
| Accessibility      | WCAG 2.2 Level AA target.                    |
| Reader             | Immersive and content-focused.               |
| Artwork            | Preserve original colors and proportions.    |
| Shared components  | Incremental application-owned design system. |
| Iconography        | Minimal and consistent.                      |
| Interface language | Brazilian Portuguese.                        |

These decisions establish the initial visual direction of the frontend MVP.

Exact token values, final brand identity, and component implementations remain subject to implementation and accessibility validation.

### 28.1. Established Application Shell Decisions

| Decision                      | Current Implementation                        |
| ----------------------------- | --------------------------------------------- |
| Global styles                 | Minimal `src/index.css`.                      |
| Component styles              | Colocated CSS Modules.                        |
| Platform identification       | Text-based `Metopa` presentation.             |
| Base typography               | `system-ui, sans-serif`.                      |
| Base font weight              | `400`.                                        |
| Base line height              | `1.5`.                                        |
| Header and navigation         | Flexible and wrapping layouts.                |
| Management workspace          | Mobile-first CSS Grid.                        |
| Desktop management breakpoint | `48rem`; provisional.                         |
| Management navigation width   | `14rem`; provisional.                         |
| Reader background             | `#18181B`; provisional.                       |
| Reader text                   | `#FAFAFA`; provisional.                       |
| Reader color scheme           | Dedicated dark presentation.                  |
| Viewport height               | `100vh` fallback and `100dvh` enhancement.    |
| Main content target           | `main-content`.                               |
| Programmatic focus            | `tabIndex={-1}`.                              |
| Skip link                     | Layout-specific reusable component.           |
| Skip link focus colors        | Native browser system colors.                 |
| Navigation focus transfer     | Pathname-based.                               |
| Search parameter changes      | Preserve current focus.                       |
| Current-page semantics        | Appropriate `aria-current="page"` usage.      |
| Active management section     | Separate visual section identification.       |
| Document titles               | Page-specific titles using the Metopa suffix. |
| Unknown route presentation    | Contextual Main Layout recovery interface.    |

These decisions reflect the current Application Shell implementation associated with commit `343c68e`.

Provisional visual values remain subject to refinement.

### 28.2. Deferred Design Decisions

The following implementation decisions remain deferred until their corresponding responsibilities emerge:

- Definitive wordmark styling.
- Final brand symbol.
- Final semantic color values.
- Complete focus token definitions.
- Exact shared stylesheet organization.
- Theme preference storage key.
- Theme provider implementation details.
- Theme selection control presentation.
- General-purpose shared component inventory.
- Final component variants.
- Icon library adoption.
- Motion conventions beyond the established minimal direction.
- Feature-specific responsive dimensions.
- Automated visual regression infrastructure.

Deferring these implementation decisions does not remove the approved functional or accessibility requirements.

The next design tokens branch should resolve the decisions required for its actual scope without prematurely implementing unrelated visual infrastructure.

## 29. Design System Evolution

Design changes should be motivated by:

- User requirements.
- Accessibility findings.
- Responsive layout requirements.
- Interaction consistency.
- Component reuse.
- Observed usability limitations.
- Maintainability considerations.

Changes to shared visual foundations should consider their impact across existing application features.

New visual patterns should not be introduced without evaluating existing components and design conventions.

The design system must remain aligned with the approved frontend architecture and MVP scope.

### 29.1. Current Evolution Context

The Technical Foundation established the development and validation infrastructure.

The Application Shell introduces the initial structural visual foundation.

Its implementation provides:

- Native CSS.
- CSS Modules.
- Shared layouts.
- Responsive navigation foundations.
- Dedicated reader presentation.
- Initial application identification.
- Structural accessibility behavior.
- Automated navigation and layout regression tests.

The current visual foundation does not yet include centralized design tokens or explicit theme management.

### 29.2. Next Design System Development

Following successful protected integration of `feature/application-shell`, development will proceed with:

`feature/design-tokens`

The branch will establish shared visual values and theme management.

The existing Application Shell styles provide the initial migration context.

Existing layout responsibilities, navigation behavior, focus management, and accessibility-related semantics must remain preserved.

The subsequent `feature/shared-ui` branch will introduce general-purpose reusable interface components according to actual implementation requirements.

### 29.3. Documentation Evolution

Design system documentation should remain synchronized with:

- Approved visual direction.
- Implemented color values.
- Established typography.
- Shared design tokens.
- Theme behavior.
- Component styling conventions.
- Responsive layout decisions.
- Accessibility findings.
- Known visual limitations.
- Relevant validation evidence.

Proposed examples must remain distinguishable from actual source code.

Successful local validation must remain distinguishable from remote validation and completed protected integration.

Documentation should not introduce new visual requirements without a corresponding design or implementation rationale.

### 29.4. Visual Consistency and Maintainability

Shared visual infrastructure should reduce unnecessary repetition without introducing excessive abstraction.

New component variants should be justified by actual interface requirements.

Visual refinements should preserve predictable interaction behavior.

The design system should remain small enough to understand, maintain, and evolve alongside the application.

Its primary objective is to support visual storytelling through a clear, accessible, reliable, and unobtrusive user interface.
