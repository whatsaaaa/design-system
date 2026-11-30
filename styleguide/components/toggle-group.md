---
outline: [2, 3]
---

# Toggle group

<SpecStatus of="toggle-group" />

## Use it for

<SpecList of="toggle-group" list="use" />

Not for:

<SpecList of="toggle-group" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="toggle-group" list="parts" />

## Variants

<SpecTerms of="toggle-group" list="variants" />

## Sizes

<SpecTerms of="toggle-group" list="sizes" />

<SpecSizes of="toggle-group" />

## States

<SpecTerms of="toggle-group" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `control.height.md` is `--ws-control-height-md`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="toggle-group" />

## Keyboard and assistive technology

<SpecKeyboard of="toggle-group" />

<SpecList of="toggle-group" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="toggle-group" list="forcedColors" />

In motion:

<SpecList of="toggle-group" list="motion" />

## Content

<SpecList of="toggle-group" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="toggle-group" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="toggle-group" />

## Notes

<SpecList of="toggle-group" list="notes" />
