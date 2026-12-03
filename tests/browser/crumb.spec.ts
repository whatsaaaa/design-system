import { type Page, expect, test } from '@playwright/test'
import { open } from './pages.ts'
import { ORIGIN, gallery } from './spec-gallery.ts'

/**
 * The path above a page title, as assistive technology reads it. Its parts stand in the markup
 * with nothing between them, and the slashes between them are drawn, so what separates them
 * for a screen reader comes from the styles.
 */

/** The text Chromium gives assistive technology for an element: its text, generated or not. */
async function spoken(page: Page, selector: string) {
  const client = await page.context().newCDPSession(page)
  const { root } = await client.send('DOM.getDocument')
  const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector })
  const { nodes } = await client.send('Accessibility.queryAXTree', { nodeId, role: 'StaticText' })
  return nodes.map((node) => String(node.name?.value ?? '')).join('')
}

/** The parts in order, each a word or words of its own: a space or punctuation between them. */
const apart = (parts: string[]) =>
  new RegExp(
    `^${parts.map((part) => part.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[\\s\\p{P}]+')}$`,
    'u',
  )

test.describe('the path above a page title', () => {
  test('reads its parts as words of their own, as the usage guide writes it', async ({ page }) => {
    await open(page, '/examples/prose.html')
    expect(await spoken(page, '.ws-crumb')).toMatch(
      apart(['writing', 'form-builder', 'conditions']),
    )
  })

  test('reads its parts as words of their own in the docs theme', async ({ page }) => {
    await open(page, '/docs/sample/conditions')
    expect(await spoken(page, '.WsCrumb')).toMatch(
      apart(['docs', 'sample: form-builder', 'conditions']),
    )
  })

  test('names each link of a path of links by its page alone, with the slashes left out', async ({
    browser,
  }) => {
    const { context, page } = await gallery(browser)
    await page.goto(`${ORIGIN}/crumbs.html`)
    // a list keeps the parts apart, so the slash reads as nothing, in a link's name or between two
    const path = page.getByRole('navigation', { name: 'Breadcrumb' }).first()
    await expect(path.getByRole('listitem')).toHaveCount(3)
    const names = await path
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.textContent))
    expect(names).toEqual(['writing', 'form-builder', 'conditions'])
    for (const [index, name] of names.entries())
      await expect(path.getByRole('link').nth(index)).toHaveAccessibleName(name!)
    expect(await spoken(page, '.ws-crumb')).toBe('writingform-builderconditions')
    await context.close()
  })

  test('starts a path of links at the top of prose, with the room above the title the line of text leaves', async ({
    browser,
  }) => {
    const { context, page } = await gallery(browser)
    await page.goto(`${ORIGIN}/crumbs.html`)
    // the line of text above a title, as the usage guide writes it, in prose of its own
    await page
      .locator('article.ws-prose')
      .evaluate((article) =>
        article.insertAdjacentHTML(
          'afterend',
          '<article class="ws-prose"><p class="ws-crumb"><span>writing</span><span>form-builder</span><span>conditions</span></p><h1>Conditions</h1></article>',
        ),
      )
    const room = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('div'))
      probe.style.height = 'var(--ws-space-12)'
      const { height } = probe.getBoundingClientRect()
      probe.remove()
      return height
    })
    expect(room).toBe(12)
    const [links, line] = await page.locator('article.ws-prose').evaluateAll((articles) =>
      articles.map((article) => {
        // a top of its own, as in a column of a grid, where a margin inside the article shows
        article.style.display = 'flow-root'
        const path = article.firstElementChild!
        const first = path.querySelector('ol') ?? path
        return {
          above: first.getBoundingClientRect().top - article.getBoundingClientRect().top,
          below:
            article.querySelector('h1')!.getBoundingClientRect().top -
            path.getBoundingClientRect().bottom,
        }
      }),
    )
    expect(line).toEqual({ above: 0, below: room })
    expect(links).toEqual(line)
    await context.close()
  })

  test('draws a link of a path of links in the text color under the pointer in the docs theme, and a link in prose in the interactive color', async ({
    page,
  }) => {
    await open(page, '/docs/sample/conditions')
    await page
      .locator('.vp-doc')
      .first()
      .evaluate((doc) =>
        doc.insertAdjacentHTML(
          'afterbegin',
          '<nav aria-label="Breadcrumb"><ol class="ws-crumb"><li><a href="#writing">writing</a></li><li><a href="#conditions" aria-current="page">conditions</a></li></ol></nav><p><a href="#plain">a plain link</a></p>',
        ),
      )
    /** A color role as the page resolves it. */
    const role = (name: string) =>
      page.evaluate((name) => {
        const probe = document.body.appendChild(document.createElement('div'))
        probe.style.color = `var(--ws-color-${name})`
        const { color } = getComputedStyle(probe)
        probe.remove()
        return color
      }, name)
    const [text, interactive] = [await role('text'), await role('interactive')]
    expect(text).not.toBe(interactive)
    for (const [link, color] of [
      [
        page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'writing' }),
        text,
      ],
      [page.getByRole('link', { name: 'a plain link' }), interactive],
    ] as const) {
      await link.hover()
      expect(await link.evaluate((link) => getComputedStyle(link).color)).toBe(color)
    }
  })
})
