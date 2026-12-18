# Edgar / Agentic-Client — Design System

## Overview

Agentic-Client (Edgar / Edgar SGC / Edgar Tuteur) is a **utility-first conversational workspace**, not a marketing surface. The base atmosphere is a **pale tinted-blue canvas** (`--sl-color-brand-50` — `hsl(213 50% 95%)`) carrying a deep **corporate navy brand** (`--sl-color-brand` / `--sl-color-brand-950` — `hsl(213 100% 9%)`). Every neutral in the system is hue-shifted to **213°**, so even the grays read slightly cool-blue rather than pure gray — the whole UI sits on a single blue axis.

Typography is deliberately **system-native** (`system-ui` / `-apple-system`), weight 400, no editorial serif display face. The voice is a tool, not a publication: dense, legible, fast. The defining structural choice is the **three-column application shell** — `side` (navigation), `center` (the live chat/history + prompt), `right` (memories, pinned discussions, examples, worker jobs) — framed by a `header` (title + theme switch) and a near-zero-height `footer`.

The system runs on **Shoelace web components** (`sl-*`) themed through CSS custom properties, with a layer of `kng-*` Angular components (`kng-theme`, `kng-prompt`, `kng-assistant-history`, `kng-dock`). It ships **two full surface modes** — light (`.sl-theme-light`) and dark (`.sl-theme-dark`) — toggled at runtime.

**Key Characteristics:**
- Single-hue (213°) blue system: brand, primary, AND neutrals all derive from hue 213, so grays are cool-tinted, not neutral.
- Navy brand / primary (`--sl-color-primary-*` aliases `--sl-color-brand-*`). The 500 step `hsl(213 75% 45%)` is the interactive blue; the 950 step `hsl(213 100% 9%)` is text/ink.
- Pale-blue canvas (`--sl-color-brand-50` — `hsl(213 50% 95%)`), aliased to `--white`. Pure white (`--sl-color-neutral-0`) is reserved for the active content surface (`.center`).
- **Fluid scaling**: nearly every spacing, radius, font-size, border and shadow token is multiplied by `var(--size-factor, 1)` — one variable rescales the entire UI for density/accessibility.
- Dual theme: light and dark are first-class, with brand/neutral ramps inverted in `styles.shoelace.dark.scss`.
- Component library is Shoelace; custom UI lives in `kng-*` elements and a small set of utility classes (`.questions`, `.worker-job`, `.menu`, `.context-chip`).
- Generous use of pills/tags (`sl-tag`, `--sl-border-radius-pill` 9999px) and icon-buttons for actions.
- Responsive shell: desktop 3-column CSS grid → mobile horizontal **scroll-snap carousel** of three 100vw panes.
- UI copy is in **French** (PRSA / Pilet & Renaud SA audience).

## Colors

> All values are HSL as authored in `styles.shoelace.light.scss` / `styles.shoelace.dark.scss`. Semantic ramps alias base ramps (`--sl-color-primary-* → --sl-color-brand-*`, `success → green`, `warning → amber`, `danger → red`).

### Brand & Accent
- **Brand / Primary 500** (`--sl-color-primary-500` = `--sl-color-brand-500` — `hsl(213 75% 45%)`): The interactive navy-blue. Used on primary `sl-button`, focus rings, scrollbar thumb (`--primary-color`), active-link emphasis.
- **Brand ink** (`--sl-color-brand-950` — `hsl(213 100% 9%)`): The darkest brand step; aliased to `--black`. Body text color, and the `:host.route-sgc` background.
- **Primary 600** (`--sl-color-primary-600` — `hsl(213 80% 38%)`): Links (`a`), hover/press emphasis on active menu items (`--sl-color-primary-700` text on `-100` bg).
- **Primary tints 100–300**: selection states — selectable hover `-200`, selected memory bg `-300` with inset `2px -600` ring; active menu item `-100`/`-700`.

### Surface (Light)
- **Body / landing canvas** (`--sl-color-brand-50` / `--white` — `hsl(213 50% 95%)`): Default `body`, `/agent/edgar`, and corpus. The 3-col host is unpainted so the grid gap shows this canvas.
- **SGC floor (exception)** (`--sl-color-brand` — navy): Only `:host.route-sgc`. Grid gap shows navy; `kng-side` and `.right` become `neutral-100` cards + `1rem`.
- **Content surface** (`--sl-color-neutral-0` — `#fff`, `opacity .9`): The `.center` column — the one pure-white plane.
- **Soft neutral** (`--neutral-color-light` = `--sl-color-neutral-100` — `hsl(213 12% 95.9%)`): `.menu` block backgrounds. On SGC only, also the side/right cards.
- **Quiet neutral** (`--neutral-color-quiet` = `--sl-color-neutral-200` — `hsl(213 13% 90%)`): card/divider borders, `.questions` background, category headings.
- **Panel** (`--sl-panel-background-color` = `--sl-color-neutral-0`): dropdowns, dialogs, tooltips host.

### Surface (Dark — `.sl-theme-dark`)
- **Brand ramp inverts**: `--sl-color-brand-50` becomes `hsl(213 100% 9%)` (dark navy) and `-950` becomes `hsl(213 50% 95%)` (pale). The same token names flip meaning.
- **Content surface** (`--sl-color-neutral-0` — `hsl(240 5.9% 11%)`): near-black content plane.
- **`--white`** remaps to `--sl-color-neutral-400`; **`--black`** stays `--sl-color-brand-950`.
- Grays use hue 213 at low lightness (`gray-50` `hsl(213 13% 15%)` → `gray-950` `hsl(213 8% 95%)`).

### Shared color aliases
`styles.scss` defines `--primary-color*`, `--neutral-color*` and `--secondary-color*` on `:root` and at the `.sl-theme-light` / `.sl-theme-dark` scopes. Theme scopes recompute aliases against the local Shoelace tokens because the theme service applies its class to `body`. The dark mappings are preserved; prompt-mini and audio inherit them without local copies. `styles.colors.scss` remains inactive. Chat-specific chrome tokens remain scoped to the chat. <!-- pragma: allowlist secret -->

### Text
- **Ink / Black** (`--black` = `--sl-color-brand-950`): default body text.
- **Loud** (`--neutral-color-loud` = `--sl-color-neutral-600` — `hsl(213 13% 33.9%)`): notes, secondary labels.
- **Muted** (`--sl-color-neutral-500` — `hsl(213 11% 46.1%)`): dates, captions, input icons, placeholders.
- **Faint** (`--sl-color-neutral-500/600`): `memory-date`, `worker-job-date` at `0.75em`.
- **Link** (`--sl-color-primary-600`, weight 600): inline links.

### Semantic (ramps alias base palettes)
- **Success** (`--sl-color-success-*` → green; e.g. `-500` `hsl(142.1 70.6% 45.3%)`): completed jobs, image chips, cost tags.
- **Warning** (`--sl-color-warning-*` → amber; also `--sl-color-warning-700` for `worker-job-cost`): partial jobs, audio chips.
- **Danger** (`--sl-color-danger-*` → red): delete icon-buttons, pdf chips, failed jobs.
- **Neutral** (`sl-tag variant="neutral"`): default metadata tags.

### Context-chip color coding (`context .context-chip[data-kind]`)
- `pdf` → danger (`-700`/`-50`/`-200`), `email` → primary (`-800`/`-100`/`-200`), `audio` → warning, `image` → success, `sharepoint` → primary (`-50`, clickable), `selection` → italic.

## Typography

### Font Family
The system uses **no custom/branded typeface**. It runs the platform UI stack:
- **Sans (everything)**: `--sl-font-sans` → `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` (+ emoji). Body uses a `system-ui`-led variant; the `.ourfont` utility prefers `system-ui, "Ubuntu", "Open Sans"`.
- **Mono**: `--sl-font-mono` → `SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace` — used in `.markdown-body code/pre`.
- **Serif (fallback only)**: `--sl-font-serif` → `Georgia, "Times New Roman", serif` — defined but not used for display.

Base type: `font-size: calc(16px * var(--size-factor))`, `line-height: calc(28px * var(--size-factor))`.

### Weights
| Token | Value |
|---|---|
| `--sl-font-weight-light` | 300 (used on `.side`) |
| `--sl-font-weight-normal` | 400 (body default) |
| `--sl-font-weight-semibold` | 500 (`.bold` overridden to 600; table headers 600) |
| `--sl-font-weight-bold` | 700 |

### Size Scale (all × `--size-factor`)
| Token | Base value |
|---|---|
| `--sl-font-size-2x-small` | 0.625rem |
| `--sl-font-size-x-small` | 0.75rem |
| `--sl-font-size-small` | 0.875rem |
| `--sl-font-size-medium` | 1rem |
| `--sl-font-size-large` | 1.25rem |
| `--sl-font-size-x-large` | 1.5rem |
| `--sl-font-size-2x-large` | 2.25rem |
| `--sl-font-size-3x-large` | 3rem |
| `--sl-font-size-4x-large` | 4.5rem |

### Line-height & Letter-spacing
| Token | Value | | Token | Value |
|---|---|---|---|---|
| `--sl-line-height-denser` | 1 | | `--sl-letter-spacing-denser` | -0.03em |
| `--sl-line-height-dense` | 1.4 | | `--sl-letter-spacing-dense` | -0.015em |
| `--sl-line-height-normal` | 1.8 | | `--sl-letter-spacing-normal` | normal |
| `--sl-line-height-loose` | 2.2 | | `--sl-letter-spacing-loose` | 0.075em |
| `--sl-line-height-looser` | 2.6 | | `--sl-letter-spacing-looser` | 0.15em |

### Markdown hierarchy (`.markdown-body`)
- `h1` 2em + bottom hairline; `h2` 1.5em + hairline; `h3` 1.25em; `h4` 1em; `h5` 0.875em; `h6` 0.85em muted `#6a737d`.
- `code` inline: `--sl-color-neutral-100` bg, `.5rem` radius, 0.95em, mono. `pre`: `--sl-color-neutral-50` bg + `-200` border, 6px radius, 0.85em.

### Principles
Type is functional, not editorial: one humanist system stack, weight 400 default, weight 500–600 for emphasis. There is no negative-tracking display layer; emphasis comes from size, weight, and color, not from a serif voice. Clamping (`-webkit-line-clamp: 3`) is the standard way to keep list cards (queries, jobs, pinned) compact.

## Layout

### Spacing System (all × `--size-factor`, base 1)
| Token | Base | | Token | Base |
|---|---|---|---|---|
| `--sl-spacing-3x-small` | 0.125rem | | `--sl-spacing-large` | 1.25rem |
| `--sl-spacing-2x-small` | 0.25rem | | `--sl-spacing-x-large` | 1.75rem |
| `--sl-spacing-x-small` | 0.5rem | | `--sl-spacing-2x-large` | 2.25rem |
| `--sl-spacing-small` | 0.75rem | | `--sl-spacing-3x-large` | 3rem |
| `--sl-spacing-medium` | 1rem | | `--sl-spacing-4x-large` | 4.5rem |

Component-local spacing is mostly hand-set in `rem` (0.5rem gaps, `.center .brut` padding 40px / 120px bottom for the prompt overlay).

### The `--size-factor` system
A single root variable (`var(--size-factor, 1)`) multiplies radii, borders, shadows, spacing, font-sizes, input heights, toggle sizes and focus rings. Changing it rescales the entire interface proportionally — the system's primary density/accessibility lever.

### Application Grid (`.grid-container-3`)
- **Desktop**: `grid-template-columns: minmax(200px,300px) minmax(200px,900px) minmax(auto,600px)` → `side | center | right`; rows `2.5rem 1fr 0rem` → `header | content | footer`. `gap: .5rem`, full `100vh`.
- A transparent `.mobile-columns-wrapper` (`display: contents`) passes children through to the grid on desktop.
- **Mobile (`max-width: 1199px`)**: single column; wrapper becomes a 3×100vw grid with `overflow-x: auto` + `scroll-snap-type: x mandatory` (instant snap, hidden scrollbar). Each pane (`side` / `center` / `right`) is a full-viewport scroll-snap stop; footer is hidden (height 0).
- A secondary 2-column shell exists (`.grid-container-2`: `3fr 4fr`, rows `3rem 1fr 7rem`).

### Chat shell — `/agent/edgar` and `/agent/sgc`

The chat overrides the shared grid locally in `kng-sgc.component.scss`. This subsection describes the current chat overrides. The older layout notes in “Application Grid”, “Columns” and “Known Gaps” have not been reconciled for every route and should not be used as the specification for these chat routes.

Chat styles are loaded in order by the same component: `kng-sgc.component.scss` (shell/navigation), `kng-sgc.context.scss` (right pane), then `kng-sgc.layout.scss` (center/responsive/dialogs). Each resource stays within the existing component-style budget; selectors and cascade remain local to the chat. <!-- pragma: allowlist secret -->

- The chat workspace fills ordinary windows and is centered up to `108rem` on large displays. Its neutral canvas extends across the window, without an outer card or grid gap. This keeps navigation, conversation and context together on ultrawide displays. The header uses the same tracks as the three panes.
- Navigation keeps `16rem × --size-factor`. Context grows continuously from `18rem × --size-factor` to `22rem × --size-factor` as horizontal space increases. The conversation takes the remaining space. The workspace limit is independent of application zoom; text, controls and pane widths retain the existing zoom tokens. <!-- pragma: allowlist secret -->
- These choices apply Apple HIG principles of [adaptable layout and grouping](https://developer.apple.com/design/human-interface-guidelines/layout) and [comfortable information density on large displays](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). The numerical limits are Edgar-specific choices, not Apple-prescribed screen sizes.
- Light navigation uses a subtle wash of brand-50 (60%) mixed with neutral-0, including its logo header; selected rows use neutral-0 (white). Dark navigation uses neutral-50 on the pane/header and the shared `kng-side` dark body (`color-mix(in srgb, neutral-0 70%, black)`); selection uses neutral-200. Conversation and context surfaces stay neutral-0, separated by token-based 1px dividers. No rounded outer chat card or welcome logo. Both routes use the same surfaces; no forced opacity.
- Conversation title stays in the single-row header. Transcript content and composer share the `--chat-content-width: 48rem` reading limit and remain centered. The chat history scroll viewport spans the center pane, placing its scrollbar at the pane’s right edge; only the inner transcript keeps the reading limit and responsive gutters. Its thin rounded scrollbar uses neutral-300, with neutral-400 on hover, adapting to both themes through the existing tokens. <!-- pragma: allowlist secret -->
- Below 1200px, retain three full-width snap panes. Header buttons open navigation or context; each side pane provides a return to the discussion. All navigation destinations remain available on mobile. <!-- pragma: allowlist secret -->
- On compact screens, display/search controls use a dropdown so the title fits. The default theme/zoom and all existing controls are preserved.
- Chat typography uses existing scaled Shoelace tokens without interpolation or an additional zoom factor. At 100% zoom, UI labels, reading and composer text remain 14px (`small`). Welcome and transcript h1 titles use 20px (`large`) on desktop and 16px (`medium`) below 1200px or at heights of 500px or less. Secondary headings use 16px (`medium`) on desktop and 14px (`small`) in those compact conditions. Reading line-height remains `normal` on desktop and uses `dense` (1.4) in compact conditions. Welcome headings balance wrapped lines; button hit areas and user zoom are retained. Other screens keep their original scale. <!-- pragma: allowlist secret -->
- Use dynamic viewport height and safe-area bottom spacing. Height-only resizes do not recenter the panes when the mobile keyboard opens.
- Chat sidebar active rows use local `--side-row-active-*` overrides: neutral-0 in light mode, neutral-200 in dark mode, with semibold navigation labels. Application links precede the fixed new-discussion action and history. Ordinary discussion icons are omitted; distinctive icons, dates and run states remain. Empty pinned sections stay hidden. Projects start collapsed with an accessible chevron, an always-visible creation action, and the same project menu on desktop and mobile. Compact discussion and pin actions keep their touch-sized menus. Permissions, routes and handlers are preserved. <!-- pragma: allowlist secret -->
- The context pane uses compact neutral segmented tabs, “Contexte” and “Agents”, with the chat UI type scale, a shared empty-state treatment and a separately scrolling body. Existing tab IDs, keyboard navigation, permissions and agent actions are retained; compact layouts provide touch-sized tabs.
- The context pane describes the whole discussion. It separates business references, evidence, procedures, missing information and information still requiring verification. Run completion only describes the end of processing. Technical-reference disclosures are omitted; titles, states and useful notes remain visible. Procedures still open from their title using the underlying rule reference. A reference can still serve as a fallback label when no business title is available. <!-- pragma: allowlist secret -->
- Populated context rows wrap long labels and notes with top-aligned icons. Agent cards separate full names/result keys from compact status badges, stack summaries and verdicts, and group utility actions. Selecting a card reveals its full description/summary; mobile actions keep touch-sized targets. Lists scroll within the pane beneath the tabs.
- The existing sidebar header carries only the Pilet & Renaud ampersand, using `assets/pilet-renaud-ampersand.svg` in both themes. This transparent asset reuses the original logo contours and blue, with open counters and no background tile. It shares the fixed header height and user zoom; compact navigation shows it only inside its pane, preserving the conversation title. <!-- pragma: allowlist secret -->
- Edgar welcome actions prefill editable drafts without sending. “Préparer mon daily” keeps `/daily` followed by a request for recent emails, today’s agenda and priorities; “Ce que tu sais de moi” asks for known profile information and available sources. “Trouver une procédure” prefills `Quelle procédure suivre pour ` with one trailing separator space. SGC welcome actions keep their existing behavior; no backend behavior or system prompt is changed. <!-- pragma: allowlist secret -->
- Chat user messages use a lightly tinted bubble sized to their content, with copying outside the bubble. Attachment chips stay in normal flow below the text, so wrapped chips contribute to the virtualized row height and cannot cover the last text line. Response actions sit directly on the canvas: copy, feedback, pinning and memorizing remain directly available with their existing permissions. The cumulative discussion cost stays secondary. Compact layouts keep touch-sized controls; the editor transcript keeps its existing presentation. <!-- pragma: allowlist secret -->
- Attachment chips with an explicit, validated `service/file` or upload `slug` open the existing history `AssetViewer` dialog from their button, including keyboard activation. These attachments use its formatted Markdown mode when applicable; existing link-driven previews keep their previous mode. Address validation is shared with the context Documents pane; filenames alone and the non-readable `join` protocol never produce a read URL. Existing `href` links retain their behavior. The reader closes on discussion changes; closing it returns focus to the attachment button when that button is still present. No backend route or asset protocol is added.
- Chat follow-up questions and ready-to-send suggestions share a neutral full-width banner. Questions remain passive; suggestions expose “Envoyer la suggestion” with a directional icon and retain their existing query event and exact message text. The action wraps onto its own line when space is limited. <!-- pragma: allowlist secret -->
- The header “?” opens a manual, restartable guided tour. See [DESIGN.GUIDE.md](DESIGN.GUIDE.md) for spotlight geometry, focus/exit behavior and mobile pane handling.
- Account settings (`kng-config`, `kng-config-mcp`) use the admin theme layer (`src/app/style.admin.scss`). See [DESIGN.ADMIN.md](DESIGN.ADMIN.md) for `--admin-*` tokens, density, container-query layout and patterns.
- The footer keeps a single account trigger; identity, settings, sign-out and version live in its popover. The existing update action remains visible whenever an update is available. The mobile navigation closes with its cross or Escape, and the header controls use touch-sized targets. <!-- pragma: allowlist secret -->

### Procedures shell — `/rules` and `/rules/:slug`

The Procedures chrome follows the chat surfaces, sidebar selection, ampersand header and compact account menu. Its navigation retains the shared `kng-side` body background, and active right-pane tabs use neutral-0 in both themes. Route-local overrides live in `kng-rules.shell.scss`, loaded after `kng-rules.component.scss`; the shared shell and other routes are unchanged. The workspace uses the chat's 108rem limit and scaled 16rem navigation. The right pane retains room for its existing workflow tabs (22–25rem, scaled), with native tab scrolling when needed.

Below 1200px, all three snap panes stay available, including at 600–768px. Header controls open navigation or the procedures panel; closing navigation returns focus to its trigger. Display/search controls move into a compact dropdown. Dynamic viewport height and safe-area spacing protect the pane footer; height-only resizes retain the current pane when the keyboard opens. On short compact viewports (up to 500px high), navigation can scroll vertically instead of clipping the account footer at increased zoom.

Procedure content, TipTap typography/toolbars, save/revision/validation actions, preview dialogs and the editor transcript retain their existing design and behavior. No chat onboarding or context sections are added to Procedures.

### Columns

Default chrome: `/agent/edgar`. Geometry is shared (`kng-shell-3col`). `/agent/sgc` is the only painted exception (navy host + `neutral-100` cards). Corpus follows Edgar.

- **Floor (host):** unpainted. Body canvas (`--sl-color-brand-50`) shows in the `.5rem` grid gap. SGC only: `--sl-color-brand`.
- **`.side`:** **transparent**, `border-radius: 0`. `kng-side` stays transparent on Edgar/corpus. Dark: column `color-mix(neutral-0 70%, black)`.
- **`.center`:** `--sl-color-neutral-0` (`--white`), opacity `.9`, `border-radius: 1rem`, vertical scroll, `position: relative`.
- **`.right`:** **transparent**, padding `calc(.5rem * var(--size-factor))`. Hides at 600–768px. SGC light only: same `neutral-100` + `1rem` card as `kng-side`.
- All three: flex column, `overflow: hidden`, top-aligned. Nav lives in `<div nav>` inside `kng-side`.

### Whitespace Philosophy
Dense and utilitarian. Cards stack with `2px` gaps and small `0.5rem` paddings; the only generous padding is inside the active chat surface (`.brut` 40px). Whitespace serves scan-density, not editorial pacing.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, hairline border (`1px --neutral-color-quiet`) | menus, cards, columns |
| Selected | `box-shadow: inset 0 0 0 2px --sl-color-primary-600` + `-300` bg | selected memory card |
| Running | `box-shadow: 0 4px var(--sl-shadow-x-large) rgba(primary-500,.3)` | assistant active state (`.center.running`) |
| Floating dock | `#64646f33 0 0 16px 8px` soft glow | `kng-dock.floating` |
| Toast/Dialog | `--sl-shadow-large` | `sl-alert`, dialogs |

Shadow ramp (`--sl-shadow-x-small`→`x-large`, all × size-factor) uses low-alpha cool gray in light and `rgb(0 0 0 / 18–24%)` in dark. Depth is primarily **border + surface-contrast**, with shadow reserved for floating/transient chrome.

### Decorative / motion
- **Shimmer**: `.loading-shimmer` text gradient sweep (`--shimmer-duration` 2s, `loading-shimmer` keyframes), used for streaming placeholders.
- **Rotate**: `.waiting` 2s linear infinite spinner.
- **fadeOut**: opacity+max-height collapse (welcome dismissal, removed rows).
- Custom thin scrollbar (`.25rem`, `--primary-color` thumb, `--sl-border-radius-large`).

## Shapes

### Border Radius Scale (× `--size-factor`)
| Token | Base value | Use |
|---|---|---|
| `--sl-border-radius-small` | 0.1875rem | small inputs |
| `--sl-border-radius-medium` | 0.5rem | inputs, buttons, panels (note: declared twice — 0.25rem then 0.5rem wins) |
| `--sl-border-radius-large` | 0.5rem | scrollbar thumb, cards |
| `--sl-border-radius-x-large` | 1rem | large containers |
| `--sl-border-radius-circle` | 50% | avatars, circular icon buttons |
| `--sl-border-radius-pill` | 9999px | `sl-tag` pills, `.context-chip` |

Hand-set radii: columns and `.brut`/`.menu` use `1rem`; `.questions` `0.5rem`; chips pill.

### Imagery
Almost no photography. The only fixed image is the partner logo (`logo-pilet-renaud.svg`) on the `.welcome` login splash, framed on a black `1rem`-radius card at 200px. Iconography is entirely **Shoelace `sl-icon`** (Bootstrap icon set: `house`, `building-gear`, `file-text`, `robot`, `stars`, `pin-fill`, `chat-dots`, `trash3`, `pencil`, `box-arrow-*`, etc.). <!-- pragma: allowlist secret -->

## Components

> The base layer is **Shoelace** (`sl-*`). Project components are `kng-*`. Styling is applied via `::part()` overrides and utility classes.

### Shell

**`grid-container-3`** — The application frame: `header` (title + `kng-theme`), `side`, `center`, `right`, `footer`. See Layout.

**`header`** — `2.5rem` flex row; `.info` (left auto), centered bold `currentDescription` title, `.usage` cluster right with `<kng-theme>` (light/dark switch).

**`welcome`** — Unauthenticated splash in `.center`: black logo card, `h1` (2rem bold), description, and a clickable `.action` login affordance on `--neutral-color-quiet`.

### Navigation (`side`)

**`menu`** (`sl-menu.menu`) — Rounded `1rem` block on `--neutral-color-light`, `0.5rem` margin. `sl-menu-item` with `slot="prefix"` icon + label; `routerLinkActive="active"` → active item paints `--sl-color-primary-100` bg / `-700` text. Variants: `.emails` (flex/scroll), `.last` (pinned to bottom via `margin-top:auto`), `.msal-menu` (auth/user block with `sl-divider` + version).

### Right rail (`sl-tab-group.menu`)

**`tab-group`** — Full-height `sl-tab-group`; tabs: **Vos instructions** (memory), **Discussions** (pinned), **Agents** (workers, hidden), **Exemples** (sgc / queries). `::part(base)` height 100%.

**`questions`** (`.questions`) — The universal list-card: flex-wrap row, `--sl-color-neutral-200` bg, `0.5rem` radius, `1px` quiet bottom border, `2px` bottom margin. Holds a clamped label + a pill `Chat` `sl-button` (`.action`, right-aligned) + optional `.note`. States: `.selectable` (pointer, hover `-200`), `.selected` (`-300` bg + inset `-600` ring).

**`memory-card`** — A `.questions` row with an apply-mode emoji (`🔒` MEM_ALWAYS / `✨` MEM_SMART / `✋` MEM_MANUAL), title, `.memory-actions` (date + edit/delete `sl-icon-button`), hidden `.memory-summary` (3-line clamp).

**`worker-job`** (`.worker-job`) — Job card on `--sl-color-primary-100`, `0.5rem` radius: header row of `sl-tag` pills (persona variant, result key, iterations, `$cost` success tag) + right-aligned date; clamped description; `.worker-job-meta` summary; `.worker-job-actions` (view/delete). `worker-job-cost` weight 500, `--sl-color-warning-700`.

**`pinned-discussion`** — `.questions` row: first-message clamp + action cluster (`sl-copy-button`, load `box-arrow-in-down` primary, fork `bezier2`, delete `trash3` danger, `Chat` pill button).

**`categories`** (`.queries .categories`) — Wrapping group; each category an `h4` banner on `--neutral-color-quiet`, full-width, centered, `0.5rem` radius, holding its `.questions` rows.

### Buttons (Shoelace `sl-button`)

**`sl-button[variant="primary"]`** — Primary action (navy). **`.action`** utility pushes a button right (`margin-left:auto`), usually `size="small" pill`.

**`sl-button.active::part(base)`** — Toggled state: `--sl-color-primary-50` bg, `-600` text, `-200` border.

**`sl-icon-button[variant]`** — Icon-only actions: `default` (neutral), `primary`, `danger` (delete), `success`. The dominant action affordance in lists.

### Inputs & Forms (Shoelace)

**`sl-input` / `sl-textarea` / `sl-select`** — Themed via `--sl-input-*`: height scale `1.875 / 2.5 / 3.125rem` (× size-factor), bg `--sl-color-neutral-0`, border `--sl-color-neutral-300` (hover `-400`, focus `--sl-color-primary-500`), radius `--sl-border-radius-medium`, focus ring `hsl(198.6 88.7% 48.4% / 40%)`. Validation via `[data-invalid]` attribute binding (e.g. memory title ≥10, body ≥20 chars).

**`sl-dialog`** — Edit-memory modal (`40rem`): `.dialog-content` with input + select (apply-mode) + textarea; `slot="footer"` `.dialog-actions` (Annuler default / Enregistrer primary with `[loading]`/`[disabled]`).

**iOS input reset** — `textarea, input[type=...]` get `-webkit-appearance:none` + `4px` radius.

### Tags / Badges / Chips

**`sl-tag`** — `size="small" pill` with semantic `variant` (neutral/primary/success/warning/danger). Metadata and status.

**`context-chip`** (`context .context-chip`) — Inline-flex attachment pill: icon + ellipsized label, max-width 240px, `0.72rem`, pill radius, color-coded by `data-kind` (see Colors).

### Floating

**`kng-dock.floating:not(.custom)`** — Fixed bottom-center floating panel: `--white` bg, `1px` quiet border, soft glow shadow, medium radius, `z-index: 2000000020`.

**`sl-toast-stack`** — Top-right fixed stack (`28rem`), `sl-alert` with `--sl-shadow-large`.

### Tables (`.markdown-body table`, global `table`)
Collapsed borders (`--sl-color-neutral-200/300`), header bg `--sl-color-neutral-200` weight 600, zebra even-rows `--sl-color-neutral-100`. Tables are globally themed — never re-style borders/backgrounds inline.

## Language & Voice

- **All UI copy is in French.** Labels, buttons, placeholders, empty states, dialog actions and status text follow the PRSA / Pilet & Renaud SA audience (e.g. "Nouvel acte", "Enregistrer", "Aucune mémoire de discussion", "Annuler").
- Do not ship English UI strings ("New Act", "Save", "No acts registered") — they break the product voice and the user audience.
- Keep emoji/iconography meaning consistent (apply-mode `🔒 / ✨ / ✋`); icon labels stay French.

## Do's and Don'ts

### Do
- Keep the whole palette on hue **213** — brand, primary and neutrals share it; that cool-blue cohesion is the identity.
- Use **`--sl-color-*` tokens**, never inline hex (only the markdown-body and a few legacy spots use raw hex like `#6a737d`, `#0366d6`, `#eaecef` — treat those as legacy).
- Scale through **`--size-factor`** rather than hardcoding new px sizes.
- Build new UI from **Shoelace components first**, themed via `::part()` and CSS vars; add `kng-*` only for app-specific behavior.
- Reuse the **3-column shell** (`header/side/center/right/footer`) for layout consistency (per the agentic-client rule).
- Reserve pure white (`--sl-color-neutral-0`) for the **active content surface**; use `--sl-color-brand-50` as canvas.
- Support **both themes** — verify tokens read correctly under `.sl-theme-dark` (brand ramp inverts).
- Write **all UI copy in French** (PRSA audience).

### Don't
- Don't write inline `style="..."` attributes (nor `[style.x]` bindings for color/layout). Style via component classes, Shoelace `::part()`, and tokens. Inline conditional color must become an `sl-tag variant` / `data-kind` instead of a `[style.background]`/`[style.color]` ternary.
- Don't use native `<select>`, `<input>`, `<textarea>`, `<button>` for UI primitives — use `sl-select`, `sl-input`, `sl-textarea`, `sl-button`. Native form controls bypass the theme, focus ring, sizing and dark mode.
- Don't hand-roll table borders/backgrounds — the global `table` / `.markdown-body table` styles already theme them.
- Don't introduce a second accent hue (coral, teal, purple) as brand — the system is mono-hue blue; semantic green/amber/red are for status only.
- Don't hardcode px for radius/spacing/font — it bypasses `--size-factor`.
- Don't assume `--white`/`--black` mean literal white/black: they are theme-aliased (`--white` = brand-50 light / neutral-400 dark).
- Don't add bespoke shadows — depth is border + surface contrast; shadows are for floating/transient chrome only.
- Don't bypass Shoelace for primitives that already exist (button, input, tag, dialog, menu, tabs).
- Don't rely on the `footer` on mobile — it's collapsed to height 0.
- Don't ship English UI strings.

## Responsive Behavior

### Breakpoints (shared visibility utilities)
`src/styles.responsives.css`, imported by `styles.scss`, owns the shared visibility utilities. Component media queries retain the shell's 1199/1200px boundary; the retired Karibou variables are not an active layout API.

| Name | Width | Key changes |
|---|---|---|
| xs | ≤ 575.98px | `.hide-xs` hides the prompt RAG selector |
| Compact / sm | ≤ 1199px | `.hide-sm` hidden, `.show-sm` shown; shell uses three scroll-snap panes |
| md (RAG compatibility) | 600–1199px | `.hide-md` hides the existing optional RAG pane |
| Desktop / lg | ≥ 1200px | `.hide-lg` hidden, `.show-lg` shown; full 3-column grid |

`.show-sm` and `.show-lg` are hidden outside their ranges. Rules and Corpus retain their separate, existing `.right` hiding rule at 600–768px; the chat's context styles keep its pane visible.

### Touch & interaction
- Mobile panes are full-viewport (`100vw`) scroll-snap stops (`scroll-snap-align`, `scroll-snap-stop: always`), scrollbar hidden, snap instant (`scroll-behavior: auto`).
- `scrollToCenter()` recenters on the `center` pane after init and after a debounced (1000ms) window resize.
- Input heights (40px medium × size-factor) and icon-buttons provide tap targets; entire list cards are effectively tappable.

### Collapsing strategy
- Desktop `side | center | right` → mobile swipeable carousel (navigation / chat / context).
- Rules and Corpus retain their existing `.right` hiding rule at 600–768px; this exception does not apply to the chat context pane.
- `touch-action: pan-x pan-y` on `html, body, app-root` to cooperate with the horizontal snap.

## Iteration Guide
1. Theme through tokens in `styles.shoelace.light.scss` / `.dark.scss`; never inline hex in components.
2. Adjust global density via `--size-factor` before touching individual sizes.
3. New primitives = Shoelace + `::part()`; app behavior = `kng-*` standalone components (signals for local UI state, RxJS for shared IO — per `verify.mdc`).
4. Keep list UIs on the `.questions` / `.worker-job` card patterns for consistency.
5. Validate every change in both light and dark themes.
6. Keep UI copy in French.

## Known Gaps
- `styles.colors.scss` is effectively empty (`:root.awesome{}`) — color authority lives entirely in the Shoelace theme files.
- `--sl-border-radius-medium` is declared twice in light (`0.25rem` then `0.5rem`); the second wins. Worth de-duplicating.
- Some `.markdown-body` and link styles use **raw hex** (`#0366d6`, `#6a737d`, `#eaecef`, `#dfe2e5`) outside the token system — legacy, theme-unaware.
- No motion/timing spec beyond shimmer, rotate, and fadeOut; transition tokens (`--sl-transition-*`) exist but aren't documented per-component.
- `kng-theme`, `kng-prompt`, `kng-assistant-history`, `kng-dock` internals are out of scope here (referenced, not specified).
- The `route-edgar` host background is commented out (`-background-color`), so Edgar vs SGC routes currently share the same canvas; only `.route-sgc` sets `--sl-color-brand`.
