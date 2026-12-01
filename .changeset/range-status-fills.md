---
'@whatsaaaa/design-system': minor
---

Status fills: three theme colors for a status drawn as a fill on a track, such as a progress bar's, each at 3:1 or more on the border color, the track's color, in both themes.

- `color.tip-fill`, for success: foam 0.05 darker in OKLab lightness on light (`#478590`) and pine 0.1 lighter on dark (`#5092ae`), the teal that is not the interactive color, so a bar that turns from primary to success changes color in both themes.
- `color.note-fill`, for info: iris 0.05 darker on light (`#816b99`), iris on dark.
- `color.warning-fill`, for warning: gold 0.2 darker on light (`#9f6400`), gold on dark.

Danger and neutral need no fill of their own: `color.danger` and `color.text` are 3:1 or more on the track. All five pairs on `color.border` are measured in `tokens/contrast.json`. The fills are roles, not tokens of the `range` group, as the progress bar has no spec yet. No existing token changes.
