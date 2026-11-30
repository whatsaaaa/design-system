---
outline: [2, 3]
---

# Switch

<SpecStatus of="switch" />

## Use it for

<SpecList of="switch" list="use" />

Not for:

<SpecList of="switch" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="switch" list="parts" />

## Variants

<SpecTerms of="switch" list="variants" />

## Sizes

<SpecTerms of="switch" list="sizes" />

<SpecSizes of="switch" />

## States

<SpecTerms of="switch" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `choice.track.width.md` is `--ws-choice-track-width-md`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="switch" />

## Keyboard and assistive technology

<SpecKeyboard of="switch" />

<SpecList of="switch" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="switch" list="forcedColors" />

In motion:

<SpecList of="switch" list="motion" />

## Content

<SpecList of="switch" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="switch" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="switch" />

## Notes

<SpecList of="switch" list="notes" />
