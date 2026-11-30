import { type Page, expect, test } from '@playwright/test'
import { open } from './pages.ts'

/**
 * A link in prose whose text is code, such as the name of a package. The code takes the link's
 * color, which is too close to the color of plain code to tell them apart, so the link keeps
 * its underline: drawn under the code, as thick and as far below the text as under any other
 * link in prose, in both themes and in forced colors.
 */

/** A page with prose, and its first link whose text is code. */
const pages = [
  ['a plain page', '/examples/prose.html', '.ws-prose a:has(> code)'],
  ['the docs theme', '/docs/sample/conditions', '.vp-doc p > a:has(> code)'],
] as const

const modes = [
  ['the light theme', (page: Page) => page.emulateMedia({ colorScheme: 'light' })],
  ['the dark theme', (page: Page) => page.emulateMedia({ colorScheme: 'dark' })],
  ['forced colors', (page: Page) => page.emulateMedia({ forcedColors: 'active' })],
] as const

/** The underline of a link: what the browser draws it with. */
const underline = (link: Element) => {
  const style = getComputedStyle(link)
  return {
    line: style.textDecorationLine,
    thickness: style.textDecorationThickness,
    offset: style.textUnderlineOffset,
  }
}

for (const [where, path, selector] of pages)
  for (const [mode, emulate] of modes)
    test(`a link whose text is code keeps its underline on ${where}, in ${mode}`, async ({
      page,
    }) => {
      await emulate(page)
      await open(page, path)
      const link = page.locator(selector).first()
      await link.scrollIntoViewIfNeeded()

      // the underline of a plain link in the same text
      await link.evaluate((link) => {
        const other = document.createElement('a')
        other.href = '#'
        other.textContent = 'a plain link'
        other.dataset.plain = ''
        link.parentElement!.append(' ', other)
      })
      const plain = page.locator('a[data-plain]')
      const [ofCode, ofPlain] = await Promise.all([
        link.evaluate(underline),
        plain.evaluate(underline),
      ])
      expect(ofPlain.line).toBe('underline')
      expect(ofCode).toEqual(ofPlain)

      // and it is drawn: the code looks different without it
      const code = link.locator('> code')
      const shown = await code.screenshot({ animations: 'disabled' })
      await link.evaluate((link) => {
        ;(link as HTMLElement).style.textDecorationLine = 'none'
      })
      const hidden = await code.screenshot({ animations: 'disabled' })
      expect(shown.equals(hidden)).toBe(false)
    })
