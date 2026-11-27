# Input

A text input with a floating label, framed by ← and → arrows. It follows the four views on the Figma Input board.

| View | Field | Label | Value | Helper below |
| --- | --- | --- | --- | --- |
| **Initial**: empty, not focused | `surface-raised`, no border | sits inside as placeholder, `ink` | none | `ink-muted` |
| **Focus**: clicked in | `surface-raised`, no border, `brand` caret | floats to the top, `neutral-60` | what's typed, `ink` | `neutral-90` |
| **Filled**: has a value, not focused | `surface-raised`, no border | floats, `neutral-60` | `neutral-80` | `neutral-90` |
| **Error** | `danger` border; arrows in `danger` | floats, `danger` | `danger` | `neutral-90` |

The view follows the field: clicking in floats the label, typing fills it, and clicking away keeps it filled. `error` overrides the other views.

**Contrast, kept as designed:** the floating label (`neutral-60` on `surface-raised`) is 3.4:1 and red error text is 2.0:1, both under 4.5:1. Keep labels short, and always pass a helper message that says what is wrong.

**The consumer provides** `label`, `value`/`onChange` (or `defaultValue`), an optional `hint` under the field, and `error` (true, or a message string that replaces the hint). `focused` forces the focus view for documentation only.
