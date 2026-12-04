---
'@whatsaaaa/design-system': minor
---

Three stable specs now give an icon a system color in their forced-colors part, where they said nothing of its color before, so the parity helper checks those icons as it checks the others a spec gives one:

- The `tabs` spec: a tab's icon takes the system's text color, as its label does, and `GrayText` in a disabled tab.
- The `checkbox` and `radio-group` specs: the error icon takes the system's text color, as the error's word does, so both still say it is an error, as the input's error icon does.

An SVG keeps a color it is given in forced colors, so a gallery that draws one of these icons in a color of the page's there, such as the error's color, now fails the helper's forced-colors check. An icon drawn in `currentcolor` passes as it is. No part, kind, size, state, row or gallery id changes.

Added with it:

- The `select`, `select-menu`, `tabs` and `dropdown-menu` specs say that the arrow keys pass over a disabled option, tab or item on purpose, as common component libraries do by default, although the WAI-ARIA Authoring Practices suggest keeping disabled options, tabs and menu items focusable so a screen reader still announces them. Text only: the keys do what they did.
