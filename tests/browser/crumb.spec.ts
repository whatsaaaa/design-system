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
})
