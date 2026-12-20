---
'@whatsaaaa/design-system': minor
---

The stable `table` spec now covers pinned columns, as an implementation already draws them, so every implementation draws them alike:

- A new kind, `pinned`: a table whose rows can be chosen, wider than its place, with the column at the start and the column at the end pinned while the columns between scroll under them.
- Three new parts: `pinned-th`, `pinned-td` and `ring-end`. A pinned cell is opaque and takes its row's fill in every state, rest, hover and chosen, and a pinned head cell takes the head's fill. A row's focus ring runs whole over its pinned cells, and the first and last pinned cells draw its ends: the state table measures that end, so the parity helper holds a gallery to it.
- No line is drawn between a pinned column and the columns that scroll under it: the pinned cell's fill alone is the edge.
- In forced colors a chosen row's pinned cells paint `Highlight` over `Canvas`, and the ends of the ring are borders in the text color, or `Highlight`.
- The `hover`, `focus` and `selected` rows of the `selectable` kind hold for `pinned` too, and the gallery contract gains four examples, `table.pinned.rest`, `table.pinned.hover`, `table.pinned.focus` and `table.pinned.selected`. A gallery that does not show them fails the parity helper until it does. The `ring-end` part is drawn by the first pinned cell, as `td::after` in a library that draws it so, which the implementation's part map names.
- The style guide's table page gains a section on pinned columns.
