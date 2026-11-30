---
'@whatsaaaa/design-system': minor
---

On a touch screen with no keyboard, nothing in the terminal frame names a key any more: the numbers of the tabs, the key hints of the status line and the keys switch are hidden under `@media (any-hover: none) and (any-pointer: coarse)`, a touch screen with nothing that can hover. The docs theme does the same for the numbers of its tabs and the `/` key of its search field. A tablet with a trackpad or a mouse, a laptop with a touch screen and every desktop keep all of it, and the rest of the frame is unchanged everywhere. A visitor who had switched the keys off still sees the switch, reading "keys off", to turn them on again. The usage guide's section 7 has the rule.
