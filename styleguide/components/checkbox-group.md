---
outline: [2, 3]
---

# Checkbox group

<SpecStatus of="checkbox-group" />

## Use it for

<SpecList of="checkbox-group" list="use" />

Not for:

<SpecList of="checkbox-group" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="checkbox-group" list="parts" />

The icons it draws itself are Lucide's, by name:

<SpecTerms of="checkbox-group" list="icons" />

## Variants

<SpecTerms of="checkbox-group" list="variants" />

## Sizes

<SpecTerms of="checkbox-group" list="sizes" />

<SpecSizes of="checkbox-group" />

## States

<SpecTerms of="checkbox-group" list="states" />

What each part takes in each state, at every size. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `choice.control.border.hover` is `--ws-choice-control-border-hover`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="checkbox-group" />

## Keyboard and assistive technology

<SpecKeyboard of="checkbox-group" />

<SpecList of="checkbox-group" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="checkbox-group" list="forcedColors" />

In motion:

<SpecList of="checkbox-group" list="motion" />

## Content

<SpecList of="checkbox-group" list="content" />

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="checkbox-group" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="checkbox-group" />

## Notes

<SpecList of="checkbox-group" list="notes" />
