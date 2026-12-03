---
'@whatsaaaa/design-system': minor
---

Two more component specs, both drafts, `breadcrumb` and `accordion`, each with its page in the style guide.

A breadcrumb is where a page is in its site, as the path of pages above it: the system's path, `.ws-crumb`, as a component, as the key cap is `.ws-kbd`, and a browser test holds the class to the spec. Its parts are in the mono caption face in the secondary text color, with a slash in the faint text color between two, `space.4` on each side of it. Each part above the page is a link, in the text color under the pointer and with the focus ring. The current part, the page itself, with `aria-current="page"`, is in the text color over a line of the brand color, `border-width.medium`, as the tabs mark where you are. The line is a real border, so forced colors keep it and the current part stays apart from the others without its color. Nothing moves. It has one size, and names roles only.

An accordion is sections of a page stacked under their titles, each opened and closed in place. Each trigger is a row of the control: at least `control.height` tall, with the control's gap and icons and the label style, at the five sizes, the label small at xs and sm, as the tabs' labels are. A chevron at its end points down while closed and up while open. The line between two items is `color.border` along each item's foot, a real border that forced colors keep. A trigger under the pointer is raised, a disabled one is faint, and an open item shows its text under its trigger, in the small body style. An open item stays apart from the others in forced colors by its text and its chevron, and its icons take the system's colors there. It opens by growing to its content's height and its chevron turns, and with less motion both happen at once. It names roles and the control's measures only.

Added with them:

- `.ws-crumb` gains a path of links. The same class on an ordered list in a navigation landmark, `<nav aria-label="Breadcrumb"><ol class="ws-crumb">`, draws each `<li>` as a part with the slash between two, keeps none of a prose list's numbers, indent and room, leaves a title right after the `nav` the room it has after the line of text, and takes each link in the part's color. A link is in the text color under the pointer and has the focus ring. The part with `aria-current="page"` is in the text color over a line of the brand color. In the list the slashes read as nothing, as the list keeps the parts apart. The path above a page title written as before, `<p class="ws-crumb">` with a `<span>` for each part, draws as it did, and its slashes still read as commas.
- The parity helper checks that an accordion's icons take a system color in forced colors.
- The `control` group's description and the usage guide name an accordion's trigger among the one-line controls. Its tokens and values stay as they were.
- The stepper's "Not for" list, a draft, points at the breadcrumb for where a page is in a site.
- No token is added, and `tokens/contrast.json` gains no pair: every color the two specs name is a role whose pairs on the page and on the raised fill are measured already. No stable spec changes.
