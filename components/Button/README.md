# Button

Buttons start and confirm actions. TRI buttons carry a leading ← and trailing → arrow by default.

**Variants.** `filled` (brand red) for the one main action on a screen; `outline` (white border) for secondary actions; `tonal` (raised grey fill and white border) for secondary actions on busy screens; `disabled` turns any of them to `neutral-60`.

**Sizes.** `lg` 48px · `md` 40px · `sm` 32px (`control-*` tokens), all with `radius-md`.

**The consumer provides** the label (one or two words, sentence case) and `onClick`. Pass `arrows={false}` for a plain label.
