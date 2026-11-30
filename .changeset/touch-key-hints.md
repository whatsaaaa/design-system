---
'@whatsaaaa/design-system': minor
---

On a touch screen with no keyboard, nothing in the terminal frame names a key any more: the numbers of the tabs, the key hints of the status line and the keys switch, on or off, are hidden under `@media (any-hover: none) and (any-pointer: coarse)`, a touch screen with nothing that can hover. The shortcuts module asks the same and rests there: no key acts, a number neither, and `shortcutsOn()` is false, while the visitor's choice is kept for when a mouse or a trackpad is there. The docs theme hides the numbers of its tabs and the `/` key of its search field there too, as `/` rests there with the other keys, and keeps the theme switch of its nav bar at 80rem and up, where the status line's theme hint is hidden. A tablet with a trackpad or a mouse, a laptop with a touch screen and every desktop keep all of it, and the rest of the frame is unchanged everywhere. The usage guide's section 7 has the rule.
