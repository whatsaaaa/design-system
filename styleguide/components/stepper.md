---
outline: [2, 3]
---

# Stepper

<SpecStatus of="stepper" />

## Use it for

<SpecList of="stepper" list="use" />

Not for:

<SpecList of="stepper" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="stepper" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="stepper" list="icons" />

## Variants

<SpecTerms of="stepper" list="variants" />

## Sizes

<SpecTerms of="stepper" list="sizes" />

## States

<SpecTerms of="stepper" list="states" />

What each part takes in each state. A state lists what it changes from rest. A stepper names no component token: each row names a role or a measure of the system, by its id, which reads as its variable: `color.brand-fill` is `--ws-color-brand-fill`. Its value is shown in the dark theme, then the light one.

<SpecStates of="stepper" />

## Keyboard and assistive technology

<SpecKeyboard of="stepper" />

<SpecList of="stepper" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="stepper" list="forcedColors" />

In motion:

<SpecList of="stepper" list="motion" />

## Content

<SpecList of="stepper" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="stepper" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="stepper" />

## Notes

<SpecList of="stepper" list="notes" />
