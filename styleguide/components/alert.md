---
outline: [2, 3]
---

# Alert

<SpecStatus of="alert" />

## Use it for

<SpecList of="alert" list="use" />

Not for:

<SpecList of="alert" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="alert" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="alert" list="icons" />

## Variants

<SpecTerms of="alert" list="variants" />

## Sizes

<SpecTerms of="alert" list="sizes" />

## States

<SpecTerms of="alert" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `status.warning.border.rest` is `--ws-status-warning-border-rest`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="alert" />

## Keyboard and assistive technology

<SpecKeyboard of="alert" />

<SpecList of="alert" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="alert" list="forcedColors" />

In motion:

<SpecList of="alert" list="motion" />

## Content

<SpecList of="alert" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="alert" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="alert" />

## Notes

<SpecList of="alert" list="notes" />
