---
outline: [2, 3]
---

# Key cap

<SpecStatus of="kbd" />

## Use it for

<SpecList of="kbd" list="use" />

Not for:

<SpecList of="kbd" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="kbd" list="parts" />

## Variants

<SpecTerms of="kbd" list="variants" />

## Sizes

<SpecTerms of="kbd" list="sizes" />

## States

<SpecTerms of="kbd" list="states" />

What each part takes. A key cap names no component token: each row names a role or a measure of the system, by its id, which reads as its variable: `color.border-strong` is `--ws-color-border-strong`. Its value is shown in the dark theme, then the light one.

<SpecStates of="kbd" />

## Keyboard and assistive technology

<SpecKeyboard of="kbd" />

<SpecList of="kbd" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="kbd" list="forcedColors" />

In motion:

<SpecList of="kbd" list="motion" />

## Content

<SpecList of="kbd" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="kbd" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="kbd" />

## Notes

<SpecList of="kbd" list="notes" />
