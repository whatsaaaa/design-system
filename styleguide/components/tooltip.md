---
outline: [2, 3]
---

# Tooltip

<SpecStatus of="tooltip" />

## Use it for

<SpecList of="tooltip" list="use" />

Not for:

<SpecList of="tooltip" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="tooltip" list="parts" />

## Variants

<SpecTerms of="tooltip" list="variants" />

## Sizes

<SpecTerms of="tooltip" list="sizes" />

## States

<SpecTerms of="tooltip" list="states" />

What each part takes in each state. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `overlay.tip.padding-inline` is `--ws-overlay-tip-padding-inline`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="tooltip" />

## Keyboard and assistive technology

<SpecKeyboard of="tooltip" />

<SpecList of="tooltip" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="tooltip" list="forcedColors" />

In motion:

<SpecList of="tooltip" list="motion" />

## Content

<SpecList of="tooltip" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="tooltip" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="tooltip" />

## Notes

<SpecList of="tooltip" list="notes" />
