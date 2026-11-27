# Toast

Brief feedback after an action, on `surface-overlay` with a 4px accent edge: `positive` for success, `neutral-70` for informative and `danger` for errors. The edge comes straight from the Figma board.

**Anatomy.** Status icon (✓ for success and informative, ⓘ-style alert for errors) · bold title · one line of text · optional action · optional close button.

**Action.** One short verb phrase (“Ver detalle”, “Reintentar”, “Deshacer”), shown as an underlined link in `ink` under the text. Pass `actionHref` for navigation (renders a link) or `onAction` for an in-place action (renders a button). One action at most.

**Close.** `dismissible` (or passing `onClose`) adds a × button at the top right. Clicking it hides the toast. To control visibility yourself, pass `open` and set it to false from `onClose`. Its accessible name is “Cerrar” (change with `closeLabel`).

**Hover.** The whole toast lifts one neutral step (`surface-overlay` → `neutral-50`; white text stays 4.6:1). The × gets a `neutral-60` square, and the action's underline thickens. Keyboard focus shows a white ring.

**Errors** use `role="alert"`; the others use `status`. The error icon is an alert circle, not the ✕ from the Figma board, so it isn't confused with the close button.

**The consumer provides** `tone`, `title`, one line of text, and optionally `actionLabel` with `actionHref` or `onAction`, and `dismissible`/`onClose`.
