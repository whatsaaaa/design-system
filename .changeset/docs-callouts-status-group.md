---
'@whatsaaaa/design-system': patch
---

The VitePress theme's custom blocks, `::: info`, `tip`, `warning` and `danger`, and the GitHub-style alerts `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and `[!CAUTION]`, take their bar, label and tint from the status group of the component tier, as `.ws-callout` does: a note is its info kind, a tip its success kind and a caution its danger kind. The values are the same, so a custom block looks as before, and a later change to the status group now moves them together with the callout and the alert.
