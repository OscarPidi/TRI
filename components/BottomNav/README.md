# BottomNav

The mobile tab bar: five icon-over-label items in `label-small`. The current tab is white with a red icon (`aria-current="page"`).

**Selection.** Clicking a tab selects it. Leave `active` unset and the bar keeps its own state, starting at `defaultActive` (or the first item). To drive it from your router, pass `active` and update it from `onChange(label)`. Each item's own `onClick` still fires.

**The consumer provides** `items` (label and icon) and either `defaultActive` or `active` with `onChange`.
