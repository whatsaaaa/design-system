---
'@whatsaaaa/design-system': minor
---

A `menu` pattern, and the `dropdown-menu` spec on it as a draft, with its page in the style guide.

A dropdown menu is a list of actions that opens from a button, on a list of the overlay: the surface in the overlay's edge, `overlay.border.rest` on every side, at 3:1 or more on the list and on the page in both themes, with no shadow and no ring, and the corners and room of `overlay.list`, as a select's list. Each item is a row with its label, and an icon, the keys of its shortcut as key caps, or a tick where it has one, in groups with a label and a line between them, at the five sizes. The item the pointer or the arrow keys are on is raised inside its box, a disabled item is faint, and an item that checks, or the one picked of its group, shows a tick in the interactive color. In forced colors the list keeps its edge as a real border, the highlighted item is outlined in `Highlight`, a disabled item takes `GrayText`, the line between two groups stays a border, and the icons and the tick take the system's text color, so a checked item keeps its mark. With less motion the list only fades in.

Added with it:

- The `menu` group of the component tier, the rows every menu shares, which a context menu, a listbox, a command palette and a tree can read too: an item's label `menu.item.text.rest` and, for all of a disabled item, `menu.item.text.disabled`; its icon `menu.item.icon.rest`; the fill under the highlighted item `menu.item.bg.hover` with its corners `menu.item.radius`; its room at each size, `menu.item.padding-inline.<size>` and `menu.item.padding-block.<size>`; a group's label `menu.label.text.rest` with `menu.label.padding-block.<size>`; and the tick `menu.indicator.icon.rest`. Each is an alias of the role the select's list draws the same row with, so the values are the select's. Every color names its state.
- In `tokens/contrast.json`, the menu's label, icon, group label and tick on the overlay's surface, and the tick on the highlighted item's fill.
- The parity helper checks that a dropdown menu's item icons and tick take a system color in forced colors.
- The popover's "Not for" list, a draft, points at the dropdown menu for a list of actions behind a button.
- No stable spec reads a token added, and no stable spec changes: only the dropdown menu, a draft, reads the `menu` group.
