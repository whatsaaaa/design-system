---
outline: [2, 3]
---

# Accordion

<SpecStatus of="accordion" />

## Use it for

<SpecList of="accordion" list="use" />

Not for:

<SpecList of="accordion" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="accordion" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="accordion" list="icons" />

## Variants

<SpecTerms of="accordion" list="variants" />

## Sizes

<SpecTerms of="accordion" list="sizes" />

<SpecSizes of="accordion" />

## States

<SpecTerms of="accordion" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `control.height.md` is `--ws-control-height-md`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="accordion" />

## Keyboard and assistive technology

<SpecKeyboard of="accordion" />

<SpecList of="accordion" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="accordion" list="forcedColors" />

In motion:

<SpecList of="accordion" list="motion" />

## Content

<SpecList of="accordion" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="accordion" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="accordion" />

## Notes

<SpecList of="accordion" list="notes" />
