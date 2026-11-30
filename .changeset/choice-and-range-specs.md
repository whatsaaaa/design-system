---
'@whatsaaaa/design-system': minor
---

Four more component specs, all drafts: `switch`, `checkbox-group`, `toggle-group` and `slider`, each with its page in the style guide. Each is built from the parts, tokens and rows of the specs that already draw the same thing.

A switch is a choice whose control is a track: the checkbox's edge on the page color, and its fill covering the track when on, as tall as a checkbox's box of its size and twice as long. Its thumb lies 2 px inside the edge, at the start when off, in the edge's color, and at the end when on, in the color of a checkbox's tick. In forced colors the fill and the thumb keep their colors, so on and off differ by more than where the thumb is. It has no error and no required mark: it takes effect at once.

A checkbox group is the radio group's legend, required mark and error over the checkbox's boxes, ticks, labels and descriptions, at the same five sizes: its legend is the mono label, as the radio group's is.

A toggle group is the system's segmented control, `ws-segmented`, as a component, at five sizes and with an icon before a label. Its pressed toggle is raised, with an edge of the interactive color twice as thick, and takes the system's selection colors in forced colors. At md it draws as `ws-segmented` does.

A slider is a thumb on a track and a fill: the track in the border color, the fill up to the value in the interactive color, and the thumb a circle on the page color with an edge of the interactive color twice the thin width. In forced colors the track keeps `CanvasText` and the fill `Highlight`, so the slider does not vanish.

Added with them:

- The state `pressed`, in the spec format's closed list of states and the component tier's: a toggle that stays on, with `aria-pressed` true, until it is pressed again. `active` stays the moment the pointer holds a control down.
- The `range` group of the component tier, which a slider and a progress bar share: `range.track.height.<size>` (4 to 12 px) and `range.track.bg.rest`, `range.fill.bg.rest` and `-disabled`, and a slider's thumb, `range.thumb.size.<size>`, `range.thumb.bg.rest` and `range.thumb.border.rest` and `-disabled`.
- In the `choice` group, a switch's track and thumb: `choice.track.width.<size>` (28 to 48 px) and `choice.thumb.size.<size>` (8 to 18 px). A switch's colors are the ones a checkbox already reads.
- The pair `range.fill.bg.rest` on `range.track.bg.rest`, the fill of a slider or a progress bar on its track, measured for contrast: 6.14:1 in dark and 4.41:1 in light. It is listed by the range's tokens, so only the page of a spec that names them shows it.
- Every token added is read only by these drafts, so it can change with them until one of them turns stable.
- The parity helper compares a pressed example with its example at rest in forced colors, as it does a checked one, and checks that the ticks of a checkbox group and the icons of a toggle group take a system color there.
- The parity helper compares a shadow by the layers that draw: a layer with no offset, blur or spread, or a transparent one, draws nothing, such as the `0 0 #0000` that Tailwind's ring and shadow utilities set around the one a class gives. So a pressed toggle drawn with `inset-ring`, or a card whose ring is `ring-transparent`, matches its row.

The number field's spec no longer says the system does not specify a slider. Its parts, kinds, sizes, states, rows and gallery ids are unchanged.
