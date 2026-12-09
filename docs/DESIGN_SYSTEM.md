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

| Development Branch          | Status                                        |
| --------------------------- | --------------------------------------------- |
| `feature/application-shell` | Completed and integrated — PR #6              |
| `feature/design-tokens`     | Completed and integrated — PR #7              |
| `feature/shared-ui`         | Implementation validated; integration pending |

The Application Shell was integrated into `main` through pull request #6,
with merge commit `3fa7fa5`.

The Design Tokens branch was integrated into `main` through pull request #7
on December 8, 2026, with merge commit `f8ee835`.

Pull request validation and post-merge continuous integration completed
successfully.

The latest validated Shared UI code reference is `8095882`.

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
- Six reusable shared UI components.
- Primary and secondary button variants.
- Native form controls with accessible field feedback.
- Reusable loading, error, and empty interface states.
- CSS-based loading animation with reduced-motion support.

Consolidated local automated validation was successfully executed on
December 8, 2026, following manual browser review and removal of the
temporary Shared UI development preview.

All 94 automated tests across 13 test files passed.

The developer confirmed successful manual browser review, including
component presentation in Light, Dark, and System theme modes.

All 21 queried CSS custom properties were available.

The Shared UI implementation preserves the existing design token inventory,
technology stack, application layouts, and routing structure.

No additional production or development dependencies were introduced.

Documentation closure, protected pull request integration, and post-merge
validation remain pending for Shared UI.

Detailed validation evidence and limitations are maintained in the
[Testing Strategy](./TESTING.md).

The initial shared UI components are implemented but are not yet consumed
by functional application screens.

Functional feature interfaces and additional shared components remain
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

The initial shared UI components communicate their responsibilities
through native controls, typography, and explicit textual feedback.

The LoadingIndicator uses a decorative CSS spinner rather than an
external icon or animation library.

### 2.4. Motion and Transitions

Motion should remain restrained and should only be introduced when it improves
interaction clarity.

Potential uses include subtle interaction feedback, contextual panel
transitions, and loading feedback.

Non-essential motion must respect reduced motion preferences.

Animations must not unnecessarily delay interactions, obscure important
information, reduce focus visibility, or alter published artwork.

The initial LoadingIndicator introduces a focused CSS animation.

| Property            | Implemented Convention                    |
| ------------------- | ----------------------------------------- |
| Animation           | Circular spinner rotation.                |
| Rotation duration   | 800 milliseconds.                         |
| Timing function     | Linear.                                   |
| Iteration           | Infinite while the indicator is rendered. |
| Animation condition | `prefers-reduced-motion: no-preference`.  |
| Reduced motion      | Static indicator with textual feedback.   |

The default spinner presentation is static.

Animation is enabled only when the user's motion preference permits it.

The loading message remains available regardless of animation behavior.

The animation duration remains a component-specific value rather than a
global motion token.

The current implementation does not introduce decorative animation
infrastructure, an animation library, or animated theme transitions.

Additional motion conventions remain subject to actual interface
requirements.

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

The initial shared UI components consume the established semantic colors
without introducing additional palette values.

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

The initial Shared UI implementation reuses the existing semantic colors.

The unchanged palette calculations do not replace evaluation of actual
component states, including primary actions, disabled controls, loading
presentation, and focus indicators.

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
justify them.

The initial form controls identify errors through explicit textual feedback
using the prefix `Erro:` and the established primary text color.

ErrorState identifies operational failures through contextual titles,
messages, and appropriate semantic markup.

EmptyState identifies legitimate absence of content through contextual
titles and messages.

LoadingIndicator uses the established accent color for the decorative
spinner and the secondary text color for its message.

No dedicated error, success, warning, information, or destructive color
token has been introduced.

Messages and status indicators must communicate their meaning through text
or other accessible information in addition to color.

The absence of dedicated operation colors does not prevent implementation
of accessible operation feedback.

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

The shared form control stylesheet establishes:

```css
@media (forced-colors: active) {
  .control {
    border-color: ButtonText;
  }

  .control:disabled {
    border-color: GrayText;
    color: GrayText;
  }
}
```

The LoadingIndicator uses `CanvasText` for the spinner border while
preserving the transparent border segment.

The shared interface state stylesheet uses `CanvasText` for the
container border.

Native browser color adjustments remain enabled.

The application must respect user-selected accessibility color settings
rather than force the ordinary Metopa palette.

Actual forced-colors presentation requires browser-level validation.

The presence of forced-colors declarations does not independently establish
compatibility with every supported operating system and browser environment.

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

| Responsibility                   | Token                    |
| -------------------------------- | ------------------------ |
| Base font family                 | `--font-family-base`     |
| Base font weight                 | `--font-weight-regular`  |
| Base line height                 | `--line-height-base`     |
| Platform identification size     | `--font-size-lg`         |
| Platform identification weight   | `--font-weight-bold`     |
| Current-page navigation          | `--font-weight-semibold` |
| Active Studio section            | `--font-weight-semibold` |
| Management navigation heading    | `--font-weight-semibold` |
| Theme selector typography        | `--font-size-sm`         |
| Shared form control labels       | `--font-size-sm`         |
| Shared form control label weight | `--font-weight-medium`   |
| Field descriptions               | `--font-size-sm`         |
| Field error messages             | `--font-size-sm`         |
| Field error emphasis             | `--font-weight-semibold` |
| Loading indicator message        | `--font-size-sm`         |
| Interface state titles           | `--font-size-lg`         |
| Interface state title weight     | `--font-weight-semibold` |
| Interface state messages         | `--font-size-sm`         |

Input and Select preserve inherited typography through `font: inherit`.

ErrorState and EmptyState use semantic level-two headings.

Their consumers remain responsible for integrating these headings into
an appropriate document hierarchy.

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

| Responsibility                         | Token       |
| -------------------------------------- | ----------- |
| Main content padding                   | `--space-4` |
| Header padding and item gap            | `--space-4` |
| Main navigation gap                    | `--space-4` |
| Management navigation padding          | `--space-4` |
| Management navigation item gap         | `--space-3` |
| Reader content padding                 | `--space-4` |
| Skip link top and left offsets         | `--space-2` |
| Focused skip link vertical padding     | `--space-3` |
| Focused skip link horizontal padding   | `--space-4` |
| Theme selector label gap               | `--space-2` |
| Theme selector vertical padding        | `--space-2` |
| Theme selector horizontal padding      | `--space-3` |
| Shared form field item gap             | `--space-1` |
| Shared form control vertical padding   | `--space-2` |
| Shared form control horizontal padding | `--space-3` |
| Loading indicator item gap             | `--space-2` |
| Loading spinner dimensions             | `--space-4` |
| Interface state container padding      | `--space-4` |
| Interface state item gap               | `--space-3` |

Component-specific structural dimensions may remain local.

Shared components own their internal spacing.

Consumers remain responsible for spacing between separate components,
form fields, screen sections, and feature-specific content.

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

The ThemeSelector, shared form controls, Button, and interface state
containers consume the small radius convention.

The interface state container border provides decorative separation
rather than an essential interactive boundary.

The medium radius remains available for forthcoming component and
feature requirements.

Fully rounded elements should only be used when justified by their purpose.

The LoadingIndicator uses `border-radius: 50%` to establish its circular
spinner geometry.

Artwork must not be unnecessarily cropped or altered through decorative
styling.

### 5.4. Surfaces

The application distinguishes primary backgrounds from component surfaces
through semantic colors.

| Element                   | Color Token          |
| ------------------------- | -------------------- |
| Application body          | `--color-background` |
| Main Layout header        | `--color-surface`    |
| Management header         | `--color-surface`    |
| Management navigation     | `--color-surface`    |
| ThemeSelector control     | `--color-surface`    |
| Focused skip link         | `--color-surface`    |
| Reader background         | `--color-background` |
| Secondary Button          | `--color-surface`    |
| Enabled Input and Select  | `--color-surface`    |
| Disabled Input and Select | `--color-background` |
| ErrorState container      | `--color-surface`    |
| EmptyState container      | `--color-surface`    |

The primary Button uses the semantic accent color to establish action
emphasis.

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

The initial shared UI components do not require additional elevation
conventions.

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

The initial Shared UI implementation preserves the complete existing
token inventory.

No additional structural, semantic, motion, or component-specific global
tokens were introduced.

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

Button, Input, and Select consume the global interactive focus convention.

Their component styles do not require a separate theme-dependent focus
system.

These values do not independently establish compliance with every applicable
focus accessibility criterion.

### 6.3. Interactive Target Tokens

| Token                  | Value     | Responsibility            |
| ---------------------- | --------- | ------------------------- |
| `--target-size-min`    | `24px`    | Minimum target dimension. |
| `--control-min-height` | `2.75rem` | Preferred control height. |

The preferred control height corresponds to 44px at a 16px root font size.

Button, Input, and Select use the established minimum control height
convention.

Individual component sizing may differ according to its native control
behavior and responsive responsibilities.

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

Shared UI CSS Modules consume these globally available custom properties.

They do not establish independent global palettes or duplicate the
structural token declarations.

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

Shared controls preserve the established global focus-visible behavior.

### 6.6. Component Styles

Component-specific styles remain colocated through CSS Modules.

The implemented Button organization is:

```text
Button/
├── Button.tsx
├── Button.module.css
└── Button.test.tsx
```

Closely related components may share a CSS Module when their visual
responsibilities are genuinely common.

The shared form control organization is:

```text
shared/ui/
├── Input/
│   ├── Input.tsx
│   └── Input.test.tsx
├── Select/
│   ├── Select.tsx
│   └── Select.test.tsx
└── FormControl.module.css
```

The initial Shared UI implementation contains four CSS Modules.

| Stylesheet                    | Consumers                  |
| ----------------------------- | -------------------------- |
| `Button.module.css`           | Button.                    |
| `FormControl.module.css`      | Input and Select.          |
| `LoadingIndicator.module.css` | LoadingIndicator.          |
| `InterfaceState.module.css`   | ErrorState and EmptyState. |

Button and LoadingIndicator maintain their own component-specific
stylesheets.

Input and Select reuse their form control presentation.

ErrorState and EmptyState reuse their interface state presentation.

Shared CSS Modules should represent common visual responsibilities without
requiring unrelated components to share behavior.

The initial implementation does not require a generic FormField or
InterfaceState React abstraction.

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
| `50%` border radius     | Loading spinner circular geometry.    |
| `800ms`                 | Loading spinner rotation duration.    |
| `360deg`                | Complete spinner rotation.            |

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

The six shared UI components consume the applicable CSS color-scheme
context.

They do not directly access ThemeProvider, `useTheme()`, browser storage,
or document theme attributes.

This preserves component independence while providing consistent
theme-aware presentation.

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

The introduction of the shared Select component does not modify the
existing ThemeSelector implementation or its ownership.

Migration should only occur if a concrete reuse benefit is established
without compromising the compact header presentation.

### 7.6. Browser Compatibility

The current visual foundation targets modern browsers supporting:

- CSS Custom Properties.
- CSS `color-scheme`.
- CSS `light-dark()`.
- `prefers-color-scheme`.
- `prefers-reduced-motion`.
- Media query change events.
- Browser storage.
- `:focus-visible`.
- Logical CSS sizing properties.
- Native CSS animations.

Support for native theme color resolution can be evaluated through:

```js
CSS.supports('color', 'light-dark(#ffffff, #18181b)')
```

The expected result in a compatible browser is `true`.

A parallel legacy theme implementation has not been introduced.

The initial Shared UI implementation preserves native control behavior.

The precise presentation of native input controls, select controls,
disabled states, and accessibility color adaptations may vary between
browser and operating system environments.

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

Shared controls should adapt to the width of their containing interface
rather than establish fixed feature-level content dimensions.

Input and Select use the available inline space.

ErrorState, EmptyState, and LoadingIndicator constrain their presentation
to the available inline space.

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

Shared UI components are designed to consume the inherited local
color-scheme context when introduced into functional reader interfaces.

Their actual reader integration remains planned.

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

The shared form controls use flexible inline sizing:

```css
inline-size: 100%;
min-inline-size: 0;
min-block-size: var(--control-min-height);
```

Their field containers also use `min-inline-size: 0` to support
composition within flexible layouts.

LoadingIndicator uses a flexible inline presentation, preserves its
spinner dimensions, and supports long message wrapping.

ErrorState and EmptyState use a vertical flexible arrangement with
contextual actions positioned below their messages.

Their shared container constrains maximum inline size and permits long
content wrapping.

Consumers remain responsible for surrounding layout dimensions, component
grouping, and responsive spacing.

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

Shared component evaluation should also consider:

- Long button labels.
- Long field labels and descriptions.
- Field error messages.
- Native selection controls.
- Long loading messages.
- Interface state titles and contextual messages.
- Optional action placement.

Evaluation should include both ordinary themes and the relevant public and
preview reader contexts.

The recorded local Shared UI browser review does not independently
establish correct presentation at every reference width or within every
future feature composition.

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

Native HTML controls should be preserved when they satisfy applicable
interaction requirements.

Visual consistency does not require replacing native browser behavior.

The initial implementation establishes six general-purpose shared UI
components.

Their source code is maintained in:

```text
src/shared/ui/
```

Each component has a dedicated implementation and automated test file.

Component-specific and shared CSS Modules establish visual presentation.

The components receive contextual data and behavior through explicit
properties rather than retrieving backend resources directly.

### 9.2. Shared Component Inventory

The initial implemented and remaining candidate components are:

| Component          | Responsibility                              | Status      |
| ------------------ | ------------------------------------------- | ----------- |
| Button             | User actions.                               | Implemented |
| Input              | Text and other input controls.              | Implemented |
| Textarea           | Multiline text input.                       | Planned     |
| Select             | Selection from available options.           | Implemented |
| Checkbox           | Independent or multiple selections.         | Planned     |
| Dialog             | Contextual modal interactions.              | Planned     |
| ConfirmationDialog | Confirmation of consequential operations.   | Planned     |
| LoadingIndicator   | Operation or retrieval feedback.            | Implemented |
| EmptyState         | Empty collection presentation.              | Implemented |
| ErrorState         | Recoverable or contextual failure feedback. | Implemented |
| Pagination         | Navigation between result pages.            | Planned     |
| Badge              | Concise status information.                 | Planned     |

The six implemented components constitute the initial Shared UI scope
of M02.

The remaining candidates should be introduced incrementally when
functional requirements justify their implementation.

The complete inventory is not required before functional feature
implementation begins.

### 9.3. Existing Reusable Components

The current reusable component organization includes:

| Component        | Location                          |
| ---------------- | --------------------------------- |
| SkipLink         | `src/app/layouts/`                |
| ThemeSelector    | `src/shared/theme/`               |
| Button           | `src/shared/ui/Button/`           |
| Input            | `src/shared/ui/Input/`            |
| Select           | `src/shared/ui/Select/`           |
| LoadingIndicator | `src/shared/ui/LoadingIndicator/` |
| ErrorState       | `src/shared/ui/ErrorState/`       |
| EmptyState       | `src/shared/ui/EmptyState/`       |

SkipLink remains layout-specific.

ThemeSelector remains theme-specific.

Neither component requires immediate conversion into a general-purpose
shared UI abstraction.

#### Button

Button preserves native HTML button behavior.

Its implementation and styles are maintained in:

```text
src/shared/ui/Button/
├── Button.tsx
├── Button.module.css
└── Button.test.tsx
```

Its principal property contract includes:

| Property    | Responsibility                                |
| ----------- | --------------------------------------------- |
| `children`  | Action content.                               |
| `variant`   | `primary` or `secondary` visual presentation. |
| `isLoading` | Loading feedback and interaction prevention.  |
| `disabled`  | Native disabled state.                        |
| `type`      | Native button type.                           |
| `className` | Additional consumer-provided styling.         |

The component preserves additional native button properties through
its existing typed property contract.

The default variant is `primary`.

The default native button type is `button`.

Form submission requires an explicit `type="submit"`.

This convention prevents ordinary shared actions from unintentionally
submitting surrounding forms.

Illustrative usage:

```tsx
<Button onClick={handleAction}>Continuar</Button>
```

```tsx
<Button variant="secondary" onClick={handleCancel}>
  Cancelar
</Button>
```

```tsx
<Button type="submit" isLoading={isSubmitting}>
  Entrar
</Button>
```

The examples describe component usage rather than implemented functional
form behavior.

##### Visual Variants

| Variant     | Presentation Responsibility                        |
| ----------- | -------------------------------------------------- |
| `primary`   | Accent-based emphasis for the main action.         |
| `secondary` | Surface-based presentation for supporting actions. |

The primary variant uses the existing semantic accent color.

The secondary variant uses the semantic surface and interactive
control boundary conventions.

Both variants consume the existing spacing, typography, radius,
interactive target, and focus foundations.

No dedicated destructive or subtle variant has been introduced.

##### Disabled and Loading Behavior

The native disabled attribute prevents ordinary interaction.

The loading state also disables the button and applies `aria-busy`.

While loading, the component preserves its action content and appends
the visible loading feedback:

```text
(Carregando…)
```

For example:

```text
Entrar (Carregando…)
```

Loading feedback communicates the current operation without requiring
a spinner inside the Button.

The component does not initiate, monitor, retry, or complete asynchronous
operations.

The consumer supplies the loading state according to the actual
operation lifecycle.

Interaction prevention at the component level does not replace
operation-level duplicate submission protection.

#### Input

Input wraps the native HTML `input` element.

Its implementation and tests are maintained in:

```text
src/shared/ui/Input/
├── Input.tsx
└── Input.test.tsx
```

Its presentation is maintained in:

```text
src/shared/ui/FormControl.module.css
```

The component extends the relevant native React input property contract,
excluding child content and direct HTML insertion.

Its principal additional properties are:

| Property      | Requirement | Responsibility                  |
| ------------- | ----------- | ------------------------------- |
| `label`       | Required    | Persistent visible field label. |
| `description` | Optional    | Contextual field guidance.      |
| `error`       | Optional    | Contextual validation feedback. |

The default input type is `text`.

The component supports relevant native properties, including:

- `id`.
- `name`.
- `type`.
- `value`.
- `defaultValue`.
- `required`.
- `disabled`.
- `placeholder`.
- `autoComplete`.
- `onChange`.
- `className`.
- Native references.
- Applicable ARIA properties.

The component supports controlled and uncontrolled usage.

An explicit identifier is preserved when provided.

Otherwise, the component generates an identifier using React `useId()`.

The visible label is associated with the native control through
`htmlFor` and the corresponding identifier.

Illustrative usage:

```tsx
<Input label="Nome de usuário" name="username" autoComplete="username" required />
```

```tsx
<Input label="Senha" name="password" type="password" autoComplete="current-password" required />
```

Input provides reusable control presentation and accessible field
feedback.

It does not independently determine valid credentials, account
availability, or feature-specific business constraints.

The initial visual scope focuses on textual, numeric, and similar
input controls.

Checkboxes, radio controls, file selection, and other specialized
interactions may require dedicated presentation.

#### Select

Select wraps the native HTML `select` element.

Its implementation and tests are maintained in:

```text
src/shared/ui/Select/
├── Select.tsx
└── Select.test.tsx
```

Its presentation is maintained in:

```text
src/shared/ui/FormControl.module.css
```

The component extends the native React select property contract.

Its principal additional properties are:

| Property      | Requirement | Responsibility                  |
| ------------- | ----------- | ------------------------------- |
| `label`       | Required    | Persistent visible field label. |
| `children`    | Required    | Native option content.          |
| `description` | Optional    | Contextual field guidance.      |
| `error`       | Optional    | Contextual validation feedback. |

Options are provided through native `option` and `optgroup` elements.

The component does not require a separate options data structure.

Illustrative usage:

```tsx
<Select label="Categoria" name="category" defaultValue="">
  <option value="">Todas</option>
  <option value="a">Categoria A</option>
  <option value="b">Categoria B</option>
</Select>
```

The option values above are illustrative rather than backend-supported
enumeration definitions.

The component preserves controlled and uncontrolled selection,
native references, explicit identifiers, automatically generated
identifiers, required states, disabled states, and relevant native
properties.

The native dropdown presentation is preserved.

The implementation does not remove native select appearance to recreate
the dropdown arrow or selection behavior.

Custom searchable dropdowns, autocomplete selection interfaces, and
other specialized selection mechanisms remain outside the initial
component scope.

#### Shared Form Control Presentation

Input and Select consume the same field presentation conventions.

The implemented `FormControl.module.css` contains:

```css
.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  min-inline-size: 0;
}

.label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.control {
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: var(--control-min-height);
  padding: var(--space-2) var(--space-3);
  border: var(--border-width-default) solid var(--color-control-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  font: inherit;
}

.control::placeholder {
  color: var(--color-text-secondary);
  opacity: 1;
}

.control:disabled {
  background-color: var(--color-background);
  color: var(--color-text-secondary);
  cursor: not-allowed;
}

.description {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.error {
  margin: 0;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
}

@media (forced-colors: active) {
  .control {
    border-color: ButtonText;
  }

  .control:disabled {
    border-color: GrayText;
    color: GrayText;
  }
}
```

The shared stylesheet establishes consistent field spacing, labels,
control boundaries, descriptions, and error presentation.

Placeholder opacity is explicitly set to preserve the selected
secondary text color without additional opacity reduction.

The controls consume the existing global focus-visible convention.

##### Required Fields

Required fields display the textual indicator:

```text
(obrigatório)
```

The indicator is visually associated with the field label.

The native `required` attribute remains the programmatic representation
of the required state.

The additional visual indicator is excluded from the accessible name
using `aria-hidden="true"`.

This avoids unnecessarily duplicating the required-state information.

##### Descriptions and Errors

Descriptions and errors receive identifiers derived from the control
identifier.

For example, a control with the identifier `email` may use:

```text
email-description
email-error
```

The generated associations are provided through `aria-describedby`.

Existing consumer-provided description references are preserved.

When an error message is supplied, the control receives
`aria-invalid="true"`.

When no error message is supplied, an explicitly provided
`aria-invalid` value is preserved.

Error messages use the visible prefix:

```text
Erro:
```

Illustrative usage:

```tsx
<Input
  id="email"
  label="E-mail"
  name="email"
  type="email"
  autoComplete="email"
  description="Informe um endereço de e-mail válido."
  error="E-mail já cadastrado."
  required
/>
```

The component associates the description and error with the native
control without introducing a separate visual error palette.

The shared field error presentation does not automatically establish
a live alert region.

Dynamic validation announcements and focus handling remain
responsibilities of the consuming forms.

#### LoadingIndicator

LoadingIndicator provides reusable visual and textual loading feedback.

Its implementation and styles are maintained in:

```text
src/shared/ui/LoadingIndicator/
├── LoadingIndicator.tsx
├── LoadingIndicator.module.css
└── LoadingIndicator.test.tsx
```

The component accepts one optional property.

| Property  | Default       | Responsibility              |
| --------- | ------------- | --------------------------- |
| `message` | `Carregando…` | Contextual loading message. |

Its implemented component is:

```tsx
import styles from './LoadingIndicator.module.css'

type LoadingIndicatorProps = {
  message?: string
}

export default function LoadingIndicator({ message = 'Carregando…' }: LoadingIndicatorProps) {
  return (
    <div className={styles.indicator} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
```

The containing element provides `role="status"`.

This role establishes polite live-region semantics.

The decorative spinner is excluded from the accessibility tree
using `aria-hidden="true"`.

The textual message remains the primary information about the
loading state.

The implemented stylesheet contains:

```css
.indicator {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  max-inline-size: 100%;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  overflow-wrap: anywhere;
}

.spinner {
  flex: none;
  inline-size: var(--space-4);
  block-size: var(--space-4);
  border: var(--border-width-default) solid var(--color-accent);
  border-inline-end-color: transparent;
  border-radius: 50%;
}

@media (prefers-reduced-motion: no-preference) {
  .spinner {
    animation: spin 800ms linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (forced-colors: active) {
  .spinner {
    border-color: CanvasText;
    border-inline-end-color: transparent;
  }
}
```

The spinner dimensions correspond to 16px under the usual 16px root
font size.

The animation completes one rotation every 800 milliseconds.

The base presentation remains static.

The consumer determines when LoadingIndicator should be rendered.

Illustrative usage:

```tsx
<LoadingIndicator />
```

```tsx
<LoadingIndicator message="Carregando obras…" />
```

```tsx
<LoadingIndicator message="Verificando sessão…" />
```

The component does not implement:

- Request lifecycle management.
- Global loading state.
- Full-screen overlays.
- Interaction blocking outside its own presentation.
- Progress calculations.
- Skeleton interfaces.
- Automatic HTTP communication.

Additional loading variants remain subject to concrete requirements.

#### ErrorState

ErrorState provides contextual presentation of operational failures.

Its implementation and tests are maintained in:

```text
src/shared/ui/ErrorState/
├── ErrorState.tsx
└── ErrorState.test.tsx
```

Its principal property contract is:

```tsx
type ErrorStateProps = {
  title?: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}
```

The default title is:

```text
Não foi possível concluir a operação
```

The message is required.

Consumers may provide a more contextual title.

An optional recovery action requires both a label and a callback.

The component renders:

- A shared interface state container.
- A semantic level-two heading.
- A contextual message with `role="alert"`.
- An optional primary Button.

The optional action remains outside the alert region.

Illustrative usage:

```tsx
<ErrorState
  title="Não foi possível carregar as obras"
  message="Verifique sua conexão e tente novamente."
  action={{
    label: 'Tentar novamente',
    onClick: handleRetry,
  }}
/>
```

The component composes the existing Button.

It does not implement automatic retries or determine whether
an operation is safe to repeat.

Consumers remain responsible for interpreting failures, selecting
appropriate messages, and coordinating recovery.

Internal backend exceptions and sensitive diagnostic information
must not be displayed directly through component properties.

#### EmptyState

EmptyState provides contextual presentation of legitimate absence
of content.

Its implementation and tests are maintained in:

```text
src/shared/ui/EmptyState/
├── EmptyState.tsx
└── EmptyState.test.tsx
```

Its principal property contract is:

```tsx
type EmptyStateProps = {
  title?: string
  message: string
  action?: {
    label: string
    onClick: () => void
  }
}
```

The default title is:

```text
Nenhum conteúdo encontrado
```

The message is required.

Consumers may provide a more contextual title.

An optional contextual action requires both a label and a callback.

The component renders:

- A shared interface state container.
- A semantic level-two heading.
- A contextual message with `role="status"`.
- An optional secondary Button.

The optional action remains outside the status region.

Illustrative usage:

```tsx
<EmptyState
  title="Nenhuma obra encontrada"
  message="Experimente alterar os filtros da sua busca."
  action={{
    label: 'Limpar filtros',
    onClick: handleClearFilters,
  }}
/>
```

An empty collection is not inherently an operational failure.

The component must not imply that backend communication failed
when an operation successfully returned no content.

Consumers remain responsible for determining the actual resource
state and available contextual actions.

#### Shared Interface State Presentation

ErrorState and EmptyState consume:

```text
src/shared/ui/InterfaceState.module.css
```

The implemented stylesheet contains:

```css
.state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  min-inline-size: 0;
  max-inline-size: 100%;
  padding: var(--space-4);
  border: var(--border-width-default) solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  overflow-wrap: anywhere;
}

.title {
  margin: 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
}

.message {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

@media (forced-colors: active) {
  .state {
    border-color: CanvasText;
  }
}
```

Both components share the same structural presentation.

Their meanings remain distinct through contextual text, message
semantics, and optional action hierarchy.

| Responsibility        | ErrorState          | EmptyState                    |
| --------------------- | ------------------- | ----------------------------- |
| Nature                | Operational failure | Legitimate absence of content |
| Heading level         | `h2`                | `h2`                          |
| Custom title          | Supported           | Supported                     |
| Message               | Required            | Required                      |
| Optional action       | Supported           | Supported                     |
| Message role          | `alert`             | `status`                      |
| Announcement priority | Assertive           | Polite                        |
| Button variant        | Primary             | Secondary                     |

The current level-two heading convention requires appropriate
placement within the consuming page's semantic heading hierarchy.

The shared Button preserves its default non-submit behavior when
used by either interface state component.

These components do not establish a generic operation state
machine or global notification system.

### 9.4. Action Hierarchy

Actions should reflect their relative importance within the current
interaction context.

| Category    | Intended Responsibility                        | Current Status |
| ----------- | ---------------------------------------------- | -------------- |
| Primary     | Most important contextual action.              | Implemented    |
| Secondary   | Supporting action.                             | Implemented    |
| Subtle      | Lower-emphasis or text-based interaction.      | Planned        |
| Destructive | Consequential resource removal or restriction. | Planned        |

The primary and secondary categories are available through the shared
Button component.

The primary variant uses semantic accent emphasis.

The secondary variant provides a more restrained supporting action.

ErrorState uses a primary recovery action by default.

EmptyState uses a secondary contextual action.

These initial choices should be reviewed against actual interface
requirements during functional integration.

The most important next action should remain identifiable.

Navigation links should use appropriate anchor semantics.

Controls executing actions rather than navigating should use appropriate
button semantics.

Button styling must not be used as a reason to replace meaningful
navigation links with imperative navigation callbacks.

Additional visual variants should only be introduced when actual
interaction requirements justify them.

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

The initial shared components establish the following responsibilities:

| Component        | Implemented Behavior                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| Button           | Native activation, primary and secondary variants, disabled state, loading feedback, and shared focus styling.     |
| Input            | Native input interaction, required state, disabled state, descriptions, error feedback, and shared focus styling.  |
| Select           | Native selection behavior, required state, disabled state, descriptions, error feedback, and shared focus styling. |
| LoadingIndicator | Textual loading feedback with optional CSS animation according to user motion preference.                          |
| ErrorState       | Contextual error feedback and optional recovery action.                                                            |
| EmptyState       | Contextual empty content feedback and optional supporting action.                                                  |

Button loading and disabled states prevent ordinary control interaction.

Input and Select preserve their native disabled behavior.

Operation-level duplicate submission protection remains a responsibility
of consumers.

LoadingIndicator does not independently disable surrounding controls.

ErrorState and EmptyState do not independently determine operation
eligibility.

Additional hover, active, and specialized state treatments should be
introduced when required by functional interfaces.

### 9.6. Destructive Actions

Destructive actions must remain distinguishable from ordinary operations.

Examples include work deletion, draft installment deletion, page removal,
cover removal, and moderation restrictions.

Consequential operations require appropriate confirmation.

Color alone must not communicate the destructive nature of an action.

The current Button implementation does not provide a dedicated destructive
variant.

A generic primary or secondary Button does not independently establish
appropriate confirmation behavior.

Destructive action variants, operation colors, and confirmation
components will be introduced when the relevant functional workflows
require them.

### 9.7. Interactive Target Sizing

Shared interactive target conventions use `--target-size-min` and
`--control-min-height`.

Current consumers of the interactive sizing conventions include:

- Main Layout brand link.
- Main Layout navigation links.
- Management header return link.
- Management navigation links.
- Focused skip link.
- ThemeSelector control.
- Shared Button.
- Shared Input.
- Shared Select.

The ThemeSelector, Button, Input, and Select use the preferred minimum
control height.

Input and Select use flexible inline sizing to accommodate the available
form width.

The Management Layout textual brand is not interactive and does not
receive interactive target sizing.

LoadingIndicator and interface state messages are not interactive
controls.

Optional ErrorState and EmptyState actions inherit their interactive
sizing from Button.

Rendered dimensions and spacing must be evaluated in applicable browser
contexts.

## 10. Form Design

Functional forms remain planned.

The ThemeSelector establishes a specialized native control pattern using
the shared visual foundation.

Input and Select establish the initial general-purpose field presentation.

Button establishes reusable form actions, including explicit native
submission behavior and loading feedback.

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

The existing Input and Select components provide reusable labels,
descriptions, error messages, and native control behavior.

Forms should consume these components when their contracts satisfy
the corresponding requirements.

Forms should prioritize a clear reading and interaction order.

Single-column layouts are preferred when they improve usability.

Multiple-column layouts may be introduced on larger viewports when they
preserve understandable field relationships.

A shared field component owns the spacing between its label, control,
description, and error message.

The consuming form owns spacing between fields and form-level sections.

The current design system does not require a universal form layout
component, form generator, or external form management library.

### 10.2. Validation Feedback

Validation feedback should identify the affected field, explain the
problem, provide appropriate guidance, and preserve valid input where
possible.

Feedback must remain understandable without color alone.

The initial shared form controls establish:

- Explicit visible field labels.
- Programmatic label associations.
- Native required and disabled states.
- Optional descriptions.
- Optional textual error messages.
- `aria-describedby` associations.
- `aria-invalid` when an error is supplied.
- Preservation of consumer-provided ARIA description references.

The visible error message uses the prefix `Erro:`.

Field descriptions use the semantic secondary text color.

Field errors use the semantic primary text color and semibold emphasis.

No dedicated operation color is required to communicate the current
field error presentation.

Input and Select do not independently execute client-side validation
rules or interpret backend validation responses.

Consumers determine the applicable validation constraints and messages.

Frontend validation must follow backend-supported constraints.

Backend validation remains authoritative.

Form-level operational failures may use ErrorState when contextual
recovery is appropriate.

Field-level errors should remain associated with their relevant controls
rather than being represented exclusively through a general error panel.

Dynamic validation announcements, submission focus management, and
error summaries remain consumer responsibilities.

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

LoadingIndicator, ErrorState, and Button may support relevant upload
presentation.

Specialized file selection, upload progress, image preview, and page
organization interfaces remain planned.

### 10.4. Native Control Properties and Autocomplete

Consumers should provide native control properties appropriate to
the purpose of each field.

Relevant properties include:

- Field names.
- Input types.
- Required attributes.
- Autocomplete values.
- Controlled or uncontrolled values.
- Native validation constraints where appropriate.
- Relevant accessibility attributes.

The shared Input component preserves the native `autoComplete` property.

It does not infer autocomplete behavior from labels, field names, or
feature-specific requirements.

Authentication and registration forms should provide appropriate values,
such as:

| Field Purpose             | Autocomplete Value |
| ------------------------- | ------------------ |
| Username                  | `username`         |
| Email address             | `email`            |
| Existing account password | `current-password` |
| New account password      | `new-password`     |

These values describe relevant consumer-side conventions rather than
implemented authentication or registration forms.

The temporary Shared UI development preview produced an
autocomplete-related Chrome DevTools issue.

The issue was associated with the temporary preview rather than a missing
capability in the shared Input component.

The preview was removed without being committed.

Appropriate autocomplete configuration remains a responsibility of
future consuming forms.

Detailed validation evidence is maintained in the
[Testing Strategy](./TESTING.md).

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

The initial shared Input and Select components are available for relevant
search and filtering controls.

Button may provide explicit search and filter-related actions where
appropriate.

LoadingIndicator, ErrorState, and EmptyState are available for contextual
discovery feedback.

The consuming discovery feature remains responsible for URL state,
debouncing if required, backend requests, cancellation, pagination,
and operation state.

An empty search result must remain distinguishable from a failed search
request.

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

The availability of shared controls and feedback components does not
establish functional discovery behavior.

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

The initial Button component may support relevant reader actions.

Reader-specific interaction conventions, keyboard shortcuts, navigation
controls, and presentation variants remain subject to functional
implementation requirements.

### 12.5. Reader Feedback

The reader should communicate content loading, page loading failures,
unavailable installments, end-of-content conditions, and relevant retry
actions.

Reading progress failures should not unnecessarily interrupt public reading.

The existing shared interface state components may support relevant
reader feedback.

Their semantic colors are designed to resolve within the dedicated local
dark color-scheme context.

Reader feedback should remain proportionate and must not unnecessarily
obscure available artwork.

Specialized page loading indicators and reader recovery interfaces may
be introduced when necessary.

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

The initial shared Input, Select, and Button components provide reusable
foundations for these interfaces.

Additional form controls should be introduced when required by actual
work metadata and creator operations.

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

Additional status and confirmation components should be introduced
according to verified moderation requirements.

### 13.4. Current Management Foundation

Creator Studio and administrative moderation use the established Management
Layout with their corresponding presentation contexts.

The visual foundation provides contextual navigation, return navigation,
theme selection, responsive workspace organization, semantic content
regions, and keyboard-accessible skip navigation.

The initial shared UI components provide reusable controls and contextual
feedback for subsequent management interfaces.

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

| State        | Presentation Responsibility                         | Current Implementation |
| ------------ | --------------------------------------------------- | ---------------------- |
| Loading      | Communicate that an operation is in progress.       | LoadingIndicator       |
| Empty        | Explain absent content and relevant next actions.   | EmptyState             |
| Error        | Explain failure and provide recovery when possible. | ErrorState             |
| Success      | Confirm successfully completed operations.          | Planned                |
| Confirmation | Explain the requested action and its consequences.  | Planned                |

Loading feedback should remain proportionate to the operation.

Excessive or distracting loading animations should be avoided.

Empty states should identify the missing content and provide a relevant
next action when available.

Error feedback should remain clear, contextual, accessible, and actionable.

Internal exceptions and stack traces must not be displayed to users.

Success feedback must only follow confirmed operation completion.

The initial shared interface state components receive contextual
messages from their consumers.

The components do not determine the underlying operation state.

A typical future operation may use the following presentation sequence:

```mermaid
flowchart TD
    Operation["Feature operation"] --> Loading["LoadingIndicator"]
    Loading --> Result{"Operation result"}

    Result -->|Failure| Error["ErrorState"]
    Result -->|Empty result| Empty["EmptyState"]
    Result -->|Available content| Content["Feature content"]
```

This diagram represents illustrative presentation behavior rather than
an implemented shared state machine.

The consuming feature determines the actual transitions.

A loading operation may preserve previously available content when
appropriate.

An empty collection may be the successful result of a backend request.

Error recovery requires contextual decisions about the affected
operation.

Optional recovery and contextual actions are supplied explicitly by
consumers.

The established component contracts are documented in Section 9.3.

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

The initial Shared UI implementation does not include a general-purpose
Dialog or ConfirmationDialog component.

These components remain planned for functional workflows requiring
contextual modal interaction or consequential operation confirmation.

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

It is not implemented using the general-purpose ErrorState component.

Missing backend resources, restricted content, unpublished content, HTTP
failures, authentication failures, authorization failures, and rendering
errors remain distinct responsibilities.

ErrorState and EmptyState are available for relevant future feature-level
presentation.

They do not replace the existing unknown route fallback or establish
resource-specific failure interpretation.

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

The initial shared components establish the following reusable interface
text:

| Responsibility           | Implemented Text                     |
| ------------------------ | ------------------------------------ |
| Button loading feedback  | (Carregando…)                        |
| LoadingIndicator default | Carregando…                          |
| Required field indicator | (obrigatório)                        |
| Field error prefix       | Erro:                                |
| ErrorState default title | Não foi possível concluir a operação |
| EmptyState default title | Nenhum conteúdo encontrado           |

LoadingIndicator messages and interface state titles may be customized
through their component property contracts.

Field labels, descriptions, errors, recovery actions, and contextual
messages are supplied by consumers.

Examples of contextual action labels include:

- Tentar novamente.
- Limpar filtros.
- Continuar.
- Cancelar.

These labels are illustrative and do not establish implemented functional
operations.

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
`button`, `form`, `label`, `input`, and `select`.

Visual styling must preserve semantic meaning and usability.

Interactive elements require understandable accessible names.

Labels and instructions should remain associated with their corresponding
controls.

Navigation regions should have understandable names when multiple
navigation contexts exist.

Icon-only controls require appropriate accessible naming.

The initial shared Button, Input, and Select preserve native HTML
semantics rather than recreating their behavior through generic elements
and custom ARIA roles.

Input and Select establish explicit label associations.

Their optional descriptive and error content is associated through
`aria-describedby`.

The visible required-field indicator supplements the native required
state without becoming part of the accessible field name.

ErrorState and EmptyState use semantic level-two headings.

Their consumers remain responsible for maintaining an appropriate
heading hierarchy.

The decorative LoadingIndicator spinner is excluded from the
accessibility tree.

Its textual message remains available to assistive technologies.

### 15.2. Keyboard Interaction

Essential functionality must support keyboard interaction.

Relevant responsibilities include logical focus order, visible focus
indicators, accessible navigation, operable form controls, accessible
dialogs, and keyboard-accessible page organization.

Essential actions must not require pointer interaction.

Hover tooltips must not be the only means of understanding important
controls.

The shared Button preserves native keyboard activation.

Input and Select preserve native keyboard interaction.

Disabled controls retain their native disabled behavior.

Loading disables the Button through the native disabled attribute.

Consumers should account for focus behavior when interactive controls
become disabled or are removed during asynchronous operations.

The current shared components do not introduce custom global keyboard
event handling.

Specialized keyboard interactions remain contextual responsibilities
of the relevant functional features.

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

The shared form controls use the semantic interactive control border
rather than relying exclusively on decorative separation.

Error messages remain identifiable through explicit wording and semantic
invalid-state information.

Loading, error, and empty content feedback remain understandable through
text rather than color alone.

Future component states must evaluate their own actual color combinations.

Complete contrast validation should consider rendered foreground and
background combinations, applicable control-state exceptions, focus
indicators, and actual surrounding surfaces.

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

Input and Select preserve native references for consumer-controlled
focus when appropriate.

ErrorState, EmptyState, and LoadingIndicator do not automatically
transfer focus to their message containers.

Focus management following failed operations, completed operations, and
conditional content replacement remains a consumer responsibility.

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

ThemeSelector, Button, Input, and Select consume the shared focus
convention.

Optional ErrorState and EmptyState actions inherit the Button focus
presentation.

The programmatically focusable main content element remains outside the
custom interactive selector, preserving its native focus behavior.

The application does not globally remove focus outlines.

Modal dialogs should prevent inappropriate interaction with background
content and restore focus to an appropriate location when closed.

Focus indicators must not be removed without providing an appropriate
replacement.

Consumers should avoid layout arrangements that unnecessarily clip
or obscure the shared focus outline.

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
- Long field descriptions and error messages.
- Long action labels and contextual interface state messages.

A 400% zoom level from a 1280 CSS pixel viewport provides one relevant
reflow evaluation scenario.

Responsive declarations and minimum sizing tokens do not independently
establish compliance with these criteria.

The availability of reusable controls does not remove the need to
evaluate their actual dimensions and presentation within consuming
interfaces.

### 15.9. Forced-Colors Accessibility

The implemented forced-colors adaptations use native system colors, as
documented in Section 3.5.

The focused skip link and essential interactive boundaries should remain
identifiable when system accessibility colors are active.

The initial Shared UI implementation preserves the existing semantic
control and focus color conventions.

Shared form controls provide explicit forced-colors boundary and
disabled-state adaptations.

LoadingIndicator uses a system text color for the decorative spinner.

The shared interface state container preserves its boundary using
a system text color.

The application preserves automatic browser color adjustments.

Browser emulation may support initial evaluation but does not replace
validation in real supported forced-colors environments.

### 15.10. Dynamic Feedback

Important asynchronous feedback should be communicated to assistive
technologies when appropriate.

Relevant examples include validation messages, upload status, operation
failures, successful submissions, and important resource state changes.

The initial shared components establish:

| Component or State | Semantic Convention                    |
| ------------------ | -------------------------------------- |
| Button loading     | `aria-busy` and native disabled state. |
| Field description  | `aria-describedby`.                    |
| Field error        | `aria-describedby` and `aria-invalid`. |
| LoadingIndicator   | `role="status"`.                       |
| ErrorState message | `role="alert"`.                        |
| EmptyState message | `role="status"`.                       |

The status role provides implicit polite live-region semantics.

The alert role provides implicit assertive live-region semantics.

Both roles have implicit atomic presentation semantics.

The optional interactive actions of ErrorState and EmptyState remain
outside their respective live message regions.

Updating messages within an existing component preserves the
corresponding status or alert element.

Automated tests verify this DOM behavior.

Live-region markup does not guarantee that every browser and assistive
technology combination will announce every update.

In particular, mounting a region that already contains a message may
produce different announcement behavior depending on the role and
assistive technology environment.

Consumers should coordinate dynamic feedback according to the actual
operation and page context.

Field-level errors do not automatically receive `role="alert"`.

Forms remain responsible for coordinating appropriate error announcements
and focus behavior.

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

The LoadingIndicator uses progressive CSS animation enhancement.

Its base spinner presentation is static.

Animation is enabled through:

```css
@media (prefers-reduced-motion: no-preference) {
  .spinner {
    animation: spin 800ms linear infinite;
  }
}
```

When reduced motion is requested, this animation rule does not apply.

The static indicator and textual message remain available.

The loading state must remain understandable independently of movement.

No JavaScript-based motion preference state or dedicated animation
provider is required.

Additional motion should preserve the same accessibility principles.

### 15.13. Accessibility Validation Boundaries

Accessibility validation should combine semantic markup review, keyboard
interaction, contrast evaluation, automated component tests, appropriate
browser evaluation, manual accessibility review, and assistive technology
evaluation where applicable.

The existing automated suite verifies selected structural, navigation,
focus, theme, and shared component interaction behavior.

Shared UI tests cover relevant accessible names, native control states,
description associations, error semantics, keyboard activation,
and live-region DOM behavior.

Automated DOM-based testing does not independently establish:

- Complete keyboard interaction in real browsers.
- Actual visual focus indicator quality.
- Screen reader compatibility.
- Actual live-region announcement behavior.
- Complete component-state contrast.
- Actual responsive geometry and reflow.
- Complete artwork accessibility.
- Forced-colors compatibility.
- WCAG 2.2 Level AA conformance.

Local manual browser review of the six shared UI components was
confirmed.

Successful presentation in Light, Dark, and System theme modes was
explicitly confirmed.

Individual manual scenario results were not recorded separately.

The validation therefore must not be interpreted as independent
confirmation of every accessibility scenario described in this document.

Manual browser validation must reflect scenarios actually performed and
explicitly recorded.

Detailed procedures and validation evidence are maintained in the
[Testing Strategy](./TESTING.md).

## 16. Design System Validation and Evolution

### 16.1. Current Implementation Status

| Responsibility                        | Status                       |
| ------------------------------------- | ---------------------------- |
| Editorial visual direction            | Selected                     |
| Initial platform identification       | Implemented; provisional     |
| Definitive wordmark and symbol        | Not finalized                |
| Structural and semantic tokens        | Implemented                  |
| Light and dark palettes               | Implemented                  |
| Shared typography and spacing         | Implemented                  |
| Border and radius conventions         | Implemented                  |
| Global styles and CSS Modules         | Implemented                  |
| Three shared application layouts      | Implemented                  |
| Responsive layout foundations         | Implemented                  |
| Application theme management          | Implemented                  |
| Theme preference persistence          | Implemented                  |
| Native theme selection                | Implemented                  |
| Dedicated dark reader presentation    | Implemented                  |
| Structural navigation accessibility   | Implemented                  |
| Shared focus styling                  | Implemented                  |
| Interactive target sizing             | Implemented                  |
| Initial forced-colors adaptations     | Implemented                  |
| General-purpose shared components     | Implemented — six components |
| Primary and secondary Button variants | Implemented                  |
| Shared form control presentation      | Implemented                  |
| Accessible field feedback             | Implemented                  |
| Loading, error, and empty states      | Implemented                  |
| Reduced-motion loading presentation   | Implemented                  |
| Additional component variants         | Planned                      |
| Semantic operation colors             | Planned                      |
| Functional feature interfaces         | Planned                      |
| Complete accessibility conformance    | Not established              |

The implemented foundation contains:

- Thirty-three design tokens.
- Two visual themes.
- Three theme preferences.
- Three shared application layouts.
- Six general-purpose shared UI components.
- Four CSS Modules within the shared UI area.

No additional production or development dependencies were introduced
during the Design Tokens or Shared UI implementations.

The initial shared UI components are implemented and locally validated.

Protected integration of the Shared UI branch remains pending.

### 16.2. Automated Validation

The consolidated local Shared UI validation recorded on December 8, 2026,
against code reference `8095882`, completed successfully.

The validation followed removal of the temporary Shared UI development
preview.

The validation included formatting, static analysis, TypeScript validation,
automated tests, production build generation, and a consolidated V8
coverage report.

All 94 automated tests across 13 test files passed.

The initial Shared UI implementation contributes 39 automated component
tests.

| Component        | Automated Tests |
| ---------------- | --------------: |
| Button           |               9 |
| Input            |               8 |
| Select           |               8 |
| LoadingIndicator |               4 |
| ErrorState       |               5 |
| EmptyState       |               5 |
| **Total**        |          **39** |

All 55 previously established automated tests remain passing.

All six shared UI components achieved 100% coverage across the four
reported V8 metrics.

The automated suite covers application composition, routing, navigation,
theme resolution, preference persistence, browser storage failure handling,
native theme selection, shared control behavior, accessible field feedback,
interface state messages, and selected accessibility-related interactions.

Detailed coverage measurements, test scenarios, and historical validation
baselines are maintained in the [Testing Strategy](./TESTING.md).

Production bundle measurements and dependency information are maintained
in the [Technology Stack](./TECH_STACK.md).

These results do not establish complete visual or browser-level validation.

### 16.3. Manual Visual Validation

The initial shared UI components underwent local manual browser review
using a temporary independent Vite development preview.

The preview rendered the actual six components and consumed the
existing shared design tokens and global styles.

The developer confirmed successful manual review and correct component
presentation in Light, Dark, and System theme modes.

All 21 queried CSS custom properties were available without missing
values.

The queried token availability check did not represent an exhaustive
inspection of every declared token or every rendered component property.

Chrome DevTools reported an autocomplete-related issue associated with
the temporary preview.

The shared Input component already supports the relevant native
autocomplete property.

The temporary preview files were removed without being committed:

- `shared-ui-preview.html`.
- `src/shared-ui-preview.tsx`.

No permanent routes, dependencies, or component documentation
infrastructure were introduced.

The working tree was confirmed clean after removal.

Subsequent consolidated automated validation completed successfully.

No permanent application changes were required following the manual
inspection.

The temporary preview directly controlled the document theme attribute.

The preview therefore evaluated component presentation under the
applicable CSS color schemes rather than independently revalidating
the ThemeProvider persistence lifecycle.

Individual manual scenario results were not recorded separately.

#### Continuing Visual Validation Responsibilities

Applicable browser validation should continue to evaluate:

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
- Shared Button variants and interaction states.
- Shared form labels, descriptions, and errors.
- Loading animation and reduced-motion presentation.
- Contextual interface state actions.
- Long content wrapping.
- Unexpected browser console errors.

The preceding list defines ongoing validation responsibilities rather
than an individually completed validation record.

Unavailable environments and unverified scenarios must be documented as
limitations rather than reported as successful checks.

The local Shared UI review does not establish complete cross-browser
compatibility, assistive technology compatibility, or formal
accessibility conformance.

Actual component composition within functional application screens
requires subsequent validation.

Historical Design Tokens validation findings remain distinct from the
current Shared UI browser review.

Detailed validation records are maintained in the
[Testing Strategy](./TESTING.md).

### 16.4. Next Implementation Stage

The initial Shared UI implementation is complete and locally validated.

Documentation closure, protected pull request integration, and post-merge
validation remain pending.

Following successful integration of `feature/shared-ui` and completion
of M02 — Visual Foundation and Navigation, development will proceed
with M03 — HTTP and Authentication.

The next planned branch is:

```text
feature/http-client
```

The shared HTTP client does not require additional visual components
solely to establish transport behavior.

Subsequent authentication and registration branches will introduce
functional interfaces using the established shared UI foundation.

These interfaces should reuse relevant components, including:

- Button.
- Input.
- LoadingIndicator.
- ErrorState.

Select and EmptyState remain available for appropriate functional
contexts.

The implementation should preserve:

- Existing structural and semantic design tokens.
- Light and dark theme behavior.
- Native HTML semantics.
- Shared focus conventions.
- Interactive target sizing.
- Responsive presentation.
- Established architectural boundaries.
- Relevant automated regression coverage.

Additional visual tokens and component variants should only be introduced
when justified by actual shared component requirements.

The complete candidate component inventory is not required before
functional feature development begins.

Detailed branch planning and completion criteria are maintained in the
[Frontend Roadmap](./ROADMAP.md).

### 16.5. Deferred Design Decisions

The following decisions remain deferred:

- Definitive wordmark styling.
- Final brand symbol.
- Additional semantic operation color values.
- Additional shared component implementations.
- Additional component variants.
- Specialized form controls.
- General-purpose dialog and confirmation presentation.
- Icon library adoption.
- Shared elevation or shadow conventions.
- Additional motion conventions.
- Feature-specific responsive dimensions.
- Automated visual regression infrastructure.
- Additional browser compatibility fallbacks.
- Separate pre-render theme initialization.

The primary and secondary Button variants are established.

Additional variants remain subject to actual interface requirements.

The initial form controls do not require a generic FormField abstraction.

The initial interface states do not require a generic InterfaceState
component or global operation state mechanism.

Deferring these decisions does not remove approved functional or
accessibility requirements.

### 16.6. Design System Boundaries

The initial MVP does not require:

- An external UI component framework.
- A CSS utility framework.
- A runtime CSS-in-JS library.
- A dedicated animation framework.
- An external form management library.
- A paid font service.
- A separate design token build system.
- A standalone component documentation platform.
- A complete component library before feature development.

Tools such as Storybook may be reconsidered when component complexity or
documentation requirements justify them.

The initial Shared UI implementation uses the existing React,
TypeScript, CSS Modules, native browser capabilities, and automated
testing infrastructure.

The design system establishes visual and interaction conventions.

It does not independently implement backend communication, authentication,
authorization, resource ownership, publication rules, moderation decisions,
or business data persistence.

Shared visual components must remain independent of feature-specific
backend operations.

Component loading states do not establish backend operation state.

Component error messages do not establish HTTP error interpretation.

Component disabled states do not establish security or authorization.

Consumers remain responsible for contextual operation behavior.

### 16.7. Incremental Evolution

Design changes should be motivated by user requirements, accessibility
findings, responsive behavior, interaction consistency, component reuse,
observed usability limitations, or maintainability concerns.

Changes to shared visual foundations should consider their impact across
existing application interfaces.

New component variants and tokens should not be introduced without an
identifiable implementation responsibility.

The initial Shared UI implementation demonstrates that reusable native
controls and interface states can be introduced using the established
design tokens without expanding the dependency inventory.

Future interfaces should consume these components when their contracts
satisfy the applicable requirements.

Component abstractions should evolve when repeated implementation
requirements establish a meaningful reuse benefit.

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
