---
outline: [2, 3]
---

# Popover

<SpecStatus of="popover" />

## Use it for

<SpecList of="popover" list="use" />

Not for:

<SpecList of="popover" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="popover" list="parts" />

## Variants

<SpecTerms of="popover" list="variants" />

## Sizes

<SpecTerms of="popover" list="sizes" />

## States

<SpecTerms of="popover" list="states" />

What each part takes in each state. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `overlay.panel.radius` is `--ws-overlay-panel-radius`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="popover" />

## Keyboard and assistive technology

<SpecKeyboard of="popover" />

<SpecList of="popover" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="popover" list="forcedColors" />

In motion:

<SpecList of="popover" list="motion" />

## Content

<SpecList of="popover" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="popover" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="popover" />

## Notes

<SpecList of="popover" list="notes" />
