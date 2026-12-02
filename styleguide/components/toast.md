---
outline: [2, 3]
---

# Toast

<SpecStatus of="toast" />

## Use it for

<SpecList of="toast" list="use" />

Not for:

<SpecList of="toast" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="toast" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="toast" list="icons" />

## Variants

<SpecTerms of="toast" list="variants" />

## Sizes

<SpecTerms of="toast" list="sizes" />

## States

<SpecTerms of="toast" list="states" />

What each part takes in each state. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `status.danger.border.rest` is `--ws-status-danger-border-rest`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="toast" />

## Keyboard and assistive technology

<SpecKeyboard of="toast" />

<SpecList of="toast" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="toast" list="forcedColors" />

In motion:

<SpecList of="toast" list="motion" />

## Content

<SpecList of="toast" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="toast" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="toast" />

## Notes

<SpecList of="toast" list="notes" />
