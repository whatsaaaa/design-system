---
'@whatsaaaa/design-system': minor
---

Inter and JetBrains Mono now ship their `cyrillic` subset, so Serbian Cyrillic is set in the system's fonts instead of falling back to a system font. `dist/fonts/` has four more files, one per family and style, and `fonts.css` declares each with the `cyrillic` `unicode-range`, so a browser downloads one only on a page that has Cyrillic text. They come from the same Fontsource packages and version as the `latin` and `latin-ext` files, under the same SIL Open Font License, whose notices are already next to them in `dist/fonts/`.
