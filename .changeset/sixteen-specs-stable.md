---
'@whatsaaaa/design-system': minor
---

The 16 draft specs turn stable, as ui-vue's gallery passes the parity helper for each of them: the `accordion`, `alert`, `breadcrumb`, `checkbox-group`, `dropdown-menu`, `kbd`, `number-field`, `popover`, `slideover`, `slider`, `stepper`, `switch`, `textarea`, `toast`, `toggle-group` and `tooltip`. Every spec now has the status `stable`, and from this release the [versioning policy](https://github.com/whatsaaaa/design-system/blob/main/docs/versioning.md#draft-and-stable) holds them: removing or renaming one of their parts, kinds, sizes, states or gallery ids waits for the next major. No part, kind, size, state, row or gallery id changes in this release.

A tier token is promised from the release in which a stable spec reads it, so these 77 tokens of the component tier, which only the drafts read until now, are promised from here on. Each reads as its `--ws-` variable, `choice.thumb.size.md` as `--ws-choice-thumb-size-md`:

- `choice`, 10: `choice.thumb.size.{xs,sm,md,lg,xl}` and `choice.track.width.{xs,sm,md,lg,xl}`.
- `control`, 1: `control.height`.
- `menu`, 22: `menu.indicator.icon.rest`, `menu.item.bg.hover`, `menu.item.icon.rest`, `menu.item.padding-block.{xs,sm,md,lg,xl}`, `menu.item.padding-inline.{xs,sm,md,lg,xl}`, `menu.item.radius`, `menu.item.text.disabled`, `menu.item.text.rest`, `menu.label.padding-block.{xs,sm,md,lg,xl}` and `menu.label.text.rest`.
- `overlay`, 13: `overlay.list`, `overlay.panel`, `overlay.panel.padding`, `overlay.panel.radius`, `overlay.tip`, `overlay.tip.padding-block`, `overlay.tip.padding-inline`, `overlay.tip.radius`, `overlay.toast`, `overlay.toast.padding-block`, `overlay.toast.padding-inline`, `overlay.toast.radius` and `overlay.window`.
- `range`, 16: `range.fill.bg.{rest,disabled}`, `range.thumb.bg.rest`, `range.thumb.border.{rest,disabled}`, `range.thumb.size.{xs,sm,md,lg,xl}`, `range.track.bg.rest` and `range.track.height.{xs,sm,md,lg,xl}`.
- `status`, 15: `status.{danger,info,neutral,success,warning}.{bg,border,text}.rest`.

Only the status changes, so the parity helper checks a gallery exactly as before. The style guide's pages, the usage guide and the README no longer mark them as drafts.
