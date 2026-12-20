---
outline: [2, 3]
---

# Table

<SpecStatus of="table" />

## Use it for

<SpecList of="table" list="use" />

Not for:

<SpecList of="table" list="notFor" />

## Anatomy

Each part's name is its `data-slot` in an implementation, or the slot the implementation's own map of parts gives it, which it passes to [the parity helper](/docs/usage#_12-components-specs-and-the-tier).

<SpecTerms of="table" list="parts" />

## Variants

<SpecTerms of="table" list="variants" />

## Sizes

<SpecTerms of="table" list="sizes" />

## States

<SpecTerms of="table" list="states" />

What each part takes in each state. A state lists what it changes from rest, and a row of every kind holds for each of them. A token is named by its id, which reads as its variable: `table.row.bg.selected` is `--ws-table-row-bg-selected`. Under a component token is the token it aliases, and its value is shown in the dark theme, then the light one.

<SpecStates of="table" />

## Keyboard and assistive technology

<SpecKeyboard of="table" />

<SpecList of="table" list="aria" />

## Forced colors and motion

In forced colors:

<SpecList of="table" list="forcedColors" />

In motion:

<SpecList of="table" list="motion" />

## Content

<SpecList of="table" list="content" />

## Pinned columns

A table wider than its place can pin the columns at its ends, such as the one that chooses a record at the start and the one that acts on it at the end, while the columns between scroll under them. A pinned cell is opaque and takes its row's fill in every state, the head's cell the head's fill. No line marks the edge: the fill alone does. A row's focus ring runs whole over its pinned cells, and the first and last pinned cells draw its ends. The `pinned` examples of the gallery contract show it, with the state table's rows for `pinned-th`, `pinned-td` and `ring-end`.

## Contrast

The pairs of the colors the states name, measured as WCAG 2 contrast in both themes and rounded down. A disabled state is exempt.

<ContrastTable of="table" />

## Gallery contract

Every implementation's gallery shows these examples, each marked with its id in `data-spec`, and its parity test checks each against the state table. An id without a size is at the default size.

<SpecGallery of="table" />

## Notes

<SpecList of="table" list="notes" />
