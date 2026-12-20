---
'@whatsaaaa/design-system': minor
---

One more stable spec and one draft give an icon a system color in their forced-colors part, and the parity helper now holds the tick of a chosen option in the `select` and `select-menu` specs to the rule they already state, so it checks these icons as it checks the others a spec gives one:

- The `input` spec: the leading and trailing icons take the system's text color, as the error icon does.
- The `checkbox-group` spec, a draft: the error icon takes the system's text color, as the `checkbox` and `radio-group` specs say of theirs.
- The `select` and `select-menu` specs already say their icons take the system's text color: the helper now holds the tick of the chosen option to it, as it holds their other icons.

An SVG keeps a color it is given in forced colors, so a gallery that draws one of these icons in a color of the page's there now fails the helper's forced-colors check. An icon drawn in `currentcolor` passes as it is. No part, kind, size, state, row or gallery id changes.

Added with it: the `accordion` spec says that the arrow keys pass over a disabled trigger on purpose, as common component libraries do by default, although the WAI-ARIA Authoring Practices suggest keeping disabled items focusable, so a screen reader still announces them. Text only: the keys do what they did.
