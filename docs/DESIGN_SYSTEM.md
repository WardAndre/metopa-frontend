# Frontend Design System

## 1. Purpose

This document defines the visual identity, design tokens, styling conventions,
accessibility requirements, and interface design strategy for the Metopa
frontend MVP.

The design system prioritizes simplicity, readability, consistency,
accessibility, and visual storytelling content.

This document is the primary reference for shared visual values, component
presentation, theme behavior, and interface interaction conventions.

Architectural boundaries, technology decisions, detailed validation evidence,
and implementation planning are maintained in their corresponding documents.

Related documentation:

- [Frontend MVP Requirements](./REQUIREMENTS.md).
- [User Profiles and Journeys](./USER_JOURNEYS.md).
- [Screen Mapping](./SCREEN_MAPPING.md).
- [Technology Stack](./TECH_STACK.md).
- [Frontend Architecture](./ARCHITECTURE.md).
- [Testing Strategy](./TESTING.md).
- [Frontend Roadmap](./ROADMAP.md).

### 1.1. Current Implementation Context

Frontend development is progressing through M02 — Visual Foundation and
Navigation.

| Development Branch          | Status                             |
| --------------------------- | ---------------------------------- |
| `feature/application-shell` | Completed and integrated           |
| `feature/design-tokens`     | Code complete; integration pending |
| `feature/shared-ui`         | Planned                            |

The Application Shell was integrated into `main` through pull request #6,
with merge commit `3fa7fa5`.

The latest validated design tokens code reference is `1898b74`.

The current visual foundation establishes:

- Three shared application layouts.
- Thirty-three shared design tokens.
- Semantic light and dark color palettes.
- Shared typography, spacing, border, and radius conventions.
- System, light, and dark theme preferences.
- Browser-local theme preference persistence.
- Accessible native theme selection.
- Dedicated dark reader presentation.
- Responsive layout foundations.
- Shared focus styling.
- Interactive target sizing conventions.
- Initial forced-colors adaptations.
- Structural navigation accessibility.

Consolidated automated validation was successfully executed on December 7,
2026, against the existing code implementation and the documentation revision
available at that time.

All 55 automated tests across seven test files passed.

Consolidated automated validation was successfully repeated on December 8,
2026, following documentation refinement.

Local browser inspection has been partially confirmed. Complete manual
browser validation and protected integration remain pending.

Detailed validation evidence is maintained in the
[Testing Strategy](./TESTING.md).

General-purpose shared UI components and functional feature interfaces remain
planned.

### 1.2. Status Conventions

| Status      | Meaning                                             |
| ----------- | --------------------------------------------------- |
| Selected    | Approved design or implementation direction.        |
| Proposed    | Initial convention requiring implementation review. |
| Provisional | Implemented value subject to subsequent refinement. |
| Implemented | Capability exists in the current source code.       |
| Validated   | Relevant validation was successfully performed.     |
| Planned     | Implementation has not yet been introduced.         |

Implemented styles do not independently establish visual consistency,
responsive correctness, or accessibility conformance.

Automated validation, manual browser validation, remote validation, and
protected integration must remain distinguishable.

## 2. Design Philosophy and Brand Identity

### 2.1. Editorial Minimalism

Metopa adopts a minimal editorial design approach.

The interface should provide a neutral and consistent environment for
discovering, reading, creating, and managing visual storytelling content.

Published artwork should remain the central visual focus.

The design system must accommodate comics, manga, webtoons, graphic novels,
and other forms of visual storytelling without favoring a particular artistic
tradition.

The principal design values are:

- Content-first presentation.
- Clear visual hierarchy.
- Neutral visual foundations.
- Restrained use of color.
- Consistent interaction patterns.
- Responsive behavior.
- Accessible interaction.
- Predictable navigation.
- Incremental component development.

Avoid excessive gradients, shadows, decorative banners, unnecessary animations,
visually competing backgrounds, and overly complex navigation structures.

Visual complexity must be justified by user needs.

### 2.2. Brand Identity

The product name is Metopa.

The name should remain consistent throughout user-facing interfaces and
technical documentation.

The initial brand direction prioritizes a simple typographic wordmark.

A lowercase presentation may be explored when the definitive identity is
established.

The wordmark should remain legible, recognizable, minimal, responsive, and
adaptable to light and dark themes.

The current application uses the text `Metopa`.

| Property  | Token                | Value     |
| --------- | -------------------- | --------- |
| Font size | `--font-size-lg`     | `1.25rem` |
| Weight    | `--font-weight-bold` | `700`     |

The Main Layout presents the platform name as a link to the home route.

The brand link inherits the surrounding text color and removes ordinary link
underlining.

The Management Layout presents the platform name as textual identification
alongside a separate return action.

The established presentation is provisional and does not constitute the
definitive Metopa wordmark.

A simple geometric symbol may be introduced for the favicon, compact
navigation identity, or future application icons.

The final brand symbol remains deferred.

### 2.3. Iconography

Icons should use understandable meanings and consistent visual weight,
support both themes, and complement textual information.

Icon-only controls require accessible names.

Important text labels should not be replaced by icons when doing so reduces
clarity.

Lucide remains a possible candidate rather than a mandatory dependency.

No dedicated icon library has been introduced.

### 2.4. Motion and Transitions

Motion should remain restrained and should only be introduced when it improves
interaction clarity.

Potential uses include subtle interaction feedback, contextual panel
transitions, and loading feedback.

Non-essential motion must respect reduced motion preferences.

Animations must not unnecessarily delay interactions, obscure important
information, reduce focus visibility, or alter published artwork.

The current implementation does not introduce decorative animation
infrastructure or animated theme transitions.

## 3. Color System

### 3.1. Color Strategy

The application uses a predominantly neutral palette with a restrained
accent color.

Neutral colors establish backgrounds, surfaces, text hierarchy, and
decorative separation.

Accent colors provide appropriate emphasis for links, primary actions,
active controls, and focus indicators.

Color must not be the only mechanism used to communicate meaning.

### 3.2. Implemented Semantic Color Tokens

The following semantic tokens are implemented in
`src/shared/styles/themes.css`.

| Token                    | Light Theme | Dark Theme | Responsibility                     |
| ------------------------ | ----------- | ---------- | ---------------------------------- |
| `--color-background`     | `#FAFAFA`   | `#18181B`  | Main application background.       |
| `--color-surface`        | `#FFFFFF`   | `#27272A`  | Content and component surfaces.    |
| `--color-text-primary`   | `#18181B`   | `#FAFAFA`  | Primary text.                      |
| `--color-text-secondary` | `#52525B`   | `#A1A1AA`  | Secondary text.                    |
| `--color-border`         | `#E4E4E7`   | `#3F3F46`  | Decorative borders and separators. |
| `--color-accent`         | `#3659A2`   | `#A9BFFF`  | Interactive emphasis.              |

Two additional semantic tokens distinguish interactive presentation from
ordinary text and decorative separation.

| Token                    | Definition                    | Responsibility                |
| ------------------------ | ----------------------------- | ----------------------------- |
| `--color-control-border` | `var(--color-text-secondary)` | Essential control boundaries. |
| `--color-focus`          | `var(--color-accent)`         | Interactive focus indicators. |

These aliases preserve independent semantic responsibilities while reusing
existing palette values.

Future adjustments to control boundaries or focus indicators should not
require changing unrelated text or accent colors.

The decorative `--color-border` token must not be used as the sole necessary
visual boundary of a control when its contrast is insufficient.

The current palettes remain subject to refinement when actual component
states or accessibility findings justify changes.

### 3.3. Calculated Color Contrast

The following ratios were calculated from the implemented hexadecimal color
values using the WCAG relative luminance formula.

#### Light Theme

| Foreground                 | Background | Surface |
| -------------------------- | ---------: | ------: |
| Primary text               |    16.97:1 | 17.72:1 |
| Secondary text             |     7.41:1 |  7.73:1 |
| Accent                     |     6.47:1 |  6.76:1 |
| Decorative border          |     1.22:1 |  1.27:1 |
| Interactive control border |     7.41:1 |  7.73:1 |
| Focus color                |     6.47:1 |  6.76:1 |

#### Dark Theme

| Foreground                 | Background | Surface |
| -------------------------- | ---------: | ------: |
| Primary text               |    16.97:1 | 14.27:1 |
| Secondary text             |     6.91:1 |  5.81:1 |
| Accent                     |     9.77:1 |  8.22:1 |
| Decorative border          |     1.70:1 |  1.43:1 |
| Interactive control border |     6.91:1 |  5.81:1 |
| Focus color                |     9.77:1 |  8.22:1 |

The evaluated primary text, secondary text, and accent combinations exceed
the WCAG AA minimum contrast ratio of 4.5:1 for ordinary text.

The evaluated interactive control border and focus color combinations exceed
3:1 against the corresponding backgrounds and surfaces.

Decorative separators intentionally use lower contrast values.

These calculations evaluate specific color pairs.

They do not independently establish actual browser rendering, focus geometry,
complete component-state contrast, or WCAG conformance.

Future components must evaluate their actual foreground and background
combinations, including additional interactive states.

### 3.4. Semantic Operation Colors

Additional semantic colors remain planned.

| Semantic Role | Responsibility                               |
| ------------- | -------------------------------------------- |
| Success       | Successful operations and positive feedback. |
| Error         | Failed operations and invalid input.         |
| Warning       | Potentially consequential situations.        |
| Information   | Contextual guidance and neutral feedback.    |
| Destructive   | Actions that remove or restrict resources.   |

Exact values will be introduced when corresponding interface requirements
emerge.

Messages and status indicators must communicate their meaning through text
or other accessible information in addition to color.

### 3.5. Forced-Colors Adaptations

The theme stylesheet establishes:

```css
@media (forced-colors: active) {
  :root {
    --color-control-border: ButtonText;
    --color-focus: Highlight;
  }
}
```

The focused skip link uses `Canvas` and `CanvasText` in forced-colors
environments.

Native browser color adjustments remain enabled.

The application must respect user-selected accessibility color settings
rather than force the ordinary Metopa palette.

Actual forced-colors presentation requires browser-level validation.

## 4. Typography

### 4.1. Font Family

The shared font family is:

```css
--font-family-base: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

The system font stack provides familiar native platform typography without
requiring external font downloads or paid font services.

A dedicated brand typeface may be considered when justified by actual design
requirements.

### 4.2. Font Size Scale

| Token             | CSS Value  | Reference Size | Responsibility                        |
| ----------------- | ---------- | -------------: | ------------------------------------- |
| `--font-size-xs`  | `0.75rem`  |           12px | Supplementary metadata.               |
| `--font-size-sm`  | `0.875rem` |           14px | Secondary text and supporting labels. |
| `--font-size-md`  | `1rem`     |           16px | Body text and controls.               |
| `--font-size-lg`  | `1.25rem`  |           20px | Section headings and identification.  |
| `--font-size-xl`  | `1.5rem`   |           24px | Prominent section headings.           |
| `--font-size-2xl` | `2rem`     |           32px | Primary headings when appropriate.    |

Pixel equivalents assume a 16px root font size.

Relative CSS units should remain the preferred approach for text sizing.

The existence of a typography token does not require every current component
to consume it immediately.

### 4.3. Font Weights

| Token                    | Value | Responsibility                    |
| ------------------------ | ----: | --------------------------------- |
| `--font-weight-regular`  |   400 | Regular body text.                |
| `--font-weight-medium`   |   500 | Labels and moderate emphasis.     |
| `--font-weight-semibold` |   600 | Headings and prominent actions.   |
| `--font-weight-bold`     |   700 | Strong emphasis when appropriate. |

Excessive variation in font weights should be avoided.

### 4.4. Line Height

The shared base line-height token is:

```css
--line-height-base: 1.5;
```

The root element consumes this token through the global stylesheet.

Component-specific line-height values may be introduced when justified by
actual typography requirements.

### 4.5. Typography Conventions

Typography should establish visual hierarchy through size, weight, spacing,
semantic structure, and appropriate text color.

Visual heading styles must not replace semantic heading elements.

Long descriptions should maintain comfortable reading widths.

User-generated titles and descriptions must support wrapping and varying
content lengths.

Essential information should not be unnecessarily truncated.

The global body style uses `overflow-wrap: anywhere` to support unusually
long text.

Current typography consumers include:

| Responsibility                 | Token                    |
| ------------------------------ | ------------------------ |
| Base font family               | `--font-family-base`     |
| Base font weight               | `--font-weight-regular`  |
| Base line height               | `--line-height-base`     |
| Platform identification size   | `--font-size-lg`         |
| Platform identification weight | `--font-weight-bold`     |
| Current-page navigation        | `--font-weight-semibold` |
| Active Studio section          | `--font-weight-semibold` |
| Management navigation heading  | `--font-weight-semibold` |
| Theme selector typography      | `--font-size-sm`         |

Temporary route-level pages retain semantic primary headings and applicable
browser defaults.

A complete feature-level heading component system has not yet been introduced.

## 5. Spacing, Borders, and Surfaces

### 5.1. Spacing Scale

The spacing system follows a four-pixel reference grid.

| Token       | Value     | Reference Size |
| ----------- | --------- | -------------: |
| `--space-1` | `0.25rem` |            4px |
| `--space-2` | `0.5rem`  |            8px |
| `--space-3` | `0.75rem` |           12px |
| `--space-4` | `1rem`    |           16px |
| `--space-6` | `1.5rem`  |           24px |
| `--space-8` | `2rem`    |           32px |

Pixel equivalents assume a 16px root font size.

Spacing should communicate relationships between elements.

Related elements should generally be positioned closer together than unrelated
sections.

Additional spacing tokens should only be introduced when justified by actual
shared layout requirements.

### 5.2. Current Spacing Conventions

| Responsibility                       | Token       |
| ------------------------------------ | ----------- |
| Main content padding                 | `--space-4` |
| Header padding and item gap          | `--space-4` |
| Main navigation gap                  | `--space-4` |
| Management navigation padding        | `--space-4` |
| Management navigation item gap       | `--space-3` |
| Reader content padding               | `--space-4` |
| Skip link top and left offsets       | `--space-2` |
| Focused skip link vertical padding   | `--space-3` |
| Focused skip link horizontal padding | `--space-4` |
| Theme selector label gap             | `--space-2` |
| Theme selector vertical padding      | `--space-2` |
| Theme selector horizontal padding    | `--space-3` |

Component-specific structural dimensions may remain local.

### 5.3. Borders and Radii

| Token                    | Value | Responsibility                         |
| ------------------------ | ----- | -------------------------------------- |
| `--border-width-default` | `1px` | Default border thickness.              |
| `--radius-sm`            | `4px` | Small controls and interface elements. |
| `--radius-md`            | `8px` | Cards, dialogs, and larger surfaces.   |

Borders should remain visually restrained.

Decorative separators use:

```css
border-bottom: var(--border-width-default) solid var(--color-border);
```

Essential control boundaries use:

```css
border: var(--border-width-default) solid var(--color-control-border);
```

The ThemeSelector currently consumes `--radius-sm`.

The medium radius remains available for forthcoming shared components.

Fully rounded elements should only be used when justified by their purpose.

Artwork must not be unnecessarily cropped or altered through decorative
styling.

### 5.4. Surfaces

The application distinguishes primary backgrounds from component surfaces
through semantic colors.

| Element               | Color Token          |
| --------------------- | -------------------- |
| Application body      | `--color-background` |
| Main Layout header    | `--color-surface`    |
| Management header     | `--color-surface`    |
| Management navigation | `--color-surface`    |
| ThemeSelector control | `--color-surface`    |
| Focused skip link     | `--color-surface`    |
| Reader background     | `--color-background` |

The Reader resolves its background within a dedicated dark color-scheme
context.

Not every interface section requires a card, border, or separate background.

Whitespace and typography should remain primary mechanisms for visual
organization.

### 5.5. Shadows and Elevation

Shadows are not a primary visual mechanism in the initial design system.

Subtle shadows may be introduced for floating panels, dialogs, or other
interfaces requiring meaningful visual elevation.

No shared shadow or elevation tokens have been introduced.

## 6. Design Tokens and CSS Organization

### 6.1. Token Inventory

Shared design values are represented through native CSS Custom Properties.

The current implementation contains 33 unique shared tokens.

| Category            |  Count | Reference |
| ------------------- | -----: | --------- |
| Typography          |     12 | Section 4 |
| Spacing             |      6 | Section 5 |
| Borders and radii   |      3 | Section 5 |
| Focus               |      2 | Section 6 |
| Interactive targets |      2 | Section 6 |
| Semantic colors     |      8 | Section 3 |
| **Total**           | **33** |           |

The structural token stylesheet defines 25 tokens.

The theme stylesheet defines eight semantic color tokens.

Theme-specific values and forced-colors overrides do not introduce additional
token names.

The token tables and definitions in this document describe the implemented
visual foundation.

Actual CSS declarations remain maintained in their corresponding source files.

### 6.2. Focus Tokens

| Token                 | Value | Responsibility                        |
| --------------------- | ----- | ------------------------------------- |
| `--focus-ring-width`  | `2px` | Shared focus indicator thickness.     |
| `--focus-ring-offset` | `2px` | Distance between element and outline. |

The focus indicator color is provided by `--color-focus`.

These values establish the shared focus presentation convention.

They do not independently establish compliance with every applicable focus
accessibility criterion.

### 6.3. Interactive Target Tokens

| Token                  | Value     | Responsibility            |
| ---------------------- | --------- | ------------------------- |
| `--target-size-min`    | `24px`    | Minimum target dimension. |
| `--control-min-height` | `2.75rem` | Preferred control height. |

The preferred control height corresponds to 44px at a 16px root font size.

Actual rendered dimensions and applicable accessibility exceptions must be
considered during validation.

The preferred control height is a design convention, not a claim of complete
enhanced target size conformance.

### 6.4. Stylesheet Organization

The design system uses native CSS, CSS Modules, and CSS Custom Properties.

The shared styling infrastructure is maintained in:

```text
src/shared/styles/
├── tokens.css
├── themes.css
└── global.css
```

| Stylesheet   | Responsibility                                  |
| ------------ | ----------------------------------------------- |
| `tokens.css` | Twenty-five shared structural design tokens.    |
| `themes.css` | Eight semantic color tokens and color schemes.  |
| `global.css` | Global presentation and accessibility defaults. |

The stylesheet entry point is `src/index.css`.

It imports the shared styles in the following order:

```css
@import './shared/styles/tokens.css';
@import './shared/styles/themes.css';
@import './shared/styles/global.css';
```

The entry point is imported by `src/main.tsx`.

The implementation does not require an external CSS framework, runtime
CSS-in-JS library, or separate design token build process.

### 6.5. Global Foundations

The implemented `global.css` contains:

```css
:root {
  font-family: var(--font-family-base);
  line-height: var(--line-height-base);
  font-weight: var(--font-weight-regular);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: var(--color-background);
  color: var(--color-text-primary);
  overflow-wrap: anywhere;
}

main {
  padding: var(--space-4);
}

a {
  color: var(--color-accent);
}

:where(a, button, input, select, textarea):focus-visible {
  outline: var(--focus-ring-width) solid var(--color-focus);
  outline-offset: var(--focus-ring-offset);
}
```

Global styles remain limited to application-wide responsibilities.

The Reader and Management layouts explicitly establish their own content
padding through the same spacing token.

These declarations do not introduce additive padding on the same element.

Component-specific styles may override global defaults when required by
their presentation responsibilities.

### 6.6. Component Styles

Component-specific styles remain colocated through CSS Modules.

Illustrative organization:

```text
Button.tsx
Button.module.css
Button.test.tsx
```

Vite provides the existing CSS Modules integration.

Shared styling infrastructure must remain independent of feature-specific
implementations.

Avoid unnecessary global selectors, duplicated literal design values,
excessive selector specificity, unnecessary `!important` declarations, and
complete theme-specific copies of component stylesheets.

### 6.7. Token Evolution and Local Values

Token names should communicate stable visual responsibilities.

Existing shared tokens should be reused before introducing new values.

Not every literal CSS declaration requires a global token.

The following values intentionally remain local:

| Value                   | Responsibility                        |
| ----------------------- | ------------------------------------- |
| `48rem`                 | Management desktop layout breakpoint. |
| `14rem`                 | Management navigation column width.   |
| `100vh` and `100dvh`    | Layout viewport height behavior.      |
| `minmax(0, 1fr)`        | Flexible grid track sizing.           |
| `z-index: 10`           | Skip link stacking position.          |
| `clip-path: inset(50%)` | Visually concealed skip link.         |
| `1px` hidden dimensions | Technical skip link concealment.      |

Additional tokens should represent meaningful reusable design decisions
rather than speculative abstractions.

## 7. Theme Management

### 7.1. Theme Preferences

The application implements two visual themes and three user-selectable
preferences.

| Preference | Internal Value | Interface Label |
| ---------- | -------------- | --------------- |
| System     | `system`       | Sistema         |
| Light      | `light`        | Claro           |
| Dark       | `dark`         | Escuro          |

The default preference is `system`.

The selected preference remains distinct from the resolved effective theme.

| Selected Preference | System Preference | Effective Theme |
| ------------------- | ----------------- | --------------- |
| System              | Light             | Light           |
| System              | Dark              | Dark            |
| Light               | Light             | Light           |
| Light               | Dark              | Light           |
| Dark                | Light             | Dark            |
| Dark                | Dark              | Dark            |

Explicit light and dark selections override system preference changes.

### 7.2. Theme Resolution

The ThemeProvider coordinates preference state and browser synchronization.

The provider remains above BrowserRouter, preserving theme state during
ordinary application navigation.

The root document receives the resolved theme through its `data-theme`
attribute.

The stylesheet declares support for both color schemes:

```css
:root {
  color-scheme: light dark;
}

:root[data-theme='light'] {
  color-scheme: light;
}

:root[data-theme='dark'] {
  color-scheme: dark;
}
```

Semantic color tokens use the native `light-dark()` function.

For example:

```css
--color-background: light-dark(#fafafa, #18181b);
```

Colors resolve according to the applicable element color-scheme context.

Components consume stable semantic token names rather than maintaining
separate light and dark stylesheets.

This approach also supports dedicated local color schemes, including the
Reader Layout.

Detailed provider lifecycle, state contracts, subscriptions, and dependency
boundaries are maintained in the
[Frontend Architecture](./ARCHITECTURE.md).

### 7.3. Theme Persistence

The selected preference is persisted in browser local storage using:

```text
metopa.theme
```

Only `system`, `light`, and `dark` are accepted persisted values.

The effective theme is not independently persisted.

| Condition                    | Current Behavior                    |
| ---------------------------- | ----------------------------------- |
| Missing persisted preference | Use system preference.              |
| Invalid persisted preference | Use system preference.              |
| Storage read failure         | Use system preference.              |
| Storage write failure        | Preserve selection in memory.       |
| Unavailable `matchMedia`     | Resolve system preference to light. |

Theme persistence contains only non-sensitive presentation state.

It must not include authentication credentials, session identifiers, private
user information, or protected backend resources.

Account-synchronized preferences and live cross-tab synchronization have
not been implemented.

### 7.4. Theme Initialization

Before React initializes, the stylesheet declares support for light and
dark color schemes.

The ThemeProvider restores the selected preference during state initialization
and applies the resolved theme through `useLayoutEffect`.

A separate pre-render theme initialization script has not been introduced.

The current implementation does not guarantee that the persisted explicit
preference is applied before the initial document paint.

A brief difference between the initial browser color scheme and the selected
preference may therefore occur during loading.

Additional initialization infrastructure should only be introduced when
observed browser behavior justifies it.

### 7.5. ThemeSelector

The ThemeSelector is implemented as a native HTML `select` associated with
the visible label `Tema`.

It displays the selected preference rather than the resolved effective
theme.

The available options are Sistema, Claro, and Escuro.

The control is available in:

- Main Layout.
- Management Layout — Studio.
- Management Layout — Moderation.
- Unknown route recovery through the Main Layout.

It is intentionally absent from public reading and creator preview.

The control consumes shared typography, spacing, border, radius, surface,
focus, and target sizing tokens.

Its implemented stylesheet is maintained in:

```text
src/shared/theme/ThemeSelector.module.css
```

```css
.selector {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  max-inline-size: 100%;
  font-size: var(--font-size-sm);
}

.control {
  min-block-size: var(--control-min-height);
  min-inline-size: var(--target-size-min);
  max-inline-size: 100%;
  padding: var(--space-2) var(--space-3);
  border: var(--border-width-default) solid var(--color-control-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
}
```

The control uses the global focus-visible convention without duplicating
its outline declarations.

ThemeSelector is a focused theme-specific component rather than a
general-purpose Select component.

### 7.6. Browser Compatibility

The current visual foundation targets modern browsers supporting:

- CSS Custom Properties.
- CSS `color-scheme`.
- CSS `light-dark()`.
- `prefers-color-scheme`.
- Media query change events.
- Browser storage.
- `:focus-visible`.
- Logical CSS sizing properties.

Support for native theme color resolution can be evaluated through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

The expected result in a compatible browser is `true`.

A parallel legacy theme implementation has not been introduced.

Complete cross-browser compatibility remains a separate validation
responsibility.

## 8. Responsive Design and Application Layouts

### 8.1. Responsive Strategy

The application follows a mobile-first responsive design strategy.

Base styles should support smaller viewports.

Larger layouts should be introduced when additional space permits.

Responsive behavior should adapt to content requirements rather than
specific device models.

Native CSS provides the primary responsive capabilities through Flexbox,
CSS Grid, relative dimensions, media queries, intrinsic sizing, wrapping,
and flexible content containers.

JavaScript-based viewport state should not be introduced when CSS can
correctly handle the corresponding presentation behavior.

Essential actions must not depend exclusively on hover interaction.

### 8.2. Content Width

Text-heavy interfaces should maintain comfortable reading widths.

Discovery collections may use additional horizontal space to display more
works.

Management interfaces should adapt forms, lists, and actions to available
space.

The reader should prioritize artwork size and proportions.

Feature-specific maximum content widths remain deferred until the
corresponding interfaces are implemented.

### 8.3. Application Layout Overview

| Layout     | Component          | Current Foundation                  |
| ---------- | ------------------ | ----------------------------------- |
| Main       | `MainLayout`       | Flexible public navigation.         |
| Reader     | `ReaderLayout`     | Dedicated dark reading environment. |
| Management | `ManagementLayout` | Mobile-first management workspace.  |

All three layouts are implemented and consume the shared visual foundation.

Their route selection, composition, and dependency responsibilities are
maintained in the [Frontend Architecture](./ARCHITECTURE.md).

### 8.4. Main Layout

The Main Layout supports public discovery, work details, authentication,
personal library, and unknown route recovery.

Its visual structure includes:

- Shared header.
- Text-based platform identification.
- Primary navigation.
- ThemeSelector.
- Keyboard-accessible skip link.
- Semantic main content region.

The header and navigation use flexible wrapping.

Header padding and navigation gaps consume `--space-4`.

The header uses `--color-surface` with a decorative bottom border.

The platform name uses the shared brand typography convention.

Current-page navigation uses `--font-weight-semibold`.

The current navigation does not depend on authentication state.

Session-aware navigation remains planned.

Styles are maintained in:

```text
src/app/layouts/MainLayout.module.css
```

### 8.5. Management Layout

The Management Layout supports Creator Studio and administrative moderation.

Its visual structure includes:

- Shared management header.
- Text-based platform identification.
- Return navigation to the public application.
- ThemeSelector.
- Keyboard-accessible skip link.
- Contextual management navigation.
- Responsive main content workspace.

The two management contexts are:

| Section      | Navigation Label | Destination         |
| ------------ | ---------------- | ------------------- |
| `studio`     | Studio           | `/studio`           |
| `moderation` | Moderação        | `/admin/moderation` |

The contexts do not expose each other's navigation links.

The selected section represents presentation context rather than
authorization.

#### Responsive Workspace

The base workspace uses:

```css
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  flex: 1;
}
```

On smaller viewports, navigation appears above the main content.

The desktop arrangement uses:

```css
@media (min-width: 48rem) {
  .workspace {
    grid-template-columns: 14rem minmax(0, 1fr);
    grid-template-rows: 1fr;
  }

  .navigation {
    border-right: var(--border-width-default) solid var(--color-border);
    border-bottom: 0;
  }
}
```

| Property                        | Value       |
| ------------------------------- | ----------- |
| Desktop layout breakpoint       | `48rem`     |
| Desktop navigation column width | `14rem`     |
| Navigation padding              | `--space-4` |
| Navigation item gap             | `--space-3` |
| Content padding                 | `--space-4` |

The breakpoint and navigation width correspond approximately to 768px and
224px with the usual 16px reference font size.

These values remain layout-specific rather than global design tokens.

#### Active Management Section

The Management Layout distinguishes current-page semantics from active
Studio section presentation.

Both visual states consume `--font-weight-semibold`.

```css
.navigation a[aria-current='page'],
.navigation .sectionActive {
  font-weight: var(--font-weight-semibold);
}
```

A descendant Studio route must not incorrectly identify the Studio landing
page as the current page.

Styles are maintained in:

```text
src/app/layouts/ManagementLayout.module.css
```

### 8.6. Reader Layout

The Reader Layout provides the dedicated structure for public reading and
creator preview.

It does not display general application navigation, management navigation,
the general application header, or ThemeSelector.

Its implemented stylesheet contains:

```css
.reader {
  min-height: 100vh;
  min-height: 100dvh;
  padding: var(--space-4);
  color-scheme: dark;
  background-color: var(--color-background);
  color: var(--color-text-primary);
}
```

Under ordinary color rendering, the local dark context resolves to:

| Property         | Resolved Value |
| ---------------- | -------------- |
| Background color | `#18181B`      |
| Text color       | `#FAFAFA`      |
| Color scheme     | `dark`         |

Entering or leaving the reader does not modify the selected application
theme, root document theme, or persisted preference.

Forced-colors environments may override ordinary reader colors according
to browser accessibility settings.

The layout provides a semantic main content region and supports vertically
growing content.

A skip link is not currently required because no repeated navigation block
precedes the reader's main content.

Styles are maintained in:

```text
src/app/layouts/ReaderLayout.module.css
```

Functional reading behavior remains planned.

### 8.7. Shared Responsive Conventions

The Reader and Management layouts use:

```css
min-height: 100vh;
min-height: 100dvh;
```

The standard viewport height declaration provides a fallback.

The dynamic viewport height declaration improves viewport representation
in supporting browsers.

Minimum height allows content to grow beyond the viewport.

The Main Layout navigation, Management Layout navigation, and management
content region use `min-width: 0` where appropriate.

ThemeSelector supports wrapping and constrains its maximum inline size
to the available space.

The application supports long text wrapping and does not introduce global
horizontal overflow suppression to conceal layout problems.

### 8.8. Responsive Validation References

Representative browser validation widths are:

| Category      | Reference Width |
| ------------- | --------------: |
| Small mobile  |           320px |
| Mobile        |           390px |
| Tablet        |           768px |
| Desktop       |          1280px |
| Large desktop |          1440px |

These widths are validation references rather than mandatory CSS
breakpoints.

Applicable validation should evaluate navigation wrapping, control sizing,
horizontal overflow, management navigation positioning, text readability,
focus visibility, zoom, and reflow.

Evaluation should include both ordinary themes and the relevant public and
preview reader contexts.

## 9. Shared Components and Interactive Controls

### 9.1. Component Strategy

The frontend uses an incremental application-owned design system.

An external UI component framework is not required for the initial MVP.

Shared components should:

- Provide focused and predictable interface behavior.
- Use appropriate native HTML semantics.
- Expose meaningful component properties.
- Support accessibility.
- Consume shared design tokens.
- Remain independent of feature-specific APIs.
- Include relevant automated tests.

Component reuse should follow actual requirements rather than speculative
future use cases.

### 9.2. Candidate Components

The following general-purpose components remain candidates for implementation.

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

The complete inventory is not required before functional feature
implementation begins.

The initial shared UI implementation should prioritize components required
by upcoming MVP functionality.

### 9.3. Existing Reusable Components

| Component     | Location            | Responsibility                 |
| ------------- | ------------------- | ------------------------------ |
| SkipLink      | `src/app/layouts/`  | Direct access to main content. |
| ThemeSelector | `src/shared/theme/` | Theme preference selection.    |

SkipLink remains layout-specific.

ThemeSelector remains theme-specific.

Neither component requires immediate conversion into a general-purpose
shared UI abstraction.

The `src/shared/ui` directory has not yet been established.

### 9.4. Action Hierarchy

Actions should reflect their relative importance within the current
interaction context.

Initial action categories include:

| Category    | Intended Responsibility                        |
| ----------- | ---------------------------------------------- |
| Primary     | Most important contextual action.              |
| Secondary   | Supporting action.                             |
| Subtle      | Lower-emphasis or text-based interaction.      |
| Destructive | Consequential resource removal or restriction. |

Exact component variants and visual treatments remain deferred until
implementation.

The most important next action should remain identifiable.

Navigation links should use appropriate anchor semantics.

Controls executing actions rather than navigating should use appropriate
button semantics.

### 9.5. Interactive States

Interactive components should account for relevant states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Disabled.
- Loading.

Hover feedback must not be the only mechanism identifying interactive
behavior.

Disabled and loading states should prevent uncontrolled duplicate
submissions when applicable.

Exact component-specific treatments will be defined during implementation.

### 9.6. Destructive Actions

Destructive actions must remain distinguishable from ordinary operations.

Examples include work deletion, draft installment deletion, page removal,
cover removal, and moderation restrictions.

Consequential operations require appropriate confirmation.

Color alone must not communicate the destructive nature of an action.

### 9.7. Interactive Target Sizing

Shared interactive target conventions use `--target-size-min` and
`--control-min-height`.

Current consumers include:

- Main Layout brand link.
- Main Layout navigation links.
- Management header return link.
- Management navigation links.
- Focused skip link.
- ThemeSelector control.

The ThemeSelector uses the preferred minimum control height.

The Management Layout textual brand is not interactive and does not
receive interactive target sizing.

Rendered dimensions and spacing must be evaluated in applicable browser
contexts.

## 10. Form Design

Functional forms remain planned.

The current ThemeSelector establishes an initial native control pattern
using the shared visual foundation.

### 10.1. Form Structure

Forms should provide:

- Persistent accessible field labels.
- Appropriate native input controls.
- Required-field information.
- Contextual guidance.
- Validation feedback.
- Submission actions.
- Loading and operation feedback.

Placeholder text must not replace persistent accessible labels.

Forms should prioritize a clear reading and interaction order.

Single-column layouts are preferred when they improve usability.

Multiple-column layouts may be introduced on larger viewports when they
preserve understandable field relationships.

### 10.2. Validation Feedback

Validation feedback should identify the affected field, explain the
problem, provide appropriate guidance, and preserve valid input where
possible.

Feedback must remain understandable without color alone.

Frontend validation must follow backend-supported constraints.

Backend validation remains authoritative.

### 10.3. File Upload Interfaces

Cover and page image upload interfaces should communicate:

- Supported file requirements.
- Selected files.
- Current upload state.
- Successful uploads.
- Failed uploads.
- Available retry actions.

File constraints must follow the backend contract.

Upload feedback must not imply byte-level progress when that information
is unavailable.

Successful uploads should remain distinguishable from failed uploads in
multi-file operations.

## 11. Content Discovery and Work Details

Functional discovery and work details remain planned for M04.

### 11.1. Work Collections

Public discovery should prioritize cover artwork and clear work
identification.

Collections should adapt to available viewport space, maintain consistent
spacing, support accessible navigation, and handle missing cover images.

The collection should avoid excessive decorative treatment.

### 11.2. Work Cards

Work cards may display:

- Cover image.
- Work title.
- Relevant work type.
- Selected contextual metadata.

Cards should remain concise.

The initial MVP does not require popularity rankings, engagement metrics,
or recommendation indicators.

Displayed information must follow the backend contract.

Cover presentation should preserve artwork proportions where practical.

A consistent cover container may be used to maintain an organized layout.

Images must not be unnecessarily distorted.

Missing covers should use neutral placeholders rather than visually
dominant decorative elements.

### 11.3. Search and Filtering

Search and genre filtering should remain easy to identify and operate.

The interface should provide appropriate labels, understandable active
search criteria, selected filter state, clear actions for removing criteria,
paginated navigation, and loading or empty-result feedback.

Advanced filtering beyond the approved MVP requirements is not required.

### 11.4. Work Details

The work details interface should communicate the identity and available
content of the selected work.

Visual priorities are:

1. Work identification.
2. Cover artwork.
3. Relevant work information.
4. Reading and resumption actions.
5. Published installment collection.
6. Contextual library and reporting actions.

Long descriptions should remain readable.

Personalized actions must not unnecessarily obstruct access to public
content.

Library and reading progress interactions remain planned for M06.

Reporting interactions remain planned for M09.

### 11.5. Current Representation

The home route currently displays:

```text
Metopa

Plataforma de publicação e leitura de narrativas visuais.
```

The public work details route displays the temporary heading
`Detalhes da obra`.

Both use the Main Layout.

Work collections, cover artwork, metadata, functional search, genre
filters, pagination, and backend retrieval have not yet been implemented.

## 12. Reading Experience

The reading experience is a central design responsibility of Metopa.

It should provide an immersive, minimal, and content-focused environment.

The dedicated Reader Layout is implemented.

Functional artwork presentation, reader controls, reading modes, reading
direction, progress, and protected preview access remain planned.

### 12.1. Artwork Presentation

Published artwork must:

- Preserve original proportions.
- Preserve original colors.
- Preserve page ordering.
- Remain visually prominent.
- Adapt appropriately to available viewport space.
- Avoid unnecessary surrounding decoration.

Pages must not be stretched to arbitrary dimensions.

Application themes must not apply automatic artwork inversion, unnecessary
color filters, or theme-dependent recoloring.

### 12.2. Paged Reading

Paged reading presents content according to the configured presentation
mode and reading direction.

The interface should provide:

- Clear previous and next actions.
- Current reading position.
- Appropriate first and last page behavior.
- Accessible navigation controls.
- Contextual installment navigation.

Navigation must respect the reading direction configured for the work.

### 12.3. Continuous Reading

Continuous reading presents ordered page content in a continuous layout.

The interface should preserve page order and artwork proportions, support
progressive content loading, avoid unnecessary visual separators, and
communicate the current reading position where appropriate.

### 12.4. Reader Controls

Potential controls include:

- Previous page.
- Next page.
- Reading position indicator.
- Previous installment.
- Next installment.
- Return to work details.
- Exit preview.

Controls should remain available when relevant to the current presentation
mode and reading context.

Unavailable actions should not be presented as active controls.

### 12.5. Reader Feedback

The reader should communicate content loading, page loading failures,
unavailable installments, end-of-content conditions, and relevant retry
actions.

Reading progress failures should not unnecessarily interrupt public reading.

### 12.6. Creator Preview

Creator preview should reuse appropriate reader presentation components.

The interface must clearly identify the preview context and provide
navigation back to the installment editor.

Preview interactions must not record personal reading progress.

Public reading and creator preview retain distinct resource access
responsibilities.

### 12.7. Current Reader Routes

Both reading contexts use the shared Reader Layout.

| Context         | Route                                                       |
| --------------- | ----------------------------------------------------------- |
| Public reading  | `/works/:workId/read/:installmentId`                        |
| Creator preview | `/studio/works/:workId/installments/:installmentId/preview` |

The temporary headings are `Leitor` and `Pré-visualização`.

Both contexts use corresponding document titles and the dedicated dark
presentation described in Section 8.6.

The established layout does not constitute a completed reading experience.

## 13. Creator Studio and Moderation Design

### 13.1. Creator Studio

Creator Studio should provide clear and functional content management
interfaces.

The visual approach prioritizes resource identification, readable metadata,
publication state, predictable forms, contextual actions, and reliable
operation feedback.

Owned work collections should communicate relevant work information and
visibility states.

Creation and editing interfaces should reuse appropriate form
presentation.

Cover management and installment actions should remain clearly associated
with the selected work.

### 13.2. Installment Editor

The installment editor should distinguish:

- Installment metadata.
- Publication state.
- Existing pages.
- Upload operations.
- Page organization.
- Preview actions.
- Publication actions.

The interface must reflect restrictions associated with published
installments.

Uploaded pages should display clear ordering information.

Page reordering must provide an accessible interaction mechanism.

Drag-and-drop may be introduced as an additional interaction but must not
be the only available reordering mechanism.

The interface should communicate successful and failed page operations.

Publication actions should be visually distinct from ordinary editing
actions.

The confirmation interface must identify the affected installment and
communicate the consequences of publication.

The resulting publication state must follow the backend response.

### 13.3. Administrative Moderation

Administrative moderation should prioritize clarity and reliable
decision-making.

The interface should present report identification, relevant report
information, current status, available actions, and contextual feedback.

Report details remain within a contextual panel rather than a separate
primary screen.

Unnecessary dashboard complexity should be avoided.

Consequential moderation actions require appropriate confirmation.

Report and work states must not rely exclusively on colored indicators.

### 13.4. Current Management Foundation

Creator Studio and administrative moderation use the established Management
Layout with their corresponding presentation contexts.

The visual foundation provides contextual navigation, return navigation,
theme selection, responsive workspace organization, semantic content
regions, and keyboard-accessible skip navigation.

Work management, installment editing, and moderation routes currently
render temporary placeholders.

Functional creator responsibilities remain planned for M07 and M08.

Functional moderation remains planned for M09.

The existence of a management presentation context does not establish
authentication, authorization, or resource ownership.

## 14. Interface States and Language

### 14.1. Shared Interface States

Common interface states should remain visually consistent throughout the
application.

| State        | Presentation Responsibility                         |
| ------------ | --------------------------------------------------- |
| Loading      | Communicate that an operation is in progress.       |
| Empty        | Explain absent content and relevant next actions.   |
| Error        | Explain failure and provide recovery when possible. |
| Success      | Confirm successfully completed operations.          |
| Confirmation | Explain the requested action and its consequences.  |

Loading feedback should remain proportionate to the operation.

Excessive or distracting loading animations should be avoided.

Empty states should identify the missing content and provide a relevant
next action when available.

Error feedback should remain clear, contextual, accessible, and actionable.

Internal exceptions and stack traces must not be displayed to users.

Success feedback must only follow confirmed operation completion.

A global notification system is not required before actual interaction
requirements justify it.

### 14.2. Confirmation Interfaces

Confirmation interfaces should:

- Identify the affected resource.
- Describe the requested action.
- Explain relevant consequences.
- Provide clear confirmation and cancellation.
- Prevent uncontrolled duplicate actions.

Modal dialogs must provide appropriate keyboard interaction, focus
containment, and focus restoration.

### 14.3. Unknown Route State

The current client-side unknown route representation provides:

| Element     | Content                                                |
| ----------- | ------------------------------------------------------ |
| Heading     | Página não encontrada                                  |
| Description | A página solicitada não existe ou não está disponível. |
| Action      | Voltar ao início                                       |
| Destination | `/`                                                    |

The fallback uses the Main Layout, including ThemeSelector.

It provides recovery navigation and participates in the shared document
title and navigation focus behavior.

It is not a general-purpose ErrorState component.

Missing backend resources, restricted content, unpublished content, HTTP
failures, authentication failures, authorization failures, and rendering
errors remain distinct responsibilities.

General-purpose shared state components have not yet been implemented.

### 14.4. Interface Language

The user-facing interface uses Brazilian Portuguese (`pt-BR`).

Interface text should prioritize clarity, conciseness, consistent
terminology, understandable instructions, and contextual feedback.

Technical documentation and source code identifiers remain in English.

Backend technical terminology should not be exposed directly when clearer
user-facing wording is available.

The HTML document identifies the interface language as `pt-BR`.

Complete internationalization infrastructure remains outside the initial
MVP scope.

### 14.5. Established Interface Terminology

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
| Management navigation    | Gerenciamento          |
| Skip link                | Ir para o conteúdo     |
| Theme selector           | Tema                   |
| System theme preference  | Sistema                |
| Light theme preference   | Claro                  |
| Dark theme preference    | Escuro                 |

The retained `Creator Studio` terminology represents the established product
area name.

Temporary descriptions should evolve as functional pages become available.

Interface messages must describe actual resource states and available actions.

Placeholder wording should not be preserved solely to avoid updating
automated tests.

## 15. Accessibility

The frontend targets WCAG 2.2 Level AA accessibility requirements.

This target guides implementation and validation.

It does not represent an existing claim of complete accessibility
conformance.

Reference: [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).

### 15.1. Semantic HTML

Prefer native HTML elements for their intended responsibilities.

Relevant elements include `header`, `nav`, `main`, `section`, `article`,
`button`, `form`, `label`, and `select`.

Visual styling must preserve semantic meaning and usability.

Interactive elements require understandable accessible names.

Labels and instructions should remain associated with their corresponding
controls.

Navigation regions should have understandable names when multiple
navigation contexts exist.

Icon-only controls require appropriate accessible naming.

### 15.2. Keyboard Interaction

Essential functionality must support keyboard interaction.

Relevant responsibilities include logical focus order, visible focus
indicators, accessible navigation, operable form controls, accessible
dialogs, and keyboard-accessible page organization.

Essential actions must not require pointer interaction.

Hover tooltips must not be the only means of understanding important
controls.

### 15.3. Color Contrast

Applicable WCAG AA contrast requirements include:

| Responsibility                        | Minimum Contrast |
| ------------------------------------- | ---------------: |
| Ordinary text                         |            4.5:1 |
| Large text                            |              3:1 |
| Essential non-text visual information |              3:1 |

Relevant criteria include:

- 1.4.3 — Contrast (Minimum).
- 1.4.11 — Non-text Contrast.

Purely decorative separators do not independently require the same contrast
as essential interactive boundaries.

The implemented palette contrast calculations are documented in Section 3.3.

Future component states must evaluate their own actual color combinations.

### 15.4. Main Content and Navigation Focus

Each shared layout provides one primary semantic main content region.

The established content target is:

```tsx
<main id="main-content" tabIndex={-1}>
  <Outlet />
</main>
```

The negative tab index enables programmatic focus without adding an
ordinary sequential keyboard navigation stop.

Feature pages must not introduce nested main regions or duplicate the
established content identifier.

The current navigation focus policy is:

| Navigation Context      | Focus Behavior                    |
| ----------------------- | --------------------------------- |
| Initial rendering       | Preserve initial browser focus.   |
| Pathname change         | Focus the main content.           |
| Search parameter change | Preserve current focus.           |
| Fragment-only change    | No pathname-based focus transfer. |

The policy prevents unnecessary focus transfers during interactions that
only update search parameters.

Dialog focus, form validation focus, asynchronous content changes, reader
position restoration, and specialized scroll restoration require contextual
implementation.

### 15.5. Skip Link

The Main and Management layouts provide a keyboard-accessible skip link
with the label `Ir para o conteúdo`.

The target is `#main-content`.

Activation transfers focus programmatically without introducing a
fragment-only navigation entry.

The implemented `SkipLink.module.css` contains:

```css
.skipLink {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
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
  min-inline-size: var(--target-size-min);
  min-block-size: var(--target-size-min);
  max-width: calc(100% - var(--space-4));
  padding: var(--space-3) var(--space-4);
  overflow: visible;
  clip-path: none;
  white-space: normal;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  outline: var(--focus-ring-width) solid var(--color-focus);
  outline-offset: var(--focus-ring-offset);
}

@media (forced-colors: active) {
  .skipLink:focus {
    background-color: Canvas;
    color: CanvasText;
  }
}
```

The link remains available to keyboard navigation while visually concealed.

The component intentionally uses `:focus` for its visible state rather
than relying exclusively on `:focus-visible`.

This preserves its reveal behavior whenever it receives focus.

### 15.6. Current Page and Document Titles

The application distinguishes semantic current-page identification from
visual active-section presentation.

The Studio landing link receives current-page semantics only when that
linked page is the current page.

A separate active-section match identifies Studio descendant routes.

The visual presentation follows Section 8.5.

Document titles follow the established convention:

| Context     | Title Format           |
| ----------- | ---------------------- |
| Home route  | `Metopa`               |
| Other pages | `Page title \| Metopa` |

Future functional pages should preserve meaningful document titles and may
include resource-specific information.

### 15.7. Focus Indicators

Shared focus indicators consume the focus tokens defined in Section 6.2.

The global focus-visible rule is maintained in `global.css`, as documented
in Section 6.5.

The `:where()` selector keeps specificity low, allowing component-specific
refinement when necessary.

ThemeSelector consumes the shared focus convention.

The programmatically focusable main content element remains outside the
custom interactive selector, preserving its native focus behavior.

The application does not globally remove focus outlines.

Modal dialogs should prevent inappropriate interaction with background
content and restore focus to an appropriate location when closed.

Focus indicators must not be removed without providing an appropriate
replacement.

### 15.8. Interactive Targets, Zoom, and Reflow

The minimum target and preferred control height tokens are defined in
Section 6.3.

WCAG 2.2 Level AA criterion 2.5.8 — Target Size (Minimum) establishes a
24-by-24 CSS pixel minimum for applicable targets, subject to its defined
exceptions.

Criterion 1.4.10 — Reflow establishes requirements for applicable content
at reduced viewport dimensions.

Browser validation should evaluate:

- Actual rendered interactive target dimensions.
- Sufficient spacing between adjacent targets.
- Text and content preservation at 200% zoom.
- Applicable reflow at a width equivalent to 320 CSS pixels.
- Focus visibility near viewport boundaries.
- Continued access to navigation and controls.

A 400% zoom level from a 1280 CSS pixel viewport provides one relevant
reflow evaluation scenario.

Responsive declarations and minimum sizing tokens do not independently
establish compliance with these criteria.

### 15.9. Forced-Colors Accessibility

The implemented forced-colors adaptations use native system colors, as
documented in Section 3.5.

The focused skip link and essential interactive boundaries should remain
identifiable when system accessibility colors are active.

The application preserves automatic browser color adjustments.

Browser emulation may support initial evaluation but does not replace
validation in real supported forced-colors environments.

### 15.10. Dynamic Feedback

Important asynchronous feedback should be communicated to assistive
technologies when appropriate.

Relevant examples include validation messages, upload status, operation
failures, successful submissions, and important resource state changes.

Live announcements should avoid unnecessary repetition.

Loading, success, and error presentation must remain understandable
without relying exclusively on visual or color changes.

### 15.11. Images and Artwork

Image alternatives should reflect the purpose of the image.

Decorative images may use empty text alternatives when appropriate.

Cover images and published pages should have suitable accessible
identification.

The initial MVP does not assume that the backend provides complete textual
descriptions or transcripts for every published page.

Generic page identification is not equivalent to an accessible description
of the artwork's narrative content.

Content-level accessibility limitations must remain explicit.

### 15.12. Reduced Motion

Non-essential motion should respect the user's reduced motion preference.

Animations must not be required to understand important information.

The current theme and navigation implementation does not depend on custom
animation.

### 15.13. Accessibility Validation Boundaries

Accessibility validation should combine semantic markup review, keyboard
interaction, contrast evaluation, automated component tests, appropriate
browser evaluation, manual accessibility review, and assistive technology
evaluation where applicable.

The existing automated suite verifies selected structural, navigation,
focus, and theme interaction behavior.

Automated DOM-based testing does not independently establish:

- Complete keyboard interaction in real browsers.
- Actual visual focus indicator quality.
- Screen reader compatibility.
- Complete component-state contrast.
- Actual responsive geometry and reflow.
- Complete artwork accessibility.
- Forced-colors compatibility.
- WCAG 2.2 Level AA conformance.

Manual browser validation must reflect scenarios actually performed and
explicitly recorded.

Detailed procedures and validation evidence are maintained in the
[Testing Strategy](./TESTING.md).

## 16. Design System Validation and Evolution

### 16.1. Current Implementation Status

| Responsibility                      | Status                   |
| ----------------------------------- | ------------------------ |
| Editorial visual direction          | Selected                 |
| Initial platform identification     | Implemented; provisional |
| Definitive wordmark and symbol      | Not finalized            |
| Structural and semantic tokens      | Implemented              |
| Light and dark palettes             | Implemented              |
| Shared typography and spacing       | Implemented              |
| Border and radius conventions       | Implemented              |
| Global styles and CSS Modules       | Implemented              |
| Three shared application layouts    | Implemented              |
| Responsive layout foundations       | Implemented              |
| Application theme management        | Implemented              |
| Theme preference persistence        | Implemented              |
| Native theme selection              | Implemented              |
| Dedicated dark reader presentation  | Implemented              |
| Structural navigation accessibility | Implemented              |
| Shared focus styling                | Implemented              |
| Interactive target sizing           | Implemented              |
| Initial forced-colors adaptations   | Implemented              |
| General-purpose shared components   | Planned                  |
| Semantic operation colors           | Planned                  |
| Functional feature interfaces       | Planned                  |
| Complete accessibility conformance  | Not established          |

The implemented foundation contains 33 design tokens, two visual themes,
and three theme preferences.

No additional production or development dependencies were introduced
during the design tokens implementation.

### 16.2. Automated Validation

The consolidated local validation recorded on December 7, 2026, completed
successfully.

The validation included formatting, static analysis, TypeScript validation,
automated tests, production build generation, and a consolidated V8
coverage report.

All 55 automated tests across seven test files passed.

The automated suite covers application composition, routing, navigation,
theme resolution, preference persistence, browser storage failure handling,
native theme selection, and selected accessibility-related interactions.

Detailed coverage measurements, test scenarios, and historical validation
baselines are maintained in the [Testing Strategy](./TESTING.md).

Production bundle measurements and dependency information are maintained
in the [Technology Stack](./TECH_STACK.md).

These results do not establish complete visual or browser-level validation.

### 16.3. Remaining Manual Visual Validation

Applicable browser validation should evaluate:

- Light and dark theme rendering.
- System preference changes.
- Explicit theme selection.
- Preference persistence after reload.
- Theme continuity during navigation.
- Dedicated public and preview reader presentation.
- Native control appearance and essential boundaries.
- Focus indicator visibility.
- Keyboard navigation and skip link activation.
- Representative responsive viewport widths.
- Interactive target dimensions.
- Browser zoom and reflow.
- Forced-colors presentation where available.
- Initial theme presentation.
- Unexpected browser console errors.

Complete manual validation results have not yet been established through
explicit recorded evidence for this documentation snapshot.

Unavailable environments and unverified scenarios must be documented as
limitations rather than reported as successful checks.

Documentation refinement and protected pull request integration also
remain pending.

### 16.4. Next Implementation Stage

Following successful integration of `feature/design-tokens`, development
will proceed with:

```text
feature/shared-ui
```

The next branch should introduce general-purpose reusable interface
components according to actual MVP requirements.

Initial candidates include buttons, form controls, loading indicators,
empty states, error states, and confirmation interfaces.

The implementation should preserve:

- Existing structural and semantic design tokens.
- Light and dark theme behavior.
- Native HTML semantics.
- Shared focus conventions.
- Interactive target sizing.
- Responsive presentation.
- Established architectural boundaries.
- Relevant automated regression coverage.

Additional visual tokens should only be introduced when justified by
actual shared component requirements.

The complete candidate component inventory is not required before
functional feature development begins.

Detailed branch planning and completion criteria are maintained in the
[Frontend Roadmap](./ROADMAP.md).

### 16.5. Deferred Design Decisions

The following decisions remain deferred:

- Definitive wordmark styling.
- Final brand symbol.
- Additional semantic operation color values.
- Complete shared component inventory.
- Final component variants.
- Icon library adoption.
- Shared elevation or shadow conventions.
- Additional motion conventions.
- Feature-specific responsive dimensions.
- Automated visual regression infrastructure.
- Additional browser compatibility fallbacks.
- Separate pre-render theme initialization.

Deferring these decisions does not remove approved functional or
accessibility requirements.

### 16.6. Design System Boundaries

The initial MVP does not require:

- An external UI component framework.
- A CSS utility framework.
- A runtime CSS-in-JS library.
- A dedicated animation framework.
- A paid font service.
- A separate design token build system.
- A standalone component documentation platform.
- A complete component library before feature development.

Tools such as Storybook may be reconsidered when component complexity or
documentation requirements justify them.

The design system establishes visual and interaction conventions.

It does not independently implement backend communication, authentication,
authorization, resource ownership, publication rules, moderation decisions,
or business data persistence.

Shared visual components must remain independent of feature-specific
backend operations.

### 16.7. Incremental Evolution

Design changes should be motivated by user requirements, accessibility
findings, responsive behavior, interaction consistency, component reuse,
observed usability limitations, or maintainability concerns.

Changes to shared visual foundations should consider their impact across
existing application interfaces.

New component variants and tokens should not be introduced without an
identifiable implementation responsibility.

Documentation must remain synchronized with implemented visual values,
approved design decisions, established conventions, and verified validation
findings.

Proposed examples must remain distinguishable from actual source code.

Detailed implementation history and validation evidence should remain in
their corresponding reference documents.

Final MVP stabilization should include responsive review, theme consistency,
accessibility evaluation, component consistency, reading experience review,
browser compatibility, and relevant visual regression investigation.

Stabilization does not replace incremental visual and accessibility
review throughout development.

The design system should remain small enough to understand, maintain,
and evolve alongside the application.

Its primary objective is to support visual storytelling through a clear,
accessible, reliable, and unobtrusive user interface.
