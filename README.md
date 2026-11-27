# TRI

The design system of **Forever Tri**, a triathlon community app for athletes, meetups and training plans. The screens are dark: a near-black ground, white type and one confident brand red, with orange and green for status. This system was built from the Figma file *TRI Style guidelines* (pages Typography, Color, Components and Assets).

## Content fundamentals

- **Language.** The product UI is in Spanish: *Usuarios*, *Planes*, *Filtro*, *Texto de Selector*, *Formularios | Respuestas*. Component names and token names are in English.
- **Voice.** Short, direct and athletic. Labels are one or two words (“Bike”, “Run”, “30 Km”). Titles describe the thing, not the feeling: “[Meetup Name Max two Lines]” is the card title slot.
- **Casing.** Sentence case for titles and labels (“Toast informative”, “Section title”). Sport tags are capitalized single words.
- **Numbers and units.** Distances read as number, space, unit: `30 Km`. Dates are short: `1 Sep 2022 | 4:00 a.m.`, with a vertical bar between date and time.
- **Limits.** Card titles stop at two lines. Toasts are one bold line plus one plain line.

## Visual foundations

**Color.** Four tonal scales (10 → 99, plus white at 100) named the way Figma names them:

| Scale | Key step | Role |
| --- | --- | --- |
| `primary-*` (red) | `primary-60` `#d74432` | **Brand.** Primary buttons, selection, active nav, errors |
| `secondary-*` (orange) | `secondary-60` `#ed8b34` | Accent, warnings, “Inactive” status |
| `success-*` (green) | `success-50` `#57b749` | Success, “Active” status |
| `neutral-*` (grey) | `neutral-10` `#1f1f1f` | Surfaces, borders, muted text |

Use the semantic aliases in product code: `surface` (page), `surface-raised` (inputs, cards, nav items), `surface-overlay` (toasts), `ink` and `ink-muted` for text, `brand`, `accent`, `positive`, `danger`, `danger-text` and `border`.

- Red carries meaning. Reserve `brand` for the one main action on a screen and for selected state. Never use it for decoration.
- TRI uses its brand red for errors as well (`danger` = `primary-60`). Always pair a red error border with a `danger-text` message so the state is not carried by color alone.
- Disabled buttons use `neutral-60`. White text on it is 3.4:1, which is acceptable only because the control is disabled.

**Type.** Inter is the workhorse; Raleway Medium is used for the medium and small display sizes. The scale follows five roles from the Typography page: **Display** for big headers, **Headline** for main headers, **Title** for sections, **Label** for general content and controls, and **Body** for running text. Use the style classes (`.headline-small`, `.label-large-heavy` …) rather than raw sizes. Both faces are Google Fonts, loaded by `components/bundle.css`.

**Space and shape.** Spacing steps are 4, 8, 12, 16, 24 and 32 px (`space-1` … `space-8`). Corners are soft but not round: `radius-md` (8px) on every control and toast, `radius-lg` (12px) on cards, `radius-pill` on status pills and badges. Controls come in three heights: `control-lg` 48, `control-md` 40 and `control-sm` 32.

**Depth.** Flat. Layers are told apart by stepping up the neutral scale (`surface` → `surface-raised` → `surface-overlay`), not by shadows.

**Imagery.** Real event photography: cyclists in a peloton, runners and swimmers. Photos sit full-bleed at the top of a card with `radius-lg` corners and can carry a pill overlay, such as the distance.

## Iconography

Line icons with about a 2px stroke, drawn in `ink` on dark surfaces. The set covers arrows (left, right, up, down, chevrons), actions (check, edit, delete, search, filter, camera, calendar, clock, location, phone), people and social, plus a set of **sport pictograms**: running, cycling, swimming, strength and other disciplines. Buttons and inputs carry a leading ← and trailing → arrow. The arrow glyphs in these components are inline SVG stand-ins drawn to match. Export the real icon set from Figma to replace them.

## Components

Buttons (filled, outline, tonal and disabled; L/M/S), Input (default, focus, filled, error), Radio and Checkbox, Status pill, Filter chip, Toast (success, informative, error), Event card, Search bar, Nav item and Bottom nav. Each component's README says what the consumer provides.

## What is not here yet

- **Logo.** The *Forever Tri* wordmark (a red runner mark over the name) is in Figma's Navigation board but couldn't be exported without signing in to Figma. Until it is added under `assets/Logos/`, set the name in `headline-small` in `brand`. Never redraw the mark.
- **Icons and photos.** Same reason: add the exported SVGs under `assets/Icons/`.
- **Exact values.** Colors were sampled from the rendered Figma canvas, and spacing and radii were measured. Re-check them against Figma's variables once Figma is connected.
