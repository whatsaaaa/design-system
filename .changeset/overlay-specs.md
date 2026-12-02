---
'@whatsaaaa/design-system': minor
---

Four more component specs, all drafts, on the `overlay` pattern: `popover`, `tooltip`, `slideover` and `toast`, each with its page in the style guide. Each overlay is the surface in the overlay's edge, `overlay.border.rest` on every side, at 3:1 or more on the overlay and on the page in both themes, with no shadow, and keeps that edge in forced colors as a real border.

A popover is a panel next to the control that opened it, which holds more about it or a few controls of its own: a card's corners and room around what it holds. It draws no arrow.

A tooltip is a few words that name a control, in the small mono label face, with the keys of a shortcut after them, each a key cap: a tag's corners and a line of room. It draws no arrow, and only fades, so a reader who asks for less motion sees it the same.

A slideover is the modal's window along a side of the screen, on `overlay.window` with the modal's rows: the header bar, the body and the footer, inset from the screen's edges so its corners and its edge stay whole. It slides in from its side, and with less motion it fades where it stands.

A toast is the alert on the overlay: the kinds `success`, `info`, `warning`, `danger` and `neutral` of the `status` pattern, the alert's names, its icon and title in the color of its kind, and a bar of its kind's color at its start inside the edge, on the overlay's surface in place of a tint. In forced colors the bar goes and the edge stays, and each kind's own icon and its title say the kind. It slides in from the edge of the screen, and with less motion it fades where it stands.

Added with them:

- In the `overlay` group of the component tier, a radius and a padding for each new shape: `overlay.panel.radius` and `overlay.panel.padding` for a popover, `overlay.tip.radius`, `overlay.tip.padding-block` and `overlay.tip.padding-inline` for a tooltip, and `overlay.toast.radius`, `overlay.toast.padding-block` and `overlay.toast.padding-inline` for a toast. `overlay.list` and `overlay.window` keep their names; the window is now the slideover's too.
- In `tokens/contrast.json`, each status kind's text and bar on the overlay's surface, the toast's title, icon and bar. The warning's bar is below 3:1 in the light theme there, as on the page, with how the kind is carried instead.
- The parity helper checks that a toast's icon takes a system color in forced colors, as it does an alert's.
- The "Not for" lists of the `modal`, which is stable, and the `alert` now point at the slideover and the toast: a long task or a form of many fields is a slideover, and a message that comes and goes after an action is a toast. Text only: no part, kind, size, state, row or gallery id changes.
- No stable spec reads a token added: only the four drafts do. The `status` group gains nothing.
