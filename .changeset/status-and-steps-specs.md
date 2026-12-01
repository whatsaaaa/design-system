---
'@whatsaaaa/design-system': minor
---

Three more component specs, all drafts: `alert`, `stepper` and `kbd`, the key cap, each with its page in the style guide. Each is built from the parts, tokens and rows of what the system already draws.

An alert is the callout, `.ws-callout`, as a component: a tint of its status with a bar of its color at its inline start, an icon and a title in the color of its text, and a description. Its kinds are the badge's: `success`, `info`, `warning`, `danger` and `neutral` on a tint, and `outline`, a plain message in an edge of the border color. There is no solid kind and no primary one. In forced colors the bar, a border, stays, and each status kind's icon says its kind without its color.

A stepper is the steps of a form of several pages: a number in a circle before each title, the current step on the brand fill with its number in the color on it, as the usage guide marks where you are, and a done step with a tick in its circle. In forced colors the current step takes the selection colors.

A key cap is `.ws-kbd` as a component: a mono character in the text color, regular and in its own case, inside an edge of the strong border color. A browser test holds `.ws-kbd` to the spec.

Added with them:

- The `status` group of the component tier, which the callout, the alert, and later a banner and a toast share: for `success`, `info`, `warning`, `danger` and `neutral`, the tint `status.<kind>.bg.rest`, the color of the title and the icon `status.<kind>.text.rest`, and the bar `status.<kind>.border.rest`. Each is an alias of the role the callout already drew with; the neutral kind is the raised color, with its bar in the secondary text color.
- `.ws-callout` reads the `status` group: a note is its info kind and a tip its success kind. Its class names and its kinds stay as they are, and it looks the same in both themes.
- The state `done`, in the spec format's closed list of states and the component tier's: a step of a sequence the reader has finished. The parity helper compares a done example with its example at rest in forced colors, as it does a checked one.
- In the spec format's list of properties, `border-inline-start-color`, `-style` and `-width`, the four logical corners `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius` and `border-end-end-radius`, and `min-width`. The parity helper holds a line at the inline start in forced colors, as it does one at the block end, and checks that an alert's icon and a done step's tick take a system color there.
- In `tokens/contrast.json`, the warning's bar on the page and on its tint, below 3:1 in the light theme, with how the kind is carried instead, and the brand fill on the page, the circle of the current step.
- No stable spec reads a token added, only the alert, a draft. `.ws-callout` reads them too, though, so a change to one is a change to the callout's look, which comes in a minor.

`.ws-kbd` now sets its own weight, regular, and its own case and letter spacing, where it took them from the text around it, so a key cap in a semibold term or in a callout's title in capitals draws as it does in a line of text. It sets its own border box too, which it took from `base.css`, so with `terminal.css` alone it is 18 px tall as well. The key caps of prose and of the docs theme's pages leave it to its own look, so in running prose it keeps its text size, line height and least width too. A `<kbd>` in prose without the class is drawn as before, except one around keys pressed together, which is no cap itself: each key in it is.
