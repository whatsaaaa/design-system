import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Window } from 'happy-dom'
import { transform } from 'lightningcss'
import { icons as lucide } from 'lucide'
import { describe, expect, it } from 'vitest'
import { holdComments, restoreComments } from '../scripts/lib/css-comments.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path: string) => readFileSync(join(root, path), 'utf8')

/**
 * The comments of a source stylesheet that stand between its rules, read line by line: each
 * comment that opens a line at the top of the file or in the block of an at-rule.
 */
const between = (css: string) => {
  const comments: string[] = []
  // for each open block, whether it is an at-rule's
  const blocks: boolean[] = []
  const lines = css.split('\n')
  for (let line = 0; line < lines.length; line++) {
    const text = lines[line]!.trim()
    if (text.startsWith('/*')) {
      let end = line
      while (!lines[end]!.includes('*/')) end++
      if (blocks.every(Boolean)) comments.push(lines.slice(line, end + 1).join('\n'))
      line = end
    } else if (text.endsWith('{')) blocks.push(text.startsWith('@'))
    else if (text.startsWith('}')) blocks.pop()
  }
  return comments
}

/** Builds as scripts/build-css.ts does, without the imports. */
const build = (css: string) => {
  const held: string[] = []
  const { code } = transform({
    filename: 'test.css',
    code: Buffer.from(holdComments(css, held)),
    drafts: { customMedia: true },
    minify: false,
  })
  return restoreComments(code.toString(), held)
}

describe('the built stylesheets', () => {
  const sources = readdirSync(join(root, 'src/css')).filter((file) => file.endsWith('.css'))

  it.each(sources)('keep the comments between the rules of %s', (file) => {
    const comments = between(read(`src/css/${file}`))
    expect(comments.length).toBeGreaterThan(0)
    // breakpoints.css only declares a custom media query, so it ships inside the others
    const built = ['index.css', 'breakpoints.css'].includes(file)
      ? ['dist/index.css']
      : ['dist/index.css', `dist/css/${file}`]
    // a comment in a block is indented as the block is
    const flat = (text: string) => text.replaceAll(/^[ \t]+/gm, '')
    for (const path of built) {
      const css = flat(read(path))
      for (const comment of comments) expect(css, path).toContain(flat(comment))
    }
  })

  it('carry the markup of each piece', () => {
    const terminal = read('dist/css/terminal.css')
    expect(terminal).toContain(' *   <header class="ws-tab-bar">')
    expect(terminal).toContain(' *   <footer class="ws-status-line">')
    expect(terminal).toContain(' *   <h2 class="ws-prompt">ls ~/projects</h2>')
    expect(terminal).toContain(' *   <span class="ws-state ws-state--active">active</span>')
    expect(read('dist/css/prose.css')).toContain(' *   <p class="ws-crumb">')
  })

  it('are left with no placeholder of a comment', () => {
    for (const file of [
      'dist/index.css',
      ...readdirSync(join(root, 'dist/css')).map((file) => `dist/css/${file}`),
    ])
      expect(read(file), file).not.toContain('ws-build-comment')
  })
})

describe('the comments of a stylesheet', () => {
  it('come through the build in their place, above their rules', () => {
    const css = `/* first */
.a {
  color: red;
}

/*
 * second
 *   <p class="b">markup</p>
 */
.b {
  color: red;
}

@media (width < 64rem) {
  /* in a block of rules */
  .a {
    color: blue;
  }
}
`
    expect(build(css)).toBe(`/* first */
.a {
  color: red;
}

/*
 * second
 *   <p class="b">markup</p>
 */
.b {
  color: red;
}

@media (width < 64rem) {
  /* in a block of rules */
  .a {
    color: #00f;
  }
}
`)
  })

  it('keep a blank line between two in a row', () => {
    expect(build('/* one */\n\n/* two */\n.a { color: red }\n')).toBe(
      '/* one */\n\n/* two */\n.a {\n  color: red;\n}\n',
    )
  })

  it('are left alone inside a rule, in a selector and in a string', () => {
    const css = `.a /* in a selector */ .b {
  /* between declarations */
  color: red;
}

.c::before {
  content: '/* not a comment */';
}
`
    const held: string[] = []
    holdComments(css, held)
    expect(held).toEqual([])
    const built = build(css)
    expect(built).toContain('.a .b {')
    expect(built).toContain('"/* not a comment */"')
  })

  it('fail the build when one does not come through', () => {
    expect(() => restoreComments('.a { color: red }', ['/* lost */'])).toThrow()
  })
})

describe('the icons', () => {
  /** The SVG of each icon of the published stylesheet, by its custom property. */
  const icons = new Map<string, string>()
  const { DOMParser } = new Window()
  transform({
    filename: 'icons.css',
    code: Buffer.from(read('dist/css/icons.css')),
    visitor: {
      Declaration: {
        custom({ name, value }) {
          for (const token of value) {
            if (token.type !== 'url') continue
            const { url } = token.value
            icons.set(name, decodeURIComponent(url.slice(url.indexOf(',') + 1)))
          }
        },
      },
    },
  })

  /**
   * The glyph of Lucide each icon is. The eight the system drew itself keep their names, which
   * say what they are for; the icons the component specs name beyond them take Lucide's.
   */
  const glyphs = {
    '--ws-icon-note': 'info',
    '--ws-icon-tip': 'lightbulb',
    '--ws-icon-warning': 'triangle-alert',
    '--ws-icon-danger': 'octagon-alert',
    '--ws-icon-check': 'check',
    '--ws-icon-calendar': 'calendar',
    '--ws-icon-chevron': 'chevron-right',
    '--ws-icon-arrow': 'arrow-up-right',
    '--ws-icon-minus': 'minus',
    '--ws-icon-plus': 'plus',
    '--ws-icon-x': 'x',
    '--ws-icon-chevron-down': 'chevron-down',
    '--ws-icon-search': 'search',
    '--ws-icon-loader-circle': 'loader-circle',
    '--ws-icon-circle-check': 'circle-check',
    '--ws-icon-octagon-alert': 'octagon-alert',
  }
  /** The two glyphs sized with their text, whose viewBox is cut to their box around the glyph. */
  const glyphsOfText = ['--ws-icon-chevron', '--ws-icon-arrow']

  it('are each a glyph of Lucide, so none is drawn by hand', () => {
    expect([...icons.keys()].sort()).toEqual(Object.keys(glyphs).sort())
  })

  it.each(Object.entries(glyphs))('draw %s as Lucide draws %s', (name, glyph) => {
    const svg = new DOMParser().parseFromString(icons.get(name)!, 'image/svg+xml').documentElement
    expect(svg.tagName).toBe('svg')
    const drawing = ['fill', 'stroke-width', 'stroke-linecap', 'stroke-linejoin']
    expect(
      Object.fromEntries(drawing.map((attribute) => [attribute, svg.getAttribute(attribute)])),
    ).toEqual({
      fill: 'none',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    })
    // each part is Lucide's, with nothing of its own, such as a stroke or a transform
    const parts = [...svg.children].map((part) => [
      part.tagName,
      Object.fromEntries([...part.attributes].map(({ name, value }) => [name, value])),
    ])
    const pascal = glyph.replaceAll(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase())
    expect(parts).toEqual(new Map(Object.entries(lucide)).get(pascal))
    const [x, y, width, height] = svg.getAttribute('viewBox')!.split(' ').map(Number)
    if (glyphsOfText.includes(name)) {
      // centered where Lucide centers its glyphs, inside its grid
      expect([x! + width! / 2, y! + height! / 2]).toEqual([12, 12])
      expect(Math.max(width!, height!)).toBeLessThan(24)
    } else expect([x, y, width, height]).toEqual([0, 0, 24, 24])
  })

  it('keep the license of Lucide with the package', () => {
    expect(read('licenses/lucide.LICENSE')).toBe(read('node_modules/lucide/LICENSE'))
  })
})
