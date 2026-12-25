# Forms

The system draws no fields and no buttons of its own: an app draws them from the color roles, and the system gives it what they share. One height for every control, the sizes of the small boxes, a hover and a pressed fill for the primary button, a check and a calendar icon, a segmented control, a list of terms and values, and code blocks that wrap.

This is a checkout built from them. Its fields, checkbox, steps and buttons are the page's own, in a dozen rules each:

<ExampleFrame src="/examples/form.html" title="A form on the system, at 1200 px" :width="1200" :height="980" />

And as a phone shows it:

<ExampleFrame src="/examples/form.html" title="A form on the system, at 390 px" :width="390" :height="1614" />

How to use each piece, and the rules they follow, are in [the usage guide](/docs/usage#forms).

## Sizes

| Token               | Size       | For                                                |
| ------------------- | ---------- | -------------------------------------------------- |
| `--ws-size-control` | 40&nbsp;px | A one-line field, a button and a segmented control |
| `--ws-size-check`   | 20&nbsp;px | A checkbox or a radio button                       |
| `--ws-size-step`    | 24&nbsp;px | The number of a step, in its circle                |
| `--ws-size-icon`    | 16&nbsp;px | An icon next to text, such as the tick             |

## The primary button

Filled with `--ws-color-interactive`, its label in `--ws-color-on-interactive`. Under the pointer it takes `--ws-color-interactive-hover`, and while it is pressed `--ws-color-interactive-active`: the same color a step further from the page, so the label keeps its contrast and gains some.

```css
.button--primary:hover {
  border-color: var(--ws-color-interactive-hover);
  background: var(--ws-color-interactive-hover);
}
```

## Icons

The icons are masks, in `css/icons.css`, so they take the color of what they stand on. Each is a glyph of [Lucide](https://lucide.dev), drawn at `--ws-size-icon`, 16 px: `--ws-icon-check` for a done step and a ticked box, `--ws-icon-calendar` for a field that takes a date, and the icons the component specs name, by their name in Lucide, such as `--ws-icon-x` for a close button.

<Icons />

```css
.done::before {
  width: var(--ws-size-icon);
  height: var(--ws-size-icon);
  background: currentcolor;
  content: '';
  mask: var(--ws-icon-check) center / contain no-repeat;
}
```

## Segmented control

Buttons in a row that share their edges, one of them pressed: the switch between the languages of a page. The pressed one is raised, in the text color, with an edge of the interactive color twice as thick as the others.

```html
<div class="ws-segmented" role="group" aria-label="Language">
  <button type="button" aria-pressed="true" lang="en">English</button>
  <button type="button" aria-pressed="false" lang="sr">Srpski</button>
</div>
```

As a component, at five sizes and with an icon before a label, it is the [toggle group](/components/toggle-group).

## Terms and values

A row each: a term in the voice of a label, its value in the face of a field. The answers of a form on its review step:

```html
<dl class="ws-pairs">
  <div>
    <dt>Name</dt>
    <dd>Milica Đorđević</dd>
  </div>
  <div>
    <dt>Email</dt>
    <dd>milica.djordjevic@<wbr />example.com</dd>
  </div>
</dl>
```

The sections of one review step share a term column in `ws-pairs-group`, so the values of every section line up, however short the terms of one of them:

```html
<div class="ws-pairs-group">
  <h3>About you</h3>
  <dl class="ws-pairs">
    <div>
      <dt>Name</dt>
      <dd>Milica Đorđević</dd>
    </div>
  </dl>
  <h3>Your visit</h3>
  <dl class="ws-pairs">
    <div>
      <dt>Workshop</dt>
      <dd>Forms that check themselves</dd>
    </div>
  </dl>
</div>
```

And with `ws-pairs--amounts`, what an order costs: each amount at the right edge, in figures of one width so the digits line up, and the total in its own row.

```html
<dl class="ws-pairs ws-pairs--amounts">
  <div>
    <dt>2 × workshop ticket</dt>
    <dd>€96.00</dd>
  </div>
  <div>
    <dt>Lunch</dt>
    <dd>€12.50</dd>
  </div>
  <div>
    <dt>Booking fee</dt>
    <dd>€1.00</dd>
  </div>
  <div class="ws-pairs__total">
    <dt>Total</dt>
    <dd>€109.50</dd>
  </div>
</dl>
```

## Number fields

A number field has no spin buttons of the browser's: the page defaults hide them, and the arrow keys still step it. Its own two step buttons are not those: two named buttons inside its edge, as [its spec](/components/number-field) says.

## Code that wraps

A code block scrolls sideways. One that shows what a person typed, which can be a line of 500 characters, takes `ws-code--wrap` and wraps its lines instead. With the hanging indent of each line, the rest of a wrapped line starts one level in from its own text, so the shape of the code still reads. The `hangingIndent` transformer of the code theme gives Shiki's lines theirs.

```html
<figure class="ws-code ws-code--wrap">
  <figcaption><span>order.json</span><span>json</span></figcaption>
  <pre><code><span class="line" style="--ws-code-hang: 4">  "note": "..."</span></code></pre>
</figure>
```
