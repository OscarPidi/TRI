# NavItem

A row in the desktop left bar. Inactive rows are `ink-muted`. The current page gets a `surface-raised` fill, white text and a red icon (`aria-current="page"`).

**Selection.** Use `TRI.NavList` for the whole bar: it keeps exactly one row selected and moves the selection when a row is clicked. Leave `active` unset and it manages its own state, starting at `defaultActive`. To drive it from your router, pass `active` and update it from `onChange(label)`. A lone `NavItem` is stateless: you set `active` yourself.

**The consumer provides** the items (icon and label, such as “Usuarios” or “Planes”) and either `defaultActive` or `active` with `onChange`.
