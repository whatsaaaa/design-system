---
outline: [2, 3]
---

# Slideover

<SpecStatus of="slideover" />

## Use it for

<SpecList of="slideover" list="use" />

Not for:

<SpecList of="slideover" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="slideover" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="slideover" list="icons" />

## Variants

<SpecTerms of="slideover" list="variants" />

## Sizes

<SpecTerms of="slideover" list="sizes" />

## States

<SpecTerms of="slideover" list="states" />

What each part takes in each state. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `overlay.window.radius` is `--ws-overlay-window-radius`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="slideover" />

## Keyboard and assistive technology

<SpecKeyboard of="slideover" />

<SpecList of="slideover" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="slideover" list="forcedColors" />

In motion:

<SpecList of="slideover" list="motion" />

## Content

<SpecList of="slideover" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="slideover" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="slideover" />

## Notes

<SpecList of="slideover" list="notes" />
