---
'@whatsaaaa/design-system': minor
---

The icons of `css/icons.css` are Lucide's, the set the component specs name their icons from, so a mask and an icon an implementation draws from Lucide look alike:

- The eight icons keep their names and are redrawn from Lucide's glyphs: `--ws-icon-note` is Lucide's `info`, `--ws-icon-tip` its `lightbulb`, `--ws-icon-warning` its `triangle-alert`, `--ws-icon-danger` its `octagon-alert`, `--ws-icon-check` and `--ws-icon-calendar` its `check` and `calendar`, and the prompt's `--ws-icon-chevron` and a link's `--ws-icon-arrow` its `chevron-right` and `arrow-up-right`.
- The icons drawn at 16 px take Lucide's grid of 24 and its stroke of 2, so their lines are 1.33 px where they were 1.5 px. The chevron and the arrow keep their box and about their size beside their text.
- Eight icons the specs name are new, under their names in Lucide: `--ws-icon-minus`, `--ws-icon-plus`, `--ws-icon-x`, `--ws-icon-chevron-down`, `--ws-icon-search`, `--ws-icon-loader-circle`, `--ws-icon-circle-check` and `--ws-icon-octagon-alert`, the same drawing as `--ws-icon-danger`. The usage guide says what each is for.
- Lucide's license, ISC and in part MIT, ships in `licenses/lucide.LICENSE`, and the package's license expression adds ISC.
