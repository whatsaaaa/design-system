---
outline: [2, 3]
---

# Slider

<SpecStatus of="slider" />

## Use it for

<SpecList of="slider" list="use" />

Not for:

<SpecList of="slider" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="slider" list="parts" />

## Variants

<SpecTerms of="slider" list="variants" />

## Sizes

<SpecTerms of="slider" list="sizes" />

<SpecSizes of="slider" />

## States

<SpecTerms of="slider" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `range.thumb.border.rest` is `--ws-range-thumb-border-rest`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="slider" />

## Keyboard and assistive technology

<SpecKeyboard of="slider" />

<SpecList of="slider" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="slider" list="forcedColors" />

In motion:

<SpecList of="slider" list="motion" />

## Content

<SpecList of="slider" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="slider" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="slider" />

## Notes

<SpecList of="slider" list="notes" />
