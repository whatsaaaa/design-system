---
'@whatsaaaa/design-system': patch
---

Two rules of the docs theme keep showing in forced colors, such as a Windows contrast theme: the rule under the top bar and the rule between a code group's tabs and its code. The browser paints the first, a fill, in the page's color there, and drops the second, a shadow, so neither could be seen. Each is now a border in the system's color of text, in its place and as thick, so nothing moves. The current tab of a code group was marked by a bar in a color alone, a fill the browser painted in the page's color over the rule, which cut a gap in it: the bar now takes the system's color of a selection, as the current tab of the top bar does. Out of forced colors nothing changes. A site on the docs theme takes this with no change of its own.
