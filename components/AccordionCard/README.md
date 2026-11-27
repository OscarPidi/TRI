# AccordionCard

A collapsible card that hides secondary detail (meetup details, a training plan's weeks, FAQs) behind a header you can click.

**Anatomy.** A `surface-raised` card with `radius-lg` corners. The header is one button: an optional leading line icon in `primary-70`, a title in Title small (16/24 SemiBold), an optional subtitle in `ink-muted`, and a chevron at the right. When open, the body shows under a `border` hairline in Body medium, `neutral-90`.

**Iconography.** It uses the system's 2px line icons. The chevron points down when closed and turns 180° when open. Good leading icons: `calendar`, `clock`, `pin`, `bike`, `run`, `users`, `list`.

**States.**

| State | Look |
| --- | --- |
| Closed | Header only, chevron down |
| Open | Body visible, chevron up |
| Hover | Header lifts to `neutral-30` (white text 7.9:1) |
| Focus | 2px white ring inside the card |
| Disabled | Header in `neutral-60`, no hover, can't be opened |

**Behavior.** Click or press Enter/Space on the header to toggle it. The header has `aria-expanded`, and the body is a labelled region that is fully hidden when closed. The chevron animation is turned off for people who prefer reduced motion. Stack several in a `.tri-acc-group` (8px gap). Each card opens on its own; for one-at-a-time behavior, control them with `open` and `onToggle`.

**The consumer provides** `title`, an optional `subtitle` and `icon`, the body content, and either `defaultOpen` or `open` with `onToggle(open)`. Keep titles to one line.
