---
outline: [2, 3]
---

# Breadcrumb

<SpecStatus of="breadcrumb" />

## Use it for

<SpecList of="breadcrumb" list="use" />

Not for:

<SpecList of="breadcrumb" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="breadcrumb" list="parts" />

## Variants

<SpecTerms of="breadcrumb" list="variants" />

## Sizes

<SpecTerms of="breadcrumb" list="sizes" />

## States

<SpecTerms of="breadcrumb" list="states" />

What each part takes in each state. A state lists what it changes from rest. A breadcrumb names no component token: each row names a role or a measure of the system, by its id, which reads as its variable: `color.brand` is `--ws-color-brand`. Its value is shown in the dark theme, then the light one.

<SpecStates of="breadcrumb" />

## Keyboard and assistive technology

<SpecKeyboard of="breadcrumb" />

<SpecList of="breadcrumb" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="breadcrumb" list="forcedColors" />

In motion:

<SpecList of="breadcrumb" list="motion" />

## Content

<SpecList of="breadcrumb" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="breadcrumb" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="breadcrumb" />

## Notes

<SpecList of="breadcrumb" list="notes" />
